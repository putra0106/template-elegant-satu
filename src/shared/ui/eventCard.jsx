import { BtnMaps } from "./button";

export default function EventCard({ nameEvent, time, venue, location }) {
  return (
    <div>
      <h4
        className="text-xl  mb-4 font-light text-[#C5A880]"
        style={{
          fontFamily: "var(--font-mewah)",
        }}>
        {nameEvent}
      </h4>
      <p className="text-sm text-gray-300 mb-2">{time}</p>
      <p className="text-sm text-gray-400 mb-6">{venue}</p>

      <BtnMaps location={location} content="View Google Maps" />
    </div>
  );
}
