// components/About.jsx
import { useState } from 'react';
import { Code, Palette, Database, Download, ExternalLink } from 'lucide-react';

const About = () => {
  const [activeTab, setActiveTab] = useState('skills');

  const skills = [
    { name: 'React', level: 90, category: 'Frontend' },
    { name: 'JavaScript', level: 85, category: 'Frontend' },
    { name: 'TypeScript', level: 80, category: 'Frontend' },
    { name: 'Node.js', level: 75, category: 'Backend' },
    { name: 'Python', level: 70, category: 'Backend' },
    { name: 'PostgreSQL', level: 75, category: 'Database' },
    { name: 'MongoDB', level: 70, category: 'Database' },
    { name: 'Figma', level: 65, category: 'Design' },
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '2+', label: 'Years Experience' },
    { number: '25+', label: 'Happy Clients' },
    { number: '100%', label: 'Success Rate' },
  ];

  const companies = [
    { name: 'Google', logo: '🔍' },
    { name: 'Microsoft', logo: '🪟' },
    { name: 'Apple', logo: '🍎' },
    { name: 'Meta', logo: '📘' },
    { name: 'Netflix', logo: '🎬' },
    { name: 'Spotify', logo: '🎵' },
  ];

  // CV Download handler
  const handleDownloadCV = () => {
    // Create a link element
    const link = document.createElement('a');
    link.href = '/My_CV.pdf'; // Path to your CV in public folder
    link.download = 'Awuor_CV.pdf'; // Name for downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // View online CV handler (optional - if you have an online version)
  const handleViewCV = () => {
    window.open('/Awuor_CV.pdf', '_blank');
  };

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About{' '}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Passionate full-stack developer with a love for creating beautiful, functional web experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-semibold mb-4">My Story</h3>
              <p className="text-white/70 leading-relaxed mb-4">
                I'm a passionate full-stack developer with over 2 years of experience creating 
                digital solutions that make a difference. My journey began with curiosity about 
                how websites work, and has evolved into a deep love for crafting user-centric applications.
              </p>
              <p className="text-white/70 leading-relaxed mb-6">
                I specialize in React, Node.js, and modern web technologies. When I'm not coding, 
                you'll find me exploring new frameworks, contributing to open source, or mentoring 
                aspiring developers.
              </p>
              
              {/* CV Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleDownloadCV}
                  className="group flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105"
                >
                  <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Download CV
                </button>
                
                <button
                  onClick={handleViewCV}
                  className="flex items-center justify-center px-6 py-3 border border-white/20 rounded-full font-semibold backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  View Online
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Skills/Experience Tabs */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            {/* Tab Navigation */}
            <div className="flex space-x-1 mb-8 bg-white/10 rounded-lg p-1">
              {['skills', 'experience'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                    activeTab === tab
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">Technical Skills</h3>
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-white/70">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'experience' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold mb-4">Experience</h3>
                <div className="space-y-6">
                  <div className="border-l-2 border-purple-500 pl-4">
                    <h4 className="font-semibold">Senior Full-Stack Developer</h4>
                    <p className="text-purple-400">Tech Company • 2023 - Present</p>
                    <p className="text-white/70 mt-2">
                      Leading development of enterprise web applications using React, Node.js, and PostgreSQL.
                    </p>
                  </div>
                  <div className="border-l-2 border-pink-500 pl-4">
                    <h4 className="font-semibold">Frontend Developer</h4>
                    <p className="text-pink-400">Startup Inc • 2022 - 2023</p>
                    <p className="text-white/70 mt-2">
                      Built responsive web applications and improved user experience for 50k+ users.
                    </p>
                  </div>
                  <div className="border-l-2 border-violet-500 pl-4">
                    <h4 className="font-semibold">Junior Developer</h4>
                    <p className="text-violet-400">Dev Agency • 2021 - 2022</p>
                    <p className="text-white/70 mt-2">
                      Developed client websites and learned modern web development practices.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Companies Section */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-8">Trusted by companies like</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {companies.map((company, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 flex flex-col items-center"
              >
                <div className="text-3xl mb-2">{company.logo}</div>
                <div className="text-sm text-white/70">{company.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;