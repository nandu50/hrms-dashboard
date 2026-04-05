"use client";
import { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";


const stats = [
  { label: "Total Employees", value: 124, icon: "👥", color: "bg-blue-100 text-blue-700" },
  { label: "Present Today",   value: 98,  icon: "✅", color: "bg-green-100 text-green-700" },
  { label: "On Leave",        value: 12,  icon: "🏖️", color: "bg-yellow-100 text-yellow-700" },
  { label: "New Joinings",    value: 5,   icon: "🆕", color: "bg-purple-100 text-purple-700" },
];

const attendanceData = [
  { month: "Oct", present: 110, absent: 14 },
  { month: "Nov", present: 105, absent: 19 },
  { month: "Dec", present: 95,  absent: 29 },
  { month: "Jan", present: 115, absent: 9  },
  { month: "Feb", present: 108, absent: 16 },
  { month: "Mar", present: 98,  absent: 26 },
];

export default function DashboardPage() {
  const [role, setRole] = useState("");
   useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setRole(user.role || "employee");
  }, []);
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Welcome back, Nandu 👋</h2>
        <p className="text-gray-500 mt-1">Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4">
            <div className={`text-3xl p-3 rounded-xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Role-Based UI */}
{role === "admin" && (
  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-8 flex items-center gap-3">
    <span className="text-2xl">🔐</span>
    <div>
      <p className="font-semibold text-blue-700">Admin Access</p>
      <p className="text-sm text-blue-500">You can manage employees, approve leaves, and view all reports.</p>
    </div>
  </div>
)}

{role === "employee" && (
  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-8 flex items-center gap-3">
    <span className="text-2xl">👤</span>
    <div>
      <p className="font-semibold text-gray-700">Employee View</p>
      <p className="text-sm text-gray-500">You can view your attendance and apply for leave.</p>
    </div>
  </div>
)}

      {/* Bar Chart */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-6">
          Monthly Attendance Overview
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={attendanceData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 13 }} />
            <YAxis tick={{ fontSize: 13 }} />
            <Tooltip />
            <Bar dataKey="present" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Present" />
            <Bar dataKey="absent"  fill="#f87171" radius={[6, 6, 0, 0]} name="Absent" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}