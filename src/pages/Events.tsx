import EventCard from "../components/EventCard/EventCard";
import { events } from "../data/events";

export default function Events() {
  return (
    <main className="container">
      <h1>Eventi</h1>
      <div className="row">
        {events.map((event) => (
          <div className="col-12 col-md-6 col-lg-4" key={event.id}>
            <EventCard event={event} />
          </div>
        ))}
      </div>
    </main>
  );
}
