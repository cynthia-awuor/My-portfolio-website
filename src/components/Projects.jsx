// components/Projects.jsx
import { ExternalLink, Github } from 'lucide-react';
// Force deployment update-icons changed
const Projects = () => {
  const projects = [
    {
      title: 'Huduma Voice platform',
      description: 'Full-stack voice platform solution with React, Node.js, and NLP integration. Features include user authentication, product management, and secure payments.',
      tech: ['React', 'Node.js', 'MySQL', 'Tailwind.css'],
      image: '🎤',
      demoLink: 'https://react-project-i1g4.vercel.app/',
      githubLink: 'https://github.com/cynthia-awuor/react-project.git',
      featured: true
    },
    {
      title: 'Huduma Multilingual USSD',
      description: 'Huduma Multilingual USSD – A USSD platform offering Finance, Health, Agriculture, and Transport services in Kiswahili, Kikuyu, Luo, and Kamba, with offline access ',
      tech: ['React', 'Node.js', 'MySQL', 'Express.js'],
      image: '📱',
      demoLink: 'https://your-demo-link.com',
      githubLink: 'https://github.com/cynthia-awuor/USSD-project.git',
      featured: true
    },
    {
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website built with React and Tailwind CSS, featuring smooth animations and glassmorphism design.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      image: '👩‍💻',
      demoLink: 'https://your-portfolio.com',
      githubLink: 'https://github.com/your-username/portfolio',
      featured: false
    },
    {
      title: 'Weather App',
      description: 'Beautiful weather application with location-based forecasts, interactive maps, and detailed weather insights.',
      tech: ['React', 'OpenWeather API', 'CSS3'],
      image: '🌤️',
      demoLink: 'https://your-demo-link.com',
      githubLink: 'https://github.com/your-username/weather-app',
      featured: false
    }, 
    {
      title: 'Chat Application',
      description: 'Real-time chat application with multiple rooms, file sharing, and end-to-end encryption for secure communication.',
      tech: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
      image: '💬',
      demoLink: 'https://your-chat-app.com',
      githubLink: 'https://github.com/your-username/chat-app',
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Featured Projects */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-center text-white/60 mb-12 max-w-2xl mx-auto">
            Here are some of my favorite projects that showcase my skills and passion for creating amazing user experiences.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/10"
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{project.image}</div>
                    <div className="flex space-x-2">
                      <a 
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-110"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a 
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-110"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-3 text-white group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/70 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-white/80">
            Other Projects
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <div
                key={index}
                className="group rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-3xl">{project.image}</div>
                    <div className="flex space-x-2">
                      <a 
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                      <a 
                        href={project.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  
                  <h4 className="text-lg font-semibold mb-2 text-white group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-white/70 text-xs mb-4 leading-relaxed">
                    {project.description.split('.')[0]}.
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <span 
                        key={i} 
                        className="px-2 py-0.5 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-white/10 text-white/60">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
