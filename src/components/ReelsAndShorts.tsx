export default function ReelsAndShorts() {
  const shorts = [
    'shorts-id-1',
    'shorts-id-2',
    'shorts-id-3',
    'shorts-id-4',
  ];

  return (
    <section className="py-20 bg-[#0a0a1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">Reels and Shorts</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {shorts.map((shortId, index) => (
            <div key={index} className="aspect-[9/16] rounded-lg overflow-hidden bg-gray-900 shadow-xl hover:shadow-2xl transition-shadow">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${shortId}`}
                title={`YouTube Short ${index + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
