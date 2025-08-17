import React from "react";
import { Search } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-6 bg-white border-b border-gray-100 shadow-sm">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        {/* Logo Icon - Three vertical bars */}
        <div className="flex space-x-1">
          <div className="w-1 h-5 bg-black rounded-sm"></div>
          <div className="w-1 h-5 bg-black rounded-sm"></div>
          <div className="w-1 h-5 bg-black rounded-sm"></div>
        </div>
        <span className="text-2xl font-semibold text-black">HealthRate</span>
      </div>

      {/* Right-side menu */}
      <div className="flex items-center space-x-10">
        {/* Search Icon */}
        <button className="text-gray-600 hover:text-black transition-colors p-2">
          <Search className="w-6 h-6" />
        </button>

        {/* Navigation Links */}
        <button className="text-sm font-medium text-gray-800 hover:text-black transition-colors px-3 py-2">
          Browse
        </button>
        <button className="text-sm font-medium text-gray-800 hover:text-black transition-colors px-3 py-2">
          Help
        </button>

        {/* Avatar */}
        <img
          src="https://avatars.githubusercontent.com/u/171753570?s=400&u=070ca38e145f1328455a034a422428b44565912c&v=4"
          alt="User Avatar"
          className="w-10 h-10 rounded-full object-cover ml-4"
        />
      </div>
    </nav>
  );
};

export default Navbar;
