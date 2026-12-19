import React, { useState, useMemo, useEffect } from 'react';

export interface Column<T> {
  header: string;
  accessor?: keyof T;
  render?: (row: T) => React.ReactNode;
}

export interface FilterOption {
  label: string;
  value: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  isLoading?: boolean;
  emptyMessage?: string;
  // Search, Filter & Pagination Props
  searchableKeys?: (keyof T)[];
  searchPlaceholder?: string;
  filterLabel?: string;
  filterOptions?: FilterOption[];
  filterFn?: (row: T, selectedFilter: string) => boolean;
  itemsPerPage?: number;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  isLoading = false,
  emptyMessage = 'No records found.',
  searchableKeys = [],
  searchPlaceholder = 'Search...',
  filterLabel = 'Filter',
  filterOptions = [],
  filterFn,
  itemsPerPage = 5,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);


  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedFilter, data]);

  //  Search 
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      // Filter 
      if (selectedFilter !== 'all' && filterFn) {
        if (!filterFn(row, selectedFilter)) return false;
      }

      // Search 
      if (searchQuery.trim() !== '' && searchableKeys.length > 0) {
        const query = searchQuery.toLowerCase().trim();
        const matchesSearch = searchableKeys.some((key) => {
          const val = row[key];
          return val !== null && val !== undefined && String(val).toLowerCase().includes(query);
        });
        if (!matchesSearch) return false;
      }

      return true;
    });
  }, [data, searchQuery, selectedFilter, searchableKeys, filterFn]);

  //  Pagination
  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, safeCurrentPage, itemsPerPage]);

  const startItem = totalItems === 0 ? 0 : (safeCurrentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(safeCurrentPage * itemsPerPage, totalItems);

  if (isLoading) {
    return <div className="p-6 text-center text-gray-500">Loading...</div>;
  }

  const showControls = searchableKeys.length > 0 || filterOptions.length > 0;

  return (
    <div className="space-y-4">
      {/* Search & Filter Bar */}
      {showControls && (
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          {searchableKeys.length > 0 ? (
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:border-orange-500"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4 text-gray-400 absolute left-3 top-2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
          ) : (
            <div />
          )}

          {filterOptions.length > 0 && (
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <label className="text-sm text-gray-600 whitespace-nowrap">{filterLabel}:</label>
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="w-full sm:w-44 px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white outline-none focus:border-orange-500"
              >
                <option value="all">All</option>
                {filterOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-sm border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              {columns.map((col, index) => (
                <th key={index} className="py-3.5 px-6">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-8 px-6 text-center text-gray-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row) => (
                <tr key={keyExtractor(row)} className="hover:bg-gray-50/75 transition">
                  {columns.map((col, colIndex) => (
                    <td key={colIndex} className="py-4 px-6">
                      {col.render
                        ? col.render(row)
                        : col.accessor
                        ? String(row[col.accessor] ?? '-')
                        : null}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination Footer */}
        {totalItems > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-3.5 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
            <div>
              Showing <span className="font-semibold text-gray-900">{startItem}</span> to{' '}
              <span className="font-semibold text-gray-900">{endItem}</span> of{' '}
              <span className="font-semibold text-gray-900">{totalItems}</span> results
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={safeCurrentPage === 1}
                className="px-3 py-1.5 border border-gray-300 rounded-md bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1.5 rounded-md font-medium cursor-pointer ${
                    safeCurrentPage === page
                      ? 'bg-orange-600 text-white'
                      : 'bg-white border border-gray-300 hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={safeCurrentPage === totalPages}
                className="px-3 py-1.5 border border-gray-300 rounded-md bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}