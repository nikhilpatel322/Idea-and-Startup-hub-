import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ideaService } from '../services/api';
import { Loading, Toast } from '../components/Common';

const IdeaDetails = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [idea, setIdea] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchIdea();
  }, [id]);

  const fetchIdea = async () => {
    try {
      const response = await ideaService.getIdeaById(id);
      setIdea(response.data.idea);
    } catch (error) {
      setToast({ message: 'Failed to fetch idea', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await ideaService.likeIdea(id);
      fetchIdea();
      setToast({ message: 'Like toggled successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to like idea', type: 'error' });
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await ideaService.addComment(id, comment);
      setComment('');
      fetchIdea();
      setToast({ message: 'Comment added successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to add comment', type: 'error' });
    }
  };

  const handleCollaborate = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await ideaService.requestCollaboration(id);
      setToast({ message: 'Collaboration request sent', type: 'success' });
      fetchIdea();
    } catch (error) {
      setToast({ message: error.response?.data?.message || 'Failed to send request', type: 'error' });
    }
  };

  if (loading) return <Loading />;

  if (!idea) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>Idea not found</p>
      </div>
    );
  }

  const isOwner = user?.id === idea.createdBy?._id;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">{idea.title}</h1>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-semibold">
              {idea.domain}
            </span>
          </div>
          <span
            className={`px-3 py-1 rounded text-sm font-semibold ${
              idea.status === 'Approved'
                ? 'bg-green-100 text-green-800'
                : idea.status === 'Pending'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {idea.status}
          </span>
        </div>

        <div className="mb-6 text-gray-600">
          <p>
            Posted by <strong>{idea.createdBy?.name}</strong> on{' '}
            {new Date(idea.createdAt).toLocaleDateString()}
          </p>
        </div>

        <p className="text-gray-700 text-lg mb-6">{idea.description}</p>

        {idea.tags && idea.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {idea.tags.map((tag, idx) => (
              <span key={idx} className="bg-gray-200 text-gray-700 px-3 py-1 rounded">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-4 mb-6 flex-wrap">
          <button
            onClick={handleLike}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            ❤️ Like ({idea.likes?.length || 0})
          </button>
          <button
            onClick={handleCollaborate}
            disabled={isOwner}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
          >
            👥 Collaborate
          </button>
          {isOwner && (
            <button
              onClick={() => navigate(`/edit-idea/${id}`)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              ✏️ Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 p-4 bg-gray-100 rounded">
          <div className="text-center">
            <div className="text-2xl font-bold">{idea.likes?.length || 0}</div>
            <div className="text-gray-600">Likes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{idea.collaborators?.length || 0}</div>
            <div className="text-gray-600">Collaborators</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{idea.comments?.length || 0}</div>
            <div className="text-gray-600">Comments</div>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">Comments</h2>

        {isAuthenticated && (
          <form onSubmit={handleAddComment} className="mb-6">
            <div className="flex gap-4">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
                rows="3"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Add a comment..."
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 self-end"
              >
                Post
              </button>
            </div>
          </form>
        )}

        <div className="space-y-4">
          {idea.comments && idea.comments.length > 0 ? (
            idea.comments.map((comment, idx) => (
              <div key={idx} className="border rounded-lg p-4">
                <div className="font-bold text-gray-800">{comment.user?.name}</div>
                <p className="text-gray-700 mt-2">{comment.text}</p>
                <small className="text-gray-500">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </small>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No comments yet. Be the first to comment!</p>
          )}
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-4 right-4">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}
    </div>
  );
};

export default IdeaDetails;
