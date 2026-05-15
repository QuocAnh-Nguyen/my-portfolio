import { useRef } from 'react';
import portrait from '../assets/portrait.png';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const Hero = () => {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.15 });

  return (
    <section ref={sectionRef} className={`border-b border-gray-200 fade-in ${isVisible ? 'visible' : ''}`}>
      <div className="pt-16 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 bg-[#b8502e] rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                CS Sophomore @ HUST | Researcher @ AI4Life
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.85] tracking-tighter mb-8">
              Full-Stack.<br />AI Engineer.<br />
              <span className="text-[#b8502e]">Data Scientist.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-md leading-relaxed">
              Building intelligent software, analyzing complex data, and researching Mechanistic
              Interpretability in VLMs to make AI safer and more transparent.
            </p>
          </div>
          <div className="w-full md:w-[280px] flex flex-col gap-12">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img src={portrait} alt="Portrait" className="w-full h-full object-cover" />
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-6">
              <div>
                <p className="text-3xl font-bold">20</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Year Olds</p>
              </div>
              <div>
                <p className="text-3xl font-bold">HUST</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Computer Science</p>
              </div>
              <div>
                <p className="text-3xl font-bold">AI</p>
                <p className="text-[10px] uppercase tracking-widest text-gray-400">Researcher</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
