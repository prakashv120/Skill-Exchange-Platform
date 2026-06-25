import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, BookOpen, User, Home, Search } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-indigo-600 font-bold text-xl">
            <BookOpen />
            <span>SkillExchange</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 flex items-center">
                  <Home className="w-4 h-4 mr-1" /> Dashboard
                </Link>
                <Link to="/browse" className="text-gray-600 hover:text-indigo-600 flex items-center">
                  <Search className="w-4 h-4 mr-1" /> Browse
                </Link>
                <Link to="/profile" className="text-gray-600 hover:text-indigo-600 flex items-center">
                  <User className="w-4 h-4 mr-1" /> Profile
                </Link>
                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 flex items-center">
                  <LogOut className="w-4 h-4 mr-1" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-indigo-600">Login</Link>
                <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
