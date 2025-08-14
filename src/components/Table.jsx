import React from 'react';

const Table = ({ tableData, handleEdit, handleDelete }) => {
  return (
    <table className="w-full border mt-6">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">Task Name</th>
          <th className="border p-2">Description</th>
          <th className="border p-2">Due Date</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tableData.length > 0 ? (
          tableData.map((data, idx) => (
            <tr key={idx}>
              <td className="border border-gray-300 px-4 py-2">{data.name}</td>
              <td className="border border-gray-300 px-4 py-2">{data.description}</td>
              <td className="border border-gray-300 px-4 py-2">{data.dueDate}</td>
              <td className="border border-gray-300 px-4 py-2">{data.status}</td>
              <td className="border border-gray-300 px-4 py-2">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                  onClick={() => handleEdit(idx)}
                >
                  Edit
                </button>
                <button
                  className="ml-2 bg-red-500 text-white px-4 py-2 rounded"
                  onClick={() => handleDelete(idx)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              className="border border-gray-300 px-4 py-2 text-center"
              colSpan="5"
            >
              No tasks found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default Table;
