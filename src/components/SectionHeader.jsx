const SectionHeader = ({ number, title, subtitle }) => (
  <div className="mb-12">
    <div className="flex items-center gap-4 mb-4">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
        {number} / {title}
      </span>
      <div className="h-[1px] flex-grow bg-gray-200"></div>
    </div>

    {subtitle && (
      <h2 className="text-4xl md:text-5xl font-serif text-gray-800 leading-tight max-w-2xl">
        {subtitle}
      </h2>
    )}
  </div>
);

export default SectionHeader;
