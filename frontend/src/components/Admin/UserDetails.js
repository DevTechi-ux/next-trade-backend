import React, { useState, useEffect } from 'react';
import { FaSearch, FaPlus, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../lib/api';
import CreateUserModal from './CreateUserModal';

const UserDetails = ({ onUserSelect, selectedUser }) => {
  const { user, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10); // Display 10 users per page
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);


  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await api.get(`/admin/users?page=${currentPage}&limit=${usersPerPage}`);
        setUsers(data.users);
        setTotalPages(data.totalPages);
        setTotalUsers(data.totalUsers);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      }
    };
    fetchUsers();
  }, [currentPage, usersPerPage]);

  const handleUserCreated = (newUser) => {
    // Re-fetch users to ensure correct pagination and total count
    // Or, if API returns full paginated response, update states accordingly
    const fetchUsers = async () => {
      try {
        const { data } = await api.get(`/admin/users?page=${currentPage}&limit=${usersPerPage}`);
        setUsers(data.users);
        setTotalPages(data.totalPages);
        setTotalUsers(data.totalUsers);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      }
    };
    fetchUsers();
    setCreateModalOpen(false); // Close modal after creation
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prevPage => prevPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prevPage => prevPage + 1);
    }
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.id.toString().toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatUserType = (type) => {
    if (!type) return 'User';
    return type
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };
  
  const handleLogout = () => {
    logout();
    // The AuthContext should handle redirection logic.
    // If not, you can navigate here using useNavigate() from react-router-dom
  }

  return (
    <div className="flex-1 bg-gray-900 text-white p-4 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        {/* User Profile Card */}
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-lg font-bold text-white">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="font-medium">{user?.name || 'User'}</h3>
                <p className="text-sm text-blue-400">{formatUserType(user?.role)}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="text-gray-400 hover:text-white p-2"
              title="Sign Out"
            >
              <FaSignOutAlt className="h-5 w-5" />
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div className="bg-gray-750 rounded p-2">
              <div className="text-gray-400">ID</div>
              <div className="font-medium">{user?.id || 'N/A'}</div>
            </div>
            <div className="bg-gray-750 rounded p-2">
              <div className="text-gray-400">Status</div>
              <div className="flex items-center justify-center space-x-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Active</span>
              </div>
            </div>
            <div className="bg-gray-750 rounded p-2">
              <div className="text-gray-400">Since</div>
              <div>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'N/A'}</div>
            </div>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative mb-6 flex items-center gap-2">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="bg-gray-800 text-white pl-10 pr-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search by name or ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')} 
              className="text-gray-400 hover:text-white"
              title="Clear search"
            >
              &times;
            </button>
          )}
        </div>

        {/* User List */}
        <div className="space-y-4 mb-6">
          {/* Create New User Card */}
          <div 
            onClick={() => setCreateModalOpen(true)}
            className="bg-gray-800 p-4 rounded-lg flex justify-between items-center hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <div>
              <h3 className="font-medium">Create New User</h3>
              <p className="text-sm text-gray-400">Add a new user to the system</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full">
              <FaPlus />
            </button>
          </div>

          {/* User Cards */}
          {users.length === 0 && !searchTerm ? ( // No users at all, and no search performed
            <div className="text-center text-gray-500 py-4">
              No users exist in the system.
            </div>
          ) : filteredUsers.length > 0 ? (
            filteredUsers.map((u) => (
              <div 
                key={u.id} 
                className={`bg-gray-800 p-4 rounded-lg flex justify-between items-center hover:bg-gray-700 transition-colors cursor-pointer ${selectedUser?.id === u.id ? 'bg-gray-700' : ''}`}
                onClick={() => onUserSelect(u)}
              >
                <div>
                  <h3 className="font-medium">{u.name}</h3>
                  <p className="text-sm text-gray-400">{u.id} {formatUserType(u.role)}</p>
                </div>
                <span className="px-3 py-1 bg-gray-700 text-xs rounded-full">
                  {formatUserType(u.role)}
                </span>
              </div>
            ))
          ) : ( // Users exist, but search returned no results
            <div className="text-center text-gray-500 py-4">
              No users match your search.
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalUsers > usersPerPage && (
          <div className="flex justify-between items-center text-sm text-gray-400 mt-4">
            <span>Page {currentPage} of {totalPages} ({totalUsers} total users)</span>
            <div className="space-x-2">
              <button 
                onClick={handlePrevPage}
                className="px-4 py-2 bg-gray-800 rounded-md hover:bg-gray-700 disabled:opacity-50"
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <button 
                onClick={handleNextPage}
                className="px-4 py-2 bg-gray-800 rounded-md hover:bg-gray-700 disabled:opacity-50"
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
      {isCreateModalOpen && (
        <CreateUserModal 
          onClose={() => setCreateModalOpen(false)}
          onUserCreated={handleUserCreated}
        />
      )}
    </div>
  );
};

export default UserDetails;