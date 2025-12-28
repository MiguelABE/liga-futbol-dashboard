"use client";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm">
        <div className="p-6 font-bold text-xl border-b">
          ⚽ Liga Ficticia
        </div>

        <nav className="p-4 space-y-2">
          <button className="w-full text-left px-4 py-2 rounded hover:bg-gray-100">
            Dashboard
          </button>
          <button className="w-full text-left px-4 py-2 rounded hover:bg-gray-100">
            Equipos
          </button>
          <button className="w-full text-left px-4 py-2 rounded hover:bg-gray-100">
            Partidos
          </button>
          <button className="w-full text-left px-4 py-2 rounded hover:bg-gray-100">
            Estadísticas
          </button>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="h-16 bg-white border-b shadow-sm flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <div className="text-sm text-gray-500">
            Temporada 2025
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-sm text-gray-500">Equipos</p>
              <p className="text-3xl font-bold mt-2">12</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-sm text-gray-500">Partidos</p>
              <p className="text-3xl font-bold mt-2">38</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-sm text-gray-500">Goles</p>
              <p className="text-3xl font-bold mt-2">104</p>
            </div>
          </section>

          {/* Table */}
          <section className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Tabla General
            </h2>

            <table className="w-full text-sm">
              <thead className="text-left text-gray-500 border-b">
                <tr>
                  <th className="py-2">Pos</th>
                  <th>Equipo</th>
                  <th>Pts</th>
                  <th>GF</th>
                  <th>GC</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["1", "Tigres FC", "28", "30", "12"],
                  ["2", "Leones United", "25", "26", "15"],
                  ["3", "Águilas Rojas", "22", "24", "18"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b last:border-0">
                    {row.map((cell, i) => (
                      <td key={i} className="py-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </main>
      </div>
    </div>
  );
}
