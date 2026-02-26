import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/api';
import { Toast } from '../components/Common';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, getMe, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [isAuthenticated]);

  const fetchProfile = async () => {
    try {
      const userData = await getMe();
      if (userData) {
        setFormData({
          name: userData.name,
          email: userData.email,
        });
      }
    } catch (error) {
      setToast({ message: 'Failed to fetch profile', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await userService.updateProfile(formData.name, formData.email);
      setToast({ message: 'Profile updated successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to update profile', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleUploadImage = async (e) => {
    e.preventDefault();
    if (!file) {
      setToast({ message: 'Please select a file', type: 'error' });
      return;
    }

    try {
      await userService.uploadProfileImage(file);
      setToast({ message: 'Profile image updated successfully', type: 'success' });
      setFile(null);
      fetchProfile();
    } catch (error) {
      setToast({ message: 'Failed to upload image', type: 'error' });
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold mb-6">My Profile</h2>

        <div className="mb-8">
          <div className="flex items-center space-x-6">
            {user?.profileImage ? (
              <img
                src={`http://localhost:5000/uploads/${user.profileImage}`}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-2xl">
                👤
              </div>
            )}
            <div>
              <h3 className="text-xl font-bold">{user?.name}</h3>
              <p className="text-gray-600">{user?.email}</p>
              <span className="inline-block mt-2 bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm font-semibold">
                {user?.role}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleUploadImage} className="mb-8 pb-8 border-b">
          <h3 className="text-xl font-bold mb-4">Update Profile Image</h3>
          <div className="flex gap-4">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Upload
            </button>
          </div>
        </form>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-bold mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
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

export default Profile;
