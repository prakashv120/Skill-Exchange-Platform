import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState('');
  const [skillsOfferedInput, setSkillsOfferedInput] = useState('');
  const [skillsWantedInput, setSkillsWantedInput] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch detailed profile
    const fetchProfile = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` }
        };
        const { data } = await axios.get('/api/users/profile', config);
        setBio(data.bio || '');
        setSkillsOfferedInput(data.skillsOffered?.join(', ') || '');
        setSkillsWantedInput(data.skillsWanted?.join(', ') || '');
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchProfile();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const skillsOffered = skillsOfferedInput.split(',').map(s => s.trim()).filter(s => s);
      const skillsWanted = skillsWantedInput.split(',').map(s => s.trim()).filter(s => s);

      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        }
      };

      const { data } = await axios.put('/api/users/profile', {
        name, bio, skillsOffered, skillsWanted
      }, config);

      setUser({ ...user, name: data.name });
      localStorage.setItem('userInfo', JSON.stringify({ ...user, name: data.name }));
      setMessage('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Edit Profile</h1>
      
      {message && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">{message}</div>}
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-bold">Name</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-bold">Bio</label>
          <textarea 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 h-24"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell others about yourself..."
          ></textarea>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-bold">Skills Offered (comma separated)</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={skillsOfferedInput}
            onChange={(e) => setSkillsOfferedInput(e.target.value)}
            placeholder="e.g. React, Python, Guitar"
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2 font-bold">Skills Wanted (comma separated)</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={skillsWantedInput}
            onChange={(e) => setSkillsWantedInput(e.target.value)}
            placeholder="e.g. Spanish, UI Design"
          />
        </div>
        <button 
          type="submit" 
          className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded hover:bg-indigo-700 transition"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default Profile;
