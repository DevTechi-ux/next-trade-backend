import React, { useState, useEffect } from "react";
import api from "../../lib/api";
import CreateUserModal from "../../components/Admin/CreateUserModal";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalUsers: 0,
  });

  const fetchUsers = async (page = 1) => {
    try {
      const { data } = await api.get(`/admin/users?page=${page}`);
      setUsers(Array.isArray(data.users) ? data.users : []);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages,
        totalUsers: data.totalUsers,
      });
    } catch (error) {
      console.error("Failed to fetch users", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = () => {
    setCreateModalOpen(true);
  };
  
  const handleUserCreated = (newUser) => {
    setUsers(prevUsers => [newUser, ...prevUsers]);
    setPagination(prev => ({ ...prev, totalUsers: prev.totalUsers + 1 }));
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= pagination.totalPages) {
      fetchUsers(newPage);
    }
  };

  const filteredUsers = users.filter(user => 
    (user.name?.toLowerCase() || '').includes(search.toLowerCase()) ||
    (user.email?.toLowerCase() || '').includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">

      <div className="flex justify-between items-center mb-6">
        <div>
        <h1 className="text-2xl font-bold">User Management</h1>
        <p>View and manage all user accounts and their details</p>
        </div>
        
        <button 
          onClick={handleCreateUser}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Create New User
        </button>
      </div>

      {/* ----------- Top Stats ----------- */}
      <div className="flex gap-6 mb-6">
        <div className="bg-gray-800 p-4 rounded-lg w-40 text-center shadow">
            <p className="text-lg">Total Users</p>
            <p className="text-3xl font-bold mt-1">{pagination.totalUsers}</p>
        </div>
      </div>

      {/* ----------- Search Bar ----------- */}
      <input
        type="text"
        className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 mb-4"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* -----------Table ----------- */}
      <div className="overflow-x-auto w-full">
        <table className="min-w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800 text-gray-300">
              {["UserID", "Name", "Email", "Role", "Balance", "Created On", "Actions"].map((h, i) => (
                <th key={i} className="p-3 whitespace-nowrap border-b border-gray-700">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id} className="border-b border-gray-700">
                <td className="p-3">{user.id}</td>
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">{user.role}</td>
                <td className="p-3">{user.balance}</td>
                <td className="p-3 whitespace-nowrap">{new Date(user.createdAt).toLocaleString()}</td>
                <td className="p-3">
                  <button className="px-4 py-2 bg-blue-600 rounded">Update</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ----------- Pagination ----------- */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => handlePageChange(pagination.currentPage - 1)}
          disabled={pagination.currentPage === 1}
          className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="text-gray-300">
          Page {pagination.currentPage} of {pagination.totalPages}
        </span>
        <button
          onClick={() => handlePageChange(pagination.currentPage + 1)}
          disabled={pagination.currentPage === pagination.totalPages}
          className="px-4 py-2 bg-gray-700 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
      
      {isCreateModalOpen && (
        <CreateUserModal 
          onClose={() => setCreateModalOpen(false)} 
          onUserCreated={handleUserCreated}
        />
      )}
    </div>
  );
}
