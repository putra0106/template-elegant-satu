import { BtnGift } from "./button";

export default function GiftCard({ accNumber, bankName, accName }) {
  return (
    <div className="max-w-xl mx-auto">
      <div className="border border-[#C5A880]/40 p-8 max-w-sm mx-auto bg-white rounded-sm">
        <p className="text-sm font-sans font-semibold tracking-wider text-gray-700 mb-1">
          {bankName}
        </p>
        <p className="text-lg font-light tracking-widest text-gray-900 mb-4">
          {accNumber}
        </p>
        <p className="text-xs text-gray-500 mb-4 font-sans">a.n. {accName}</p>
        <BtnGift accNumber={accNumber} />
      </div>
    </div>
  );
}
