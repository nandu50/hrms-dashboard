"use client";

import { useState } from "react";

const employeesData = [
  { id: 1,  name: "Ravi Kumar",    role: "Frontend Dev",  dept: "Engineering", status: "Active",   avatar: "RK" },
  { id: 2,  name: "Priya Sharma",  role: "HR Manager",    dept: "HR",          status: "Active",   avatar: "PS" },
  { id: 3,  name: "Amit Singh",    role: "Backend Dev",   dept: "Engineering", status: "On Leave", avatar: "AS" },
  { id: 4,  name: "Neha Patel",    role: "UI Designer",   dept: "Design",      status: "Active",   avatar: "NP" },
  { id: 5,  name: "Suresh Reddy",  role: "DevOps",        dept: "Engineering", status: "Inactive", avatar: "SR" },
  { id: 6,  name: "Kavya Nair",    role: "QA Engineer",   dept: "QA",          status: "Active",   avatar: "KN" },
  { id: 7,  name: "Rahul Verma",   role: "Product Mgr",   dept: "Product",     status: "Active",   avatar: "RV" },
  { id: 8,  name: "Anjali Gupta",  role: "Data Analyst",  dept: "Analytics",   status: "On Leave", avatar: "AG" },
  { id: 9,  name: "Vikram Joshi",  role: "Mobile Dev",    dept: "Engineering", status: "Active",   avatar: "VJ" },
  { id: 10, name: "Sneha Iyer",    role: "Scrum Master",  dept: "Product",     status: "Inactive", avatar: "SI" },
];

const statusColors: any = {
  "Active":    "bg-green-100 text-green-700",
  "On Leave":  "bg-yellow-100 text-yellow-700",
  "Inactive":  "bg-red-100 text-red-700",
};

const departments = ["All", "Engineering", "HR", "Design", "QA", "Product", "Analytics"];

export default function EmployeesPage() {
  const [search, setSearch]     = useState("");
  const [dept, setDept]         = useState("All");
  const [status, setStatus]     = useState("All");

  const filtered = employeesData.filter((emp) => {
    const matchSearch = emp.name.toLowerCase().includes(search.toLowerCase()) ||
                        emp.role.toLowerCase().includes(search.toLowerCase());
    const matchDept   = dept   === "All" || emp.dept   === dept;
    const matchStatus = status === "All" || emp.status === status;
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Employees</h2>
          <p className="text-gray-500 mt-1">Manage your team members</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
          + Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 flex flex-wrap gap-4">
        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search by name or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-48 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Department Filter */}
        <select
          value={dept}
          onChange={(e) => setDept(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {departments.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {["All", "Active", "On Leave", "Inactive"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-4 text-left">Employee</th>
              <th className="px-6 py-4 text-left">Department</th>
              <th className="px-6 py-4 text-left">Role</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                  No employees found
                </td>
              </tr>
            ) : (
              filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-gray-50 transition">
                  {/* Avatar + Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-xs">
                        {emp.avatar}
                      </div>
                      <span className="font-medium text-gray-800">{emp.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{emp.dept}</td>
                  <td className="px-6 py-4 text-gray-600">{emp.role}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[emp.status]}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-xs font-medium mr-3">
                      View
                    </button>
                    <button className="text-red-500 hover:underline text-xs font-medium">
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 text-xs text-gray-400 border-t border-gray-100">
          Showing {filtered.length} of {employeesData.length} employees
        </div>
      </div>
    </div>
  );
}