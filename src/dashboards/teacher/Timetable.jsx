import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { useAuth } from '../../context/AuthContext';
import { teacherService } from '../../services/teacherService';
import { Edit2, Trash2, Plus } from 'lucide-react';

const Timetable = () => {
  const { user } = useAuth();
  const [teacherProfile, setTeacherProfile] = useState(null);
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: '', day: 'Monday', time: '', subject: '', class: '', section: '' });

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const teachers = await teacherService.getAllTeachers();
        const me = teachers.find(t => t.userId?._id === user._id || t.userId === user._id);
        if (me) {
          setTeacherProfile(me);
          setTimetable(me.timetable || []);
        }
      } catch (err) {
        console.error('Failed fetching timetable', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTimetable();
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!teacherProfile) return;
    try {
      let updatedTimetable = [...timetable];
      const newEntry = {
        day: formData.day,
        time: formData.time,
        subject: formData.subject,
        class: formData.class,
        section: formData.section
      };

      if (formData.id) {
        updatedTimetable = updatedTimetable.map(item => item._id === formData.id ? { ...newEntry, _id: formData.id } : item);
      } else {
        updatedTimetable.push(newEntry);
      }
      const updatedTeacher = await teacherService.updateTeacher(teacherProfile._id, { timetable: updatedTimetable });
      setTimetable(updatedTeacher.timetable || updatedTimetable); // Fallback to local if updatedTeacher missing timetable
      setFormData({ id: '', day: 'Monday', time: '', subject: '', class: '', section: '' });
      setIsEditing(false);
    } catch (err) {
      alert('Failed saving timetable. Assure you are authorized.');
      console.error(err);
    }
  };

  const handleEdit = (row) => {
    setFormData({ id: row._id, day: row.day, time: row.time, subject: row.subject, class: row.class, section: row.section || '' });
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this class?')) return;
    try {
      const updatedTimetable = timetable.filter(item => item._id !== id);
      const updatedTeacher = await teacherService.updateTeacher(teacherProfile._id, { timetable: updatedTimetable });
      setTimetable(updatedTeacher.timetable || updatedTimetable);
    } catch (err) {
      alert('Failed deleting class');
      console.error(err);
    }
  };

  const columns = [
    { header: 'Day', accessor: 'day', render: (row) => <span className="font-semibold text-gray-800">{row.day}</span> },
    { header: 'Time', accessor: 'time' },
    { header: 'Subject', accessor: 'subject' },
    { header: 'Class', render: (row) => `${row.class} ${row.section || ''}` },
    { header: 'Actions', render: (row) => (
      <div className="flex gap-2">
        <button onClick={() => handleEdit(row)} className="text-indigo-600 hover:bg-indigo-50 p-1 rounded transition-colors"><Edit2 size={16} /></button>
        <button onClick={() => handleDelete(row._id)} className="text-red-600 hover:bg-red-50 p-1 rounded transition-colors"><Trash2 size={16} /></button>
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">My Timetable</h1>
        {!isEditing && <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 shadow-sm transition-colors text-sm font-medium"><Plus size={16} /> Add Class</button>}
      </div>

      {isEditing && (
        <form onSubmit={handleSave} className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">{formData.id ? 'Edit Class' : 'New Class'}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
              <select required value={formData.day} onChange={e => setFormData({...formData, day: e.target.value})} className="w-full border-gray-300 rounded-md py-2 px-3 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
              </select>
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Time</label><input required type="text" placeholder="09:00 AM" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full border-gray-300 rounded-md py-2 px-3 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"/></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Subject</label><input required type="text" placeholder="Mathematics" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} className="w-full border-gray-300 rounded-md py-2 px-3 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"/></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Class</label><input required type="text" placeholder="Grade 10" value={formData.class} onChange={e => setFormData({...formData, class: e.target.value})} className="w-full border-gray-300 rounded-md py-2 px-3 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"/></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Section</label><input type="text" placeholder="A (Opt)" value={formData.section} onChange={e => setFormData({...formData, section: e.target.value})} className="w-full border-gray-300 rounded-md py-2 px-3 outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"/></div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={() => { setIsEditing(false); setFormData({ id: '', day: 'Monday', time: '', subject: '', class: '', section: '' }); }} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Cancel</button>
            <button type="submit" className="px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Save</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1">
        <DataTable columns={columns} data={timetable} isLoading={loading} emptyMessage="No timetable scheduled." />
      </div>
    </div>
  );
};

export default Timetable;
