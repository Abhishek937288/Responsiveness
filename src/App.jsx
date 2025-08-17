import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rightsection from "./components/Rightsection";

const App = () => {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Rightsection />
     
      </main>
    </>
  );
};

export default App;
