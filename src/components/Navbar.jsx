
import { Github, Linkedin } from 'lucide-react';

const Navbar = ({ activeSection, setActiveSection }) => {
  const navItems = ['Home', 'About', 'Projects', 'Experience', 'Contact'];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
           Portfolio
          </div>
          
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveSection(item.toLowerCase())}
                className={`relative px-4 py-2 rounded-full transition-all duration-300 hover:bg-white/10 ${
                  activeSection === item.toLowerCase() ? 'text-purple-400' : 'text-white/80'
                }`}
              >
                {item}
                {activeSection === item.toLowerCase() && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full"></div>
                )}
              </button>
            ))}
          </div>

          {/* Social Icons  */}
          <div className="flex items-center space-x-4">
            <a 
              href="https://linkedin.com/in/your-profile" 
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-110"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/cynthia-awuor"
              target="_blank"
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-110"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;