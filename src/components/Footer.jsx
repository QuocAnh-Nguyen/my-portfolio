import { useRef } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const Footer = () => {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.15 });

  return (
    <footer
      ref={sectionRef}
      id="certificates"
      className={`bg-[#efeae0] fade-in ${isVisible ? 'visible' : ''}`}
    >
      <div className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <div>
            <h2 className="text-6xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-12">
              Got an <span className="text-[#b8502e]">interesting problem?</span>
              <br />
              Let's build together.
            </h2>
            <div className="space-y-4">
              <a href="mailto:quocanhaddc@gmail.com" className="text-2xl font-serif border-b border-black pb-1">
                quocanhaddc@gmail.com &rarr;
              </a>
              <div className="flex gap-6 pt-8 text-[10px] font-bold uppercase tracking-widest">
                <a href="#" className="hover:text-blue-700 transition-colors">
                  LinkedIn
                </a>
                <a
                  href="https://github.com/QuocAnh-Nguyen"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-700 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://www.kaggle.com/quxcanh"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-700 transition-colors"
                >
                  Kaggle
                </a>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-[10px] font-bold uppercase tracking-widest text-gray-500">
            <div className="space-y-4">
              <p className="text-black">Certifications</p>
              <p className="hover:text-black transition-colors">Global Consumer Intelligence 2025</p>
              <p className="hover:text-black transition-colors">Samsung Innovation Campus</p>
              <p className="hover:text-black transition-colors">IELTS Academic 6.5</p>
            </div>
            <div className="space-y-4">
              <p className="text-black">Affiliations</p>
              <a
                href="https://ai4life.hust.edu.vn"
                target="_blank"
                rel="noreferrer"
                className="block hover:text-black transition-colors"
              >
                AI4Life Research Institute
              </a>
              <p className="hover:text-black transition-colors">Hanoi University of Science and Technology (HUST)</p>
            </div>
          </div>
        </div>
        <div className="mt-32 pt-8 border-t border-gray-300 flex flex-col md:flex-row justify-between text-[9px] font-bold uppercase tracking-widest text-gray-500 gap-4">
          <p>© 2026 NGUYỄN QUỐC ANH — HANOI, VIETNAM.</p>
          <p>Full-Stack | AI | Data Science</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
