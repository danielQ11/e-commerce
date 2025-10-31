export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-900 text-white flex flex-col">
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        MyDashboard
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <a href="#" className="block p-2 rounded hover:bg-gray-700">Inicio</a>
        <a href="#" className="block p-2 rounded hover:bg-gray-700">Usuarios</a>
        <a href="#" className="block p-2 rounded hover:bg-gray-700">Reportes</a>
        <a href="#" className="block p-2 rounded hover:bg-gray-700">Configuración</a>
      </nav>
    </aside>
  );
}
