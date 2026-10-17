import "./StickyNote.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import IconPrepare from "../../assets/icon/JournalScript-Prepare.lottie";
import IconWishlist from "../../assets/icon/JournalScript-Wishlist.lottie";
import IconBadge from "../../assets/icon/JournalScript-Badge.lottie";
import IconExplore from "../../assets/icon/JournalScript-Explore.lottie";

export default function StickyNote() {
  return (
    <div className="sticky-note">
      <div className="note-pin"></div>
      <h3 className="note-title">JOURNEY SCRIPT</h3>
      <div className="note-content">
        <DotLottieReact
          className="icon-prepare"
          src={IconPrepare}
          loop
          autoplay
        />
        <DotLottieReact
          className="icon-wishlist"
          src={IconWishlist}
          loop
          autoplay
        />
        <DotLottieReact className="icon-badge" src={IconBadge} loop autoplay />
        <DotLottieReact
          className="icon-explore "
          src={IconExplore}
          loop
          autoplay
        />
        <svg width="400" height="400" viewBox="0 0 400 400">
          <path d="M 280 95 Q 330 95, 330 145" className="flow-line" />
          <path d="M 330 305 Q 330 355, 280 355" className="flow-line" />
          <path d="M 170 355 Q 120 355, 120 305" className="flow-line" />
          <path d="M 120 145 Q 120 95, 170 95" className="flow-line" />
        </svg>
      </div>
    </div>
  );
}
