import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Search } from 'lucide-react';

const Browse = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` }
        };
        const { data } = await axios.get('/api/users', config);
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    if (user) fetchUsers();
  }, [user]);

  const filteredUsers = users.filter((u) => 
    u.skillsOffered?.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Browse Users</h1>
      
      <div className="mb-8 relative">
        <input 
          type="text" 
          placeholder="Search by name or skill offered..." 
          className="w-full md:w-1/2 pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((u) => (
          <div key={u._id} className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">{u.name}</h2>
            <p className="text-gray-600 mb-4 line-clamp-2">{u.bio || 'No bio provided.'}</p>
            
            <div className="mb-3">
              <strong className="block text-sm text-gray-500 uppercase tracking-wide">Offers:</strong>
              <div className="flex flex-wrap gap-1 mt-1">
                {u.skillsOffered?.length > 0 ? (
                  u.skillsOffered.map((skill, index) => (
                    <span key={index} className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-400">None listed</span>
                )}
              </div>
            </div>

            <div>
              <strong className="block text-sm text-gray-500 uppercase tracking-wide">Wants:</strong>
              <div className="flex flex-wrap gap-1 mt-1">
                {u.skillsWanted?.length > 0 ? (
                  u.skillsWanted.map((skill, index) => (
                    <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-400">None listed</span>
                )}
              </div>
            </div>
          </div>
        ))}
        {filteredUsers.length === 0 && (
          <p className="text-gray-500 col-span-full">No users found matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default Browse;
