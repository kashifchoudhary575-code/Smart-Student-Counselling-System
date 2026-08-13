// 6 education / student-life images for the homepage gallery.
// Swap the URLs below for your own campus photography whenever you like —
// these are just free-to-use Unsplash placeholders so the layout ships complete.
const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
    alt: "Students studying together on campus",
    caption: "Peer Study Groups",
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    alt: "Graduation ceremony",
    caption: "Graduation Day",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    alt: "Student focused on studying at a desk",
    caption: "Focused Learning",
  },
  {
    src: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=800&q=80",
    alt: "University classroom lecture",
    caption: "University Lectures",
  },
  {
    src: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=800&q=80",
    alt: "Students in a library surrounded by books",
    caption: "Campus Library",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    alt: "Student working on laptop, exploring careers",
    caption: "Career Exploration",
  },
];

export default function ImageGallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">Campus Life</span>
        <h2 className="mt-2 font-display text-3xl font-semibold text-navy-900 md:text-4xl">
          Har qadam par saath, matric se degree tak
        </h2>
        <p className="mt-3 text-navy-800/70">
          Study groups se le kar graduation day tak — Rahnuma har stage par student ke saath khada hai.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {IMAGES.map((img, i) => (
          <figure
            key={i}
            className="group relative overflow-hidden rounded-2xl card-elevated"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-48 w-full object-cover transition duration-500 group-hover:scale-110 md:h-56"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/0 to-transparent" />
            <figcaption className="absolute bottom-3 left-4 text-sm font-medium text-cream">
              {img.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
