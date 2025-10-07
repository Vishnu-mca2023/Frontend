import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DashboardCard from "./components/DashboardCard";
import DashboardRight from "./components/DashboardRight";

function App() {
  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <div className="ml-64 flex-1 relative z-10">
        <Header />
        <main className="p-6">
          {/* Side-by-side layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* Left: Main chart */}
            <DashboardCard />

            {/* Right: All 5 stat cards stacked */}
            <DashboardRight />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

