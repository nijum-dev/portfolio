import fs from 'fs';
import path from 'path';
import Navigation from '@/components/Navigation';

export default async function ProjectDetail({ params }) {
  const { id } = await params;
  
  // Read data.json
  const dataPath = path.join(process.cwd(), 'data.json');
  const dataString = fs.readFileSync(dataPath, 'utf8');
  const data = JSON.parse(dataString);
  
  const project = data.works.find(w => w.id === id);
  
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl text-white">Project not found</h1>
      </div>
    );
  }

  return (
    <>
      {/* Top Navigation */}
      <Navigation name={data.personalInfo.name} isProjectPage={true} />

      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-[150px] pb-32">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-16">
          
          {/* Left: Image */}
          <div className="w-full lg:w-1/2 lg:sticky lg:top-32 h-max">
            <div className="w-full rounded-3xl overflow-hidden glass-card border border-outline-variant/30 shadow-[0_0_40px_rgba(0,0,0,0.6)] flex items-center justify-center p-2 bg-[#0c0e12]">
              <img src={project.image} alt={project.title} className="w-full h-auto rounded-2xl block object-cover" />
            </div>
          </div>
          
          {/* Right: Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="flex items-center gap-6 mb-6">
              <span className="font-label-caps tracking-widest text-red-500 uppercase font-semibold text-sm">
                FEATURED PROJECT
              </span>
              <div className="h-px w-12 bg-outline-variant/50"></div>
              <span className="font-body-md text-on-surface-variant text-sm">
                {project.year || "2024"}
              </span>
            </div>
            
            <h1 className="font-display-xl text-4xl sm:text-5xl md:text-7xl text-white font-bold mb-6 md:mb-8">
              {project.title}
            </h1>
            
            <p className="font-body-lg text-xl text-on-surface-variant italic mb-10 leading-relaxed border-l-2 border-outline-variant/30 pl-6">
              "{project.description}"
            </p>
            
            <div className="mb-10">
              <h4 className="font-label-caps text-on-surface-variant uppercase tracking-widest text-xs mb-4">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-3">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 rounded-full border border-outline-variant/40 bg-surface-container/50 text-on-surface-variant font-body-md text-sm hover:text-white hover:border-outline-variant transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <a href={project.liveUrl} className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-body-md font-semibold transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] flex items-center justify-center gap-2 w-full sm:w-auto">
                Live Project <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
              <a href={project.githubUrl} className="bg-[#1a1a1a] hover:bg-[#252525] border border-outline-variant/30 text-white px-8 py-4 rounded-xl font-body-md font-semibold transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
                GitHub Repo <span className="material-symbols-outlined text-sm">code</span>
              </a>
            </div>
          </div>
          
        </div>
        
        {/* Bottom: Challenges & Future Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="glass-card border border-outline-variant/30 bg-[#121212]/90 p-8 md:p-10 rounded-3xl">
            <h3 className="font-headline-md text-2xl text-white font-bold mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-red-500 bg-red-500/10 p-2 rounded-lg">warning</span>
              Challenges Faced
            </h3>
            <ul className="flex flex-col gap-6">
              {project.challenges?.map((challenge, idx) => (
                <li key={idx} className="flex gap-4 text-on-surface-variant font-body-md leading-relaxed">
                  <span className="text-red-500 mt-1.5">•</span>
                  {challenge}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="glass-card border border-outline-variant/30 bg-[#121212]/90 p-8 md:p-10 rounded-3xl">
            <h3 className="font-headline-md text-2xl text-white font-bold mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-blue-500 bg-blue-500/10 p-2 rounded-lg">trending_up</span>
              Future Plans
            </h3>
            <ul className="flex flex-col gap-6">
              {project.futurePlans?.map((plan, idx) => (
                <li key={idx} className="flex gap-4 text-on-surface-variant font-body-md leading-relaxed">
                  <span className="text-blue-500 mt-1.5">•</span>
                  {plan}
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </main>
    </>
  );
}
