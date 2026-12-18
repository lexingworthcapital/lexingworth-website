import { Link } from "react-router";
import { educationals } from "../data/library";

const events: {
  image: string;
  title: string;
  description: string;
  link?: { to: string; text: string };
}[] = [
  {
    image: "/info-session-post.png",
    title: "Winter Applications Info Session",
    description:
      "Join our executive team and portfolio managers online on December 23rd at 7:00 PM EST for an introduction to the club, an overview of winter recruitment and what to expect throughout the process, followed by a Q&A.",
    link: { to: "/join", text: "Register now" },
  },
  {
    image: "/winter-hiring-post.png",
    title: "Winter Hiring — Investment Team",
    description:
      "Applications for our Investment Team close January 3rd, with interviews running January 8th–10th and offers going out January 11th.",
    link: { to: "/join", text: "Apply now" },
  },
  {
    image: "/stock-competition-post.png",
    title: "Stock Competition — Fall 2026",
    description:
      "Our Fall 2026 stock competition covered four sectors: Healthcare, Industrials, Consumer & Retail, and TMT.",
  },
  {
    image: "/partnerships-post.png",
    title: "2026–2027 Partnerships and Affiliates",
    description:
      "Our partnerships and affiliates for the 2026–2027 year have been announced.",
    link: { to: "/about#partnerships", text: "View our partners" },
  },
  {
    image: "/ig-3.png",
    title: "2026–2027 Recruitment Package Released",
    description:
      "Our full recruitment package for the 2026–2027 cycle is now live, covering everything you need to know about applying. View the full package via the link in our bio.",
  },
];

export default function Events() {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full relative h-[450px] overflow-hidden">
        <img
          src="/b3.png"
          alt="Financial district street"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary)]/70 via-[var(--color-primary)]/40 to-[var(--color-primary)]/70" />
      </div>

      <div className="w-full max-w-5xl px-6 py-[80px] flex flex-col">
        <h1
          id="events"
          className="text-[50px] font-bold text-[var(--color-primary)] text-center mb-20 scroll-mt-[150px]"
        >
          Events
        </h1>

        <div className="flex flex-col gap-24">
          {events.map((event, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row items-center gap-10"
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full sm:w-[320px] h-auto object-contain shrink-0"
              />
              <div>
                <h2 className="text-2xl font-semibold text-[var(--color-primary)] mb-3">
                  {event.title}
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {event.description}
                </p>
                {event.link && (
                  <Link
                    to={event.link.to}
                    className="inline-block mt-4 font-medium text-[var(--color-primary)] underline underline-offset-4"
                  >
                    {event.link.text}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <h2
          id="educationals"
          className="text-[36px] font-bold text-[var(--color-primary)] text-center mt-32 mb-4 scroll-mt-[120px]"
        >
          Educationals
        </h2>
        <p className="text-lg leading-relaxed text-gray-700 text-center max-w-2xl mx-auto mb-16">
          Institutional-grade technical training built around the Lexingworth
          Model, giving our members the same rigor and toolkit used on
          trading floors and in investment committees across the industry.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {educationals.map((session, i) => (
            <div key={i} className="border-2 border-[var(--color-primary)]">
              <img
                src={session.image}
                alt={session.title}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  {session.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
