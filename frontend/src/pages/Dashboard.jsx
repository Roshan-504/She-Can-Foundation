import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LogOut, Share2, Award, DollarSign, User, BarChart2, ArrowLeft, Trophy, Medal } from 'lucide-react';
import useAuthStore from '../stores/authStore';
import axiosInstance from '../services/axiosInstance';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [topPerformers, setTopPerformers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopPerformers = async () => {
      try {
        const { data } = await axiosInstance.get('/api/users/top-performers');
        setTopPerformers(data);
      } catch (error) {
        toast.error('Failed to load top performers');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTopPerformers();
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    toast.success('Referral code copied to clipboard!');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar/>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <section className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-red-600">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-black">Welcome, {user.name}!</h2>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Referral Code Card */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-black">Your Referral Code</h3>
              <button 
                onClick={copyReferralCode}
                className="text-red-600 hover:text-red-700"
                title="Copy to clipboard"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-2xl font-mono font-bold text-red-600">{user.referralCode}</p>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              Share this code to invite others and earn rewards!
            </p>
          </div>

          {/* Donations Card */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-black">Donations Raised</h3>
              <DollarSign className="w-5 h-5 text-red-600" />
            </div>
            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-2xl font-bold text-black">${user.donationsRaised?.toLocaleString()}</p>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              Your incredible impact on our cause
            </p>
          </div>

          {/* Rewards Card */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-black">Your Rewards</h3>
              <Award className="w-5 h-5 text-red-600" />
            </div>
            <div className="bg-gray-50 p-4 rounded-md min-h-[72px]">
              {user.rewards.length > 0 ? (
                <ul className="space-y-2">
                  {user.rewards.map((reward, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                      <span className="text-black">{reward}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No rewards yet. Keep contributing!</p>
              )}
            </div>
            <p className="mt-3 text-sm text-gray-600">
              Earn more by reaching donation milestones
            </p>
          </div>
        </section>

        {/* Progress Section */}
        <section className="mb-8">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-black mb-4">Your Progress</h3>
            
            {/* Progress Bars */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-black">Bronze Level ($1000)</span>
                  <span className="text-sm text-gray-600">
                    {Math.min(100, (user.donationsRaised / 1000) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-red-600 h-2.5 rounded-full" 
                    style={{ width: `${Math.min(100, (user.donationsRaised / 1000) * 100)}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-black">Silver Level ($2500)</span>
                  <span className="text-sm text-gray-600">
                    {Math.min(100, (user.donationsRaised / 2500) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-red-600 h-2.5 rounded-full" 
                    style={{ width: `${Math.min(100, (user.donationsRaised / 2500) * 100)}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-black">Gold Level ($5000)</span>
                  <span className="text-sm text-gray-600">
                    {Math.min(100, (user.donationsRaised / 5000) * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-red-600 h-2.5 rounded-full" 
                    style={{ width: `${Math.min(100, (user.donationsRaised / 5000) * 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Top Performers Section */}
        <section className="mb-8">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-black">Top Performers</h3>
              <BarChart2 className="w-5 h-5 text-red-600" />
            </div>
            
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-red-600"></div>
              </div>
            ) : (
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white 
                        ${index === 0 ? 'bg-yellow-500' : 
                          index === 1 ? 'bg-gray-400' : 
                          index === 2 ? 'bg-amber-700' : 'bg-gray-200'}`}>
                        {index === 0 ? <Trophy className="w-4 h-4" /> : 
                         index === 1 ? <Medal className="w-4 h-4" /> : 
                         index === 2 ? <Medal className="w-4 h-4" /> : 
                         <span className="text-sm">{index + 1}</span>}
                      </div>
                      <span className="font-medium text-black">{performer.name}</span>
                    </div>
                    <span className="font-semibold text-red-600">${performer.donationsRaised.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}
            
            <button
              onClick={() => navigate('/leaderboard')}
              className="mt-4 w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors text-sm font-medium"
            >
              View Full Leaderboard
            </button>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} She Can Foundation. All rights reserved.</p>
          <p className="mt-2 text-sm text-gray-400">
            Empowering women through education and opportunity
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;