import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Servicessection from "./components/Servicesection";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Eventssection from "./components/Eventssection";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Servicessection />
      <Testimonials />
      <Eventssection />
      <Contacts />
      <Footer />
    </>
  );
}

export default App;
