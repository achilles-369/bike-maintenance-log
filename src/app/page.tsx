export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-4xl font-bold text-green-700 mb-2">
          ZX-10R Maintenance Log
        </h1>

        <p className="text-gray-600 mb-8">
          Motorcycle Maintenance Record
        </p>

        <h2 className="text-2xl font-semibold mb-4">
          Latest Maintenance
        </h2>

        <ul className="space-y-2 text-lg">
          <li>✅ Chain Cleaning</li>
          <li>✅ Chain Lubrication</li>
          <li>✅ Tire Pressure Check</li>
        </ul>

        <div className="mt-8 p-4 bg-green-50 rounded">
          <p className="font-semibold">
            Mileage: 23,000 km
          </p>
        </div>
      </div>
    </main>
  );
}