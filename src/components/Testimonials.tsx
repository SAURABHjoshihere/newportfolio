import { User } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'SwitchandClickOfficial',
      handle: '@SwitchandClickOfficial',
      text: 'easy to work with!',
    },
    {
      name: 'Zwenji',
      handle: '@zwenji',
      text: 'what I wanted',
    },
    {
      name: 'Justin Lalonde',
      handle: '@justin-lalonde',
      text: 'recommended.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-[#0a0a1f] to-[#1a1a3f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm uppercase tracking-wider text-gray-400 text-center mb-4">WHAT OTHERS SAY</p>
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">Testimonials.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#1a1a3f]/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-purple-400 p-0.5">
                  <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                    <User size={20} className="text-purple-400" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-gray-400">{testimonial.handle}</p>
                </div>
              </div>
              <p className="text-gray-300 text-lg">{testimonial.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
