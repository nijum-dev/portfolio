import fs from 'fs';
import path from 'path';

export default async function Home() {
  // Read data.json
  const dataPath = path.join(process.cwd(), 'data.json');
  const dataString = fs.readFileSync(dataPath, 'utf8');
  const data = JSON.parse(dataString);

  return (
    <>
      {/* Atmospheric Glows */}
      <div className="glow-effect top-0 left-[-100px]"></div>
      <div className="glow-effect top-[40%] right-[-100px]"></div>
      <div className="glow-effect bottom-0 left-[20%]"></div>

      {/* Top Navigation */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl rounded-full bg-surface/80 dark:bg-surface/80 backdrop-blur-xl border border-outline-variant/30 shadow-[0_0_30px_rgba(0,102,255,0.1)] flex justify-between items-center px-8 py-3 z-50">
        <a className="font-display-lg text-headline-md tracking-tighter text-on-surface dark:text-on-surface" href="#">
          {data.personalInfo.name.toUpperCase()}
        </a>
        <div className="hidden md:flex gap-8 items-center">
          <a className="font-body-md text-body-md text-primary dark:text-primary font-bold border-b-2 border-primary pb-1" href="#work">Work</a>
          <a className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors hover:bg-primary/10 transition-all duration-300 px-3 py-1 rounded-md" href="#services">Services</a>
          <a className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors hover:bg-primary/10 transition-all duration-300 px-3 py-1 rounded-md" href="#about">About</a>
          <a className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface-variant hover:text-primary transition-colors hover:bg-primary/10 transition-all duration-300 px-3 py-1 rounded-md" href="#contact">Contact</a>
        </div>
        <a href="#contact" className="hidden md:flex items-center justify-center bg-primary text-on-primary px-6 py-2 rounded-full font-body-md font-semibold hover:opacity-90 transition-opacity btn-primary-glow scale-95 active:scale-90 transition-transform">
          Hire Me
        </a>
        <button className="md:hidden text-on-surface">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </nav>

      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-[150px]">
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col lg:flex-row justify-center lg:justify-between items-center mb-section-gap relative gap-12 lg:gap-8 pt-10 lg:pt-0">
          
          {/* Left: Text Content */}
          <div className="flex flex-col items-start w-full lg:w-[55%]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-stack-lg">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">Available for work</span>
            </div>
            <h1 className="font-display-xl text-display-xl text-on-surface mb-stack-md max-w-4xl leading-tight">
              Hi! I'm {data.personalInfo.name},<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {data.personalInfo.tagline}
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-stack-lg">
              {data.personalInfo.bio}
            </p>
            <div className="flex gap-4">
              <a className="bg-primary text-on-primary px-8 py-4 rounded-full font-body-md font-semibold hover:opacity-90 transition-all btn-primary-glow flex items-center gap-2" href="#work">
                View Work <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
              <a className="glass-card text-on-surface px-8 py-4 rounded-full font-body-md hover:bg-surface-variant/50 transition-colors" href="#contact">
                Let's Talk
              </a>
            </div>
          </div>
          
          {/* Right: Image */}
          <div className="w-full lg:w-[45%] flex justify-center lg:justify-end relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-96 md:h-96 bg-primary/20 blur-[100px] rounded-full"></div>
            
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-2 glass-card border border-outline-variant/30 shadow-[0_0_40px_rgba(179,197,255,0.15)] group">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img 
                  src="/formal1.jpg" 
                  alt={data.personalInfo.name} 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111318]/60 via-transparent to-transparent opacity-50 group-hover:opacity-0 transition-opacity duration-700"></div>
              </div>
            </div>
          </div>
          
        </section>

        {/* About Me Section */}
        <section className="mb-section-gap flex flex-col md:flex-row gap-stack-lg" id="about">
          <div className="md:w-2/3 glass-card p-8 rounded-2xl">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-stack-md">About Me</h2>
            <div className="flex flex-col gap-4 font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {data.personalInfo.about?.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
          
          <div className="md:w-1/3 flex flex-col gap-4">
            {data.stats?.map((stat, idx) => (
              <div key={idx} className="glass-card p-8 rounded-2xl flex-1 flex flex-col justify-center items-center text-center group hover:bg-surface-variant/30 transition-colors">
                <h3 className="font-display-lg text-display-lg text-primary mb-2 group-hover:scale-110 transition-transform">{stat.value}</h3>
                <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies Section */}
        <section className="mb-section-gap flex flex-col items-center" id="technologies">
          <h2 className="font-display-lg text-headline-md text-on-surface mb-2">Technologies</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-12">My Tech Stack</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 max-w-4xl">
            {data.technologies?.map((tech, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 group">
                <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                  <img 
                    src={tech.iconUrl} 
                    alt={`${tech.name} logo`} 
                    className={`w-8 h-8 object-contain ${['Next.js', 'GitHub', 'Express'].includes(tech.name) ? 'invert opacity-80' : ''}`} 
                  />
                </div>
                <span className="font-label-caps text-[10px] text-on-surface-variant tracking-wider uppercase">{tech.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-section-gap flex flex-col items-center" id="skills">
          <h2 className="font-display-lg text-headline-md text-on-surface mb-2">Skills</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-12">My Technical Level</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {data.skills?.map((skillGroup, idx) => (
              <div key={idx} className="glass-card p-8 rounded-2xl flex flex-col group hover:bg-surface-variant/20 transition-colors">
                <h3 className="font-headline-md text-xl text-on-surface mb-6 border-b border-outline-variant/30 pb-4">{skillGroup.category}</h3>
                <ul className="flex flex-col gap-4">
                  {skillGroup.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[16px] text-primary">check</span>
                      <span className="font-body-md text-sm text-on-surface-variant">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>



        {/* Core Services */}
        <section className="mb-section-gap w-full" id="services">
          <div className="flex flex-col items-center mb-12">
            <h2 className="font-display-lg text-headline-md text-on-surface mb-2 font-bold text-center">Core Expertise</h2>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {data.services.map((service, index) => (
              <div 
                key={service.id} 
                className={`glass-card p-8 rounded-2xl group hover:bg-surface-variant/30 transition-colors duration-500 ${
                  index === 0 ? 'md:col-span-2 relative overflow-hidden' : 
                  index === 2 ? 'md:col-span-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-stack-md' : ''
                }`}
              >
                {index === 0 && (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                )}
                <div className={index === 2 ? "" : ""}>
                  <span className={`material-symbols-outlined text-4xl text-${service.color} mb-stack-md block`} style={{ fontVariationSettings: "'FILL' 1" }}>
                    {service.icon}
                  </span>
                  <h3 className="font-headline-md text-headline-md-mobile text-on-surface mb-stack-sm">{service.title}</h3>
                  <p className={`font-body-md text-body-md text-on-surface-variant ${index === 0 ? 'max-w-md' : index === 2 ? 'max-w-xl' : ''}`}>
                    {service.description}
                  </p>
                </div>
                {index === 2 && (
                  <div className="w-full md:w-1/3 h-32 rounded-xl overflow-hidden glass-card flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-6xl text-on-surface-variant">network_node</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects */}
        <section className="mb-section-gap w-full" id="work">
          <div className="flex flex-col items-center mb-12">
            <h2 className="font-display-lg text-headline-md text-on-surface mb-2 font-bold text-center">Featured Projects</h2>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter max-w-5xl mx-auto">
            {data.works.map((work, index) => (
              <div key={work.id} className="glass-card rounded-2xl overflow-hidden group cursor-pointer flex flex-col h-full">
                <div className="h-48 w-full relative overflow-hidden bg-surface-container shrink-0">
                  <div 
                    className="absolute inset-0 bg-cover bg-top w-full h-full transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100" 
                    style={{ backgroundImage: `url('${work.image}')`, backgroundPosition: 'top' }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent"></div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-headline-md text-2xl text-on-surface mb-2 group-hover:text-primary transition-colors">
                    {work.title}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant mb-6 flex-1">
                    {work.description}
                  </p>
                  
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {work.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 rounded border border-outline-variant/30 text-on-surface-variant font-label-caps text-[10px] uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <a href={`/project/${work.id}`} className="w-full block text-center bg-surface-variant/50 hover:bg-primary/20 text-on-surface-variant hover:text-primary border border-outline-variant/30 hover:border-primary/50 py-3 rounded-xl font-label-caps text-xs uppercase tracking-widest transition-all duration-300">
                      View Details
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className="mb-section-gap flex flex-col items-center" id="education">
          <div className="flex flex-col items-center mb-12">
            <h2 className="font-display-lg text-headline-md text-on-surface mb-2 font-bold text-center">Educational Background</h2>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
          </div>
          
          <div className="w-full max-w-4xl">
            {data.education?.map((edu, idx) => (
              <div key={idx} className="w-full glass-card border border-outline-variant/30 bg-[#151515]/80 p-8 md:p-10 rounded-2xl flex flex-col gap-4">
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <span className="font-label-caps text-primary uppercase tracking-widest text-xs font-semibold">
                    {edu.duration}
                  </span>
                  <span className="font-label-caps text-on-surface-variant uppercase tracking-widest text-xs">
                    {edu.location}
                  </span>
                </div>
                
                <div>
                  <h3 className="font-headline-md text-2xl md:text-3xl text-on-surface font-bold mb-2">{edu.degree}</h3>
                  <h4 className="font-body-lg text-lg text-on-surface-variant font-medium">{edu.institution}</h4>
                </div>
                
                <p className="font-body-md text-on-surface-variant leading-relaxed mt-2 mb-2">
                  {edu.description}
                </p>
                
                <hr className="border-outline-variant/20 my-4" />
                
                <div className="flex flex-wrap gap-3">
                  {edu.courses.map((course, cIdx) => (
                    <span key={cIdx} className="font-body-md text-[13px] px-4 py-1.5 rounded-full border border-outline-variant/50 text-on-surface-variant hover:text-on-surface hover:border-outline-variant transition-colors">
                      {course}
                    </span>
                  ))}
                </div>
                
              </div>
            ))}
          </div>
        </section>

        {/* Honors & Certifications (Concise) */}
        <section className="mb-section-gap flex flex-col items-center" id="certifications">
          <div className="flex flex-col items-center mb-12">
            <h2 className="font-display-lg text-headline-md text-on-surface mb-2 font-bold text-center">Honors & Certifications</h2>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-secondary"></div>
          </div>
          
          <div className="w-full max-w-4xl flex flex-col gap-4">
            {data.certifications?.map((cert, idx) => (
              <div key={idx} className="w-full glass-card border border-outline-variant/30 bg-[#151515]/60 hover:bg-[#1a1a1a]/80 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors">
                
                <div className="flex flex-col gap-1 md:max-w-[50%]">
                  <h3 className="font-headline-md text-lg text-on-surface font-bold leading-snug">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <h4 className="font-body-md text-sm text-secondary font-medium">
                      {cert.issuer}
                    </h4>
                    {cert.date && (
                      <span className="font-label-caps text-on-surface-variant uppercase tracking-widest text-[10px] font-semibold border border-outline-variant/30 px-2 py-0.5 rounded-full">
                        {cert.date}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {cert.skills?.map((skill, sIdx) => (
                    <span key={sIdx} className="font-body-md text-[11px] px-3 py-1 rounded-full border border-outline-variant/40 text-primary bg-primary/5">
                      {skill}
                    </span>
                  ))}
                </div>
                
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="mb-section-gap max-w-7xl mx-auto w-full px-4 md:px-8" id="contact">
          <div className="flex flex-col md:flex-row gap-16 lg:gap-24">
            
            {/* Left Column */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <h2 className="font-display-xl text-4xl md:text-5xl text-white font-bold mb-6">
                Get In Touch
              </h2>
              <p className="font-body-md text-on-surface-variant mb-12 leading-relaxed max-w-md">
                Have a project in mind or just want to chat about tech? Feel free to reach out. I'm always open to new opportunities and collaborations.
              </p>
              
              <div className="flex flex-col gap-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-primary text-xl">mail</span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold font-body-md mb-1">Email</h4>
                    <p className="text-on-surface-variant font-body-sm">{data.personalInfo.email}</p>
                  </div>
                </div>
                
                {data.personalInfo.phone && (
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary text-xl">call</span>
                    </div>
                    <div>
                      <h4 className="text-white font-bold font-body-md mb-1">Phone</h4>
                      <p className="text-on-surface-variant font-body-sm">{data.personalInfo.phone}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Right Column (Form) */}
            <div className="w-full md:w-1/2">
              <form action={`mailto:${data.personalInfo.email}`} method="POST" encType="text/plain" className="flex flex-col gap-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text" 
                    name="Name"
                    placeholder="Full Name" 
                    required
                    className="w-full bg-[#161616] border border-outline-variant/20 rounded-xl px-5 py-4 text-white placeholder-on-surface-variant focus:outline-none focus:border-primary transition-colors font-body-md"
                  />
                  <input 
                    type="email" 
                    name="Email"
                    placeholder="Email Address" 
                    required
                    className="w-full bg-[#161616] border border-outline-variant/20 rounded-xl px-5 py-4 text-white placeholder-on-surface-variant focus:outline-none focus:border-primary transition-colors font-body-md"
                  />
                </div>
                <input 
                  type="text" 
                  name="Subject"
                  placeholder="Subject" 
                  required
                  className="w-full bg-[#161616] border border-outline-variant/20 rounded-xl px-5 py-4 text-white placeholder-on-surface-variant focus:outline-none focus:border-primary transition-colors font-body-md"
                />
                <textarea 
                  name="Message"
                  placeholder="Your Message" 
                  rows="5"
                  required
                  className="w-full bg-[#161616] border border-outline-variant/20 rounded-xl px-5 py-4 text-white placeholder-on-surface-variant focus:outline-none focus:border-primary transition-colors font-body-md resize-none"
                ></textarea>
                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-[#0c0e12] font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(179,197,255,0.3)] hover:shadow-[0_0_30px_rgba(179,197,255,0.5)] mt-2"
                >
                  Send Message
                </button>
              </form>
            </div>
            
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#0c0e12] border-t border-outline-variant/10 py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="font-display-lg text-2xl font-bold text-white tracking-wider">
              {data.personalInfo.name.toUpperCase()}
            </div>
            <div className="font-body-sm text-on-surface-variant text-sm">
              © {new Date().getFullYear()} {data.personalInfo.name}. All rights reserved.
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex gap-6">
              <a className="font-body-md text-on-surface-variant hover:text-primary transition-colors text-sm" href={data.personalInfo.social.github} target="_blank" rel="noopener noreferrer">Github</a>
              <a className="font-body-md text-on-surface-variant hover:text-primary transition-colors text-sm" href={data.personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
            
            <a href="#" className="w-10 h-10 rounded-full bg-[#161616] border border-outline-variant/20 flex items-center justify-center text-on-surface-variant hover:text-white hover:bg-primary/20 hover:border-primary transition-all">
              <span className="material-symbols-outlined text-lg">arrow_upward</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
