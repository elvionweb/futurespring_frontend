import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import StatCard from '../../components/dashboard/StatCard';
import { studentService } from '../../services/studentService';
import { Users, User, UserCheck, PersonStanding, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const TotalStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // API Query States
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Metadata States
  const [metadata, setMetadata] = useState({
    totalPages: 1,
    totalStudents: 0,
    demographics: {
      totalFemales: 0,
      totalMales: 0,
      totalChildren: 0,
      totalAdults: 0
    }
  });

  // Debouncing effect for search
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // When search changes, reset to page 1
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const response = await studentService.getAllStudents(currentPage, itemsPerPage, debouncedSearch);
      setStudents(response.students || []);
      setMetadata({
        totalPages: response.totalPages || 1,
        totalStudents: response.totalStudents || 0,
        demographics: response.demographics || {
          totalFemales: 0,
          totalMales: 0,
          totalChildren: 0,
          totalAdults: 0
        }
      });
    } catch (err) {
      console.error('Failed to grab students for TotalStudents view', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [currentPage, debouncedSearch]);

  const getAge = (dobString) => {
    if (!dobString) return 0;
    const dob = new Date(dobString);
    const ageDifMs = Date.now() - dob.getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const columns = [
    { header: 'Admission No', accessor: 'admissionNumber' },
    { header: 'Student Name', render: (row) => row.userId?.name || 'N/A' },
    { header: 'Class', render: (row) => `${row.class} - ${row.section}` },
    { 
      header: 'Age', 
      render: (row) => {
        const age = getAge(row.dateOfBirth);
        return `${age} yrs (${age >= 18 ? 'Adult' : 'Child'})`;
      } 
    },
    { header: 'Gender', accessor: 'gender' },
    { 
      header: 'Date of Birth', 
      render: (row) => row.dateOfBirth ? new Date(row.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A' 
    }
  ];

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  }

  const handleNextPage = () => {
    if (currentPage < metadata.totalPages) setCurrentPage(currentPage + 1);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-blue-700 border-b-2 border-indigo-200 pb-2 inline-block">Total Students Index</h1>
          <p className="text-gray-700 mt-2">Comprehensive demographic statistics for enrolled attendees.</p>
        </div>
      </div>
      
      {/* Metrics natively extracted from the Backend metadata object securely without bloated frontend maps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Students" value={metadata.totalStudents.toString()} icon={<Users size={24} />} colorClass="bg-indigo-600" />
        <StatCard title="Total Males" value={metadata.demographics.totalMales.toString()} icon={<User size={24} />} colorClass="bg-blue-500" />
        <StatCard title="Total Females" value={metadata.demographics.totalFemales.toString()} icon={<User size={24} />} colorClass="bg-pink-500" />
        <StatCard title="Total Children" value={metadata.demographics.totalChildren.toString()} icon={<PersonStanding size={24} />} colorClass="bg-amber-500" />
        <StatCard title="Total Adults" value={metadata.demographics.totalAdults.toString()} icon={<UserCheck size={24} />} colorClass="bg-emerald-500" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-lg font-semibold text-gray-900">Demographic Registry (Server Paginated)</h2>
          
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by student name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm shadow-sm"
            />
          </div>
        </div>
        
        <DataTable columns={columns} data={students} isLoading={loading} emptyMessage="No student details available for this search." />
        
        <div className="px-6 py-4 bg-white border-t border-gray-100 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing <span className="font-semibold">{metadata.totalStudents > 0 ? ((currentPage - 1) * itemsPerPage) + 1 : 0}</span> to <span className="font-semibold">{Math.min(currentPage * itemsPerPage, metadata.totalStudents)}</span> of <span className="font-semibold">{metadata.totalStudents}</span> results
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={handlePrevPage} 
              disabled={currentPage === 1}
              className="flex items-center gap-1 font-medium text-sm px-3 py-1.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <div className="flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-md">
              Page {currentPage} of {metadata.totalPages}
            </div>
            <button 
              onClick={handleNextPage} 
              disabled={currentPage === metadata.totalPages || metadata.totalPages === 0}
              className="flex items-center gap-1 font-medium text-sm px-3 py-1.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalStudents;
