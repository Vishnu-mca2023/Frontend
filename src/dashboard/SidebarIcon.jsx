import React from 'react';

const SidebarIcon = ({ icon, label }) => {
  return (
    <div className="group relative flex justify-center items-center w-12 h-12 hover:bg-gray-700 rounded-lg cursor-pointer">
      <span className="text-xl">{icon}</span>
      <span className="absolute left-14 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
        {label}
      </span>
    </div>
  );
};

export default SidebarIcon;
