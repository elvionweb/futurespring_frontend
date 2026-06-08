import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { useAuth } from '../../context/AuthContext';
import { feeService } from '../../services/feeService';
import { studentService } from '../../services/studentService';

const MyFees = () => {
  const { user } = useAuth();
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const students = (await studentService.getAllStudents(1, 10000)).students;
        const me = students.find(s => s.userId?._id === user._id || s.userId === user._id);
        if (me) {
          const records = await feeService.getStudentFees(me._id);
          setFees(records);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFees();
  }, [user]);

  const columns = [
    { header: 'Title', render: () => 'Academic Term Fee' },
    { header: 'Total Amount', render: (row) => `₦${row.totalFee}` },
    { header: 'Paid', render: (row) => `₦${row.paidAmount}` },
    { header: 'Balance', render: (row) => `₦${row.balance}` },
    { header: 'Status', render: (row) => {
        const derivedStatus = row.balance === 0 ? 'Paid' : (row.paidAmount > 0 ? 'Partial' : 'Pending');
        return (
          <span className={`px-2 py-1 flex items-center justify-center max-w-max rounded-full text-xs font-semibold ${
            derivedStatus === 'Paid' ? 'bg-green-100 text-green-800' :
            derivedStatus === 'Partial' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
          }`}>
            {derivedStatus}
          </span>
        );
    }}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-700">My Fee Statements</h1>
      <DataTable columns={columns} data={fees} isLoading={loading} emptyMessage="No fee records found." />
    </div>
  );
};

export default MyFees;
