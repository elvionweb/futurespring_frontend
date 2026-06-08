import React, { useState, useEffect } from 'react';
import DataTable from '../../components/dashboard/DataTable';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services/studentService';
import { feeService } from '../../services/feeService';
import api from '../../utils/axiosConfig';
import Loader from '../../components/Loader';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { io } from 'socket.io-client';

const FeePaymentUI = () => {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState('');
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [alertMsg, setAlertMsg] = useState(null);

  // Parse Paystack Redirect (Reference verification)
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const ref = queryParams.get('reference');

    if (ref) {
      const verifyPayment = async () => {
        try {
          const res = await api.post('/payments/verify', { reference: ref });
          setAlertMsg({ type: 'success', text: 'Payment verification successful! Your dashboard has been updated.' });
          
          // Clean URL without refreshing page
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (err) {
          setAlertMsg({ type: 'error', text: 'Verification failed. Please contact administration.' });
        }
      };
      verifyPayment();
    }
  }, []);

  // Set up real-time Socket.IO mapping
  useEffect(() => {
    // VITE_API_URL is typically "http://localhost:5000/api". 
    // Socket.IO targets the root domain "http://localhost:5000"
    const rootUrl = import.meta.env.VITE_API_URL.replace('/api', '');
    const socket = io(rootUrl);

    socket.on('payment_success', (data) => {
      // If the broadcasted payment matches the child currently viewed, dynamically update the table without refreshing bounds
      if (data.studentId === selectedChildId) {
        setFees(prevFees => prevFees.map(f => {
          if (f._id === data.feeId) {
            return {
              ...f,
              paidAmount: f.paidAmount + data.amount,
              balance: f.balance - data.amount
            };
          }
          return f;
        }));
      }
    });

    return () => socket.disconnect();
  }, [selectedChildId]);

  // Fetch children
  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const allStudents = (await studentService.getAllStudents(1, 10000)).students;
        const myChildren = allStudents.filter(s => s.parentId?._id === user._id || s.parentId === user._id);
        setChildren(myChildren);
        if (myChildren.length > 0) setSelectedChildId(myChildren[0]._id);
      } catch (err) {
        console.error(err);
      }
    };
    fetchChildren();
  }, [user]);

  // Fetch fees
  useEffect(() => {
    if (!selectedChildId) {
       setLoading(false);
       return;
    }
    const fetchFees = async () => {
      setLoading(true);
      try {
        const data = await feeService.getStudentFees(selectedChildId);
        setFees(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFees();
  }, [selectedChildId]);

  const handlePayment = async (feeId, amount) => {
    setProcessingId(feeId);
    try {
      const res = await api.post('/payments/initialize', {
        feeId,
        studentId: selectedChildId,
        amount,
        email: user.email, 
        callbackUrl: window.location.origin + '/dashboard/parent/fees'
      });

      const { data } = res;
      if (data.status && data.data?.authorization_url) {
        // Safe redirect to strict Paystack server
        window.location.href = data.data.authorization_url;
      } else {
        throw new Error('No authorization URL returned');
      }
    } catch (error) {
      setAlertMsg({ type: 'error', text: 'Error initiating payment gateway.' });
      setProcessingId(null);
    }
  };

  const columns = [
    { header: 'Fee Title', render: () => 'Academic Term Fee' },
    { header: 'Total Value', render: (row) => `₦${row.totalFee}` },
    { header: 'Amount Paid', render: (row) => `₦${row.paidAmount}` },
    { header: 'Balance', render: (row) => <span className="font-bold text-red-600">₦{row.balance}</span> },
    { header: 'Action', render: (row) => (
      row.balance > 0 ? (
        <button 
          onClick={() => handlePayment(row._id, row.balance)}
          disabled={processingId === row._id}
          className="bg-indigo-600 text-white px-3 py-1.5 rounded-md text-xs font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {processingId === row._id ? 'Connecting...' : 'Pay Now'}
        </button>
      ) : (
        <span className="text-green-600 font-semibold text-sm">Settled</span>
      )
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-blue-700">Fee Payments</h1>

      {alertMsg && (
        <div className={`p-4 flex gap-3 rounded-md mb-4 border ${alertMsg.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
          {alertMsg.type === 'success' ? <CheckCircle2 className="shrink-0" /> : <AlertCircle className="shrink-0" />}
          <p className="font-medium text-sm">{alertMsg.text}</p>
        </div>
      )}

      {children.length > 0 && (
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm inline-block w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-500 mb-1">Select Child</label>
          <select 
            value={selectedChildId} 
            onChange={(e) => setSelectedChildId(e.target.value)}
            className="block w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm font-medium pr-10"
          >
            {children.map(c => (
              <option key={c._id} value={c._id}>{c.userId?.name || 'Unnamed'}</option>
            ))}
          </select>
        </div>
      )}

      {loading ? <Loader /> : selectedChildId ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-800">Outstanding Invoices</h2>
            <div className="text-sm font-medium text-gray-500">
              Total Due: <span className="text-red-600 font-bold text-lg">₦{fees.reduce((sum, f) => sum + f.balance, 0)}</span>
            </div>
          </div>
          <DataTable columns={columns} data={fees} isLoading={false} emptyMessage="No fees found for this student." />
        </div>
      ) : null}
    </div>
  );
};

export default FeePaymentUI;
