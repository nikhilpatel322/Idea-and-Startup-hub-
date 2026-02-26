import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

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

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowMenu(false);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="logo font-bold text-2xl cursor-pointer" onClick={() => navigate('/')}>
          💡 Startup Hub
        </div>

        <div className="hidden md:flex items-center space-x-6">
          {isAuthenticated ? (
            <>
              <a href="/" className="hover:text-gray-200">
                Home
              </a>
              <a href="/dashboard" className="hover:text-gray-200">
                Dashboard
              </a>
              <a href="/create-idea" className="hover:text-gray-200">
                Create Idea
              </a>
              {user?.role === 'admin' && (
                <a href="/admin" className="hover:text-gray-200 font-semibold">
                  Admin Panel
                </a>
              )}
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="flex items-center space-x-2 hover:text-gray-200"
                >
                  <span>{user?.name}</span>
                </button>
                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow-lg">
                    <a href="/profile" className="block px-4 py-2 hover:bg-gray-100">
                      Profile
                    </a>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <a href="/login" className="hover:text-gray-200">
                Login
              </a>
              <a href="/register" className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100">
                Register
              </a>
            </>
          )}
        </div>

        <div className="md:hidden">
          <button onClick={() => setShowMenu(!showMenu)} className="text-2xl">
            ☰
          </button>
        </div>
      </div>

      {showMenu && (
        <div className="md:hidden bg-blue-700 px-4 py-2">
          <a href="/" className="block py-2">
            Home
          </a>
          {isAuthenticated ? (
            <>
              <a href="/dashboard" className="block py-2">
                Dashboard
              </a>
              <a href="/create-idea" className="block py-2">
                Create Idea
              </a>
              {user?.role === 'admin' && (
                <a href="/admin" className="block py-2">
                  Admin Panel
                </a>
              )}
              <a href="/profile" className="block py-2">
                Profile
              </a>
              <button onClick={handleLogout} className="block w-full text-left py-2">
                Logout
              </button>
            </>
          ) : (
            <>
              <a href="/login" className="block py-2">
                Login
              </a>
              <a href="/register" className="block py-2">
                Register
              </a>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export { Navbar, Toast };
