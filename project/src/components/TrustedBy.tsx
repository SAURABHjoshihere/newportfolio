import { User } from 'lucide-react';

export default function TrustedBy() {
  const trusted = [
    { name: 'Omar JK', subscribers: '1.13M subscribers', followers: '500K+ followers' },
    { name: 'Switch and Click', subscribers: '655K+ subscribers', followers: '43.1k+ Followers' },
    { name: 'Justin Lalonde', subscribers: '24.5K subscribers', followers: '' },
  ];

  return (
    <section className="py-20 bg-[#0a0a1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">TRUSTED BY</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {trusted.map((person, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-3">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-purple-400 p-1">
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                  <User size={40} className="text-purple-400" />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg">{person.name}</h3>
                <p className="text-sm text-gray-400">{person.subscribers}</p>
                {person.followers && <p className="text-xs text-gray-500">{person.followers}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
