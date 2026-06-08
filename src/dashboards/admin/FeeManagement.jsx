import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { studentService } from '../../services/studentService';
import { feeService } from '../../services/feeService';

const FeeManagement = () => {
  const [studentsWithFees, setStudentsWithFees] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentFees, setStudentFees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [assignForm, setAssignForm] = useState({ totalFee: '', dueDate: '' });
  
  const [isPayingId, setIsPayingId] = useState(null);
  const [payForm, setPayForm] = useState({ amount: '', method: 'Cash' });

  // Fetch all students for the initial table
  // We'll mock the fee structure map since backend doesn't have an endpoint for ALL fees globally (it aggregates per studentId).
  // I will fetch all students, and for simplicity display a button to "Manage Fees".
  const fetchStudents = async () => {
    try {
      const data = (await studentService.getAllStudents(1, 10000)).students;
      setStudentsWithFees(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleManageFees = async (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
    await reloadStudentFees(student._id);
  };

  const reloadStudentFees = async (studentId) => {
    try {
      const fees = await feeService.getStudentFees(studentId);
      setStudentFees(fees);
    } catch (err) {
      alert('Failed to load this student\'s fees');
    }
  };

  const handleAssignFee = async (e) => {
    e.preventDefault();
    setIsAssigning(true);
    try {
      await feeService.createFeeRecord({
        studentId: selectedStudent._id,
        totalFee: Number(assignForm.totalFee),
        dueDate: assignForm.dueDate
      });
      setAssignForm({ totalFee: '', dueDate: '' });
      await reloadStudentFees(selectedStudent._id);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to assign fee');
    } finally {
      setIsAssigning(false);
    }
  };

  const handlePayFee = async (feeId, e) => {
    e.preventDefault();
    try {
      await feeService.updateFeeStatus(feeId, { amount: Number(payForm.amount), method: payForm.method });
      setIsPayingId(null);
      setPayForm({ amount: '', method: 'Cash' });
      await reloadStudentFees(selectedStudent._id);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to process payment');
    }
  };

  const generateInvoices = async () => {
    alert('Generating local invoices... Check console for the batch.');
    const batch = studentsWithFees.map(s => ({
       student: s.userId?.name || `Admission: ${s.admissionNumber}` || 'Unknown Student',
       invoiceData: `Pending fees verification initialized`
    }));
    console.log("Invoices Batch: ", batch);
    alert(`Successfully generated invoices for ${batch.length} students.`);
  };

  const columns = [
    { header: 'Admission No', accessor: 'admissionNumber' },
    { header: 'Name', render: (row) => row.userId?.name || 'N/A' },
    { header: 'Class', render: (row) => `${row.class} ${row.section}` },
    { header: 'Parent Email', render: (row) => row.parentId?.email || 'Unlinked' },
    { header: 'Action', render: (row) => (
      <button 
        onClick={() => handleManageFees(row)}
        className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded font-medium text-xs hover:bg-indigo-100"
      >
        Manage Fees
      </button>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-700">Fee Management</h1>
        <button onClick={generateInvoices} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
          Generate Invoices
        </button>
      </div>

      <DataTable columns={columns} data={studentsWithFees} isLoading={loading} emptyMessage="No students found." />

      {isModalOpen && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Fee Dashboard: {selectedStudent.userId?.name}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700 font-bold">X</button>
            </div>

            <div className="mb-8 border-b pb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Assign New Fee</h3>
              <form onSubmit={handleAssignFee} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Total Fee (₦)</label>
                  <input type="number" required min="1" value={assignForm.totalFee} onChange={e => setAssignForm({...assignForm, totalFee: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Due Date</label>
                  <input type="date" required value={assignForm.dueDate} onChange={e => setAssignForm({...assignForm, dueDate: e.target.value})} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                </div>
                <button type="submit" disabled={isAssigning} className="w-full bg-indigo-600 text-white rounded-md py-2 px-4 text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-75">
                  {isAssigning ? 'Assigning...' : 'Assign Fee'}
                </button>
              </form>
            </div>

            <h3 className="text-lg font-semibold mb-4 text-gray-800">Current Fees</h3>
            <div className="space-y-4">
              {studentFees.length === 0 ? <p className="text-sm text-gray-500">No fees assigned.</p> : studentFees.map(fee => (
                <div key={fee._id} className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 border-b border-gray-200 pb-2 mb-2">Due Date: {new Date(fee.dueDate).toLocaleDateString()}</p>
                    <div className="grid grid-cols-3 gap-2 text-sm text-gray-700">
                      <span><strong>Total:</strong> ₦{fee.totalFee}</span>
                      <span className="text-green-600"><strong>Paid:</strong> ₦{fee.paidAmount}</span>
                      <span className="text-red-600"><strong>Balance:</strong> ₦{fee.balance}</span>
                    </div>
                  </div>
                  
                  {fee.balance > 0 ? (
                    <div className="md:border-l md:pl-4">
                      {isPayingId === fee._id ? (
                        <form onSubmit={(e) => handlePayFee(fee._id, e)} className="flex items-center gap-2">
                          <input type="number" required max={fee.balance} placeholder="Amt" value={payForm.amount} onChange={e => setPayForm({...payForm, amount: e.target.value})} className="w-24 border border-gray-300 rounded-md py-1 px-2 text-sm" />
                          <select value={payForm.method} onChange={e => setPayForm({...payForm, method: e.target.value})} className="border border-gray-300 rounded-md py-1 px-2 text-sm">
                            <option value="Cash">Cash</option><option value="Card">Card</option>
                          </select>
                          <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">Submit</button>
                          <button type="button" onClick={() => setIsPayingId(null)} className="text-gray-500 hover:text-gray-700 text-sm">X</button>
                        </form>
                      ) : (
                        <button onClick={() => setIsPayingId(fee._id)} className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-md font-medium text-sm hover:bg-emerald-200 transition">Make Payment</button>
                      )}
                    </div>
                  ) : (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold text-xs h-min">Fully Paid</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeeManagement;
