import { useEffect, useRef, useState } from 'react';

const sections = [
  {
    title: 'Your Hub for Success.',
    description: 'Access everything from a single, beautiful dashboard. View upcoming tests and your daily schedule without the clutter.',
    image: '/asset/dashboard.png',
  },
  {
    title: 'Organize Chaos.',
    description: 'Add and edit tasks, set smart reminders, and sync with your calendar. Never let a due date slip through the cracks again.',
    image: '/asset/tasks.png',
  },
  {
    title: 'Flexible Planning.',
    description: 'Effortlessly drag and drop items to reschedule. Customize your workflow to fit your unique study style.',
    image: '/asset/drag-drop.png',
  },
];

export default function StickyScroll() {
  const [currentImage, setCurrentImage] = useState(sections[0].image);
  const [imageOpacity, setImageOpacity] = useState(1);
  const textRefs = useRef([]);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const newImage = entry.target.dataset.img;
            if (newImage && newImage !== currentImage) {
              setImageOpacity(0);
              setTimeout(() => {
                setCurrentImage(newImage);
                setImageOpacity(1);
              }, 200);
            }
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );
    
    textRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    
    return () => observer.disconnect();
  }, [currentImage]);
  
  return (
    <section className="min-h-screen bg-slate-100 w-full py-24 relative">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Sticky Image */}
        <div className="hidden md:block h-[600px] sticky top-32 rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-white">
          <img
            src={currentImage}
            alt="Feature Preview"
            className="w-full h-full object-cover transition-opacity duration-500"
            style={{ opacity: imageOpacity }}
          />
        </div>
        
        {/* Scrolling Text */}
        <div className="flex flex-col gap-[80vh] py-[20vh]">
          {sections.map((section, index) => (
            <div
              key={index}
              ref={(el) => (textRefs.current[index] = el)}
              data-img={section.image}
              className="opacity-40 transition-opacity duration-500 hover:opacity-100"
            >
              <h3 className="text-5xl font-bold mb-6 text-slate-900">{section.title}</h3>
              <p className="text-2xl text-slate-500 leading-relaxed">{section.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
