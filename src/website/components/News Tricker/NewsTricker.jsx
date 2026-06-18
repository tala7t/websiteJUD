import { useEffect, useState } from 'react';
import './NewsTricker.css'; 
import { useAPI } from '../../context/API';

const NewsTicker = () => {
  const { data } = useAPI();
  const [isSticky, setIsSticky] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timeoutId;

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const shouldBeSticky = scrolled >= 5500;

      if (shouldBeSticky !== isSticky) {
        setIsVisible(false);

        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setIsSticky(shouldBeSticky);
          setIsVisible(true);
        }, 300); 
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [isSticky]);
  return (
    <div 
      className={`
        w-full bg-[#182F5A] text-white overflow-hidden py-2.5 md:py-4 shadow-xl border-t border-blue-950 z-50
        
        transition-all duration-500 
        
        ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
        
        ${isSticky ? 'sticky bottom-0 py-10 mt-10' : 'fixed bottom-0'}
      `} 
      dir="rtl"
    >
      <div className="custom-ticker cursor-pointer">
        {data?.advertisements?.map((item, index) => (
          <span key={index} className="mx-5 md:mx-9 text-xs md:text-sm font-medium flex items-center shrink-0">
            <span className="inline-block w-2 h-2 bg-yellow-400 rounded-full ml-2 md:ml-3 shadow-[0_0_8px_#facc15]"></span>
            {item.title}
          </span>
        ))}
      </div>
    </div>
  );
};

export default NewsTicker;