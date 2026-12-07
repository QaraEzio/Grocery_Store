import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import { Banner } from "../components/Banner";
import { Footer } from "../components/Footer";
import { CartSidebar } from "../components/CartSidebar";
// import { Navbar } from '../components/Navbar'
// import {Navbar} from '../components/Navbar'
export const AppLayout = () => {
  return (
    <>
      <Banner />

      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer/>
     <CartSidebar/>
    </>
  );
};
