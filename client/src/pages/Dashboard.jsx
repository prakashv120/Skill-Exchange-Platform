import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Welcome, {user?.name}!</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-indigo-500">
          <h2 className="text-xl font-bold mb-2">Your Profile stats</h2>
          <p className="text-gray-600">Skills Offered: {user?.skillsOffered?.length || 0}</p>
          <p className="text-gray-600">Skills Wanted: {user?.skillsWanted?.length || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-green-500">
          <h2 className="text-xl font-bold mb-2">Recent Activity</h2>
          <p className="text-gray-600">No recent activity. Update your profile to get started!</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
