import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { studentService } from '../../services/studentService';
import { userService } from '../../services/userService';
import { Trash2, Edit } from 'lucide-react';

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({ 
    userId: '', admissionNumber: '', studentClass: '', section: '', 
    dateOfBirth: '', gender: 'Male', address: '', parentId: '', medicalInfo: '' 
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsData, usersData] = await Promise.all([
        studentService.getAllStudents(1, 10000).then(res => res.students),
        userService.getAllUsers()
      ]);
      setStudents(studentsData);
      setUsers(usersData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student profile?')) {
      try {
        await studentService.deleteStudent(id);
        fetchData();
      } catch (err) {
        alert('Failed to delete student');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (isEditMode) {
        await studentService.updateStudent(editingStudentId, formData);
      } else {
        await studentService.createStudent(formData);
      }
      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save student profile');
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    setFormData({ userId: '', admissionNumber: '', studentClass: '', section: '', dateOfBirth: '', gender: 'Male', address: '', parentId: '', medicalInfo: '' });
    setIsEditMode(false);
    setEditingStudentId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (student) => {
    setFormData({ 
      userId: student.userId?._id || '', 
      admissionNumber: student.admissionNumber || '', 
      studentClass: student.class || '', 
      section: student.section || '', 
      dateOfBirth: student.dateOfBirth ? student.dateOfBirth.split('T')[0] : '', 
      gender: student.gender || 'Male', 
      address: student.address || '', 
      parentId: student.parentId?._id || '', 
      medicalInfo: student.medicalInfo || '' 
    });
    setIsEditMode(true);
    setEditingStudentId(student._id);
    setIsModalOpen(true);
  };
  
  // Filter eligible users for new students
  const unlinkedStudents = users.filter(u => u.role === 'Student' && !students.some(s => s.userId?._id === u._id));
  const parentsList = users.filter(u => u.role === 'Parent');

  const columns = [
    { header: 'Admission No', accessor: 'admissionNumber' },
    { header: 'Linked User', render: (row) => row.userId?.name || 'N/A' },
    { header: 'Class', render: (row) => `${row.class} - ${row.section}` },
    { header: 'Gender', accessor: 'gender' },
    { header: 'Enrolled Date', render: (row) => new Date(row.enrolledDate).toLocaleDateString() },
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
        <h1 className="text-2xl font-bold text-blue-700">Student Profiles</h1>
        <button onClick={openCreateModal} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          + Add Student Form
        </button>
      </div>
      <DataTable columns={columns} data={students} isLoading={loading} emptyMessage="No students found." />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{isEditMode ? 'Edit Student Profile' : 'Assign Student Profile'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {!isEditMode && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Link to App User</label>
                    <select required value={formData.userId} onChange={e => setFormData({...formData, userId: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                      <option value="">Select a Student User</option>
                      {unlinkedStudents.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Admission No</label>
                  <input type="text" required value={formData.admissionNumber} onChange={e => setFormData({...formData, admissionNumber: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" disabled={isEditMode} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Class</label>
                  <input type="text" required value={formData.studentClass} onChange={e => setFormData({...formData, studentClass: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" placeholder="e.g. 10" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Section</label>
                  <input type="text" required value={formData.section} onChange={e => setFormData({...formData, section: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" placeholder="e.g. A" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Gender</label>
                  <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm">
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                  <input type="date" value={formData.dateOfBirth} onChange={e => setFormData({...formData, dateOfBirth: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Link Parent User</label>
                  <select value={formData.parentId} onChange={e => setFormData({...formData, parentId: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm">
                    <option value="">None / Unassigned</option>
                    {parentsList.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Address</label>
                <input type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Medical Info</label>
                <textarea rows={2} value={formData.medicalInfo} onChange={e => setFormData({...formData, medicalInfo: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={isSaving} className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm text-sm font-medium hover:bg-indigo-700 disabled:opacity-75">{isSaving ? 'Saving...' : 'Save Profile'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManagement;
