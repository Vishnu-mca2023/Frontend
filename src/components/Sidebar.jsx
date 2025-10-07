import {
  HomeIcon,
  CreditCardIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  InboxIcon,
  BellIcon,
  CameraIcon,
} from "@heroicons/react/24/outline";

const menuItems = [
  { name: "Main Page", icon: HomeIcon, active: true },
  { name: "Payments", icon: CreditCardIcon, badge: "2", badgeColor: "bg-red-500" },
  { name: "Cards", icon: ChartBarIcon },
  { name: "Services", icon: ChatBubbleLeftRightIcon },
  { name: "Chats", icon: ChatBubbleLeftRightIcon, badge: "24", badgeColor: "bg-teal-500" },
  { name: "Settings", icon: Cog6ToothIcon },
  { name: "Inbox", icon: InboxIcon },
  { name: "Notifications", icon: BellIcon },
];

const users = [
  { id: 1, name: "Peter Taylor", img: "https://i.pravatar.cc/40?img=5", status: "green", icon: CameraIcon, iconColor: "text-red-500" },
  { id: 2, name: "Szekeres Dalma", img: "https://i.pravatar.cc/40?img=6", status: "yellow" },
  { id: 3, name: "Balázs Annamária", img: "https://i.pravatar.cc/40?img=7", status: "green", icon: ChatBubbleLeftRightIcon, iconColor: "text-green-500" },
  { id: 4, name: "Leslie Alexander", img: "https://i.pravatar.cc/40?img=8", status: "green" },
  { id: 5, name: "Cameron Williamson", img: "https://i.pravatar.cc/40?img=9", status: "red", icon: CameraIcon, iconColor: "text-red-500" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-100 shadow flex flex-col justify-between fixed left-0 top-0 z-0">
      {/* Top Menu */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 px-6 py-4">Dashboard</h2>
        <nav className="mt-2 space-y-1">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`flex items-center justify-between px-6 py-3 text-sm font-medium transition ${
                item.active ? "bg-blue-100 text-blue-600" : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              <div className="flex items-center">
                <item.icon className="h-5 w-5 mr-3" />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className={`text-white text-xs px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </a>
          ))}
        </nav>
      </div>

      {/* Team Section in One Card */}
     {/* Team Section in One Card */}
<div className="border-t border-gray-300 p-4">
  <h3 className="text-gray-500 text-sm font-semibold mb-3">Team</h3>
  <div className="bg-white rounded-lg shadow-md p-4 space-y-3 z-10 relative">
    {users.map((user) => (
      <div key={user.id} className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <img src={user.img} alt={user.name} className="w-8 h-8 rounded-full" />
            {user.status && (
              <span
                className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
                  user.status === "green"
                    ? "bg-green-500"
                    : user.status === "yellow"
                    ? "bg-yellow-400"
                    : "bg-red-500"
                }`}
              />
            )}
          </div>
          <p className="text-gray-800 text-sm font-medium">{user.name}</p>
        </div>
        {user.icon && (
          <user.icon className={`h-4 w-4 ${user.iconColor}`} />
        )}
      </div>
    ))}
  

        </div>
      </div>
    </aside>
  );
}
