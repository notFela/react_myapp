import { useState } from "react";

const tabs = [
  {
    id: "upcoming",
    label: "Upcoming",
    events: [
      {
        id: 1,
        title: "Digital Transformation Webinar – March 15, 2026",
        description:
          "Learn the latest strategies in digital transformation for businesses of all sizes.",
      },
      {
        id: 2,
        title: "UI/UX Workshop – April 10, 2026",
        description:
          "Hands-on session for creating user-friendly web interfaces.",
      },
      {
        id: 3,
        title: "SEO Strategy Bootcamp – May 5, 2026",
        description:
          "Master the latest SEO techniques to boost online visibility.",
      },
    ],
  },
  {
    id: "past",
    label: "Past",
    events: [
      {
        id: 1,
        title: "StartupHub Launch Event – Jan 2026",
        description:
          "Showcased our latest project success stories with live demos.",
      },
      {
        id: 2,
        title: "TechCorp Annual Meetup – Feb 2026",
        description:
          "Shared insights on web development and marketing strategies.",
      },
      {
        id: 3,
        title: "SEO Optimization Seminar – Dec 2025",
        description:
          "Educational session on improving search engine performance.",
      },
    ],
  },
  {
    id: "featured",
    label: "Featured",
    events: [
      {
        id: 1,
        title: "AI-Powered Analytics Webinar – March 2026",
        description:
          "Exclusive session on integrating AI into business analytics.",
      },
      {
        id: 2,
        title: "Client Success Spotlight – Jan 2026",
        description:
          "Celebrating our clients' digital achievements with interactive demos.",
      },
    ],
  },
];

const Eventssection = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const activeEvents = tabs.find((tab) => tab.id === activeTab).events;

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-200 mx-auto">
          <h2 className="title text-center">Events</h2>

          {/* tabs */}
          <div className="flex gap-5 justify-center bg-blue-500 p-5 text-white rounded-3xl mb-10">
            {tabs.map((tab) => (
              <h6
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`eventTab cursor-pointer ${
                  activeTab === tab.id ? "active" : ""
                }`}
              >
                {tab.label}
              </h6>
            ))}
          </div>

          {/* content */}
          <div className="eventItemWrap">
            {activeEvents.map((event) => (
              <div key={event.id} className="eventCard">
                <h5>{event.title}</h5>
                <p>{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Eventssection;
