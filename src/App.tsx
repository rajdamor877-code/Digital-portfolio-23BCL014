import { motion } from 'framer-motion';
import { 
  HardHat, 
  Ruler, 
  Building2, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Download, 
  ExternalLink,
  ChevronRight,
  Linkedin,
  Github,
  Award
} from 'lucide-react';

export default function App() {
  const skills = [
    "CAD", "AutoCAD", "Structural Design", "Time Management", 
    "Organization", "Critical Thinking", "Site Supervision", 
    "Construction Management", "Surveying", "MS Excel"
  ];

  const projects = [
    {
      title: "Building Design Project",
      description: "Complete design of a multi-story residential building focusing on structural integrity and space optimization.",
      tools: ["AutoCAD", "Structural Analysis"],
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      color: "bg-blue-500"
    },
    {
      title: "Surveying Project",
      description: "Topographic survey and mapping of a 5-acre landscape area for infrastructure planning.",
      tools: ["Total Station", "AutoCAD"],
      image: "/survey_project.jpg",
      color: "bg-slate-700"
    },
    {
      title: "Construction Planning Project",
      description: "Step-by-step project scheduling and resource management plan for a rural bridge construction.",
      tools: ["MS Project", "Excel"],
      image: "https://images.unsplash.com/photo-1551135049-8a33b5883817?auto=format&fit=crop&q=80&w=800",
      color: "bg-amber-600"
    },
    {
      title: "Quantity Estimation Project",
      description: "Detailed bill of quantities and cost estimation for an industrial warehouse project.",
      tools: ["MS Excel", "Plan Reading"],
      image: "/estimating_project.jpg",
      color: "bg-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-primary p-2 rounded-lg">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-brand-dark">RAJ.</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="btn-primary py-2 px-6 text-sm">Get in Touch</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <span className="inline-block py-1 px-4 bg-brand-light text-brand-primary font-bold text-xs rounded-full mb-4 uppercase tracking-widest border border-brand-primary/10">
              Civil Engineer
            </span>
            <h1 className="text-6xl md:text-8xl font-extrabold text-brand-dark mb-6 leading-[1.1]">
              Hi, I'm <span className="text-brand-primary">Raj</span> <br /> Damor
            </h1>
            <p className="text-lg text-brand-muted max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              B.Tech Civil Engineering student at Pandit Deendayal Energy University. 
              Knowledgeable in CAD, structural design, and project management. 
              Currently maintaining a CGPA of 8.73.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a 
                href="/resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
              >
                Download Resume <Download size={18} />
              </a>
              <a href="mailto:rajdamor877@gmail.com" className="btn-outline">Hire Me</a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 w-full aspect-[4/5] max-w-[450px] mx-auto rounded-[3rem] overflow-hidden shadow-2xl rotate-2 bg-brand-light">
              <img 
                src="/raj_profile.jpg" 
                alt="Raj Damor" 
                className="w-full h-full object-cover transition-all duration-700 -rotate-2 scale-100"
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=800"; 
                  e.currentTarget.style.opacity = "0.7";
                }}
              />
            </div>
            {/* Shape Overlays */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -z-0" />
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl -z-0" />
            
            {/* Floating Tags inspired by the reference image */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute top-10 -right-4 md:-right-8 bg-white p-4 rounded-2xl shadow-lg border border-slate-100 z-20 flex items-center gap-3"
            >
              <div className="bg-brand-primary/10 p-2 rounded-lg">
                <HardHat className="text-brand-primary w-5 h-5" />
              </div>
              <span className="font-bold text-slate-700 text-sm">Site Eng.</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              className="absolute bottom-10 -left-4 md:-left-8 bg-white p-4 rounded-2xl shadow-lg border border-slate-100 z-20 flex items-center gap-3"
            >
              <div className="bg-brand-primary/10 p-2 rounded-lg">
                <Ruler className="text-brand-primary w-5 h-5" />
              </div>
              <span className="font-bold text-slate-700 text-sm">Design Exp.</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Ticker */}
      <div className="bg-brand-dark py-6 overflow-hidden flex">
        <div className="flex animate-infinite-scroll gap-12 text-white/40 text-lg font-black uppercase tracking-tighter whitespace-nowrap items-center">
          {[...skills, ...skills].map((skill, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-brand-primary text-2xl">✦</span>
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-brand-light">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-heading">Get to Know <span className="text-brand-primary font-serif italic">Me</span></h2>
            <p className="text-xl text-brand-muted max-w-3xl mx-auto mb-16">
              I am a Civil Engineer with a strong foundation in construction principles, site management, 
              and structural analysis. Eager to contribute to real-world infrastructure projects.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card flex flex-col items-center text-center p-12"
            >
              <div className="bg-brand-primary/10 p-5 rounded-3xl mb-6">
                <GraduationCap className="text-brand-primary w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Education</h3>
              <p className="text-brand-primary font-bold text-lg">Civil Engineering</p>
              <p className="text-slate-600 font-medium">Pandit Deendayal Energy University</p>
              <p className="text-slate-400 mt-2">2023 - 2027</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card flex flex-col items-center text-center p-12"
            >
              <div className="bg-brand-primary/10 p-5 rounded-3xl mb-6">
                <Award className="text-brand-primary w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Certifications</h3>
              <ul className="text-slate-600 font-medium space-y-1">
                <li>Professional AutoCAD</li>
                <li>Structural Analysis Tools</li>
                <li>Site Safety & Management</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section - Dedicated Tags */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6 text-center md:text-left">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tight">Technical <span className="text-brand-primary">Expertise</span></h2>
              <p className="text-brand-muted mt-4 text-lg">Specialized tools and methodologies I've mastered during my engineering journey.</p>
            </div>
            <div className="hidden md:block h-px flex-1 bg-slate-100 mx-12"></div>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            {skills.map((skill, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-8 py-4 bg-brand-light border border-slate-200 rounded-2xl flex items-center gap-3 hover:border-brand-primary/30 hover:bg-white hover:shadow-xl hover:shadow-brand-primary/5 transition-all group cursor-default"
              >
                <div className="w-2 h-2 rounded-full bg-brand-primary group-hover:scale-150 transition-transform"></div>
                <span className="font-bold text-brand-dark">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-brand-dark text-white relative overflow-hidden">
        {/* Abstract background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/20 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-brand-primary inline-block px-8 py-2 rounded-full mb-8 rotate-1">
            <span className="text-lg font-bold uppercase tracking-widest">Experience</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl group hover:bg-white/10 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold">CSSI Internship</h3>
                  <p className="text-brand-primary font-medium">Civil and Social Service Intern</p>
                </div>
                <span className="text-slate-500 font-bold text-sm">2023 - 2024</span>
              </div>
              <p className="text-white/80 mb-4 font-semibold">Shree Ram Charitable Trust - Bhavnagar, Gujarat</p>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-300">
                  <ChevronRight className="text-brand-primary shrink-0" />
                  Gained hands-on experience in civil and social service projects.
                </li>
                <li className="flex gap-3 text-slate-300">
                  <ChevronRight className="text-brand-primary shrink-0" />
                  Assisted in site coordination and community outreach initiatives.
                </li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl group hover:bg-white/10 transition-all"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold">Academic Projects</h3>
                  <p className="text-brand-primary font-medium">Structural Designer</p>
                </div>
                <span className="text-slate-500 font-bold text-sm">2023 - 2024</span>
              </div>
              <ul className="space-y-4">
                <li className="flex gap-3 text-slate-300">
                  <ChevronRight className="text-brand-primary shrink-0" />
                  Conceptualized and analyzed structural design project modules.
                </li>
                <li className="flex gap-3 text-slate-300">
                  <ChevronRight className="text-brand-primary shrink-0" />
                  Lead surveying project team for landscape mapping.
                </li>
                <li className="flex gap-3 text-slate-300">
                  <ChevronRight className="text-brand-primary shrink-0" />
                  Used AutoCAD for detailed floor planning and site layouting.
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 px-6 bg-white flex flex-col items-center">
        <div className="max-w-7xl w-full">
          <div className="flex items-center gap-4 mb-12">
            <div className="bg-brand-primary p-4 rounded-2xl rotate-3">
              <GraduationCap className="text-white w-8 h-8" />
            </div>
            <h2 className="text-4xl font-extrabold text-brand-dark">Education</h2>
          </div>

          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group flex flex-col md:flex-row md:items-center gap-6 p-8 rounded-3xl border border-slate-100 hover:border-brand-primary/20 hover:bg-brand-light transition-all cursor-default"
            >
              <div className="hidden md:flex w-20 h-20 bg-slate-100 rounded-2xl items-center justify-center text-3xl font-black text-slate-300 group-hover:bg-brand-primary group-hover:text-white transition-colors">01</div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-brand-dark">Bachelor of Technology in Civil Engineering</h3>
                  <span className="text-brand-primary font-black uppercase tracking-widest text-sm">2023 - Present</span>
                </div>
                <p className="text-lg font-semibold text-brand-muted mb-2">Pandit Deendayal Energy University</p>
                <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary font-bold px-4 py-1 rounded-full text-sm">
                  <Award size={14} /> CGPA: 8.73
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group flex flex-col md:flex-row md:items-center gap-6 p-8 rounded-3xl border border-slate-100 hover:border-brand-primary/20 hover:bg-brand-light transition-all cursor-default"
            >
              <div className="hidden md:flex w-20 h-20 bg-slate-100 rounded-2xl items-center justify-center text-3xl font-black text-slate-300 group-hover:bg-brand-primary group-hover:text-white transition-colors">02</div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-brand-dark">HSC (Higher Secondary)</h3>
                  <span className="text-brand-primary font-black uppercase tracking-widest text-sm">2022 - 2023</span>
                </div>
                <p className="text-lg font-semibold text-brand-muted mb-2">Sahajanand School Of Achiever</p>
                <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 font-bold px-4 py-1 rounded-full text-sm">
                  Percentage: 64.32%
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group flex flex-col md:flex-row md:items-center gap-6 p-8 rounded-3xl border border-slate-100 hover:border-brand-primary/20 hover:bg-brand-light transition-all cursor-default"
            >
              <div className="hidden md:flex w-20 h-20 bg-slate-100 rounded-2xl items-center justify-center text-3xl font-black text-slate-300 group-hover:bg-brand-primary group-hover:text-white transition-colors">03</div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-brand-dark">SSC (Secondary School)</h3>
                  <span className="text-brand-primary font-black uppercase tracking-widest text-sm">2020 - 2021</span>
                </div>
                <p className="text-lg font-semibold text-brand-muted mb-2">Aadharshila School, Valad</p>
                <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 font-bold px-4 py-1 rounded-full text-sm">
                  Percentage: 72.83%
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 flex flex-col items-center">
        <h2 className="section-heading text-center">Some of the <span className="text-brand-primary underline decoration-brand-primary/30 underline-offset-8">projects</span> I've built</h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-7xl w-full">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group overflow-hidden rounded-[2.5rem] relative ${project.color} text-white shadow-2xl`}
            >
              <div className="p-10 pb-4">
                <h3 className="text-3xl font-extrabold mb-4">{project.title}</h3>
                <p className="text-white/80 font-medium mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tools.map((tool, i) => (
                    <span key={i} className="bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-10 overflow-hidden">
                <motion.div 
                  whileHover={{ y: -20 }} 
                  className="w-full h-80 rounded-t-[2.5rem] overflow-hidden shadow-2xl translate-y-10 transition-transform duration-500"
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                </motion.div>
              </div>

              <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
                  <ExternalLink className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-brand-light">
        <div className="max-w-4xl mx-auto bg-brand-dark rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/20 to-transparent opacity-50" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
              Feel free to reach out to me if you're looking for an <span className="italic font-serif text-brand-primary">Engineer</span>, have a query, or simply want to connect:
            </h2>
            
            <a 
              href="mailto:rajdamor877@gmail.com" 
              className="group inline-flex items-center gap-4 text-2xl md:text-3xl font-bold hover:text-brand-primary transition-colors mb-12"
            >
              <Mail className="w-8 h-8 text-brand-primary group-hover:scale-110 transition-transform" />
               rajdamor877@gmail.com
            </a>

            <div className="flex justify-center gap-6">
              <a href="#" className="p-4 bg-white/5 hover:bg-brand-primary transition-colors rounded-2xl">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 bg-white/5 hover:bg-brand-primary transition-colors rounded-2xl">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://maps.app.goo.gl/kmxahEq1kSqoa7jm9?g_st=iw" target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 hover:bg-brand-primary transition-colors rounded-2xl">
                <MapPin className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-400 font-medium">© Raj Damor 2026. All rights reserved.</p>
          <div className="flex items-center gap-2 text-slate-400">
            <span>Made with precision</span>
            <Building2 className="w-4 h-4 text-brand-primary" />
          </div>
        </div>
      </footer>
    </div>
  );
}
