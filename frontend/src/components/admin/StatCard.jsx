function StatCard({ title, value, color }) {
  return (
    <div
      className={`${color} rounded-xl p-6 text-white shadow-lg`}
    >
      <h2 className="text-lg">{title}</h2>

      <h1 className="text-4xl font-bold mt-3">
        {value}
      </h1>
    </div>
  );
}

export default StatCard;