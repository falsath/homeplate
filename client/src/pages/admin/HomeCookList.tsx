import React, { useEffect, useState } from 'react';
import { adminApi } from '../../api/adminApi';
import type { AdminUserItem } from '../../types/admin.types';
import { DataTable, type Column } from '../../components/DataTable';

export const HomeCookList: React.FC = () => {
  const [cooks, setCooks] = useState<AdminUserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCooks = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await adminApi.getHomeCooks();
      if (response.success && response.data) {
        setCooks(response.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch home cooks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCooks();
  }, []);


  const handleToggleBlock = async (cook: AdminUserItem) => {
    try {
      const newStatus = !cook.isBlocked;
      const cookId = cook.id || cook._id;
      const response = await adminApi.toggleBlockStatus(cookId, newStatus);
      if (response.success) {
        setCooks((prev) =>
          prev.map((item) =>
            (item.id || item._id) === cookId
              ? { ...item, isBlocked: newStatus }
              : item
          )
        );
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update block status');
    }
  };

 
  const columns: Column<AdminUserItem>[] = [
    {
      header: 'Cook Name',
      render: (cook) => <span className="font-medium text-gray-900">{cook.name}</span>,
    },
    {
      header: 'Email',
      accessor: 'email',
    },
    {
      header: 'Phone',
      render: (cook) => <span className="text-gray-600">{cook.phone || 'N/A'}</span>,
    },
    {
      header: 'Verification',
      render: (cook) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            cook.isVerified
              ? 'bg-green-100 text-green-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {cook.isVerified ? 'Verified' : 'Pending OTP'}
        </span>
      ),
    },
    {
      header: 'Joined Date',
      render: (cook) => (
        <span className="text-gray-500">
          {new Date(cook.createdAt).toLocaleDateString()}
        </span>
      ),
    },

    {
      header: 'Action',
      render: (cook) => (
        <button
          type="button"
          onClick={() => handleToggleBlock(cook)}
          className={`px-3 py-1 rounded-md text-xs font-medium cursor-pointer transition ${
            cook.isBlocked
              ? 'bg-green-600 hover:bg-green-700 text-white'
              : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          {cook.isBlocked ? 'Unblock' : 'Block'}
        </button>
      ),
    },

  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Home Cooks</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and view registered home cooks</p>
        </div>
        <button
          onClick={fetchCooks}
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
        data={cooks}
        keyExtractor={(cook) => cook.id ||cook._id }
        isLoading={loading}
        emptyMessage="No home cooks found"
        searchableKeys={['name', 'email', 'phone']}
        searchPlaceholder="Search home cooks by name, email, or phone..."
        filterLabel="Verification"
        filterOptions={[
          { label: 'Verified', value: 'verified' },
          { label: 'Pending OTP', value: 'pending' },
        ]}
        filterFn={(cook, filter) =>
          filter === 'verified' ? cook.isVerified : !cook.isVerified
        }
        itemsPerPage={5}
      />
    </div>
  );
};