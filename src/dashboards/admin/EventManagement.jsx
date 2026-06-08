import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { eventService } from '../../services/eventService';
import { Trash2, Edit } from 'lucide-react';

const EventManagement = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({ 
    title: '', description: '', date: '', audience: 'All' 
  });

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const data = await eventService.getAllEvents();
      setEvents(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this event?')) {
      try {
        await eventService.deleteEvent(id);
        fetchEvents();
      } catch (err) {
        alert('Failed to delete event');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (isEditMode) {
        await eventService.updateEvent(editingEventId, formData);
      } else {
        await eventService.createEvent(formData);
      }
      setIsModalOpen(false);
      fetchEvents();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save event');
    } finally {
      setIsSaving(false);
    }
  };

  const openCreateModal = () => {
    setFormData({ title: '', description: '', date: '', audience: 'All' });
    setIsEditMode(false);
    setEditingEventId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (evt) => {
    setFormData({ 
      title: evt.title || '', 
      description: evt.description || '', 
      date: evt.date ? evt.date.split('T')[0] : '', 
      audience: evt.audience || 'All' 
    });
    setIsEditMode(true);
    setEditingEventId(evt._id);
    setIsModalOpen(true);
  };

  const columns = [
    { header: 'Title', accessor: 'title' },
    { header: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
    { header: 'Audience', accessor: 'audience' },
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
        <h1 className="text-2xl font-bold text-blue-700">Event Management</h1>
        <button onClick={openCreateModal} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
          + Add Event
        </button>
      </div>
      
      <DataTable columns={columns} data={events} isLoading={loading} emptyMessage="No events found." />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">{isEditMode ? 'Edit Event' : 'Create Event'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Event Title</label>
                <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <input type="date" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Audience</label>
                <select value={formData.audience} onChange={e => setFormData({...formData, audience: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm">
                  <option value="All">All</option>
                  <option value="Student">Student</option>
                  <option value="Parent">Parent</option>
                  <option value="Teacher">Teacher</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea rows={3} required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 sm:text-sm" />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={isSaving} className="px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm text-sm font-medium hover:bg-indigo-700 disabled:opacity-75">{isSaving ? 'Saving...' : 'Save Event'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventManagement;
