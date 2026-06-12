import { useState } from "react";
import Opening from "./components/Opening";

import WeddingContent from "./components/WeddingContent";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [namaTamu, setNamaTamu] = useState("Tamu Undangan"); //default tamu undangan

  const handleOpenUndangan = (nama) => {
    setNamaTamu(nama);
    setIsOpen(true);
  };

  return (
    <div className="bg-[#FAF9F6] text-[#333333] font-serif overflow-x-hidden selection:bg-[#C5A880] selection:text-white">
      {/* Opening Overlay */}
      {!isOpen ? (
        <Opening onOpen={handleOpenUndangan} />
      ) : (
        <WeddingContent namaTamu={namaTamu} isOpen={isOpen} />
      )}
    </div>
  );
}
