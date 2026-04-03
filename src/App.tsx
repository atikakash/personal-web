import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Facebook, 
  Mail, 
  ExternalLink, 
  Code2, 
  GraduationCap, 
  User, 
  Briefcase, 
  MessageSquare, 
  Moon, 
  Sun, 
  Download, 
  Send,
  ChevronRight,
  Terminal,
  Cpu,
  Globe,
  Database,
  Phone
} from 'lucide-react';
import { PROJECTS, EDUCATION, SKILLS, CURRENTLY_LEARNING, BLOG_POSTS, SOCIAL_LINKS } from './constants';

// --- Components ---

const ThemeToggle = ({ isDark, toggle }: { isDark: boolean; toggle: () => void }) => (
  <button
    onClick={toggle}
    className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 transition-all hover:scale-110"
    aria-label="Toggle Theme"
  >
    {isDark ? <Sun size={20} /> : <Moon size={20} />}
  </button>
);

const SectionHeading = ({ title, icon: Icon }: { title: string; icon: any }) => (
  <div className="flex items-center gap-3 mb-12">
    <div className="p-2 rounded-lg bg-primary/10 text-primary">
      <Icon size={24} />
    </div>
    <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
  </div>
);

const Navbar = ({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold tracking-tighter flex items-center gap-2">
          <Terminal className="text-primary" size={24} />
          <span>Atikur<span className="text-primary">Akash</span></span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#education" className="hover:text-primary transition-colors">Education</a>
          <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          <ThemeToggle isDark={isDark} toggle={toggleTheme} />
        </div>
        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle isDark={isDark} toggle={toggleTheme} />
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section className="min-h-screen flex items-center pt-20 px-6">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Available for Internship
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          Hi, I'm <span className="text-primary">Atikur Akash</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-medium mb-6">
          Aspiring Web Developer | PHP & MVC Enthusiast
        </p>
        <p className="text-lg text-gray-500 dark:text-gray-500 max-w-lg mb-10 leading-relaxed">
          Passionate about building robust backend architectures and clean user interfaces. 
          Currently diving deep into MVC patterns and modern web ecosystems.
        </p>
        <div className="flex flex-wrap gap-4">
          <a 
            href="#contact" 
            className="px-8 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
          >
            Contact Me <Send size={18} />
          </a>
          <a 
            href="/CV.pdf" 
            download="Atikur_Akash_CV.pdf"
            className="px-8 py-3 rounded-lg border border-gray-200 dark:border-gray-800 font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center gap-2"
          >
            Download CV <Download size={18} />
          </a>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative flex justify-center items-center"
      >
        <div className="relative w-72 h-72 md:w-96 md:h-96 group">
          {/* Animated Gradient Ring */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-primary rounded-[2.5rem] opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-500 animate-pulse" />
          
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-1 bg-gradient-to-r from-primary via-transparent to-secondary rounded-[2.5rem] opacity-50"
          />

          {/* Decorative Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 p-3 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-gray-100 dark:border-slate-700 z-10"
          >
            <Code2 className="text-primary" size={24} />
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-6 -left-6 p-3 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-gray-100 dark:border-slate-700 z-10"
          >
            <Terminal className="text-secondary" size={24} />
          </motion.div>

          {/* Main Image Container */}
          <div className="relative w-full h-full rounded-[2rem] overflow-hidden border-8 border-white dark:border-slate-900 shadow-2xl z-0">
            <img 
              src="https://avatars.githubusercontent.com/u/207911982?s=400&u=744ff1f1e6d0905712b732d2ca7707939508a352&v=4" 
              alt="Atikur Akash" 
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Floating Dots Grid */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 opacity-20 pointer-events-none">
            <div className="grid grid-cols-4 gap-4">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 px-6 bg-gray-50 dark:bg-slate-900/50">
    <div className="max-w-7xl mx-auto">
      <SectionHeading title="About Me" icon={User} />
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            I am Atikur Akash, a passionate and motivated aspiring web developer with a strong interest in building modern, user-friendly web applications. My journey into web development started with curiosity about how websites work, and over time, it has grown into a dedicated pursuit of learning and creating.
          </p>
          <p>
            I have been developing my skills in HTML, CSS, and JavaScript, along with backend technologies like PHP and MySQL. I enjoy working with structured approaches such as MVC architecture, which helps me build organized and scalable applications. Recently, I have been working on projects like user authentication systems and dynamic dashboards, focusing on clean code and practical functionality.
          </p>
          <p>
            I am always eager to learn new technologies and improve my problem-solving skills. Currently, I am exploring more advanced backend development concepts and aiming to expand my knowledge toward full-stack development.
          </p>
          <p>
            My goal is to build impactful digital solutions and gain real-world experience through internships and professional opportunities. I am open to learning, collaboration, and new challenges that help me grow as a developer.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 perspective-1000">
          <motion.div 
            whileHover={{ rotateX: 10, rotateY: -10, translateZ: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-gray-100 dark:border-slate-700"
          >
            <div className="text-primary mb-3"><Database size={32} /></div>
            <h3 className="font-bold mb-1">Backend</h3>
            <p className="text-sm text-gray-500">PHP (MVC), C# (CRUD), MySQL, XAMPP</p>
          </motion.div>
          <motion.div 
            whileHover={{ rotateX: 10, rotateY: 10, translateZ: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-gray-100 dark:border-slate-700"
          >
            <div className="text-primary mb-3"><Globe size={32} /></div>
            <h3 className="font-bold mb-1">Frontend</h3>
            <p className="text-sm text-gray-500">HTML5, CSS3, JavaScript, Responsive Design</p>
          </motion.div>
          <motion.div 
            whileHover={{ rotateX: -10, rotateY: -10, translateZ: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-gray-100 dark:border-slate-700"
          >
            <div className="text-primary mb-3"><Cpu size={32} /></div>
            <h3 className="font-bold mb-1">Logic & AI</h3>
            <p className="text-sm text-gray-500">Python (Adv), ML, Computer Vision</p>
          </motion.div>
          <motion.div 
            whileHover={{ rotateX: -10, rotateY: 10, translateZ: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-gray-100 dark:border-slate-700"
          >
            <div className="text-primary mb-3"><Code2 size={32} /></div>
            <h3 className="font-bold mb-1">Clean Code</h3>
            <p className="text-sm text-gray-500">SOLID, CRUD Logic, System Architecture</p>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const Education = () => (
  <section id="education" className="py-24 px-6">
    <div className="max-w-3xl mx-auto">
      <SectionHeading title="Education" icon={GraduationCap} />
      <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
        {EDUCATION.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-700 text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <GraduationCap size={18} />
            </div>
            <motion.div 
              whileHover={{ 
                rotateX: 5, 
                rotateY: index % 2 === 0 ? 5 : -5, 
                scale: 1.02,
                translateZ: 10
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all perspective-1000"
            >
              <div className="flex items-center justify-between mb-1">
                <time className="font-mono text-xs font-bold text-primary uppercase tracking-wider">{item.year}</time>
              </div>
              <h3 className="text-xl font-bold">{item.degree}</h3>
              <p className="text-primary font-medium text-sm mb-3">{item.institution}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Skills = () => (
  <section id="skills" className="py-24 px-6 bg-gray-50 dark:bg-slate-900/50">
    <div className="max-w-7xl mx-auto">
      <SectionHeading title="Skills & Expertise" icon={Code2} />
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            Professional Skills
          </h3>
          <div className="space-y-6">
            {SKILLS.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-gray-500 text-sm">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            Currently Learning
          </h3>
          <div className="flex flex-wrap gap-3">
            {CURRENTLY_LEARNING.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ 
                  scale: 1.05,
                  rotateX: 10,
                  rotateY: -10,
                  translateZ: 20
                }}
                style={{ transformStyle: 'preserve-3d' }}
                className="px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl flex items-center gap-2 font-medium perspective-1000"
              >
                <ChevronRight size={16} className="text-primary" />
                {item}
              </motion.div>
            ))}
          </div>
          <div className="mt-12 p-8 rounded-2xl bg-primary/5 border border-primary/10">
            <h4 className="font-bold mb-2">Tech Stack Philosophy</h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              I believe in choosing the right tool for the job. While I'm a PHP enthusiast, 
              I'm always exploring modern JavaScript frameworks to build more interactive 
              and dynamic web experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Projects = () => (
  <section id="projects" className="py-24 px-6">
    <div className="max-w-7xl mx-auto">
      <SectionHeading title="Featured Projects" icon={Briefcase} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              rotateX: 5, 
              rotateY: -5, 
              scale: 1.02,
              translateZ: 10
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className={`group relative p-8 rounded-3xl bg-white dark:bg-slate-800 border transition-all hover:shadow-2xl perspective-1000 ${
              project.highlight 
                ? 'border-primary/30 ring-1 ring-primary/10' 
                : 'border-gray-100 dark:border-slate-700'
            }`}
          >
            {project.highlight && (
              <span className="absolute top-4 right-4 px-2 py-1 rounded bg-primary text-white text-[10px] font-bold uppercase tracking-widest">
                Featured
              </span>
            )}
            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((t, i) => (
                <span key={i} className="px-2 py-1 rounded-md bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-auto">
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-bold hover:text-primary transition-colors"
              >
                <Github size={18} /> GitHub
              </a>
              {project.demo && (
                <a 
                  href={project.demo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-bold hover:text-primary transition-colors"
                >
                  <ExternalLink size={18} /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const GitHubSection = () => (
  <section className="py-24 px-6 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto text-center">
      <Github size={48} className="mx-auto mb-6 text-primary" />
      <h2 className="text-3xl font-bold mb-4">GitHub Contributions</h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        I'm an active open-source contributor. Check out my repositories and coding activity.
      </p>
      <div className="grid md:grid-cols-3 gap-8 mb-12 perspective-1000">
        <motion.div 
          whileHover={{ rotateX: 10, rotateY: -10, translateZ: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-2xl"
        >
          <div className="text-4xl font-bold text-primary mb-2">25+</div>
          <div className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Repositories</div>
        </motion.div>
        <motion.div 
          whileHover={{ rotateX: 10, rotateY: 0, translateZ: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-2xl"
        >
          <div className="text-4xl font-bold text-primary mb-2">500+</div>
          <div className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Contributions</div>
        </motion.div>
        <motion.div 
          whileHover={{ rotateX: 10, rotateY: 10, translateZ: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-2xl"
        >
          <div className="text-4xl font-bold text-primary mb-2">PHP</div>
          <div className="text-sm text-gray-400 uppercase tracking-widest font-semibold">Top Language</div>
        </motion.div>
      </div>
      <a 
        href={SOCIAL_LINKS.github} 
        target="_blank" 
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-gray-100 transition-all"
      >
        View GitHub Profile <ExternalLink size={18} />
      </a>
    </div>
  </section>
);

const Blog = () => (
  <section id="blog" className="py-24 px-6">
    <div className="max-w-7xl mx-auto">
      <SectionHeading title="Latest Blog Posts" icon={MessageSquare} />
      <div className="grid md:grid-cols-2 gap-8">
        {BLOG_POSTS.map((post, index) => (
          <motion.article 
            key={index}
            whileHover={{ 
              y: -10,
              rotateX: 5,
              rotateY: index % 2 === 0 ? 5 : -5,
              translateZ: 20
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="p-8 rounded-3xl bg-gray-50 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all perspective-1000"
          >
            <time className="text-xs font-bold text-primary uppercase tracking-widest mb-3 block">{post.date}</time>
            <h3 className="text-2xl font-bold mb-4 hover:text-primary transition-colors cursor-pointer">
              {post.title}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
              {post.excerpt}
            </p>
            <a href={post.link} className="inline-flex items-center gap-2 font-bold text-sm text-primary hover:underline">
              Read More <ChevronRight size={16} />
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Get In Touch" icon={Mail} />
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">Let's discuss your next project</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
              Whether you have a question or just want to say hi, my inbox is always open. 
              I'm currently looking for internship opportunities and freelance projects.
            </p>
            
            <div className="space-y-6 mb-12">
              <a href={`mailto:${SOCIAL_LINKS.email}`} className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 hover:border-primary transition-colors group">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Me</div>
                  <div className="font-bold">{SOCIAL_LINKS.email}</div>
                </div>
              </a>
              <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 hover:border-green-500 transition-colors group">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">WhatsApp</div>
                  <div className="font-bold">Chat with me</div>
                </div>
              </a>
            </div>

            <div className="flex gap-4">
              {[
                { icon: Github, link: SOCIAL_LINKS.github },
                { icon: Linkedin, link: SOCIAL_LINKS.linkedin },
                { icon: Facebook, link: SOCIAL_LINKS.facebook }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 hover:text-primary hover:border-primary transition-all"
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Email</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Message</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                  placeholder="How can I help you?"
                />
              </div>
              <button 
                type="submit"
                disabled={status !== 'idle'}
                className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {status === 'idle' && <><Send size={18} /> Send Message</>}
                {status === 'sending' && "Sending..."}
                {status === 'sent' && "Message Sent!"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-6 border-t border-gray-100 dark:border-slate-800">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-center md:text-left">
        <a href="#" className="text-xl font-bold tracking-tighter flex items-center justify-center md:justify-start gap-2 mb-2">
          <Terminal className="text-primary" size={24} />
          <span>Atikur<span className="text-primary">Akash</span></span>
        </a>
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} Atikur Akash. All rights reserved.</p>
      </div>
      <div className="flex gap-6">
        <a href={SOCIAL_LINKS.github} className="text-gray-400 hover:text-primary transition-colors"><Github size={20} /></a>
        <a href={SOCIAL_LINKS.linkedin} className="text-gray-400 hover:text-primary transition-colors"><Linkedin size={20} /></a>
        <a href={SOCIAL_LINKS.facebook} className="text-gray-400 hover:text-primary transition-colors"><Facebook size={20} /></a>
        <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-gray-400 hover:text-primary transition-colors"><Mail size={20} /></a>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Navbar isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
      
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <GitHubSection />
        <Blog />
        <Contact />
      </main>

      <Footer />
      
      {/* Scroll to top button (optional) */}
      <AnimatePresence>
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-primary text-white shadow-lg z-40 hover:scale-110 transition-transform"
        >
          <ChevronRight size={24} className="-rotate-90" />
        </motion.button>
      </AnimatePresence>
    </div>
  );
}
