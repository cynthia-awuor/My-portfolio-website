
import { useState } from 'react';
import Navbar from '/src/components/Navbar.jsx';
import Home from '/src/components/Home.jsx';
import About from '/src/components/About.jsx';
import Projects from '/src/components/Projects.jsx';
import Contacts from '/src/components/Contacts.jsx';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 text-white overflow-hidden">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Home />
      <About />
      <Projects />
      <Contacts />
    </div>
  );
}

export default App;
