import { useEffect, useRef } from 'react';

const steps = [
  {
    number: 1,
    title: 'Download the Extension',
    description: 'Get the latest version of Study Flow directly from our repository. It comes as a secure ZIP file ready for manual installation.',
    image: '/asset/install1.png',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-100',
    shadowColor: 'shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)]',
    numberBg: 'bg-blue-100',
    numberText: 'text-blue-600',
  },
  {
    number: 2,
    title: 'Unzip the File',
    description: 'Locate the downloaded file and extract it. You should see a folder containing the manifest and source files.',
    image: '/asset/install2.png',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-100',
    shadowColor: 'shadow-[0_20px_40px_-15px_rgba(147,51,234,0.15)]',
    numberBg: 'bg-purple-100',
    numberText: 'text-purple-600',
    reverse: true,
  },
  {
    number: 3,
    title: 'Enable Developer Mode',
    description: 'Navigate to chrome://extensions in your browser bar. Toggle the Developer mode switch in the top right corner.',
    image: '/asset/install3.png',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-200',
    shadowColor: 'shadow-[0_20px_40px_-15px_rgba(71,85,105,0.15)]',
    numberBg: 'bg-slate-200',
    numberText: 'text-slate-700',
  },
  {
    number: 4,
    title: 'Drag & Drop to Install',
    description: 'Simply drag the extracted folder directly into the extensions window. Alternatively, click "Load unpacked" and select the folder.',
    image: '/asset/install4.png',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-100',
    shadowColor: 'shadow-[0_20px_40px_-15px_rgba(234,88,12,0.15)]',
    numberBg: 'bg-orange-100',
    numberText: 'text-orange-600',
    reverse: true,
  },
  {
    number: 5,
    title: "You're All Set!",
    description: 'Study Flow is now active. Pin it to your toolbar and start upgrading your productivity today.',
    image: '/asset/install5.png',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-100',
    shadowColor: 'shadow-[0_20px_40px_-15px_rgba(22,163,74,0.15)]',
    numberBg: 'bg-green-100',
    numberText: 'text-green-600',
  },
];

function InstallStep({ step }) {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-x-0');
            entry.target.classList.remove('opacity-0', step.reverse ? 'translate-x-24' : '-translate-x-24');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);
    return () => observer.disconnect();
  }, [step.reverse]);
  
  const textContent = (
    <div
      ref={leftRef}
      className={`flex-1 text-center md:text-left transition-all duration-700 opacity-0 ${step.reverse ? 'translate-x-24' : '-translate-x-24'}`}
    >
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${step.numberBg} ${step.numberText} font-bold text-xl mb-6`}>
        {step.number}
      </div>
      <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{step.title}</h3>
      <p className="text-lg text-slate-500 leading-relaxed">{step.description}</p>
    </div>
  );
  
  const imageContent = (
    <div
      ref={rightRef}
      className={`flex-1 transition-all duration-700 opacity-0 ${step.reverse ? '-translate-x-24' : 'translate-x-24'}`}
    >
      <div className={`aspect-[4/3] ${step.bgColor} rounded-3xl flex items-center justify-center border ${step.borderColor} ${step.shadowColor} group hover:scale-[1.02] transition-transform duration-500 overflow-hidden`}>
        <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
      </div>
    </div>
  );
  
  return (
    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24 overflow-hidden p-2">
      {step.reverse ? (
        <>
          {imageContent}
          {textContent}
        </>
      ) : (
        <>
          {textContent}
          {imageContent}
        </>
      )}
    </div>
  );
}

export default function Installation() {
  const headerRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);
  
  return (
    <section id="installation" className="py-24 w-full bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div ref={headerRef} className="text-center mb-24 transition-all duration-700 opacity-0 translate-y-8">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 tracking-tight">
            Setup is simple.
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Five easy steps to get you flowing.
          </p>
        </div>
        
        <div className="space-y-32">
          {steps.map((step, index) => (
            <InstallStep key={index} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
