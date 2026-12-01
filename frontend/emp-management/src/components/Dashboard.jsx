import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import axios from "axios";
import AddEmployee from "./AddEmployee";

const Dashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchEmployee = async () => {
    try {
      const res = await axios.get(
        "https://employee-management-system-1mmv.onrender.com/api/employees/employees",
      );
      setEmployees(res.data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://employee-management-system-1mmv.onrender.com/api/employees/delete/${id}`);
      alert("employee deleted successfully");
      fetchEmployee();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "All" || emp.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    fetchEmployee();
  }, []);

  return (
    <div className="">
      <div className="flex justify-between px-7 pt-3 ">
        <h3 className="font-bold text-2xl">Employees List</h3>
        <div className="flex gap-2">
          <div className="flex bg-white rounded px-2 py-1 font-bold text-sm">
            <input
              type="text"
              className="focus:outline-none"
              placeholder="Search here"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search strokeWidth={3} />
          </div>
          <div className="bg-white rounded px-2 py-1 font-bold text-sm">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              name="status"
              id="status"
              className="focus:outline-none "
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
          }}
          className="border bg-sky-950 text-white rounded px-2 py-1 text-sm font-bold"
        >
          Add Employee
        </button>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="bg-white w-full mt-2 rounded text-center">
          <thead>
            <tr className="border-b">
              <th className="px-4 py-3">Employee Name</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Date of Joining</th>
              <th>phone no</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp._id} className="border-b">
                <td className="px-4 py-1">{emp.name}</td>
                <td>{emp.department}</td>
                <td>{emp.designation}</td>
                <td>
                  {new Date(emp.joiningDate).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                  })}
                </td>
                <td>{emp.phone}</td>
                <td>{emp.email}</td>
                <td>{emp.status}</td>
                <td className=" gap-2 mt-1">
                  <button
                    onClick={() => {
                      setEditEmployee(emp);
                      setShowForm(true);
                    }}
                    className="bg-sky-950 px-3 mr-1 text-white text-sm font-bold py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(emp._id)}
                    className="bg-sky-950 px-3 text-white text-sm font-bold py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showForm && (
        <AddEmployee
          onClose={() => {
            setShowForm(false);
            setEditEmployee(null);
          }}
          onEmployeeAdded={fetchEmployee}
          employeeToEdit={editEmployee}
        />
      )}
    </div>
  );
};

export default Dashboard;
