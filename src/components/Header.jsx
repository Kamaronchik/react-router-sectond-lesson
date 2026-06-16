import logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="relative max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-base">🇷🇺</span>
          <span className="text-sm text-gray-600">
            +998 (90)-606-66-66
          </span>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/">
            <img
              src={logo}
              alt="TRUE logo"
              className="h-10 object-contain"
            />
          </Link>
        </div>

        <button className="bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 transition-colors">
          ОСТАВИТЬ ЗАЯВКУ
        </button>
      </div>

      <nav className="border-t border-gray-100">
        <ul className="max-w-6xl mx-auto px-6 flex items-center justify-center gap-12 py-3">
          <li>
            <Link
              to="/brand-page"
              className="text-xs font-semibold text-gray-600 hover:text-cyan-500 tracking-wider transition-colors whitespace-nowrap"
            >
              О БРЕНДЕ
            </Link>
          </li>

          <li>
            <Link
              
              className="text-xs font-semibold text-gray-600 hover:text-cyan-500 tracking-wider transition-colors whitespace-nowrap"
            >
              ПРОДУКЦИЯ
            </Link>
          </li>

          <li>
            <Link
              to="/advantages-page"
              className="text-xs font-semibold text-gray-600 hover:text-cyan-500 tracking-wider transition-colors whitespace-nowrap"
            >
              ПРЕИМУЩЕСТВА
            </Link>
          </li>

          <li>
            <Link
              to="/club-page"
              className="text-xs font-semibold text-gray-600 hover:text-cyan-500 tracking-wider transition-colors whitespace-nowrap"
            >
              ОТКРЫТЬ КЛУБ
            </Link>
          </li>

          <li>
            <Link
              to="/contacts"
              className="text-xs font-semibold text-gray-600 hover:text-cyan-500 tracking-wider transition-colors whitespace-nowrap"
            >
              КОНТАКТЫ
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;