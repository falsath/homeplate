import React from "react";

export interface Column<T>{
    header:string;
    accessor?:keyof T;
    render?:(row:T)=>React.ReactNode;
}

interface DataTableProps<T>{
    columns:Column<T>[];
    data:T[];
    keyExtractor:(row:T)=>string;
    isLoading?:boolean;
    emptyMessage?:string;
}

export function DataTable<T>({
  columns,
  data,
  keyExtractor,
  isLoading = false,
  emptyMessage = 'No records found.',

}: DataTableProps<T>){
    if (isLoading) {
    return <div className="p-6 text-center text-gray-500">Loading...</div>;
  }
  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b text-xs font-semibold text-gray-600 uppercase">
            {columns.map((col, index) => (
              <th key={index} className="py-3 px-4">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-gray-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={keyExtractor(row)} className="hover:bg-gray-50">
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="py-3 px-4">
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
    </div>
  );
}


