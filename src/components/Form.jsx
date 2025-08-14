import React from 'react'

const Form = ({ formData, handleFormDataChange, handleSubmit, editIndex }) => {
  return (
    <>
      <h2 className="text-xl font-semibold mb-4">
        {editIndex === null ? "Add New Task" : "Edit Task"}
      </h2>

      <form className="border rounded-lg p-4" onSubmit={handleSubmit}>
        {/* Task Name */}
        <input
          type="text"
          placeholder="Task Name"
          className="w-full p-2 border rounded mb-2"
          onChange={(e) => handleFormDataChange("name", e.target.value)}
          required
          value={formData.name}
        />

        {/* Task Description */}
        <textarea
          placeholder="Description"
          className="w-full p-2 border rounded mb-2"
          onChange={(e) => handleFormDataChange("description", e.target.value)}
          value={formData.description || ""}
        ></textarea>

        {/* Due Date */}
        <input
          type="date"
          className="w-full p-2 border rounded mb-2"
          onChange={(e) => handleFormDataChange("dueDate", e.target.value)}
          value={formData.dueDate || ""}
        />

        {/* Status Dropdown */}
        <select
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => handleFormDataChange("status", e.target.value)}
          value={formData.status || "Pending"}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          {editIndex === null ? "Add Task" : "Update Task"}
        </button>
      </form>
    </>
  );
};

export default Form;
