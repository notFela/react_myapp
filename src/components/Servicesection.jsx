const services = [
  {
    id: 1,
    icon: "../images/card-icon-web-development.webp",
    alt: "web development",
    title: "Web Development",
    description:
      "Custom websites built with modern frameworks like Next.js and React for optimal performance.",
    linkText: "View Packages",
    href: "#",
  },
  {
    id: 2,
    icon: "../images/card-icon-ui-ux-design.webp",
    alt: "ui ux design",
    title: "UI/UX Design",
    description:
      "Beautiful interfaces designed to convert visitors with strategic user experience flows.",
    linkText: "See Portfolio",
    href: "#",
  },
  {
    id: 3,
    icon: "../images/card-icon-seo-optimization.webp",
    alt: "seo optimization",
    title: "SEO Optimization",
    description:
      "Increase your visibility on search engines with our data-driven SEO strategies.",
    linkText: "Get Audit",
    href: "#",
  },
];

const ServiceCard = ({ icon, alt, title, description, linkText, href }) => (
  <div className="card">
    <img src={icon} alt={alt} />
    <h3>{title}</h3>
    <p>{description}</p>
    <a href={href}>{linkText}</a>
  </div>
);

const Servicessection = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* title */}
        <div id="services" className="text-center mb-12">
          <h2 className="title">Our Web Services</h2>
          <p>Professional solutions to boost your online presence</p>
        </div>

        {/* wrapper */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicessection;
