import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ideaService } from '../services/api';
import { IdeaCard, Loading, Toast } from '../components/Common';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [domain, setDomain] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [toast, setToast] = useState(null);
  const { isAuthenticated, user, api } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchIdeas();
  }, [domain, search, page]);

  const fetchIdeas = async () => {
    setLoading(true);
    try {
      const response = await ideaService.getIdeas(domain, search, page, 10, '-createdAt');
      setIdeas(response.data.ideas);
      setTotalPages(response.data.pages);
    } catch (error) {
      setToast({ message: 'Failed to fetch ideas', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (ideaId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await ideaService.likeIdea(ideaId);
      fetchIdeas();
      setToast({ message: 'Like toggled successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to like idea', type: 'error' });
    }
  };

  const handleViewDetails = (ideaId) => {
    navigate(`/idea/${ideaId}`);
  };

  if (loading && ideas.length === 0) return <Loading />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-8 mb-8">
        <h1 className="text-4xl font-bold mb-2">Student Ideas & Startup Hub</h1>
        <p className="text-xl">Discover, collaborate, and nurture innovation</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search ideas..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        <select
          value={domain}
          onChange={(e) => {
            setDomain(e.target.value);
            setPage(1);
          }}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="">All Domains</option>
          <option value="Tech">Tech</option>
          <option value="Health">Health</option>
          <option value="Finance">Finance</option>
          <option value="Education">Education</option>
          <option value="Agriculture">Agriculture</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {ideas.length > 0 ? (
        <>
          <div className="mb-8">
            {ideas.map((idea) => (
              <IdeaCard
                key={idea._id}
                idea={idea}
                onLike={handleLike}
                onViewDetails={handleViewDetails}
                currentUserId={user?.id}
              />
            ))}
          </div>

          <div className="flex justify-center gap-2 mb-8">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-4 py-2">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <div className="text-center text-gray-600 py-8">
          <p>No ideas found. Be the first to post one!</p>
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

export default Home;
