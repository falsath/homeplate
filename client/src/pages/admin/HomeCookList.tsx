import React, { useEffect, useState } from 'react';
import { adminApi } from '../../api/adminApi';
import type { AdminUserItem } from '../../types/admin.types';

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

      {loading ? (
        <div className="flex justify-center items-center py-20 text-gray-500 text-sm">
          Loading home cooks...
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  <th className="px-6 py-3.5">Cook Name</th>
                  <th className="px-6 py-3.5">Email</th>
                  <th className="px-6 py-3.5">Phone</th>
                  <th className="px-6 py-3.5">Verification</th>
                  <th className="px-6 py-3.5">Joined Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
                {cooks.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                      No home cooks found
                    </td>
                  </tr>
                ) : (
                  cooks.map((cook) => (
                    <tr key={cook._id} className="hover:bg-gray-50/75 transition">
                      <td className="px-6 py-4 font-medium text-gray-900">{cook.name}</td>
                      <td className="px-6 py-4 text-gray-600">{cook.email}</td>
                      <td className="px-6 py-4 text-gray-600">{cook.phone || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            cook.isVerified
                              ? 'bg-green-100 text-green-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {cook.isVerified ? 'Verified' : 'Pending OTP'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(cook.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};