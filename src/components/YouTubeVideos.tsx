export default function YouTubeVideos() {
  const videos = [
    'dQw4w9WgXcQ',
    'jNQXAC9IVRw',
    '9bZkp7q19f0',
    'L_jWHffIx5E',
  ];

  return (
    <section id="projects" className="py-20 bg-[#0a0a1f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">YouTube Videos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((videoId, index) => (
            <div key={index} className="aspect-video rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}`}
                title={`YouTube video ${index + 1}`}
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
