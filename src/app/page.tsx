"use client";

import { useState } from "react";

import Header from "../components/Header";

import DashboardStats from "../components/DashboardStats";

import EmployeeTable from "../components/EmployeeTable";

import EmployeeForm from "../components/EmployeeForm";

import { Employee } from "../types/employee";

import { employeesData } from "../data/employees";

export default function Home() {
  // =====================================
  // EMPLOYEE STATE
  // =====================================

  const [employees, setEmployees] = useState(employeesData);

  // =====================================
  // EDITING STATE
  // =====================================

  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] = useState("");

  // =====================================
  // ADD EMPLOYEE
  // =====================================

  const handleAddEmployee = (employee: Employee) => {
    setEmployees([...employees, employee]);
  };

  // =====================================
  // DELETE EMPLOYEE
  // =====================================

  const handleDeleteEmployee = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmed) {
      return;
    }

    const updatedEmployees = employees.filter((employee) => employee.id !== id);

    setEmployees(updatedEmployees);
  };

  // =====================================
  // EDIT EMPLOYEE
  // =====================================

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
  };

  // =====================================
  // UPDATE EMPLOYEE
  // =====================================

  const handleUpdateEmployee = (updatedEmployee: Employee) => {
    const updatedEmployees = employees.map((employee) => {
      if (employee.id === updatedEmployee.id) {
        return updatedEmployee;
      }

      return employee;
    });

    setEmployees(updatedEmployees);

    // CLEAR EDIT MODE

    setEditingEmployee(null);
  };

  // =====================================
  // STATS
  // =====================================

  const filteredEmployees = employees.filter((employee) => {
    return employee.name.toLowerCase().includes(search.toLowerCase());
  });

  const sortedEmployees = [...filteredEmployees];

  if (sortBy === "name") {
    sortedEmployees.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy === "salary") {
    sortedEmployees.sort((a, b) => b.salary - a.salary);
  }

  const totalEmployees = filteredEmployees.length;

  const activeEmployees = filteredEmployees.filter(
    (employee) => employee.active,
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => !employee.active,
  ).length;

  return (
    <main className="min-h-screen bg-gray-100">
      {/* HEADER */}

      <Header />

      {/* DASHBOARD CONTENT */}

      <section className="max-w-7xl mx-auto p-8">
        {/* PAGE TITLE */}

        <div className="mb-8">
          <h2 className="text-4xl font-bold">Dashboard Overview</h2>

          <p className="text-gray-600 mt-2">
            Track employee information and statistics
          </p>
        </div>

        {/* STATS */}

        <DashboardStats
          totalEmployees={totalEmployees}
          activeEmployees={activeEmployees}
          inactiveEmployees={inactiveEmployees}
        />

        {/* EMPLOYEE TABLE */}

        <div className="bg-white p-6 rounded-2xl shadow-md mt-10">
          <h2 className="text-2xl font-bold mb-5">Search Employees</h2>

          <input
            type="text"
            placeholder="Search By Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg"
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg mt-4"
          >
            <option value="">Sort Employees</option>

            <option value="name">Name A-Z</option>

            <option value="salary">Salary High-Low</option>
          </select>
        </div>

        <EmployeeTable
          employees={sortedEmployees}
          onDeleteEmployee={handleDeleteEmployee}
          onEditEmployee={handleEditEmployee}
        />

        {/* EMPLOYEE FORM */}

        <EmployeeForm
          employees={employees}
          onAddEmployee={handleAddEmployee}
          editingEmployee={editingEmployee}
          onUpdateEmployee={handleUpdateEmployee}
        />
      </section>
      <footer className="text-center py-8 text-gray-500">
        Built with Next.js, TypeScript & Tailwind CSS
      </footer>
    </main>
  );
}
