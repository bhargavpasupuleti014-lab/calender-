import React, { useState } from "react";

const EventCalendar = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const events = [
    { date: "2025-10-05", title: "Team Meeting", description: "Discuss project milestones" },
    { date: "2025-10-10", title: "Workshop", description: "React Advanced Workshop" },
    { date: "2025-10-16", title: "Client Call", description: "Quarterly review with client" },
    { date: "2025-10-20", title: "Hackathon", description: "Company-wide innovation event" },
  ];

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleDateClick = (day) => {
    const clickedDate = ${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")};
    setSelectedDate(clickedDate);
  };

  const selectedEvents = events.filter((event) => event.date === selectedDate);

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-lg rounded-2xl">
      <h2 className="text-xl font-bold text-center mb-4">
        {today.toLocaleString("default", { month: "long" })} {currentYear}
      </h2>
      <div className="grid grid-cols-7 gap-2 text-center">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="font-semibold text-gray-600">
            {day}
          </div>
        ))}
        {Array.from({ length: new Date(currentYear, currentMonth, 1).getDay() }).map((_, i) => (
          <div key={empty-${i}} />
        ))}
        {dates.map((day) => {
          const dateStr = ${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")};
          const isSelected = selectedDate === dateStr;
          const hasEvent = events.some((e) => e.date === dateStr);
          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              className={`p-2 rounded-lg border transition ${
                isSelected
                  ? "bg-blue-500 text-white"
                  : hasEvent
                  ? "border-blue-300 text-blue-700"
                  : "border-gray-200"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
      <div className="mt-6">
        {selectedDate ? (
          selectedEvents.length > 0 ? (
            selectedEvents.map((event, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg mb-2 border-l-4 border-blue-400">
                <h3 className="font-semibold">{event.title}</h3>
                <p className="text-sm text-gray-600">{event.description}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">No events for this date.</p>
          )
        ) : (
          <p className="text-center text-gray-500">Select a date to view events.</p>
        )}
      </div>
    </div>
  );
};

export default EventCalendar;