import React, { useState } from 'react';
import { fileService } from '../../services/fileService';
import { UploadCloud, CheckCircle2 } from 'lucide-react';

const MaterialUpload = () => {
  const [formData, setFormData] = useState({ title: '', class: '', subject: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Select a file to upload');

    // Prepare multipart form data manually since we are sending binary file
    const payload = new FormData();
    payload.append('title', formData.title);
    payload.append('class', formData.class);
    payload.append('subject', formData.subject);
    payload.append('file', file);
    // Hardcode uploadedBy in backend or map here, backend handles uploadedBy via protect middleware

    setLoading(true);
    setSuccess(false);
    try {
      await fileService.uploadFile(payload);
      setSuccess(true);
      setFormData({ title: '', class: '', subject: '' });
      setFile(null);
    } catch (err) {
      alert('Upload failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold text-blue-700">Upload Study Material</h1>
      
      {success && (
        <div className="bg-emerald-50 p-4 border border-emerald-100 rounded-lg flex items-center text-emerald-800 gap-3">
          <CheckCircle2 /> <p className="font-medium">File successfully uploaded to Cloudinary.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Document Title</label>
          <input 
            type="text" required
            value={formData.title}
            onChange={e => setFormData({...formData, title: e.target.value})}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Target Class</label>
            <select 
              required
              value={formData.class}
              onChange={e => setFormData({...formData, class: e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
            >
              <option value="" disabled>Select Class</option>
              <option value="1">Primary 1</option>
              <option value="2">Primary 2</option>
              <option value="3">Primary 3</option>
              <option value="4">Primary 4</option>
              <option value="5">Primary 5</option>
              <option value="6">Primary 6</option>
              <option value="7">J.S.S.1</option>
              <option value="8">J.S.S.2</option>
              <option value="9">J.S.S.3</option>
              <option value="10">S.S.1</option>
              <option value="11">S.S.2</option>
              <option value="12">S.S.3</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Subject</label>
            <input 
              type="text" required placeholder="Science"
              value={formData.subject}
              onChange={e => setFormData({...formData, subject: e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select File (PDF, DOC, ZIP)</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center hover:bg-gray-50 transition">
            <UploadCloud className="h-10 w-10 text-gray-400 mb-2" />
            <input 
              type="file" required 
              onChange={e => setFile(e.target.files[0])}
              className="text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" 
            />
          </div>
        </div>

        <div className='flex justify-center'>
          <button 
          type="submit" 
          disabled={loading}
          className="w-36 bg-blue-600 text-white rounded-md py-2 font-medium hover:bg-blue-700 transition disabled:opacity-70"
        >
          {loading ? 'Uploading to Cloudinary...' : 'Upload Material'}
        </button>

        </div>

      </form>
    </div>
  );
};

export default MaterialUpload;
