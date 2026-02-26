const Idea = require('../models/Idea');
const User = require('../models/User');

// @desc   Create a new idea
// @route  POST /api/ideas
// @access Private
exports.createIdea = async (req, res, next) => {
  try {
    const { title, description, domain, tags } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, message: 'Please provide title and description' });
    }

    const idea = await Idea.create({
      title,
      description,
      domain: domain || 'Tech',
      tags: tags || [],
      createdBy: req.userId,
    });

    await idea.populate('createdBy', 'name email profileImage');

    res.status(201).json({
      success: true,
      message: 'Idea created successfully',
      idea,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get all approved ideas
// @route  GET /api/ideas
// @access Public
exports.getIdeas = async (req, res, next) => {
  try {
    const { domain, search, page = 1, limit = 10, sort = '-createdAt' } = req.query;

    let filter = { status: 'Approved' };

    if (domain) {
      filter.domain = domain;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const ideas = await Idea.find(filter)
      .populate('createdBy', 'name email profileImage')
      .populate('likes', 'name email')
      .populate('collaborators', 'name email')
      .populate('comments.user', 'name email profileImage')
      .sort(sort)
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

// @desc   Get idea by ID
// @route  GET /api/ideas/:id
// @access Public
exports.getIdeaById = async (req, res, next) => {
  try {
    const idea = await Idea.findById(req.params.id)
      .populate('createdBy', 'name email profileImage')
      .populate('likes', 'name email profileImage')
      .populate('collaborators', 'name email profileImage')
      .populate('comments.user', 'name email profileImage')
      .populate('collaborationRequests.userId', 'name email profileImage');

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    res.status(200).json({
      success: true,
      idea,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Update idea
// @route  PUT /api/ideas/:id
// @access Private
exports.updateIdea = async (req, res, next) => {
  try {
    let idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    // Check ownership
    if (idea.createdBy.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this idea' });
    }

    const { title, description, domain, tags } = req.body;

    if (title) idea.title = title;
    if (description) idea.description = description;
    if (domain) idea.domain = domain;
    if (tags) idea.tags = tags;

    idea = await idea.save();
    await idea.populate('createdBy', 'name email profileImage');

    res.status(200).json({
      success: true,
      message: 'Idea updated successfully',
      idea,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Delete idea
// @route  DELETE /api/ideas/:id
// @access Private
exports.deleteIdea = async (req, res, next) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    // Check ownership
    if (idea.createdBy.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this idea' });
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

// @desc   Like an idea
// @route  PUT /api/ideas/like/:id
// @access Private
exports.likeIdea = async (req, res, next) => {
  try {
    let idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    // Check if already liked
    if (idea.likes.includes(req.userId)) {
      idea.likes = idea.likes.filter((id) => id.toString() !== req.userId);
    } else {
      idea.likes.push(req.userId);
    }

    await idea.save();
    await idea.populate('likes', 'name email');

    res.status(200).json({
      success: true,
      message: 'Like toggled successfully',
      likes: idea.likes,
      likeCount: idea.likes.length,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Add comment to idea
// @route  POST /api/ideas/comment/:id
// @access Private
exports.addComment = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: 'Please provide comment text' });
    }

    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    const comment = {
      user: req.userId,
      text,
      createdAt: new Date(),
    };

    idea.comments.push(comment);
    await idea.save();
    await idea.populate('comments.user', 'name email profileImage');

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      comments: idea.comments,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Request collaboration
// @route  POST /api/ideas/collaborate/:id
// @access Private
exports.requestCollaboration = async (req, res, next) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    // Check if already a collaborator
    if (idea.collaborators.includes(req.userId)) {
      return res.status(400).json({ success: false, message: 'Already a collaborator' });
    }

    // Check if request already exists
    const existingRequest = idea.collaborationRequests.find(
      (req) => req.userId.toString() === req.userId && req.status === 'pending'
    );

    if (existingRequest) {
      return res.status(400).json({ success: false, message: 'Collaboration request already sent' });
    }

    idea.collaborationRequests.push({
      userId: req.userId,
      status: 'pending',
    });

    await idea.save();
    await idea.populate('collaborationRequests.userId', 'name email');

    res.status(201).json({
      success: true,
      message: 'Collaboration request sent successfully',
      collaborationRequests: idea.collaborationRequests,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Respond to collaboration request
// @route  PUT /api/ideas/collaborate/respond/:ideaId/:requestId
// @access Private
exports.respondToCollaboration = async (req, res, next) => {
  try {
    const { status } = req.body; // 'accepted' or 'rejected'

    const idea = await Idea.findById(req.params.ideaId);

    if (!idea) {
      return res.status(404).json({ success: false, message: 'Idea not found' });
    }

    // Check ownership
    if (idea.createdBy.toString() !== req.userId) {
      return res.status(403).json({ success: false, message: 'Not authorized to respond' });
    }

    const request = idea.collaborationRequests.find(
      (req) => req._id.toString() === req.params.requestId
    );

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    request.status = status;

    if (status === 'accepted' && !idea.collaborators.includes(request.userId)) {
      idea.collaborators.push(request.userId);
    }

    await idea.save();
    await idea.populate('collaborators', 'name email');
    await idea.populate('collaborationRequests.userId', 'name email');

    res.status(200).json({
      success: true,
      message: `Collaboration request ${status} successfully`,
      collaborators: idea.collaborators,
      collaborationRequests: idea.collaborationRequests,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get user's ideas
// @route  GET /api/ideas/user/:userId
// @access Public
exports.getUserIdeas = async (req, res, next) => {
  try {
    const ideas = await Idea.find({ createdBy: req.params.userId })
      .populate('createdBy', 'name email profileImage')
      .populate('likes', 'name email')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: ideas.length,
      ideas,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
