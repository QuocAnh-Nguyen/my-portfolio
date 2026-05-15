import { useRef } from 'react';
import SectionHeader from './SectionHeader';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import scholarSightImg from '../assets/scholar_sight2.png';
import chefoneImg from '../assets/chef_one.png';
import attritionImg from '../assets/attrition.png';

const projects = [
  {
    title: 'ScholarSight',
    desc: 'An AI-powered academic advising platform featuring admission probability matching, customized learning roadmaps, and a RAG-driven chat assistant.',
    tags: ['EdTech', 'Applied AI & RAG', 'React'],
    img: scholarSightImg,
    link: 'https://github.com/QuocAnh-Nguyen/ScholarSight.git',
  },
  {
    title: 'ChefOne',
    desc: 'AI-Powered Cooking Assistant: Generate recipes, scan pantry receipts, and track nutrition using AI vision.',
    tags: ['Full-Stack', 'Applied AI', 'React'],
    img: chefoneImg,
    link: 'https://github.com/QuocAnh-Nguyen/ChefOne',
  },
  {
    title: 'Employee Attrition',
    desc: 'Predicting attrition via IBM HR Analytics Employee dataset.',
    tags: ['Data Science', 'Machine Learning', 'Python'],
    img: attritionImg,
    link: 'https://www.kaggle.com/code/quxcanh/employeeattritionanalysis',
  },
];

const SelectedWork = () => {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.15 });

  return (
    <section ref={sectionRef} id="work" className={`border-b border-gray-200 fade-in ${isVisible ? 'visible' : ''}`}>
      <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
          <div className="flex-1">
            <SectionHeader
              number="02"
              title="PROJECTS"
              subtitle="Bridging the gap between software engineering, data science, and AI."
            />
          </div>
          <a
            href="https://github.com/QuocAnh-Nguyen"
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1 md:mb-14"
          >
            View GitHub &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              key={project.title}
              className={`group cursor-pointer block slide-up ${isVisible ? 'visible' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/3] bg-gray-200 rounded-2xl mb-6 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                <span>
                  0{index + 1} · {project.title}
                </span>
                <span>View Project</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{project.desc}</h3>
              <div className="flex gap-2 flex-wrap">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] uppercase tracking-widest border border-gray-300 px-2 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
