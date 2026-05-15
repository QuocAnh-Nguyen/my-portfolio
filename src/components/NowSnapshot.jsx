import { useRef } from 'react';
import SectionHeader from './SectionHeader';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const snapshotItems = [
  {
    label: 'Research @ AI4Life',
    title: 'Mechanistic Interpretability VLMs',
    description:
      'Deep diving into Vision-Language Models to understand their internal mechanisms and interpretability.',
    className: 'bg-white',
  },
  {
    label: 'Publication (Pre-print)',
    title: 'VNJailbreak',
    description:
      'Co-authored "A Culturally-Aware Dataset and Empirical Study on Large Language Model Safety in Vietnam".',
    className: 'bg-white',
  },
  {
    label: 'Tech Stack',
    title: 'Core Arsenal',
    description: [
      ['bg-blue-500', 'Python & PyTorch (AI/Data)'],
      ['bg-yellow-500', 'JavaScript & React (Frontend)'],
      ['bg-green-500', 'Node.js (Backend)'],
      ['bg-purple-500', 'SQL & NoSQL Databases'],
    ],
    className: 'bg-[#FAF7F2]',
  },
];

const NowSnapshot = () => {
  const sectionRef = useRef(null);
  const isVisible = useIntersectionObserver(sectionRef, { threshold: 0.15 });

  return (
    <section
      ref={sectionRef}
      id="research"
      className={`bg-[#efeae0] border-b border-gray-200 fade-in ${isVisible ? 'visible' : ''}`}
    >
      <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <SectionHeader number="01" title="CURRENTLY" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {snapshotItems.map((item, index) => (
            <div
              key={item.title}
              className={`slide-up ${isVisible ? 'visible' : ''} ${item.className} p-8 rounded-2xl border border-gray-100 flex flex-col h-full shadow-sm`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
                {item.label}
              </span>
              <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
              {Array.isArray(item.description) ? (
                <ul className="text-sm text-gray-600 space-y-2 mt-auto">
                  {item.description.map(([dotClass, text]) => (
                    <li key={text} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 ${dotClass} rounded-full`}></div>
                      {text}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500 leading-relaxed mt-auto">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NowSnapshot;
