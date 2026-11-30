import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MusicPlayer from "../components/common/MusicPlayer";
import ScrollProgress from "../components/common/ScrollProgress";

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/60 pointer-events-none z-0"></div>
      <ScrollProgress />
      <Navbar />
      <main className="flex-grow pt-16 relative z-10">
        <Outlet />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <MusicPlayer />
    </div>
  );
};

export default Layout;
