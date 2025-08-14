import React, { useState } from "react";
import Form from "./components/Form";
import Table from "./components/Table";

function App() {
  const initialFormData = {
    name: "",         // Task Name
    description: "",  // Task Description
    dueDate: "",      // Due Date
    status: ""        // Task Status
  };

  const [formData, setFormData] = useState(initialFormData);
  const [tableData, setTableData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleFormDataChange = (key, value) => {
    setFormData({
      ...formData,
      [key]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex === null) {
      setTableData([...tableData, formData]);
    } else {
      const updatedTable = [...tableData];
      updatedTable[editIndex] = formData;
      setTableData(updatedTable);
      setEditIndex(null);
    }
    setFormData(initialFormData);
  };

  const handleEdit = (index) => {
    setFormData(tableData[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedTable = tableData.filter((_, i) => i !== index);
    setTableData(updatedTable);
  };

  return (
    <div className="p-6 mx-auto max-w-4xl">
      <Form
        formData={formData}
        handleFormDataChange={handleFormDataChange}
        handleSubmit={handleSubmit}
        editIndex={editIndex}
      />
      <Table
        tableData={tableData}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;
