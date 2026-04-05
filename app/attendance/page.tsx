"use client";

import { useState } from "react";

const attendanceMap: any = {
  1: "present", 2: "present", 3: "absent", 4: "present", 5: "leave",
  6: "present", 7: "present", 8: "present", 9: "absent", 10: "present",
  11: "present", 12: "leave", 13: "present", 14: "present", 15: "present",
  16: "absent", 17: "present", 18: "present", 19: "present", 20: "present",
  21: "leave", 22: "present", 23: "present", 24: "absent", 25: "present",
  26: "present", 27: "present", 28: "present",
};

const statusStyles: any = {
  present: "bg-green-100 text-green-700 border-green-200",
  absent:  "bg-red-100 text-red-600 border-red-200",
  leave:   "bg-yellow-100 text-yellow-700 border-yellow-200",
  none:    "bg-white text-gray-400 border-gray-100",
};

const statusLabel: any = {
  present: "P",
  absent:  "A",
  leave:   "L",
  none:    "",
};

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function AttendancePage() {
  const [month] = useState("March 2025");

  // March 2025 starts on Saturday = index 6
  const startDay = 6;
  const totalDays = 31;

  const cells = [
    ...Array(startDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const present  = Object.values(attendanceMap).filter((v) => v === "present").length;
  const absent   = Object.values(attendanceMap).filter((v) => v === "absent").length;
  const leave    = Object.values(attendanceMap).filter((v) => v === "leave").length;

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Attendance Calendar</h2>
        <p className="text-gray-500 mt-1">Monthly attendance overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
          <p className="text-3xl font-bold text-green-600">{present}</p>
          <p className="text-sm text-green-700 mt-1">Present Days</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center">
          <p className="text-3xl font-bold text-red-500">{absent}</p>
          <p className="text-sm text-red-600 mt-1">Absent Days</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center">
          <p className="text-3xl font-bold text-yellow-600">{leave}</p>
          <p className="text-sm text-yellow-700 mt-1">Leave Days</p>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-700">{month}</h3>
          {/* Legend */}
          <div className="flex gap-4 text-xs">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-green-400 inline-block"></span> Present
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-red-400 inline-block"></span> Absent
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block"></span> Leave
            </span>
          </div>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 mb-2">
          {days.map((d) => (
            <div key={d} className="text-center text-xs font-semibold text-gray-400 py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Date Cells */}
        <div className="grid grid-cols-7 gap-2">
          {cells.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} />;
            const status = attendanceMap[day] || "none";
            return (
              <div
                key={day}
                className={`border rounded-xl p-2 text-center cursor-pointer hover:scale-105 transition-transform ${statusStyles[status]}`}
              >
                <p className="text-xs font-semibold">{day}</p>
                <p className="text-xs font-bold mt-1">{statusLabel[status]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}