import { useEffect, useState } from 'react';
import portrait from '../assets/portrait.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 w-full px-6 md:px-12 py-4 flex items-center justify-between z-50 transition-all duration-300 bg-[#f5f1ea] ${
        isScrolled ? 'border-b border-gray-200' : 'border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full overflow-hidden">
          <img src={portrait} alt="Nguyễn Quốc Anh" className="w-full h-full object-cover" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest">Nguyễn Quốc Anh</span>
      </div>

      <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
        <a href="#" className="hover:text-black transition-colors">
          Home
        </a>
        <a href="#work" className="hover:text-black transition-colors">
          Projects
        </a>
        <a href="#research" className="hover:text-black transition-colors">
          Research
        </a>
        <a href="#certificates" className="hover:text-black transition-colors">
          Certificates
        </a>
      </div>

      <a
        href="mailto:quocanhaddc@gmail.com"
        className="bg-black text-white px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
      >
        Get in touch
      </a>
    </nav>
  );
};

export default Navbar;
