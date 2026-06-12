export default function Footer() {
  return (
    <footer className="py-12 bg-[#1A1A1A] text-center text-gray-500 text-xs tracking-widest uppercase border-t border-gray-800">
      <p className="mb-2 text-gray-400 normal-case tracking-normal">
        See you at the event
      </p>
      <p className="mb-4 text-[#C5A880]/70">Thank You</p>

      <div className="text-[10px] font-sans space-y-1 normal-case tracking-normal">
        <p>© 2026 jenjangSerius. All Rights Reserved.</p>
        <p className="text-gray-600">
          Made with{" "}
          <a
            href="https://jenjangSerius.com"
            className="hover:text-[#C5A880] transition-colors duration-200 lowercase">
            jenjangSerius.com
          </a>
        </p>
      </div>
    </footer>
  );
}
