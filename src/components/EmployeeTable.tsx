import { Employee } from "../types/employee";

type EmployeeTableProps = {
  employees: Employee[];

  onDeleteEmployee: (id: number) => void;
  onEditEmployee: (employee: Employee) => void;
};

export default function EmployeeTable({
  employees,
  onDeleteEmployee,
  onEditEmployee,
}: EmployeeTableProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md mt-10 overflow-x-auto">
      {/* TITLE */}

      <div className="mb-6">
        <h2 className="text-2xl font-bold">Employee List</h2>

        <p className="text-gray-500 mt-1">Manage all employees here</p>
      </div>

      {/* TABLE */}

      <table className="w-full border-collapse">
        {/* TABLE HEADER */}

        <thead>
          <tr className="bg-black text-white">
            <th className="text-left p-4">ID</th>

            <th className="text-left p-4">Name</th>

            <th className="text-left p-4">Email</th>

            <th className="text-left p-4">Department</th>

            <th className="text-left p-4">Salary</th>

            <th className="text-left p-4">Status</th>

            <th className="text-left p-4">Actions</th>
          </tr>
        </thead>

        {/* TABLE BODY */}

        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr
                key={employee.id}
                className="border-b hover:bg-gray-100 transition"
              >
                <td className="p-4">{employee.id}</td>

                <td className="p-4 font-semibold">{employee.name}</td>

                <td className="p-4">{employee.email}</td>

                <td className="p-4">{employee.department}</td>

                <td className="p-4">₹{employee.salary}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm text-white ${
                      employee.active ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {employee.active ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="p-4 flex gap-3">
                  <button
                    onClick={() => onEditEmployee(employee)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDeleteEmployee(employee.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="text-center p-10 text-gray-500">
                No Employees Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
