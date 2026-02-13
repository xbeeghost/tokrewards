
import React from 'react';

interface HeroProps {
  onSelectReward: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSelectReward }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff0050]/20 blur-[120px] rounded-full -mr-48 -mt-24"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00f2ea]/10 blur-[120px] rounded-full -ml-48 -mb-24"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="flex flex-col items-center gap-4 mb-6">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-gray-400">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            2,481 People Online Now
          </div>
          <div className="inline-flex items-center gap-2 bg-[#007AFF]/20 border border-[#007AFF]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#007AFF] uppercase tracking-widest">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg>
            Available for iPhone Only
          </div>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold leading-tight mb-6">
          Free Gift Cards for <br />
          <span className="tiktok-text-gradient">iOS Users</span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Exclusive iPhone Reward: Install TikTok from the App Store, watch for 60 seconds, and claim your instant gift card.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onSelectReward}
            className="w-full sm:w-auto tiktok-gradient text-white px-10 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,0,80,0.3)] hover:shadow-[0_0_30px_rgba(255,0,80,0.5)] transition-all transform hover:-translate-y-1"
          >
            START IPHONE CLAIM
          </button>
          <div className="flex items-center gap-3 bg-white/5 px-6 py-4 rounded-full border border-white/10">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/${i + 20}/32/32`} 
                  className="w-8 h-8 rounded-full border-2 border-[#010101]" 
                  alt="user"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-300">Verified iOS Downloads</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
