import React from 'react';
import SidebarIcon from './SidebarIcon';
import { sidebarItems } from './sidebarData';

const Sidebar = () => {
  return (
    <aside className="h-screen w-20 bg-gray-900 text-white flex flex-col items-center py-4">
      {/* Profile */}
      <div className="mb-6">
        <img src="/profile.jpg" alt="User" className="w-10 h-10 rounded-full" />
      </div>

      {/* Navigation Icons */}
      <nav className="flex flex-col gap-6">
        {sidebarItems.map((item, index) => (
          <SidebarIcon key={index} icon={item.icon} label={item.label} />
        ))}
      </nav>

      {/* Communication Tools */}
      <div className="mt-auto flex flex-col gap-4">
        <SidebarIcon icon="💬" label="Chat" />
        <SidebarIcon icon="🔔" label="Notifications" />
      </div>
    </aside>
  );
};

export default Sidebar;
