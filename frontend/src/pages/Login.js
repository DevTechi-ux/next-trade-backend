import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const [email, setEmail] = useState(''); // Default to sample user for demo
  const [password, setPassword] = useState(''); // Default to sample password for demo
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const result = await login(email, password);
    if (result.success) {
      toast.success('Login successful!');
      if (result.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/user');
      }
    } else {
      toast.error(result.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-b from-blue-900 to-blue-800 text-white p-12 w-1/2">
        <div>
          <h1 className="text-4xl font-bold mb-2">EASY GROW</h1>
          <p className="text-blue-200">Your gateway to smart trading</p>
        </div>
        
        <div className="space-y-6">
         <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-700 p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Lowest Brokerage</h3>
              <p className="text-blue-200">Competitive rates for all traders</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-blue-700 p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold">24/7 Deposit & Withdrawal</h3>
              <p className="text-blue-200">Access your funds anytime</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-blue-700 p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Up to 500X Margin</h3>
              <p className="text-blue-200">Maximize your trading potential</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-blue-700 p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold">10+ Tradable Segments</h3>
              <p className="text-blue-200">Diversify your portfolio</p>
            </div>
          </div>
        </div>
        </div>
        
        <div className="text-sm text-blue-300">
          <p>© 2023 Easy Grow. All rights reserved.</p>
        </div>
      </div>
      
      {/* Right Side - Login Form */}
      <div className="flex-1 bg-gray-100 flex flex-col justify-center p-8 lg:p-16">
        <div className="max-w-md w-full mx-auto">
          <div className="text-center mb-8 lg:hidden">
            <h1 className="text-3xl font-bold text-blue-900">EASY GROW</h1>
            <p className="text-gray-600">Your gateway to smart trading</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Login to your account</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  User ID (Email)
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:bg-blue-400"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
              
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link 
                    to="/signup" 
                    className="text-blue-600 font-medium hover:underline focus:outline-none"
                  >
                    Open Your Account
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
