import React, { useEffect, useState } from "react";
import DoctorCard from "./components/DoctorCard.jsx";
import Ratings from "./components/Ratings.jsx";
import VisitReasons from "./components/VisitReasons.jsx";
import Activities from "./components/Activities.jsx";
import AppointmentBooking from "./components/AppointmentBooking.jsx";
import Navbar from "./components/Navbar.jsx";
import "./App.css";

function App() {
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    fetch("/doctor.json")
      .then((res) => res.json())
      .then((data) => setDoctor(data));
  }, []);

  if (!doctor) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 md:pl-6 md:pr-2 font-poppins py-6">
      <Navbar />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
        {/* Left: Doctor Info */}
        <div className="col-span-1 md:pr-3">
          <DoctorCard doctor={doctor} />
        </div>

        {/* Middle: Ratings & Charts */}
        <div className="col-span-1 space-y-6 md:pr-3">
          <Ratings doctor={doctor} />
          <VisitReasons reasons={doctor.visitReasons} />
          <Activities activities={doctor.activities} />
        </div>

        {/* Right: Booking (flush right) */}
        <div className="col-span-1 md:pr-3">
          <AppointmentBooking appointments={doctor.appointments} />
        </div>
      </div>
    </div>
  );
}

export default App;
