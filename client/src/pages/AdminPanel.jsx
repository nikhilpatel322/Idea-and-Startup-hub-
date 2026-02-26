import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/api';
import { Loading, Toast } from '../components/Common';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
  const { user, isAuthenticated } = useAuth();
  const [ideas, setIdeas] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchIdeas();
    fetchStats();
  }, [isAuthenticated, statusFilter, page]);

  const fetchIdeas = async () => {
    try {
      const response = await adminService.getAllIdeas(page, 10, statusFilter, '');
      setIdeas(response.data.ideas);
    } catch (error) {
      setToast({ message: 'Failed to fetch ideas', type: 'error' });
    }
  };

  const fetchStats = async () => {
    try {
      const response = await adminService.getDashboardStats();
      setStats(response.data.stats);
    } catch (error) {
      setToast({ message: 'Failed to fetch stats', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (ideaId) => {
    try {
      await adminService.approveIdea(ideaId);
      setToast({ message: 'Idea approved successfully', type: 'success' });
      fetchIdeas();
      fetchStats();
    } catch (error) {
      setToast({ message: 'Failed to approve idea', type: 'error' });
    }
  };

  const handleReject = async (ideaId) => {
    try {
      await adminService.rejectIdea(ideaId);
      setToast({ message: 'Idea rejected successfully', type: 'success' });
      fetchIdeas();
      fetchStats();
    } catch (error) {
      setToast({ message: 'Failed to reject idea', type: 'error' });
    }
  };

  const handleDelete = async (ideaId) => {
    if (window.confirm('Are you sure you want to delete this idea?')) {
      try {
        await adminService.deleteIdea(ideaId);
        setToast({ message: 'Idea deleted successfully', type: 'success' });
        fetchIdeas();
        fetchStats();
      } catch (error) {
        setToast({ message: 'Failed to delete idea', type: 'error' });
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-100 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.totalIdeas}</div>
          <div className="text-gray-700">Total Ideas</div>
        </div>
        <div className="bg-green-100 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-600">{stats.approvedIdeas}</div>
          <div className="text-gray-700">Approved</div>
        </div>
        <div className="bg-yellow-100 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-yellow-600">{stats.pendingIdeas}</div>
          <div className="text-gray-700">Pending</div>
        </div>
        <div className="bg-red-100 rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-red-600">{stats.rejectedIdeas}</div>
          <div className="text-gray-700">Rejected</div>
        </div>
      </div>

      {/* Filter */}
      <div className="mb-6">
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="">All Ideas</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Ideas Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-6 py-3 text-left font-bold">Title</th>
              <th className="px-6 py-3 text-left font-bold">Author</th>
              <th className="px-6 py-3 text-left font-bold">Domain</th>
              <th className="px-6 py-3 text-left font-bold">Status</th>
              <th className="px-6 py-3 text-left font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {ideas.map((idea) => (
              <tr key={idea._id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-3">{idea.title}</td>
                <td className="px-6 py-3">{idea.createdBy?.name}</td>
                <td className="px-6 py-3">{idea.domain}</td>
                <td className="px-6 py-3">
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
                </td>
                <td className="px-6 py-3">
                  <div className="flex gap-2">
                    {idea.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => handleApprove(idea._id)}
                          className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleReject(idea._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDelete(idea._id)}
                      className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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

export default AdminPanel;
