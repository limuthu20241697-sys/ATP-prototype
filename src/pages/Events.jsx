// PART 4 (Hansadi) · ALL EVENTS PAGE (events.html). The same filter bar and cards as the home page,
// but with no limit on how many show.
import { useEffect } from 'react';
import EventList from '../components/EventList.jsx';

export default function Events() {
  useEffect(() => {
    document.title = 'All events · Void';
  }, []);

  return <EventList page="events" />;
}
