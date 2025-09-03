export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Barra superior */}
      <nav className="bg-purple-300 text-white px-6 py-4 flex justify-between items-center shadow">
        {/* Logo o nombre */}
        <h1 className="text-2xl font-bold">Mi Página</h1>

        {/* Links de navegación */}
        <ul className="flex gap-6">
          <li className="hover:text-gray-200 cursor-pointer">Inicio</li>
        </ul>
      </nav>

      {/* Contenido principal */}
      <div className="p-6">
        <h2 className="text-xl font-semibold">Bienvenido 👋</h2>
        <p className="mt-2 text-gray-700">
          contenido de página
        </p>
      </div>
    </div>
  );
}
