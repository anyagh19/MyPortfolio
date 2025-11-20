import React, { useState, useEffect, useRef } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Server,
  Database,
  Cloud,
  Cpu,
  Terminal,
  Menu,
  X,
  ChevronDown,
  Briefcase,
  GraduationCap,
  User
} from 'lucide-react';

// --- Custom Hook for Scroll Animations ---
const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [ref, options]);

  return [ref, isVisible];
};

// --- Components ---

const Reveal = ({ children, delay = 0, direction = 'up' }) => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });

  const directionClass = {
    up: 'translate-y-10',
    down: '-translate-y-10',
    left: 'translate-x-10',
    right: '-translate-x-10',
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 transform-none' : `opacity-0 ${directionClass[direction]}`
        }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const NavLink = ({ href, children, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="relative group text-slate-300 hover:text-cyan-400 transition-colors duration-300 py-2"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
  </a>
);

const SkillCard = ({ icon: Icon, title, skills, delay }) => (
  <Reveal delay={delay}>
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] group h-full">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 rounded-lg bg-slate-900 group-hover:bg-cyan-500/10 transition-colors">
          <Icon className="w-6 h-6 text-cyan-400" />
        </div>
        <h3 className="text-xl font-bold text-slate-100">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-sm rounded-full bg-slate-900/50 text-slate-300 border border-slate-700/50"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  </Reveal>
);

const ProjectCard = ({ title, desc, tags, link, delay }) => (
  <Reveal delay={delay}>
    <div className="group relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-all duration-300 h-full flex flex-col">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="p-6 relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
            {title}
          </h3>
          {link && (
            <a href={link} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <ExternalLink size={20} />
            </a>
          )}
        </div>

        <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
          {desc}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map(tag => (
            // START: Conditional styling for "Working" tag
            <span
              key={tag}
              className={`text-xs font-medium px-2 py-1 rounded border ${
                tag === 'Working'
                  ? 'bg-amber-600/20 text-amber-300 border-amber-500/50 animate-pulse shadow-md' // Highlighted style
                  : 'bg-slate-800/50 text-cyan-200/80 border-slate-700' // Default style
              }`}
            >
              {tag}
            </span>
            // END: Conditional styling
          ))}
        </div>
      </div>
    </div>
  </Reveal>
);

