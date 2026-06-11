import type { EventItem } from "../../data/events";

interface EventCardProps {
  event: EventItem;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <article className="card">
      <div className="card-body">
        <h3 className="card-title">{event.title}</h3>
        <p className="card-text">
          {event.date} — {event.venue}, {event.city}
        </p>
        <p className="card-text">{event.lineup.join(", ")}</p>
        {event.ticketUrl && (
          <a href={event.ticketUrl} className="btn btn-outline-light" target="_blank" rel="noreferrer">
            Info
          </a>
        )}
      </div>
    </article>
  );
}
