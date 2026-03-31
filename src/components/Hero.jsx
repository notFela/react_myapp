const Hero = () => {
  return (
    <section className="pt-36 pb-12 md:pt-44 md:pb-20">
      <div className="container mx-auto px-4">
        {/* wrapper */}
        <div className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
          {/* img */}
          <div>
            <img
              className="rounded-xl shadow-md object-cover w-full"
              src="../images/banner-home.webp"
              alt="this is 2 people working together"
            />
          </div>

          {/* details */}
          <div>
            <span className="uppercase text-blue-600 font-bold">
              about our program
            </span>
            <h2 className="text-3xl font-bold mt-2 mb-4">
              We Deliver Innovative Solutions
            </h2>
            <p className="mb-6">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable
              results.
            </p>

            {/* buttons */}
            <ul className="flex flex-col gap-4 md:flex-row list-none p-0 m-0">
              <li>
                <a
                  href="#"
                  className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Learn More
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors duration-200"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
