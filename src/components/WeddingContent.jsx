import Header from "./Header";
import WeddingDoa from "./WeddingDoa";
import Mempelai from "./Mempelai";
import WeddingEvent from "./WeddingEvent";
import Journey from "./Journey";
import RSVP from "./RSVP";
import WeddingGift from "./WeddingGift";
import Footer from "./Footer";
import AudioPlayer from "./AudioPlayer";
import { lazy, Suspense } from "react";

const OurGallery = lazy(() => import("./OurGallery"));
const WeddingWishes = lazy(() => import("./WeddingWishes"));

export default function WeddingContent({ namaTamu, isOpen }) {
  return (
    <div className="relative">
      <Header />
      <WeddingDoa />
      <Mempelai />
      <WeddingEvent />
      <Journey />
      <Suspense fallback={<div className="h-40" />}>
        <OurGallery />
      </Suspense>
      <RSVP />
      <WeddingGift />
      <Suspense fallback={<div className="h-40" />}>
        <WeddingWishes defaultName={namaTamu} />
      </Suspense>
      <Footer />
      <AudioPlayer play={isOpen} />
    </div>
  );
}
