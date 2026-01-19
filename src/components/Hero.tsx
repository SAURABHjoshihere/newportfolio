import { User } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-wider text-gray-400">HELLO THERE...</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
              I'm <span className="text-purple-500">Amra</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300">
              Video Editor & Graphic Designer
            </p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition-colors">
              Book a Call
            </button>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-purple-600 to-purple-400 p-1 animate-pulse">
                <div className="w-full h-full rounded-full bg-[#0a0a1f] flex items-center justify-center">
                  <User size={120} className="text-purple-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="about" className="mt-32">
          <div className="aspect-video w-full max-w-4xl mx-auto rounded-lg overflow-hidden shadow-2xl">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
