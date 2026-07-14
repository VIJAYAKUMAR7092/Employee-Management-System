import { useState, useEffect } from "react";
import api from "../services/api";

function EmployeeForm({
  fetchEmployees,
  selectedEmployee,
  setSelectedEmployee,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
  });

  useEffect(() => {
    if (selectedEmployee) {
      setFormData({
        name: selectedEmployee.name,
        email: selectedEmployee.email,
        phone: selectedEmployee.phone,
        department: selectedEmployee.department,
        salary: selectedEmployee.salary,
      });
    }
  }, [selectedEmployee]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedEmployee) {
        await api.put(`employees/${selectedEmployee.id}/`, formData);
      } else {
        await api.post("employees/", formData);
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "",
        salary: "",
      });

      setSelectedEmployee(null);
      fetchEmployees();
    } catch (err) {
      console.log(err.response?.data);
      alert(JSON.stringify(err.response?.data));
    }
  };

  return (
    <div className="card shadow p-4 mb-4">
      <h2 className="text-center mb-4">
        {selectedEmployee ? "Update Employee" : "Add Employee"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="row g-3">

          <div className="col-md-4">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-4">
            <input
              type="text"
              name="phone"
              className="form-control"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <input
              type="text"
              name="department"
              className="form-control"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <input
              type="number"
              name="salary"
              className="form-control"
              placeholder="Salary"
              value={formData.salary}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <div className="text-center mt-4">
          <button className="btn btn-primary px-4">
            {selectedEmployee ? "Update Employee" : "Add Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;