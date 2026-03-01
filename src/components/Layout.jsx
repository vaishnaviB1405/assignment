import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-black text-neutral-200 flex flex-col">

      {/* HEADER */}
      <header className="flex justify-between items-center px-12 py-6 border-b border-neutral-800">
        <Link
          to="/"
          className="font-serif text-2xl tracking-widest"
        >
          NOCTUA
        </Link>

        <Link
          to="/products"
          className="text-sm tracking-wider text-neutral-100 
          hover:text-amber-500 transition duration-300"
        >
          COLLECTION
        </Link>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow px-12">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="text-center py-10 text-neutral-200 text-sm border-t border-neutral-800">
        © 2026 Noctua Parfums
      </footer>
    </div>
  );
}