import React from 'react';

const Toast = ({ message, type, onClose }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';

  return (
    <div className={`${bgColor} text-white px-4 py-2 rounded shadow-lg`}>
      {message}
    </div>
  );
};

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
};

const IdeaCard = ({ idea, onLike, onViewDetails, currentUserId }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 mb-4">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-bold text-gray-800">{idea.title}</h3>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-semibold">
          {idea.domain}
        </span>
      </div>

      <p className="text-gray-700 mb-3 line-clamp-2">{idea.description}</p>

      {idea.tags && idea.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {idea.tags.map((tag, idx) => (
            <span key={idx} className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-sm">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
        <span>By {idea.createdBy?.name}</span>
        <span>{new Date(idea.createdAt).toLocaleDateString()}</span>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <button
            onClick={() => onLike(idea._id)}
            className="text-red-500 hover:text-red-600 font-semibold"
          >
            ❤️ {idea.likes?.length || 0}
          </button>
          <button className="text-blue-500 hover:text-blue-600 font-semibold">
            💬 {idea.comments?.length || 0}
          </button>
          <button className="text-green-500 hover:text-green-600 font-semibold">
            👥 {idea.collaborators?.length || 0}
          </button>
        </div>
        <button
          onClick={() => onViewDetails(idea._id)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

const ProtectedRoute = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <div>Please login to access this page</div>;
};

export { Loading, IdeaCard, ProtectedRoute, Toast };
