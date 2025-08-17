import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

const AppointmentBooking = () => {
  const [selectedDate, setSelectedDate] = useState(25);
  const [selectedTime, setSelectedTime] = useState("11:00 AM");
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showFullCalendar, setShowFullCalendar] = useState(false);

  const disabledDates = [5, 10, 15, 27, 19, 22];

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const morningSlots = ["9:00 AM", "10:00 AM", "11:00 AM"];
  const daySlots = ["12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM"];

  // Get week dates
  const getWeekDates = () => {
    const today = new Date();
    const currentDay = today.getDay();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - currentDay);

    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      weekDates.push(date.getDate());
    }
    return weekDates;
  };

  // Get days in month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    return days;
  };

  // Navigate months
  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  // Check if day is today
  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() && currentMonth.getMonth() === today.getMonth()
    );
  };

  const weekDates = getWeekDates();
  const fullMonthDays = getDaysInMonth(currentMonth);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 w-90 mx-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">
          Book an Appointment
        </h1>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">
            {months[currentMonth.getMonth()]}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={() => navigateMonth(1)}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar */}
      {!showFullCalendar ? (
        // Week View
        <div className="mb-4">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className="text-center text-xs text-gray-500 font-medium py-1"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {weekDates.map((date, index) => {
              const isDisabled = disabledDates.includes(date);
              return (
                <button
                  key={index}
                  onClick={() => !isDisabled && setSelectedDate(date)}
                  className={`
                    h-8 w-8 text-sm rounded-lg transition-colors
                    ${
                      isDisabled
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : ""
                    }
                    ${
                      date === selectedDate && !isDisabled
                        ? "bg-black text-white"
                        : !isDisabled && isToday(date)
                        ? "bg-gray-100 text-gray-900"
                        : !isDisabled
                        ? "text-gray-700 hover:bg-gray-100"
                        : ""
                    }
                  `}
                  disabled={isDisabled}
                >
                  {date}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        // Full Month View
        <div className="mb-4">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
              <div
                key={day}
                className="text-center text-xs text-gray-500 font-medium py-1"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {fullMonthDays.map((day, index) => {
              const isDisabled = disabledDates.includes(day);
              return (
                <button
                  key={index}
                  onClick={() => day && !isDisabled && setSelectedDate(day)}
                  className={`
                    h-8 w-8 text-sm rounded-lg transition-colors
                    ${!day ? "invisible" : ""}
                    ${
                      isDisabled
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : ""
                    }
                    ${
                      day === selectedDate && !isDisabled
                        ? "bg-black text-white"
                        : !isDisabled && isToday(day)
                        ? "bg-gray-100 text-gray-900"
                        : !isDisabled
                        ? "text-gray-700 hover:bg-gray-100"
                        : ""
                    }
                  `}
                  disabled={!day || isDisabled}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Toggle calendar view */}
      <button
        onClick={() => setShowFullCalendar(!showFullCalendar)}
        className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 mb-6 transition-colors py-1"
      >
        {showFullCalendar ? "Show week view" : "Show full calendar"}
        <ChevronDown
          className={`w-3 h-3 transition-transform ${
            showFullCalendar ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Time Selection */}
      <div className="mb-6">
        <h3 className="text-base font-medium text-gray-900 mb-4">Time</h3>

        {/* Morning */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">MORNING</h4>
          <div className="flex gap-2 flex-wrap">
            {morningSlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`
                  px-3 py-2 text-sm rounded-lg border transition-colors
                  ${
                    time === selectedTime
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                  }
                `}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Day */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">DAY</h4>
          <div className="flex gap-2 flex-wrap">
            {daySlots.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`
                  px-3 py-2 text-sm rounded-lg border transition-colors
                  ${
                    time === selectedTime
                      ? "bg-black text-white border-black"
                      : time === "3:00 PM"
                      ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                      : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                  }
                `}
                disabled={time === "3:00 PM"}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Book Button */}
      <button
        disabled={!selectedDate || !selectedTime}
        className="w-full py-3 px-5 rounded-xl font-medium text-sm transition-colors bg-[#defc03] hover:bg-lime-500 text-black"
      >
        Book Now
      </button>
    </div>
  );
};

export default AppointmentBooking;
