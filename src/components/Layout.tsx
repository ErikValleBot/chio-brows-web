import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, MessageSquare, Menu, Search } from "lucide-react";
import { motion } from "motion/react";

export function Navbar() {
  const location = useLocation();
  const isStudentPanel = location.pathname === "/student-panel";

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm shadow-zinc-200/50">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-headline italic text-zinc-800">
            Chio Brows Academy
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            <Link
              to="/courses"
              className={`${
                location.pathname === "/courses"
                  ? "text-rose-900 font-semibold border-b-2 border-rose-900"
                  : "text-zinc-600 hover:text-zinc-900"
              } pb-1 text-sm font-label tracking-wide transition-colors`}
            >
              Course Catalog
            </Link>
            <Link
              to="/shop"
              className={`${
                location.pathname === "/shop"
                  ? "text-rose-900 font-semibold border-b-2 border-rose-900"
                  : "text-zinc-600 hover:text-zinc-900"
              } pb-1 text-sm font-label tracking-wide transition-colors`}
            >
              Shop
            </Link>
            <Link
              to="/student-panel"
              className={`${
                location.pathname === "/student-panel"
                  ? "text-rose-900 font-semibold border-b-2 border-rose-900"
                  : "text-zinc-600 hover:text-zinc-900"
              } pb-1 text-sm font-label tracking-wide transition-colors`}
            >
              Student Panel
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-5">
          {location.pathname === "/shop" && (
            <div className="hidden md:flex items-center bg-zinc-100/50 px-3 py-1.5 rounded-md text-zinc-500">
              <Search className="w-4 h-4 mr-2" />
              <span className="text-xs font-label">Search essentials...</span>
            </div>
          )}
          <button className="p-2 text-zinc-700 hover:bg-zinc-100/50 rounded-md active:scale-95 duration-200 ease-in-out relative">
            <ShoppingCart className="w-5 h-5" />
            {location.pathname === "/shop" && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
            )}
          </button>
          <button className="p-2 text-zinc-700 hover:bg-zinc-100/50 rounded-md active:scale-95 duration-200 ease-in-out">
            <MessageSquare className="w-5 h-5" />
          </button>
          {isStudentPanel && (
            <div className="w-8 h-8 rounded-full bg-secondary overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdx6f-qpXF0X1K2agIviT759StDo1dUoAsKr8KGsg6mHh4xyQ3rrL6jqZkCplNtqw5MYsk1lEFst1Q5b0IKwaaXKhOxJZ6pNETxEru-j0gus-EVd2TYRMyK_3HNCzfwto5B4CfyE2NbWbLs_9xPGSXiIFDhbyIZev467dcGjN2lrRCu-wHzthVAlbMWExSQHPoYrHrT7NDUdj4gNxER4d316T6VZ4T1JZPE1j3-3-eD1oz2of_fGRm3a5JgqjxlM1b7xNCo5zb1w"
                alt="User"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
          <button className="md:hidden p-2 text-zinc-700">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-zinc-100 py-16">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <span className="font-headline text-2xl mb-4 block italic">Chio Brows Academy</span>
          <p className="text-zinc-600 text-sm leading-relaxed tracking-tight max-w-xs">
            Elevando el estándar del diseño de cejas a través de la educación de lujo y productos de excelencia.
          </p>
        </div>
        <div>
          <h5 className="font-headline text-sm mb-6 uppercase tracking-widest text-zinc-800">Academia</h5>
          <ul className="space-y-4">
            <li><Link to="/courses" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Todos los Cursos</Link></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Masterclasses</a></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Certificaciones</a></li>
            <li><Link to="/student-panel" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Student Login</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="font-headline text-sm mb-6 uppercase tracking-widest text-zinc-800">Explorar</h5>
          <ul className="space-y-4">
            <li><Link to="/shop" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Tienda Online</Link></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Sobre Chio</a></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Blog de Belleza</a></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Newsletter</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-headline text-sm mb-6 uppercase tracking-widest text-zinc-800">Legal</h5>
          <ul className="space-y-4">
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Privacidad</a></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Términos de Servicio</a></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Envíos & Devoluciones</a></li>
            <li><a href="#" className="text-zinc-600 text-sm hover:text-rose-800 transition-colors">Contacto</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-zinc-200">
        <p className="text-zinc-500 text-xs text-center font-body tracking-tight">
          © 2024 Chio Brows Academy. All Rights Reserved. Designed for Excellence.
        </p>
      </div>
    </footer>
  );
}
