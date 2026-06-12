import { useState } from "react";

function BtnGift(accNumber) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(accNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={copyToClipboard}
      className="px-4 py-1.5 border border-[#C5A880] text-[#C5A880] text-[12px] uppercase tracking-widest hover:bg-[#C5A880] hover:text-white transition duration-300">
      {copied ? "Copied!" : "Copy Account Number"}
    </button>
  );
}

function BtnMaps({ location, content }) {
  return (
    <a
      href={location}
      target="_blank"
      rel="noreferrer"
      className="
    inline-block
    px-6 py-2
    border
    text-xs
    uppercase
    tracking-widest
    transition-all
    duration-300
    text-[#c5a880]
    border-(--warna-emas)]
    hover:bg-[#c5a880]
    hover:text-[#1A1A1A]
  ">
      {content}
    </a>
  );
}

export { BtnGift, BtnMaps };
