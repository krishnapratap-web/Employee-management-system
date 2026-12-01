import React, { useState } from "react";
import axios from "axios";

const AddEmployee = ({ onClose, onEmployeeAdded, employeeToEdit }) => {
  const [formData, setFormData] = useState({
    name: employeeToEdit?.name || "",
    email: employeeToEdit?.email || "",
    phone: employeeToEdit?.phone || "",
    department: employeeToEdit?.department || "",
    designation: employeeToEdit?.designation || "",
    joiningDate: employeeToEdit?.joiningDate
      ? new Date(employeeToEdit.joiningDate).toISOString().split("T")[0]
      : "",
    status: employeeToEdit?.status || "Active",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (employeeToEdit) {
        await axios.put(
          `https://employee-management-system-1mmv.onrender.com/api/employees/update/${employeeToEdit._id}`,
          formData,
        );

        alert("Employee Updated Successfully");
      } else {
        await axios.post("https://employee-management-system-1mmv.onrender.com/api/employees/add", formData);

        alert("Employee Added Successfully");
      }

      onEmployeeAdded();
      onClose();
    } catch (error) {
      console.log("API Error:", error.response?.data || error.message);
    }
  };
  return (
    <div className="bg-black/90 flex justify-center items-center fixed inset-0">
      <div className="bg-white p-10 rounded-3xl text-lg h-[70%]">
        <form onSubmit={handleSubmit} className="">
          <div>
            <label className="pr-2 my-2" htmlFor="emp_name">Employee Name</label>
            <input
              className="bg-amber-100 px-2 py-1 rounded font-bold text-sm"
              type="text"
              id="emp_name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter Employee Name"
            />
          </div>
          <div>
            <label className="pr-2 my-2" htmlFor="emp_email">Email</label>
            <input
            className="bg-amber-100 px-2 py-1 rounded font-bold text-sm "
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              id="emp_email"
              placeholder="Enter Email"
            />
          </div>
          <div>
            <label className="pr-2 my-1" htmlFor="emp_contact">Contact Number</label>
            <input
            className="bg-amber-100 px-2 py-1 rounded font-bold text-sm"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              id="emp_contact"
              placeholder="Enter Contact"
            />
          </div>
          <div>
            <label className="pr-2 my-1" htmlFor="emp_department">Department Name</label>
            <input
            className="bg-amber-100 px-2 py-1 rounded font-bold text-sm"
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              id="emp_department"
              placeholder="Enter Department"
            />
          </div>
          <div>
            <label className="pr-2 my-1 " htmlFor="emp_designation">Designation</label>
            <input
            className="bg-amber-100 px-2 py-1 rounded font-bold text-sm"
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              required
              id="emp_designation"
              placeholder="Enter Designation"
            />
          </div>
          <div>
            <label className="pr-2 my-1" htmlFor="emp_joining-date">Joining Date</label>
            <input
            className="bg-amber-100 px-2 py-1 rounded font-bold text-sm"
              type="date"
              id="emp_joining-date"
              name="joiningDate"
              value={formData.joiningDate}
              onChange={handleChange}
              required
              placeholder="Enter Joining Date"
            />
          </div>
          <div>
            <label className="pr-2 my-1 min-w-4/5" htmlFor="status">Status of Employee</label>
            <select
            className="bg-amber-100 px-2 py-1 rounded font-bold text-sm w-20"
              name="status"
              id="status"
              value={formData.status}
              onChange={handleChange}
              required
            >       
              <option value="" disabled>Choose Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="flex gap-2 mt-3">
            <button type="submit" className="bg-green-700 text-white px-3 py-1 rounded active:scale-95">
            {employeeToEdit ? "Update Employee" : "Add Employee"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-red-800 text-white px-3 py-1 rounded active:scale-95"
          >
            Cancel
          </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
