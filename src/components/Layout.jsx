import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen text-gray-800">
      <Header />
      <main className="flex-grow">
        <Outlet /> {/* This is where the page content (HomePage, SignInPage, etc.) will be rendered */}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;