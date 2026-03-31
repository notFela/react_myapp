import { useState } from "react";

const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563eb"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563eb"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </svg>
);

const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2563eb"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
    <rect x="2" y="4" width="20" height="16" rx="2" />
  </svg>
);

const businessHours = [
  { day: "Monday - Friday", hours: "9:00 am - 5:00 pm" },
  { day: "Saturday", hours: "10:00 am - 2:00 pm" },
  { day: "Sunday", hours: "Closed" },
];

const Contacts = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section
      id="contact"
      className="py-12 text-black/80 dark:text-white md:py-20"
    >
      <div className="container mx-auto px-4">
        <h2 className="title text-center">Get in touch</h2>

        {/* wrapper */}
        <div className="flex flex-col gap-10 mt-12 md:flex-row">
          {/* details */}
          <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl h-fit md:w-1/2">
            <h5>Our Office</h5>

            {/* address */}
            <ul className="contactDetails">
              <li>
                <MapPinIcon />
              </li>
              <li>
                <h6>Address</h6>
                <p>456 Business Avenue</p>
                <p>San Francisco, CA 94107</p>
              </li>
            </ul>

            {/* phone */}
            <ul className="contactDetails">
              <li>
                <PhoneIcon />
              </li>
              <li>
                <h6>Phone</h6>
                <p>+1 (555) 123-4567</p>
              </li>
            </ul>

            {/* email */}
            <ul className="contactDetails">
              <li>
                <MailIcon />
              </li>
              <li>
                <h6>Email</h6>
                <p>hello@myapp.com</p>
              </li>
            </ul>

            {/* business hours */}
            <h6 className="mb-6">Business Hours</h6>
            {businessHours.map(({ day, hours }) => (
              <ul key={day} className="contactHours">
                <li>
                  <p>{day}</p>
                </li>
                <li>
                  <p>{hours}</p>
                </li>
              </ul>
            ))}
          </div>

          {/* form */}
          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl h-fit md:w-1/2"
          >
            {/* full name */}
            <div>
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            {/* email */}
            <div>
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* message */}
            <div>
              <label>Message</label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn--blue w-full">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
