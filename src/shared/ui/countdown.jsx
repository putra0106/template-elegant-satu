// Renderer kustom untuk mengatur tampilan angka countdown
const countdownRenderer = ({ days, hours, minutes, seconds, completed }) => {
  if (completed) {
    // Tampilan ketika waktu sudah terlewati
    return (
      <div className="text-center text-[#C5A880] tracking-widest uppercase text-sm font-light">
        The Wedding Day Has Arrived
      </div>
    );
  } else {
    // Tampilan utama countdown grid
    return (
      <div className="grid grid-cols-4 gap-4 max-w-xl mx-auto mb-16">
        <div className="border border-[#C5A880]/30 p-4 rounded-sm bg-black/20">
          <span
            className="block text-2xl md:text-4xl font-light tracking-wide text-[#C5A880]"
            style={{
              fontFamily: "var(--font-mewah)",
            }}>
            {String(days).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-gray-400">
            Days
          </span>
        </div>

        <div className="border border-[#C5A880]/30 p-4 rounded-sm bg-black/20">
          <span
            className="block text-2xl md:text-4xl font-light tracking-wide text-[#C5A880]"
            style={{
              fontFamily: "var(--font-mewah)",
            }}>
            {String(hours).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-gray-400">
            Hours
          </span>
        </div>

        <div className="border border-[#C5A880]/30 p-4 rounded-sm bg-black/20">
          <span
            className="block text-2xl md:text-4xl font-light tracking-wide text-[#C5A880]"
            style={{
              fontFamily: "var(--font-mewah)",
            }}>
            {String(minutes).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-gray-400">
            Mins
          </span>
        </div>

        <div className="border border-[#C5A880]/30 p-4 rounded-sm bg-black/20">
          <span
            className="block text-2xl md:text-4xl font-light tracking-wide text-[#C5A880]"
            style={{
              fontFamily: "var(--font-mewah)",
            }}>
            {String(seconds).padStart(2, "0")}
          </span>
          <span className="text-[10px] uppercase tracking-widest text-gray-400">
            Secs
          </span>
        </div>
      </div>
    );
  }
};

export { countdownRenderer };
