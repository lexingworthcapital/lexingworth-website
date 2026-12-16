import { Fragment, useState } from "react";

// Dates are "YYYY-MM-DD" strings, which sort and compare correctly as text.
export interface CalendarEvent {
  date: string;
  endDate?: string;
  tentative?: boolean;
  title: string;
  time?: string;
  location?: string;
  details?: string;
  link?: string;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function formatDay(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
  });
}

function lastDay(event: CalendarEvent) {
  return event.endDate ?? event.date;
}

// Every week that touches the month, each as seven dates starting on Sunday.
function getWeeks(month: Date) {
  const year = month.getFullYear();
  const index = month.getMonth();
  const offset = month.getDay();
  const days = new Date(year, index + 1, 0).getDate();
  return Array.from({ length: Math.ceil((offset + days) / 7) }, (_, week) =>
    Array.from(
      { length: 7 },
      (_, day) => new Date(year, index, week * 7 + day - offset + 1)
    )
  );
}

interface Bar {
  event: CalendarEvent;
  start: number;
  end: number;
}

// One week's events as rows of bars, so a multi-day event is a single bar and
// events that overlap sit on separate rows. Days outside the month are left out.
function getBarRows(week: Date[], month: Date, events: CalendarEvent[]) {
  const rows: Bar[][] = [];
  for (const event of events) {
    const days = week.flatMap((date, index) => {
      const key = toKey(date);
      return date.getMonth() === month.getMonth() &&
        event.date <= key &&
        lastDay(event) >= key
        ? [index]
        : [];
    });
    if (days.length === 0) continue;
    const bar = { event, start: days[0], end: days[days.length - 1] };
    const row = rows.find((bars) => bars[bars.length - 1].end < bar.start);
    if (row) row.push(bar);
    else rows.push([bar]);
  }
  return rows;
}

// Space under a week's bars, by number of bar rows, so weeks stay similar heights.
const SPACER_HEIGHTS = ["h-5 sm:h-18", "h-3 sm:h-11"];

export default function MembersCalendar({
  events,
}: {
  events: CalendarEvent[] | null;
}) {
  const today = new Date();
  const [month, setMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const todayKey = toKey(today);
  const firstKey = toKey(month);
  const finalKey = toKey(new Date(month.getFullYear(), month.getMonth() + 1, 0));
  const monthEvents = (events ?? [])
    .filter((event) => event.date <= finalKey && lastDay(event) >= firstKey)
    .sort((a, b) => a.date.localeCompare(b.date));

  function moveMonth(amount: number) {
    setMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + amount, 1)
    );
  }

  const buttonStyle =
    "h-11 min-w-11 px-3 border border-[var(--color-primary)]/30 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-300 cursor-pointer";

  return (
    <section id="calendar" className="mt-20">
      <h2 className="text-[36px] font-bold text-[var(--color-primary)] mb-6">
        Calendar
      </h2>

      {events === null ? (
        <p className="text-gray-700">
          The calendar couldn't be loaded. Please let the executive team know.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <h3
              aria-live="polite"
              className="text-2xl font-semibold text-[var(--color-primary)]"
            >
              {month.toLocaleDateString("en-CA", {
                month: "long",
                year: "numeric",
              })}
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() => moveMonth(-1)}
                className={buttonStyle}
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() =>
                  setMonth(new Date(today.getFullYear(), today.getMonth(), 1))
                }
                className={buttonStyle}
              >
                Today
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => moveMonth(1)}
                className={buttonStyle}
              >
                ›
              </button>
            </div>
          </div>

          <table className="w-full table-fixed border-collapse">
            <thead>
              <tr>
                {WEEKDAYS.map((day) => (
                  <th
                    key={day}
                    scope="col"
                    className="bg-[var(--color-primary)] text-white text-sm font-medium py-2"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {getWeeks(month).map((week) => {
                const rows = getBarRows(week, month, monthEvents);
                const cellStyle = (date: Date) =>
                  `border-x border-[var(--color-primary)]/20 p-0 ${
                    date.getMonth() === month.getMonth()
                      ? ""
                      : "bg-[var(--color-cream)]"
                  }`;
                return (
                  <Fragment key={toKey(week[0])}>
                    <tr>
                      {week.map((date) => {
                        const key = toKey(date);
                        const isToday = key === todayKey;
                        return (
                          <td
                            key={key}
                            aria-current={isToday ? "date" : undefined}
                            className={`border-t ${cellStyle(date)}`}
                          >
                            <span
                              className={`inline-flex items-center justify-center w-7 h-7 m-1 sm:mt-2 sm:ml-2 text-sm ${
                                isToday
                                  ? "rounded-full bg-[var(--color-primary)] text-white"
                                  : "text-gray-700"
                              }`}
                            >
                              {date.getMonth() === month.getMonth() &&
                                date.getDate()}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                    {rows.map((bars, row) => (
                      <tr key={row}>
                        {week.map((date, index) => {
                          const bar = bars.find(
                            ({ start, end }) => start <= index && index <= end
                          );
                          if (!bar) {
                            return (
                              <td key={index} className={cellStyle(date)} />
                            );
                          }
                          if (bar.start !== index) return null;
                          const { event, start, end } = bar;
                          // Only the event's real ends are inset and rounded;
                          // a bar carrying on into another week runs to the edge.
                          const starts = event.date === toKey(week[start]);
                          const ends = lastDay(event) === toKey(week[end]);
                          return (
                            <td
                              key={index}
                              colSpan={end - start + 1}
                              className={`align-top pb-1 ${cellStyle(date)}`}
                            >
                              <div
                                className={`bg-[var(--color-primary)] sm:bg-[var(--color-primary)]/15 ${
                                  starts ? "ml-1 sm:ml-2 rounded-l" : ""
                                } ${ends ? "mr-1 sm:mr-2 rounded-r" : ""}`}
                              >
                                {/* Phones show a marker; the list below has the details */}
                                <span className="sm:hidden block h-1" />
                                <span className="hidden sm:block px-2 py-1 text-xs leading-tight break-words text-[var(--color-primary)]">
                                  {event.title}
                                </span>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                    <tr aria-hidden="true">
                      {week.map((date, index) => (
                        <td
                          key={index}
                          className={`border-b ${
                            SPACER_HEIGHTS[rows.length] ?? "h-3"
                          } ${cellStyle(date)}`}
                        />
                      ))}
                    </tr>
                  </Fragment>
                );
              })}
            </tbody>
          </table>

          {monthEvents.length === 0 ? (
            <p className="text-gray-700 mt-6">Nothing scheduled this month.</p>
          ) : (
            <ul className="mt-6">
              {monthEvents.map((event) => (
                <li
                  key={`${event.date}-${event.title}`}
                  className="flex flex-col sm:flex-row gap-x-6 py-4 border-b border-[var(--color-primary)]/20"
                >
                  <p className="sm:w-40 shrink-0 font-semibold text-[var(--color-primary)]">
                    {formatDay(event.date)}
                    {event.endDate && ` to ${formatDay(event.endDate)}`}
                    {event.tentative && (
                      <span className="block font-normal text-gray-600">
                        Tentative
                      </span>
                    )}
                  </p>
                  <div>
                    <p className="font-medium">{event.title}</p>
                    {(event.time || event.location) && (
                      <p className="text-gray-600">
                        {[event.time, event.location]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    {event.details && (
                      <p className="text-gray-600">{event.details}</p>
                    )}
                    {event.link && (
                      <a
                        href={event.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--color-primary)] underline underline-offset-4"
                      >
                        Open link
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
