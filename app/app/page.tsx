export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          Leaderboard App
        </h1>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Leaderboard</h2>
          <p className="text-gray-600">Your leaderboard will appear here</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-semibold mb-4">Log Activity</h2>
          <p className="text-gray-600">Log your activities here</p>
        </div>
      </div>
    </main>
  );
}
