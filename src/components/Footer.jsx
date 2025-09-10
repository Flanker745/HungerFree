import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="container mx-auto text-center">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} HungerFree. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;