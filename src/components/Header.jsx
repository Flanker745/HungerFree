import React from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png"
const Header = () => {
  return (
    <header className="bg-white shadow-sm py-4 sticky top-0 z-50">
      <nav className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold text-secondary rounded-lg">
          <img src={logo} className='w-[300px] bg-blac' alt="" />
        </Link>
        <ul className="flex space-x-6 items-center">
          <li><a href="#about" className="text-gray-600 hover:text-secondary font-semibold transition-colors">About</a></li>
          <li><a href="#howitworks" className="text-gray-600 hover:text-secondary font-semibold transition-colors">How It Works</a></li>
          <li>
            <Link to="/signup">
              <button className="bg-primary text-white font-semibold py-2 px-6 rounded-full shadow-lg hover:bg-indigo-700 transition-colors transform hover:scale-105">
                Join Us
              </button>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;