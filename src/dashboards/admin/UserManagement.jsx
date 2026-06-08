import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { userService } from '../../services/userService';
import { AlertCircle, Trash2, Edit } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Student', isActive: true });
  const [isCreating, setIsCreating] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userService.deleteUser(id);
        fetchUsers(); // Refresh UI map
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  const handleSubmitUser = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      if (isEditMode) {
        await userService.updateUser(editingUserId, formData);
      } else {
        await userService.createUser(formData);
      }
      setIsModalOpen(false);
      setIsEditMode(false);
      setEditingUserId(null);
      setFormData({ name: '', email: '', password: '', role: 'Student', isActive: true });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save user');
    } finally {
      setIsCreating(false);
    }
  };

  const openEditModal = (user) => {
    setFormData({ name: user.name, email: user.email, password: '', role: user.role, isActive: user.isActive });
    setIsEditMode(true);
    setEditingUserId(user._id);
    setIsModalOpen(true);
  };
  
  const openCreateModal = () => {
    setFormData({ name: '', email: '', password: '', role: 'Student', isActive: true });
    setIsEditMode(false);
    setEditingUserId(null);
    setIsModalOpen(true);
  };

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Email', accessor: 'email' },
    { header: 'Role', accessor: 'role', render: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        row.role === 'Admin' ? 'bg-purple-100 text-purple-800' :
        row.role === 'Teacher' ? 'bg-blue-100 text-blue-800' :
        row.role === 'Parent' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'
      }`}>
        {row.role}
      </span>
    )},
    { header: 'Status', accessor: 'isActive', render: (row) => row.isActive ? 'Active' : 'Inactive' },
    { header: 'Actions', render: (row) => (
      <div className="flex gap-3">
        <button onClick={() => openEditModal(row)} className="text-indigo-600 hover:text-indigo-900"><Edit size={18} /></button>
        <button onClick={() => handleDelete(row._id)} className="text-red-600 hover:text-red-900"><Trash2 size={18} /></button>
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">User Management</h1>
        <button 
          onClick={openCreateModal}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          + Add User
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-[url('/BB10.jpg')] bg-cover bg-center bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-blue-700 mb-4">{isEditMode ? 'Edit User' : 'Add New User'}</h2>
            <form onSubmit={handleSubmitUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
              {!isEditMode && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <input type="password" required minLength={6} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="mt-1 block w-26 bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                    <option value="Student">Student</option>
                    <option value="Parent">Parent</option>
                    <option value="Teacher">Teacher</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                {isEditMode && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <select value={formData.isActive} onChange={e => setFormData({...formData, isActive: e.target.value === 'true'})} className="mt-1 block w-full bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                      <option value="true">Active</option>
                      <option value="false">Inactive</option>
                    </select>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">Cancel</button>
                <button type="submit" disabled={isCreating} className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-75">{isCreating ? 'Saving...' : 'Save User'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 p-4 flex gap-3 rounded-lg border border-red-100 text-red-700">
          <AlertCircle size={20} /> <p>{error}</p>
        </div>
      )}

      <DataTable columns={columns} data={users} isLoading={loading} />
    </div>
  );
};

export default UserManagement;
