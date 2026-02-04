import { useEffect, useRef } from 'react';

const features = [
  {
    title: 'Smart Dashboard',
    description: 'All your tasks and classes at a glance.',
    image: '/asset/dashboard.png',
    bgColor: 'bg-blue-50/50 group-hover:bg-blue-50/80',
    span: 'md:col-span-2',
  },
  {
    title: 'Task Tracking',
    description: 'Never miss a deadline.',
    image: '/asset/tasks.png',
    bgColor: 'bg-purple-50/50 group-hover:bg-purple-50/80',
    delay: '100ms',
  },
  {
    title: 'Drag & Drop',
    description: 'Seamlessly organize your classes.',
    image: '/asset/drag-drop.png',
    bgColor: 'bg-green-50/50 group-hover:bg-green-50/80',
  },
  {
    title: 'Account Sync',
    description: 'Keep your data safe across devices.',
    image: '/asset/accountsyn.png',
    bgColor: 'bg-indigo-50/50 group-hover:bg-indigo-50/80',
    delay: '100ms',
  },
  {
    title: 'Easy Setup',
    description: 'Get started in seconds.',
    image: '/asset/add-class.png',
    bgColor: 'bg-orange-50/50 group-hover:bg-orange-50/80',
    delay: '200ms',
  },
];

function FeatureCard({ title, description, image, bgColor, span = '', delay = '0ms' }) {
  const cardRef = useRef(null);
  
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
    
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);
  
  return (
    <div
      ref={cardRef}
      className={`glass-card rounded-3xl p-8 relative overflow-hidden group bg-white transition-all duration-700 opacity-0 translate-y-8 ${span}`}
      style={{ transitionDelay: delay }}
    >
      <div className={`absolute inset-0 ${bgColor} transition-colors duration-500`} />
      <div className="relative z-10 h-full flex flex-col">
        <h3 className="text-2xl font-bold mb-2 text-slate-900">{title}</h3>
        <p className="text-slate-500 mb-6">{description}</p>
        <div className="flex-grow relative rounded-xl overflow-hidden shadow-2xl border border-slate-200 group-hover:scale-105 transition-transform duration-500">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}

export default function Features() {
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
    <section id="features" className="max-w-7xl mx-auto px-4 py-24 w-full">
      <div ref={headerRef} className="text-center mb-16 transition-all duration-700 opacity-0 translate-y-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
          Everything you need. <span className="text-blue-600">In one place.</span>
        </h2>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">
          Seamlessly integrated tools to keep your study flow unbroken.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  );
}
