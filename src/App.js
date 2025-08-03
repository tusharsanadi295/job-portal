import React from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeCarousel from "./components/HomeCarousal";
import SearchSection from "./components/SearchSection";
import CategorySection from "./components/CategorySection";
import AboutSection from "./components/AboutSection";
import JobTabContent from "./components/JobTabContent";
import TestimonialCarousel from "./components/TestimonialCarousel";
import Register from "./pages/Register";
import Login from "./pages/Login";
import About from "./pages/About";
import Contact from "./pages/Contact";



function Home() {
  return (
    <>
      <Header />
      <HomeCarousel />
      <SearchSection />
      <CategorySection />
      <AboutSection />
      <JobTabContent />
      <TestimonialCarousel />
      <Footer />
    </>
  );
}

function App() {
  return (
    
  
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element = { <Login/>}/>
        <Route path="/About" element = { <About/>}/>
        <Route path="/Contact" element = { <Contact/>}/>

      </Routes>
    
  );
}

export default App;
