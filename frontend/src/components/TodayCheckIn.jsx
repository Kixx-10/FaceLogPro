import React, { useEffect, useState } from "react";
import api from "../../api";

function TodayCheckIn() {
  const [todayCheckIn, setTodayCheckIn] = useState([]);

  useEffect(() => {
    const fetchTodayCheckIn = async () => {
      try {
        const response = await api.get("/todayCheckIn");
        console.log("Today's Check-Ins:", response.data.attendances);
        setTodayCheckIn(response.data.attendances);
      } catch (err) {
        console.error("Error fetching today's check-ins:", err);
      }
    };

    fetchTodayCheckIn();
  }, []);

  // Myanmar Time Formatter
  const formatMyanmarTime = (date) => {
    return new Date(date).toLocaleString("en-GB", {
      timeZone: "Asia/Yangon",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).replace(",", "");
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-indigo-500 mb-4">
        This is Today Attendances
      </h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          
          {/* Table Head */}
          <thead className="bg-indigo-100">
            <tr className="text-left">
              <th className="border px-4 py-2">No</th>
              <th className="border px-4 py-2">Emp-ID</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Department</th>
              <th className="border px-4 py-2">Check-In Time</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {todayCheckIn.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  No check-ins today
                </td>
              </tr>
            ) : (
              todayCheckIn.map((user, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{user.emp_id}</td>
                  <td className="border px-4 py-2">{user.name}</td>
                  <td className="border px-4 py-2">{user.department}</td>
                  <td className="border px-4 py-2">
                    {formatMyanmarTime(user.checkInTime)}
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default TodayCheckIn;