import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { fileService } from '../../services/fileService';
import { Download } from 'lucide-react';

const Materials = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const data = await fileService.getFiles();
        setFiles(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFiles();
  }, []);

  const columns = [
    { header: 'Title', accessor: 'title' },
    { header: 'Subject', accessor: 'subject' },
    { header: 'Target Class', accessor: 'class' },
    { header: 'Uploaded', render: (row) => new Date(row.createdAt).toLocaleDateString() },
    { header: 'Action', render: (row) => (
      <a href={row.url} target="_blank" rel="noreferrer" className="flex items-center text-indigo-600 hover:text-indigo-800 font-medium">
        <Download size={16} className="mr-1" /> Download
      </a>
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-700">Study Materials</h1>
      <p className="text-gray600">Download study materials and assignments uploaded by your teachers.</p>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1">
        <DataTable columns={columns} data={files} isLoading={loading} emptyMessage="No study materials available." />
      </div>
    </div>
  );
};

export default Materials;
