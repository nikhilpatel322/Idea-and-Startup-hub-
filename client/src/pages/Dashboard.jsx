import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ideaService } from '../services/api';
import { IdeaCard, Loading, Toast } from '../components/Common';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [ideas, setIdeas] = useState([]);
  const [stats, setStats] = useState({
    totalIdeas: 0,
    totalLikes: 0,
    totalCollaborators: 0,
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (user?.id) {
      fetchUserIdeas();
    }
  }, [isAuthenticated, user?.id]);

  const fetchUserIdeas = async () => {
    setLoading(true);
    try {
      const response = await ideaService.getUserIdeas(user?.id);
      setIdeas(response.data.ideas);

      // Calculate stats
      let totalLikes = 0;
      let totalCollaborators = 0;

      response.data.ideas.forEach((idea) => {
        totalLikes += idea.likes?.length || 0;
        totalCollaborators += idea.collaborators?.length || 0;
      });

      setStats({
        totalIdeas: response.data.ideas.length,
        totalLikes,
        totalCollaborators,
      });
    } catch (error) {
      setToast({ message: 'Failed to fetch ideas', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (ideaId) => {
    navigate(`/edit-idea/${ideaId}`);
  };

  const handleDelete = async (ideaId) => {
    if (window.confirm('Are you sure you want to delete this idea?')) {
      try {
        await ideaService.deleteIdea(ideaId);
        setToast({ message: 'Idea deleted successfully', type: 'success' });
        fetchUserIdeas();
      } catch (error) {
        setToast({ message: 'Failed to delete idea', type: 'error' });
      }
    }
  };

  if (loading && ideas.length === 0) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-100 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.totalIdeas}</div>
          <div className="text-gray-700">Ideas Posted</div>
        </div>
        <div className="bg-green-100 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-600">{stats.totalLikes}</div>
          <div className="text-gray-700">Total Likes</div>
        </div>
        <div className="bg-purple-100 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-purple-600">{stats.totalCollaborators}</div>
          <div className="text-gray-700">Collaborators</div>
        </div>
      </div>

      <div className="mb-6">
        <button
          onClick={() => navigate('/create-idea')}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          ➕ Post New Idea
        </button>
      </div>

      {ideas.length > 0 ? (
        <div>
          <h2 className="text-2xl font-bold mb-4">My Ideas</h2>
          {ideas.map((idea) => (
            <div key={idea._id} className="bg-white rounded-lg shadow-md p-6 mb-4">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800">{idea.title}</h3>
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

              <p className="text-gray-700 mb-3 line-clamp-2">{idea.description}</p>

              <div className="flex justify-between items-center mb-4">
                <div className="flex space-x-4 text-sm text-gray-600">
                  <span>❤️ {idea.likes?.length || 0}</span>
                  <span>💬 {idea.comments?.length || 0}</span>
                  <span>👥 {idea.collaborators?.length || 0}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => navigate(`/idea/${idea._id}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View
                </button>
                <button
                  onClick={() => handleEdit(idea._id)}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(idea._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-600 py-8">
          <p>You haven't posted any ideas yet. Start by creating one!</p>
        </div>
      )}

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

export default Dashboard;
