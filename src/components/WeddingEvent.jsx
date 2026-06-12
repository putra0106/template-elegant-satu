// Komponen untuk menampilkan countdown menuju hari pernikahan dan detail acara
import Countdown from "react-countdown";
// Renderer untuk countdown
import { countdownRenderer as renderer } from "../shared/ui/countdown";
// placeholder data
import { weddingEvent } from "../lib/placeholder";
import { BtnMaps } from "../shared/ui/button";
import EventCard from "../shared/ui/eventCard";

export default function WeddingEvent() {
  // Tentukan tanggal Pernikahan
  const targetDate = new Date("2026-12-31T09:00:00");

  const eventList = [
    {
      title: "Akad Nikah",
      time: weddingEvent.timeAkad,
      venue: weddingEvent.venue,
      map: "https://maps.app.goo.gl/BKiPe4qBXhGCWE6i7",
    },
    {
      title: "Resepsi",
      time: weddingEvent.timeReseption,
      venue: weddingEvent.venue,
      map: weddingEvent.mapLocation,
    },
  ];

  return (
    <section className="py-20 bg-[#1A1A1A] text-[#F4F1EA] px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h3
          className="text-3xl font-light text-[#C5A880] tracking-wide mb-12"
          style={{ fontFamily: "var(--font-mewah)" }}>
          The Wedding Day
        </h3>

        {/* Menggunakan npm paket react-countdown */}
        <Countdown date={targetDate} renderer={renderer} />

        {/* Bagian Detail Acara & Maps */}
        <div className="grid md:grid-cols-2 gap-12  border-t border-[#C5A880]/20 pt-12 text-center">
          {eventList.map((e) => {
            return (
              <EventCard
                nameEvent={e.title}
                time={e.time}
                venue={e.venue}
                location={e.location}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
