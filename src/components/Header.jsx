import { BellIcon, Cog6ToothIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function Header() {
  return (
     <header className="flex items-center justify-between px-8 py-4 bg-gray-100 border-b shadow-sm">
      {/* Left: Logo + Tabs */}
      <div className="flex items-center space-x-50">
        {/* Logo */}
        

        {/* Navigation Tabs */}
        <nav className="flex space-x-8 text-sm font-medium text-gray-500">
          <a href="#" className="hover:text-gray-900">Dashboard</a>
          <a href="#" className="hover:text-gray-900">Cards</a>
          <a href="#" className="hover:text-gray-900">Workflow</a>
          <a href="#" className="hover:text-gray-900">Notifications</a>
          <a href="#" className="hover:text-gray-900">Settings</a>
        </nav>
      </div>

      {/* Middle: Search */}
      <div className="flex-1 flex justify-center px-8">
        <div className="relative w-56">
          <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search Content ..."
            className="w-full pl-9 pr-4 py-1.5 rounded-md bg-gray-50 text-sm border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
        </div>
      </div>

      {/* Right: Profile + Icons */}
      <div className="flex items-center space-x-6">
        {/* Notification Icon */}
        <BellIcon className="h-6 w-6 text-gray-500 cursor-pointer hover:text-blue-500" />

        {/* Settings Icon */}
        <Cog6ToothIcon className="h-6 w-6 text-gray-500 cursor-pointer hover:text-blue-500" />

        {/* Profile */}
        <div className="flex items-center space-x-3">
          <img
            src="https://i.pravatar.cc/40?img=3"
            alt="profile"
            className="w-9 h-9 rounded-full border border-gray-200 shadow-sm"
          />
          <div className="leading-tight">
            <p className="font-semibold text-gray-800 text-sm">Jackson D.</p>
            <p className="text-gray-400 text-xs">Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}
