
import React from 'react';

interface Reward {
  id: string;
  name: string;
  brand: string;
  value: string;
  color: string;
  logo: string;
}

interface RewardsProps {
  selected: string | null;
  onSelect: (id: string) => void;
}

const rewards: Reward[] = [
  { id: '1', name: 'Amazon $50', brand: 'Amazon', value: '$50', color: 'bg-orange-500', logo: 'A' },
  { id: '2', name: 'Roblox 2000 R$', brand: 'Roblox', value: '2000 R$', color: 'bg-red-600', logo: 'R' },
  { id: '3', name: 'Google Play $25', brand: 'Play', value: '$25', color: 'bg-green-500', logo: 'G' },
  { id: '4', name: 'PlayStation $60', brand: 'PSN', value: '$60', color: 'bg-blue-600', logo: 'P' },
  { id: '5', name: 'Xbox $50', brand: 'Xbox', value: '$50', color: 'bg-green-700', logo: 'X' },
  { id: '6', name: 'Apple Card $30', brand: 'Apple', value: '$30', color: 'bg-gray-400', logo: '🍎' },
];

const Rewards: React.FC<RewardsProps> = ({ selected, onSelect }) => {
  
  // ==========================================
  // الرابط الخاص بك تم تحديثه هنا بنجاح
  // ==========================================
  const MY_DOWNLOAD_LINK = "https://lockedapp.store/cl/i/d224j6"; 

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your iOS Reward</h2>
          <p className="text-gray-400">Limited quantities available for iPhone & iPad users.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward) => (
            <div 
              key={reward.id}
              onClick={() => onSelect(reward.id)}
              className={`group relative p-6 rounded-[2rem] cursor-pointer transition-all duration-300 border-2 overflow-hidden
                ${selected === reward.id ? 'border-[#ff0050] bg-white/10 scale-[1.02]' : 'border-white/10 bg-white/5 hover:border-white/20'}
              `}
            >
              {/* iOS Exclusive Label */}
              <div className="absolute top-4 right-4 bg-[#007AFF] text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-20">
                IPHONE ONLY
              </div>

              {/* Card Decoration */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${reward.color} opacity-20 blur-3xl -mr-16 -mt-16`}></div>

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className={`w-14 h-14 ${reward.color} rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-xl`}>
                  {reward.logo}
                </div>
                <div>
                  <h4 className="font-bold text-lg text-gray-400">{reward.brand}</h4>
                  <p className="text-2xl font-black">{reward.value}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-8 relative z-10">
                <div className="text-sm font-medium text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  iOS Stock: High
                </div>
                <button 
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all
                    ${selected === reward.id ? 'tiktok-gradient text-white' : 'bg-white/10 text-white group-hover:bg-white/20'}
                  `}
                >
                  {selected === reward.id ? 'SELECTED' : 'SELECT'}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {selected && (
          <div className="mt-12 text-center">
            <button 
              onClick={() => window.open(MY_DOWNLOAD_LINK, '_blank')}
              className="bg-white text-black px-12 py-5 rounded-full font-black text-xl shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105 transition-all flex items-center gap-3 mx-auto animate-pulse"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path></svg>
              INSTALL FROM APP STORE
            </button>
            <p className="mt-4 text-xs text-gray-400 font-semibold tracking-wide uppercase">
              Compatible with iOS 12.0 or later • iPhone & iPad
            </p>
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
              <svg className="animate-spin h-4 w-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Checking iPhone compatibility...
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Rewards;
