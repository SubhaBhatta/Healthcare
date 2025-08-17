import React from "react";
import Doctor from "../assets/doctor.png";
import { Mail, Phone, MapPin } from "lucide-react";

export default function DoctorCard({ doctor }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 w-100 mx-0">
      {/* Doctor Image */}
      <div className="flex justify-center mb-6">
        <img
          src={Doctor}
          alt={doctor.name}
          className="w-80 h-120 object-cover rounded-3xl"
        />
      </div>

      {/* Contact Info */}
      <div className="space-y-3 text-gray-900 text-sm">
        <p className="flex items-center gap-3">
          <MapPin size={28} /> {doctor.location}
        </p>

        <p className="flex items-center gap-3">
          <Phone size={28} /> {doctor.phone}
        </p>

        <p className="flex items-center gap-3">
          <Mail size={28} /> {doctor.email}
        </p>
      </div>

      {/* Languages */}
      <div className="mt-5 text-sm text-gray-700 space-y-2">
        {doctor.languages.map((lang, index) => (
          <p key={index}> • {lang}</p>
        ))}
      </div>
    </div>
  );
}
