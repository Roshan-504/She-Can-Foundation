import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Trophy, Medal, Award, DollarSign } from 'lucide-react';
import axiosInstance from '../services/axiosInstance';
import Navbar from '../components/Navbar';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data } = await axiosInstance.get('/api/users/leaderboard');
        setLeaderboard(data);
      } catch (error) {
        toast.error('Failed to load leaderboard');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  const getMedalIcon = (index) => {
    switch(index) {
      case 0: return <Trophy className="w-4 h-4" />;
      case 1: return <Medal className="w-4 h-4" />;
      case 2: return <Medal className="w-4 h-4" />;
      default: return <span className="text-black">{index + 1}</span>;
    }
  };

  const getMedalColor = (index) => {
    switch(index) {
      case 0: return 'bg-yellow-500';
      case 1: return 'bg-gray-400';
      case 2: return 'bg-amber-700';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar */}
      <Navbar/>

      {/* Main Content - flex-grow will make this take up all available space */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className='text-2xl text-center pb-2 font-bold '>Leaderboard</h1>
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-gray-100 p-4 font-semibold text-black border-b border-gray-200">
            <div className="col-span-1">Rank</div>
            <div className="col-span-6">Name</div>
            <div className="col-span-3 flex items-center">
              <DollarSign className="w-4 h-4 mr-1" /> Raised
            </div>
            <div className="col-span-2 flex items-center">
              <Award className="w-4 h-4 mr-1" /> Rewards
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-red-600"></div>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {leaderboard.map((user, index) => (
                <div key={user._id} className="grid grid-cols-12 p-4 hover:bg-gray-50 transition-colors">
                  <div className="col-span-1 flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${getMedalColor(index)}`}>
                      {getMedalIcon(index)}
                    </div>
                  </div>
                  <div className="col-span-6 flex items-center font-medium text-black">
                    {user.name}
                  </div>
                  <div className="col-span-3 flex items-center text-red-600 font-semibold">
                    ${user.donationsRaised.toLocaleString()}
                  </div>
                  <div className="col-span-2">
                    {user.rewards.length > 0 ? (
                      <span className="inline-block bg-gray-100 rounded-full px-3 py-1 text-xs font-medium">
                        {user.rewards.length} earned
                      </span>
                    ) : (
                      <span className="text-gray-400 text-sm">-</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Rankings are updated in real-time based on donations raised
          </p>
        </div>
      </main>

      {/* Footer - will always stay at the bottom */}
      <footer className="bg-black text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} She Can Foundation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Leaderboard;