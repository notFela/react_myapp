import { useState } from "react";

const testimonials = [
  {
    id: 1,
    image: "../images/testimonials-1.webp",
    alt: "Sarah Johnson",
    quote:
      "The team delivered our project ahead of schedule with exceptional quality. Our online sales increased by 120% within three months!",
    name: "Sarah Johnson",
    role: "Marketing Director, TechCorp",
  },
  {
    id: 2,
    image: "../images/testimonials-2.webp",
    alt: "Michael Chen",
    quote:
      "From design to deployment, their attention to detail was impressive. They became true partners in our digital transformation journey.",
    name: "Michael Chen",
    role: "CEO, StartupHub",
  },
  {
    id: 3,
    image: "../images/testimonials-3.webp",
    alt: "Emma Rodriguez",
    quote:
      "Their SEO strategy tripled our organic traffic in 6 months. We've seen a dramatic improvement in lead quality and conversion rates.",
    name: "Emma Rodriguez",
    role: "CMO, GrowthSolutions",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  const { image, alt, quote, name, role } = testimonials[current];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="title text-center">Client Testimonials</h2>

        {/* wrapper */}
        <div className="max-w-3xl mx-auto">
          {/* slide */}
          <div className="testimonialItem">
            <img src={image} alt={alt} />
            <p>"{quote}"</p>
            <h6>{name}</h6>
            <small>{role}</small>
          </div>

          {/* controls */}
          <div id="controls" className="relative">
            <div className="absolute bottom-40 -left-5 -translate-y-1/2 z-30">
              <button
                onClick={prev}
                className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer"
              >
                &lt;
              </button>
            </div>
            <div className="absolute bottom-40 -right-5 -translate-y-1/2 z-30">
              <button
                onClick={next}
                className="shadow-md size-10 rounded-full bg-white text-black/90 text-2xl cursor-pointer"
              >
                &gt;
              </button>
            </div>
          </div>

          {/* dots nav */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`size-2.5 rounded-full transition-colors duration-200 ${
                  index === current ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
