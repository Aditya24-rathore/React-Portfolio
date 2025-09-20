
import "./Tailwind.css"
import { Link } from "react-router-dom";
import img2 from "./assets/react.svg";

function Navbar() {
  return (
    <header className="flex justify-between items-center px-6 py-3 border shadow-md">
      <img src={img2} alt="Logo" className="h-10 w-auto" />

      <nav>
        <ul className="flex gap-6 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-600">Home</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-600">About</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-600">Contact</Link>
          </li>
        </ul>
      </nav>

      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Book
      </button>
    </header>
  );
}

export default Navbar;