const TimelineItem = ({ date, title, company, desc, delay }) => (
  <Reveal delay={delay} direction="left">
    <div className="relative pl-8 pb-12 border-l border-slate-800 last:border-0">
      <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
      <div className="text-sm text-cyan-400 mb-1 font-mono">{date}</div>
      <h3 className="text-xl font-bold text-slate-100">{title}</h3>
      <div className="text-slate-400 font-medium mb-2">{company}</div>
      <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
        {desc}
      </p>
    </div>
  </Reveal>
);

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans overflow-x-hidden">

      {/* --- Navigation --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-4' : 'bg-transparent py-6'
        }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter text-slate-100">
            Aniket<span className="text-cyan-400">.dev</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center font-medium">
            <NavLink href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</NavLink>
            <NavLink href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Skills</NavLink>
            <NavLink href="#experience" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }}>Experience</NavLink>
            <NavLink href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>Projects</NavLink>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-5 py-2 rounded-full bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-slate-100" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}>
          <div className="flex flex-col p-6 gap-4">
            <a href="#about" className="text-lg" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#skills" className="text-lg" onClick={() => setIsMenuOpen(false)}>Skills</a>
            <a href="#experience" className="text-lg" onClick={() => setIsMenuOpen(false)}>Experience</a>
            <a href="#projects" className="text-lg" onClick={() => setIsMenuOpen(false)}>Projects</a>
            <a href="#contact" className="text-lg text-cyan-400" onClick={() => setIsMenuOpen(false)}>Contact Me</a>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px] animate-pulse delay-700" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <Reveal direction="down">
            <div className="inline-block px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700 mb-6 text-sm font-mono text-cyan-400">
              Hello, World! I'm Aniket Markad
            </div>
          </Reveal>

          <Reveal delay={200}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Scalable</span><br />
              <span className="relative">
                Digital Solutions
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-cyan-500 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={400}>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
              Full-Stack Developer specialized in Cloud Technologies, AI Integration, and Modern Web Architecture.
            </p>
          </Reveal>

          <Reveal delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 rounded-full bg-slate-100 text-slate-900 font-bold hover:bg-white transition-all flex items-center gap-2"
              >
                View Projects <Code2 size={20} />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 rounded-full bg-slate-900 border border-slate-700 hover:border-cyan-500 text-white font-bold transition-all flex items-center gap-2"
              >
                Contact Me <Mail size={20} />
              </button>
            </div>
          </Reveal>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
            <ChevronDown size={32} />
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-24 bg-slate-950 relative">
        <div className="container mx-auto px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center flex items-center justify-center gap-3">
              <User className="text-cyan-400" /> About Me
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <Reveal direction="right">
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-bl-[100px]" />
                <h3 className="text-2xl font-bold mb-4 text-slate-100">Passionate Full-Stack Developer</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  I am a developer focused on building scalable, industry-grade applications. My expertise spans across the entire stack, from crafting responsive frontends with
                  <span className="text-cyan-400 font-medium"> Next.js</span> to architecting robust backends with
                  <span className="text-cyan-400 font-medium"> Node.js</span> and
                  <span className="text-cyan-400 font-medium">  AWS</span> solutions.
                </p>
                <p className="text-slate-400 leading-relaxed">
                  Currently pursuing my B.Tech in Computer Science, I blend academic knowledge with practical experience in AI agents, microservices, and cloud infrastructure.
                </p>
              </div>
            </Reveal>

            <Reveal direction="left" delay={200}>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-center hover:-translate-y-1 transition-transform">
                  <GraduationCap className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <div className="font-bold text-2xl text-slate-100">2022-Present</div>
                  <div className="text-sm text-slate-500">B.Tech CS Student</div>
                </div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-center hover:-translate-y-1 transition-transform">
                  <Briefcase className="w-8 h-8 text-cyan-400 mx-auto mb-3" />
                  <div className="font-bold text-2xl text-slate-100">3+</div>
                  <div className="text-sm text-slate-500">Major Internships</div>
                </div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-center hover:-translate-y-1 transition-transform col-span-2">
                  <Terminal className="w-8 h-8 text-green-400 mx-auto mb-3" />
                  <div className="font-bold text-2xl text-slate-100">10+</div>
                  <div className="text-sm text-slate-500">Projects Completed (Web & AI)</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Skills Section --- */}
      <section id="skills" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center flex items-center justify-center gap-3">
              <Cpu className="text-cyan-400" /> Technical Arsenal
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard
              icon={Code2}
              title="Frontend"
              skills={['Next.js', 'React.js', 'TailwindCSS', 'GSAP', 'HTML5', 'Shaden UI']}
              delay={0}
            />
            <SkillCard
              icon={Server}
              title="Backend"
              // UPDATED: Added System Design and Kafka
              skills={['Node.js', 'Express.js', 'REST APIs', 'Microservices', 'Websockets', 'System Design', 'Kafka']}
              delay={100}
            />
            <SkillCard
              icon={Cloud}
              title="Cloud & DevOps"
              skills={['AWS Lambda', 'EC2', 'S3', 'Docker', 'CI/CD', 'Git', 'Postman']}
              delay={200}
            />
            <SkillCard
              icon={Database}
              title="Data & AI"
              // UPDATED: Added Redis and Database Management
              skills={['MongoDB', 'MySQL', 'Prisma', 'Mongoose', 'Redis', 'Database Management', 'Python', 'ML.net']}
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* --- Experience Section --- */}
      <section id="experience" className="py-24 bg-slate-950">
        <div className="container mx-auto px-6 max-w-4xl">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center flex items-center justify-center gap-3">
              <Briefcase className="text-cyan-400" /> Work History
            </h2>
          </Reveal>

          <div className="space-y-2">
            <TimelineItem
              date="Oct 2025 - Present"
              title="Software Developer"
              company="Ecomatrix Solutions"
              desc="Building an ERP Management System using microservices architecture with AWS serverless deployment. Integrated Docker and AWS Lambda, reducing manual efforts by 40%."
              delay={0}
            />
            <TimelineItem
              date="May 2025 - June 2025"
              title="Frontend Developer"
              company="DevFrend Web Solutions"
              desc="Developed high-performance frontend applications using Next.js. Focused on responsive design and code quality in a collaborative team environment."
              delay={100}
            />
            <TimelineItem
              date="Dec 2024 - Feb 2025"
              title="AWS and DevOps Intern"
              company="Sanyu InfoTech Pvt.Ltd"
              desc="Implemented CI/CD pipelines using Jenkins and GitHub Actions. Gained hands-on experience with AWS infrastructure including EC2, S3, and Lambda."
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-24 bg-slate-900/50">
        <div className="container mx-auto px-6">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center flex items-center justify-center gap-3">
              <Terminal className="text-cyan-400" /> Featured Projects
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="VibeCode Editor"
              desc="Browser-based IDE with AI-assisted code completion and debugging using Ollama. Features a modern Monaco Editor integration."
              tags={['Next.js', 'MongoDB', 'AI', 'Prisma']}
              link="https://vibe-code-editor-tan.vercel.app"
              delay={0}
            />
            <ProjectCard
              title="AI Agent (MCP)"
              desc="Custom Model Context Protocol server utilizing Gemini AI. Capable of tool-augmented functions like social posting and data fetching."
              tags={['Node.js', 'Gemini AI', 'MCP SDK', 'Working']}
              link="#"
              delay={100}
            />
            <ProjectCard
              title="E-Commerce Platform"
              desc="Full-stack shopping application with secure payments, cart management, and admin dashboard."
              tags={['React', 'Node.js', 'Razorpay', 'Redux']}
              link="https://farm-fresh-topaz.vercel.app"
              delay={200}
            />
            <ProjectCard
              title="Ecomove"
              desc="Platform for buying, selling, donating, and shifting second-hand products with user authentication, payments, and dashboards."
              tags={['React', 'Node.js', 'Appwrite', 'Tailwind']}
              link="https://eco-move-sage.vercel.app"
              delay={400}
            />
            <ProjectCard
              title="Sales Prediction App"
              desc="Machine Learning powered forecasting tool using React and Django to predict future sales trends. Also Integrated MCP Servers "
              tags={['Python', 'Django', 'Machine Learning' , 'Docker']}
              link="https://auralytica.vercel.app"
              delay={400}
            />
            <ProjectCard
              title="ERP Microservices"
              desc="Scalable enterprise resource planning system built on AWS Lambda functions and Docker containers."
              tags={['System Design', 'AWS','Websockets', 'Microservices', 'Docker', 'Working']}
              link="#"
              delay={500}
            />
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
        {/* Footer Background Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px]" />

        <div className="container mx-auto px-6 relative z-10 text-center">
          <Reveal>
            <h2 className="text-4xl font-bold mb-8">Let's Build Something Amazing</h2>
            <p className="text-slate-400 mb-12 max-w-xl mx-auto">
              I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
              <a href="mailto:aniketmarkad19@gmail.com" className="flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all group">
                <Mail className="text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-slate-200">aniketmarkad19@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/aniket-markad-275a1a2a1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all group">
                <Linkedin className="text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-slate-200">LinkedIn</span>
              </a>
              <a href="https://github.com/anyagh19" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all group">
                <Github className="text-cyan-400 group-hover:scale-110 transition-transform" />
                <span className="text-slate-200">GitHub</span>
              </a>
            </div>
          </Reveal>

          <div className="text-slate-600 text-sm">
            <p>© {new Date().getFullYear()} Aniket Markad. Built with React & Tailwind.</p>
          </div>
        </div>
      </section>
    </div>
  );
}