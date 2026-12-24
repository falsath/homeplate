import React, { useEffect, useState } from 'react';
import { adminApi } from '../../api/adminApi';
import type { AdminUserItem } from '../../types/admin.types';
import { DataTable, type Column } from '../../components/DataTable';
import { getErrorMessage } from '../../utils/errorHandler';
import { ConfirmModal } from '../../components/ConfirmModal';


export const CustomerList: React.FC = () => {
  const [customers, setCustomers] = useState<AdminUserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState<AdminUserItem | null>(null);
  const [actionLoading, setActionLoading] = useState(false);


  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await adminApi.getCustomers();
      if (response.success && response.data) {
        setCustomers(response.data);
      }
    } catch (err: unknown) {
        setError(getErrorMessage(err, 'Failed to fetch customer list'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);


  // const handleToggleBlock=async (user:AdminUserItem)=>{
  //   try {
  //     const newStatus=!user.isBlocked;
  //     const userId=user.id || user._id;
  //     const response=await adminApi.toggleBlockStatus(userId,newStatus);
  //     if(response.success){
  //       setCustomers((prev)=>prev.map((item)=>(item.id || item._id)===userId?{...item,isBlocked:newStatus}:item));
  //     }
      
  //   } catch (error:unknown) {
  //       setError(getErrorMessage(error, 'Failed to update block status'));
  //   } 
  // };


  const handleConfirmToggleBlock = async () => {
    if (!selectedUser) return;

    try {
      setActionLoading(true);
      const newStatus = !selectedUser.isBlocked;
      const userId = selectedUser.id || selectedUser._id;
      const response = await adminApi.toggleBlockStatus(userId, newStatus);
      if (response.success) {
        setCustomers((prev) =>
          prev.map((item) =>
            (item.id || item._id) === userId
              ? { ...item, isBlocked: newStatus }
              : item
          )
        );
      }
    } catch (error: unknown) {
      setError(getErrorMessage(error, 'Failed to update block status'));
    } finally {
      setActionLoading(false);
      setSelectedUser(null);
    }
  };

  const columns: Column<AdminUserItem>[] = [
    {
      header: 'Name',
      render: (user) => <span className="font-medium text-gray-900">{user.name}</span>,
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Phone',
      accessor: 'phone',
    },
    {
      header: 'Status',
      render: (user) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            user.isVerified
              ? 'bg-green-100 text-green-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {user.isVerified ? 'Verified' : 'Pending OTP'}
        </span>
      ),
    },
    {
      header: 'Joined Date',
      render: (user) => {
        if (!user.createdAt) {
          return <span className="text-gray-400">-</span>;
        }
        const date = new Date(user.createdAt);
        return (
          <span className="text-gray-500">
            {isNaN(date.getTime())
              ? '-'
              : date.toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
          </span>
        );
      },
    },
    {
      header: 'Action',
      render: (user) => (
        <button
          type="button"
          onClick={() => setSelectedUser(user)}
          className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition ${
            user.isBlocked
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          {user.isBlocked ? 'Unblock' : 'Block'}
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and view registered food customers</p>
        </div>
        <button
          onClick={fetchCustomers}
          className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm cursor-pointer"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      <DataTable<AdminUserItem>
        columns={columns}
        data={customers}
        keyExtractor={(user) => user._id}
        isLoading={loading}
        emptyMessage="No customers found"
        searchableKeys={['name', 'email', 'phone']}
        searchPlaceholder="Search by name, email, or phone..."
        filterLabel="Verification"
        filterOptions={[
          { label: 'Verified', value: 'verified' },
          { label: 'Pending OTP', value: 'pending' },
        ]}
        filterFn={(user, filter) =>
          filter === 'verified' ? user.isVerified : !user.isVerified
        }
        itemsPerPage={5}
      />


    <ConfirmModal
        isOpen={selectedUser !== null}
        title={selectedUser?.isBlocked ? 'Unblock Customer' : 'Block Customer'}
        message={
          selectedUser?.isBlocked
            ? `Are you sure you want to unblock ${selectedUser.name}?`
            : `Are you sure you want to block ${selectedUser?.name}? They will no longer be able to access their account.`
        }
        confirmText={selectedUser?.isBlocked ? 'Unblock' : 'Block'}
        isDanger={!selectedUser?.isBlocked}
        loading={actionLoading}
        onConfirm={handleConfirmToggleBlock}
        onCancel={() => setSelectedUser(null)}
      />

    </div>
  );
};