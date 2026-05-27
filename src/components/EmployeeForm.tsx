"use client";

import { useEffect, useState } from "react";

import { Employee } from "../types/employee";

type EmployeeFormProps = {

  employees: Employee[];

  onAddEmployee: (
    employee: Employee
  ) => void;

  editingEmployee: Employee | null;

  onUpdateEmployee: (
    employee: Employee
  ) => void;

};

export default function EmployeeForm({

  employees,

  onAddEmployee,

  editingEmployee,

  onUpdateEmployee,

}: EmployeeFormProps) {
  // =====================================
  // FORM STATE
  // =====================================

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [department, setDepartment] = useState("");

  const [salary, setSalary] = useState("");

  const [active, setActive] = useState(true);

  // =====================================
  // LOAD EDIT DATA
  // =====================================

  useEffect(() => {
    if (editingEmployee) {
      setName(editingEmployee.name);

      setEmail(editingEmployee.email);

      setDepartment(editingEmployee.department);

      setSalary(String(editingEmployee.salary));

      setActive(editingEmployee.active);
    }
  }, [editingEmployee]);

  // =====================================
  // SUBMIT FORM
  // =====================================

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !department.trim() || !salary.trim()) {
      return;
    }

    // =====================================
    // EDIT MODE
    // =====================================

    if (editingEmployee) {
      const updatedEmployee: Employee = {
        id: editingEmployee.id,

        name,
        email,
        department,

        salary: Number(salary),

        active,
      };

      onUpdateEmployee(updatedEmployee);
    }

    // =====================================
    // ADD MODE
    // =====================================
    else {
      const newEmployee: Employee = {
        
        id: Math.max(...employees.map((employee) => employee.id), 0) + 1,

        name,
        email,
        department,

        salary: Number(salary),

        active,
      };

      onAddEmployee(newEmployee);
    }

    // =====================================
    // RESET FORM
    // =====================================

    setName("");

    setEmail("");

    setDepartment("");

    setSalary("");

    setActive(true);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mt-10">
      {/* TITLE */}

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          {editingEmployee ? "Edit Employee" : "Add Employee"}
        </h2>
      </div>

      {/* FORM */}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* NAME */}

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg"
        />

        {/* EMAIL */}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg"
        />

        {/* DEPARTMENT */}

        <input
          type="text"
          placeholder="Enter Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg"
        />

        {/* SALARY */}

        <input
          type="number"
          placeholder="Enter Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded-lg"
        />

        {/* ACTIVE */}

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={active}
            onChange={() => setActive(!active)}
          />
          Active Employee
        </label>

        {/* BUTTON */}

        <button disabled={!name || !email || !department || !salary}
          type="submit"
          className={`text-white px-5 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed ${
            editingEmployee ? "bg-yellow-500" : "bg-black"
          }`}
        >
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>
      </form>
    </div>
  );
}
