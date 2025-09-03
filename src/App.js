export default function App() {
  return (
    <div className="min-h-screen bg-purple-300">
      {/* Barra superior */}
      <nav className="bg-purple-600 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="text-2xl font-bold">Mi Página</h1>
        <ul className="flex gap-6">
          <li className="hover:text-gray-200 cursor-pointer">Inicio</li>
          <li className="hover:text-gray-200 cursor-pointer">Sobre mí</li>
          <li className="hover:text-gray-200 cursor-pointer">Contacto</li>
        </ul>
      </nav>

      {/* Caja de contenido */}
      <div className="flex justify-center mt-10">
        <div className="bg-white p-6 rounded-xl shadow-lg w-96">
          <h2 className="text-xl font-semibold text-gray-800">primera pagina</h2>
          <p className="mt-3 text-gray-600">
            <img src="/mono(yo).jpg" alt="foto" className="rounded-lg mb-4 w-full" />

          </p>
          <button className="mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
            ¡Haz clic!
          </button>
        </div>
      </div>
    </div>
  );
}
