import Navbar from "./component/navbar/Navbar";
import Hero from "./component/main/hero/Hero";
import About from "./component/main/About/About";
import Projects from "./component/main/project/Projects";
import Contact from "./component/main/contacts/Contact";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
