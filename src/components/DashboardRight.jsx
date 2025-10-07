import StatCard from "./StatCard";

export default function DashboardRight() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* Left column: 2 cards */}
      <div className="flex flex-col gap-4">
   <StatCard
  title="Time At Work"
  time="2 h 43 min"
  compare="2 h 32"
  data={[10, 15, 12, 18, 20, 22, 25, 28, 30, 32]}
  color="#3b82f6"
  type="bar"
  height="100px"
  layout="modal"
/>

<StatCard
  title="Creativity"
  time="2 h 32 min"
  compare="2 h 32"
  data={[5, 10, 15, 20, 18, 22, 26, 24, 28, 30]}
  color="#8b5cf6"
  type="line"
  height="100px"
  layout="modal"
/>


      </div>

      {/* Right column: 3 cards */}
      <div className="flex flex-col gap-4">
        <StatCard
          title="Communication"
          time="1 h 21 min"
          change="+5%"
          data={[12, 15, 10, 14, 16, 11, 13]}
          color="#0ea5e9"
          type="bar"
          height="30px"
        />
        <StatCard
          title="Productivity"
          time="1 h 11 min"
          change="+5%"
          data={[10, 12, 11, 13, 14, 12, 10]}
          color="#a78bfa"
          type="bar"
          height="30px"
        />
        <StatCard
          title="Others"
          time="1 h 06 min"
          change="+21%"
          data={[5, 6, 7, 8, 6, 7, 9]}
          color="#22c55e"
          type="bar"
          height="30px"
        />
      </div>
    </div>
  );
}
