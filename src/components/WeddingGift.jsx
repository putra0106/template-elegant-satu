import GiftCard from "../shared/ui/giftCard";
import { dataAccountGift } from "../lib/placeholder";

export default function WeddingGift() {
  return (
    <section className="py-20 bg-[#F4F1EA] text-[#333333] px-4 text-center">
      <div className="max-w-xl mx-auto">
        <h3
          className="text-2xl font-light text-[#1A1A1A] tracking-wide mb-2 "
          style={{ fontFamily: "var(--font-mewah)" }}>
          Wedding Gift
        </h3>
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-10">
          Digital Love Gift
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dataAccountGift.map((bank) => (
            <GiftCard
              key={bank.numberRekening}
              accName={bank.nameAccount}
              bankName={bank.nameBank}
              accNumber={bank.numberRekening}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
