const Idea = require('../models/Idea');

// @desc   Get all ideas (admin only)
// @route  GET /api/admin/ideas
// @access Private/Admin
exports.getAllIdeas = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, domain } = req.query;

    let filter = {};

    if (status) {
      filter.status = status;
    }

    if (domain) {
      filter.domain = domain;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const ideas = await Idea.find(filter)
      .populate('createdBy', 'name email')
      .populate('likes', 'name')
      .populate('collaborators', 'name')
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Idea.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: ideas.length,
      total,
      pages: Math.ceil(total / parseInt(limit)),
      currentPage: parseInt(page),
      ideas,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Approve idea
// @route  PUT /api/admin/approve/:id
// @access Private/Admin
exports.approveIdea = async (req, res, next) => {
  try {
    let idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    idea.status = 'Approved';
    idea = await idea.save();

    await idea.populate('createdBy', 'name email');

    res.status(200).json({
      success: true,
      message: 'Idea approved successfully',
      idea,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Reject idea
// @route  PUT /api/admin/reject/:id
// @access Private/Admin
exports.rejectIdea = async (req, res, next) => {
  try {
    let idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    idea.status = 'Rejected';
    idea = await idea.save();

    await idea.populate('createdBy', 'name email');

    res.status(200).json({
      success: true,
      message: 'Idea rejected successfully',
      idea,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Delete idea (admin only)
// @route  DELETE /api/admin/delete/:id
// @access Private/Admin
exports.deleteIdea = async (req, res, next) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    await Idea.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Idea deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get dashboard stats
// @route  GET /api/admin/stats
// @access Private/Admin
exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalIdeas = await Idea.countDocuments();
    const approvedIdeas = await Idea.countDocuments({ status: 'Approved' });
    const pendingIdeas = await Idea.countDocuments({ status: 'Pending' });
    const rejectedIdeas = await Idea.countDocuments({ status: 'Rejected' });

    // Get ideas by domain
    const ideasByDomain = await Idea.aggregate([
      {
        $group: {
          _id: '$domain',
          count: { $sum: 1 },
        },
      },
    ]);

    // Get total likes
    const totalLikes = await Idea.aggregate([
      {
        $group: {
          _id: null,
          totalLikes: {
            $sum: { $size: '$likes' },
          },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalIdeas,
        approvedIdeas,
        pendingIdeas,
        rejectedIdeas,
        totalLikes: totalLikes[0]?.totalLikes || 0,
        ideasByDomain,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
