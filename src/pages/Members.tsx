import { useEffect, useState, type FormEvent } from "react";
import MembersCalendar, {
  type CalendarEvent,
} from "../components/MembersCalendar";
import { allPitches, educationals } from "../data/library";

type Status = "checking" | "signedOut" | "signedIn" | "unavailable";

interface CardProps {
  image: string;
  title: string;
  subtitle?: string;
  details?: string;
  pdf: string;
  available: boolean;
}

const library = [
  {
    id: "pitches",
    title: "Stock Pitches",
    intro: "Full decks from our teams' past stock pitches.",
    items: allPitches.map((pitch) => ({
      image: pitch.cover,
      title: pitch.company,
      subtitle: `${pitch.ticker} · ${pitch.date}`,
      details: pitch.team.join(", "),
      pdf: pitch.pdf,
    })),
  },
  {
    id: "educationals",
    title: "Educationals",
    intro: "Slides from our technical training sessions.",
    items: educationals.map((session) => ({
      image: session.image,
      title: session.title,
      pdf: session.pdf,
    })),
  },
];

function LibraryCard({
  image,
  title,
  subtitle,
  details,
  pdf,
  available,
}: CardProps) {
  const content = (
    <>
      <div className="overflow-hidden border border-[var(--color-primary)]/20 shadow-sm">
        <img
          src={image}
          alt=""
          loading="lazy"
          className={`w-full aspect-[4/3] object-cover transition-transform duration-500 ${
            available ? "group-hover:scale-[1.03]" : ""
          }`}
        />
      </div>
      <h3 className="text-xl font-semibold text-[var(--color-primary)] mt-4">
        {title}
      </h3>
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
      {details && (
        <p className="text-sm text-gray-600 mt-2 leading-relaxed">{details}</p>
      )}
      <p
        className={`mt-3 font-medium ${
          available
            ? "text-[var(--color-primary)] underline underline-offset-4"
            : "text-gray-600"
        }`}
      >
        {available ? "Open PDF" : "PDF unavailable"}
      </p>
    </>
  );

  return available ? (
    <a
      href={`/api/members?file=${encodeURIComponent(pdf)}`}
      target="_blank"
      rel="noreferrer"
      className="group block"
    >
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}

export default function Members() {
  const [status, setStatus] = useState<Status>("checking");
  const [files, setFiles] = useState<string[]>([]);
  const [events, setEvents] = useState<CalendarEvent[] | null>([]);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function checkSession() {
      try {
        const response = await fetch("/api/members");
        if (ignore) return;
        if (response.status === 401) return setStatus("signedOut");
        if (!response.ok) return setStatus("unavailable");
        const data = await response.json();
        if (ignore) return;
        setFiles(data.files);
        setEvents(data.events);
        setStatus("signedIn");
      } catch {
        if (!ignore) setStatus("unavailable");
      }
    }

    checkSession();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleSignIn(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await response.json();
      if (response.ok) {
        setFiles(data.files);
        setEvents(data.events);
        setPasscode("");
        setStatus("signedIn");
      } else {
        setError(data.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSignOut() {
    try {
      const response = await fetch("/api/members", { method: "DELETE" });
      if (!response.ok) return;
      setFiles([]);
      setEvents([]);
      setStatus("signedOut");
    } catch {
      // Still signed in, so leave the page as it is.
    }
  }

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full relative h-[450px] overflow-hidden">
        <img
          src="/night-skyline.png"
          alt="City skyline at night"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-primary)]/70 via-[var(--color-primary)]/40 to-[var(--color-primary)]/70" />
      </div>

      <div className="w-full max-w-5xl px-6 py-[100px] min-h-[480px]">
        <h1 className="text-[42px] sm:text-[50px] font-bold text-[var(--color-primary)] text-center mb-4">
          Members Portal
        </h1>

        {status === "unavailable" && (
          <p className="text-lg text-gray-700 text-center">
            The members portal isn't available right now. Please check back
            soon.
          </p>
        )}

        {status === "signedOut" && (
          <form
            onSubmit={handleSignIn}
            className="max-w-md mx-auto flex flex-col"
          >
            <p className="text-lg leading-relaxed text-gray-700 text-center mb-10">
              Enter the club passcode to open the club calendar, full stock
              pitches and educationals.
            </p>
            <label
              htmlFor="passcode"
              className="font-medium text-[var(--color-primary)] mb-2"
            >
              Passcode
            </label>
            <input
              id="passcode"
              type="password"
              autoComplete="current-password"
              required
              value={passcode}
              onChange={(event) => setPasscode(event.target.value)}
              aria-invalid={error !== ""}
              aria-describedby="passcode-error"
              className="border border-[var(--color-primary)]/40 px-4 py-3 text-lg focus:outline-2 focus:outline-[var(--color-primary)]"
            />
            <p
              id="passcode-error"
              role="alert"
              className="text-red-700 min-h-6 mt-2"
            >
              {error}
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="mt-2 bg-black text-white px-6 py-3 font-medium hover:bg-[var(--color-primary)] transition-colors duration-300 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Checking..." : "Enter"}
            </button>
            <p className="text-gray-600 text-center mt-6">
              Members can get the passcode from the executive team.
            </p>
          </form>
        )}

        {status === "signedIn" && (
          <>
            <div className="text-center">
              <button
                type="button"
                onClick={handleSignOut}
                className="text-gray-600 underline underline-offset-4 hover:text-[var(--color-primary)] cursor-pointer"
              >
                Sign out
              </button>
            </div>

            <MembersCalendar events={events} />

            {library.map((section) => (
              <section key={section.id} className="mt-20">
                <h2 className="text-[36px] font-bold text-[var(--color-primary)]">
                  {section.title}
                </h2>
                <p className="text-lg text-gray-700 mb-10">{section.intro}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                  {section.items.map((item) => (
                    <LibraryCard
                      key={item.pdf}
                      {...item}
                      available={files.includes(item.pdf)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
