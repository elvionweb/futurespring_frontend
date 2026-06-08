import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { teacherService } from '../../services/teacherService';
import { userService } from '../../services/userService';
import StatCard from '../../components/dashboard/StatCard';
import { DollarSign, Plus, Edit2, Trash2 } from 'lucide-react';

const Payroll = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({ 
    name: '', email: '', password: '', subjects: '', qualification: '', experience: '', salary: '' 
  });

  const fetchTeachers = async () => {
    try {
      const data = await teacherService.getAllTeachers();
      setTeachers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const openAddModal = () => {
    setEditingTeacher(null);
    setFormData({ name: '', email: '', password: '', subjects: '', qualification: '', experience: '', salary: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (teacher) => {
    setEditingTeacher(teacher);
    setFormData({ 
      name: teacher.userId?.name || '', 
      email: teacher.userId?.email || '', 
      password: '', // Leave blank when editing 
      subjects: teacher.subjects?.join(', ') || '', 
      qualification: teacher.qualification || '',
      experience: teacher.experience || '', 
      salary: teacher.salary || '' 
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Are you sure you want to delete ${row.userId?.name}?`)) return;
    try {
      await teacherService.deleteTeacher(row._id);
      if (row.userId?._id) await userService.deleteUser(row.userId._id);
      fetchTeachers();
    } catch (err) {
      alert('Failed to delete teacher');
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Process subjects array
    const subjectArray = formData.subjects ? formData.subjects.split(',').map(s => s.trim()) : [];
    
    try {
      if (editingTeacher) {
        // Update both user metadata and teacher payroll data sequentially
        if (editingTeacher.userId?._id) {
          await userService.updateUser(editingTeacher.userId._id, { 
            name: formData.name, 
            email: formData.email 
          });
        }
        await teacherService.updateTeacher(editingTeacher._id, { 
          subjects: subjectArray, 
          qualification: formData.qualification || 'Not Specified',
          experience: Number(formData.experience) || 0,
          salary: Number(formData.salary) || 0
        });
      } else {
        // Create user identity first
        if (!formData.password) {
          alert("Password is required for new teachers");
          setIsSaving(false);
          return;
        }
        const newUser = await userService.createUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: 'Teacher'
        });
        // Create associated teacher profile next
        try {
          await teacherService.createTeacher({
            userId: newUser._id,
            subjects: subjectArray,
            qualification: formData.qualification || 'Not Specified',
            experience: Number(formData.experience) || 0,
            salary: Number(formData.salary) || 0
          });
        } catch (createErr) {
          await userService.deleteUser(newUser._id);
          throw createErr;
        }
      }
      setIsModalOpen(false);
      fetchTeachers();
    } catch (err) {
      alert(err.response?.data?.message || 'Transaction Failed');
    } finally {
      setIsSaving(false);
    }
  };

  const totalPayroll = teachers.reduce((sum, t) => sum + (Number(t.salary) || 0), 0);

  const columns = [
    { header: 'Teacher Name', render: (row) => row.userId?.name || 'N/A' },
    { header: 'Email', render: (row) => row.userId?.email || 'N/A' },
    { header: 'Subjects', render: (row) => row.subjects?.join(', ') || 'N/A' },
    { header: 'Experience (Yrs)', accessor: 'experience' },
    { header: 'Base Salary', render: (row) => `₦${row.salary ? row.salary.toLocaleString() : '0'}` },
    { header: 'Action', render: (row) => (
      <div className="flex gap-3">
        <button onClick={() => openEditModal(row)} className="text-indigo-600 hover:text-indigo-900 text-sm font-medium flex items-center gap-1"><Edit2 size={16}/> Edit</button>
        <button onClick={() => handleDelete(row)} className="text-red-600 hover:text-red-900 text-sm font-medium flex items-center gap-1"><Trash2 size={16}/> Delete</button>
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Payroll System</h1>
        <button onClick={openAddModal} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 shadow-sm transition-colors text-sm font-medium">
          <Plus size={16} /> Add Teacher
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Monthly Payroll" value={`₦${totalPayroll.toLocaleString()}`} icon={<DollarSign size={24} />} colorClass="bg-red-500" trend={2} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Staff Salary Roll</h2>
        </div>
        <DataTable columns={columns} data={teachers} isLoading={loading} emptyMessage="No teachers assigned to payroll." />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>

              {!editingTeacher && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <input type="password" required={!editingTeacher} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Subjects (comma separated)</label>
                  <input type="text" required placeholder="Math, Science" value={formData.subjects} onChange={e => setFormData({...formData, subjects: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Qualification</label>
                  <input type="text" required placeholder="B.Sc Education" value={formData.qualification} onChange={e => setFormData({...formData, qualification: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Experience (Years)</label>
                  <input type="number" required min="0" value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Base Salary (₦)</label>
                  <input type="number" required min="0" step="100" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500">Cancel</button>
                <button type="submit" disabled={isSaving} className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-75">{isSaving ? 'Processing...' : 'Save Teacher'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payroll;
