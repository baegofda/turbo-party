import { useEffect, useRef, useState } from "react";
import { PARTY_INFO } from "../constants/partyInfo";
import MessageSection from "./MessageSection";
import PartyDetails from "./PartyDetails";
import Snowflakes from "./Snowflakes";
import "./Ticket.css";

interface TicketProps {
  onTicketClick: () => void;
}

const Ticket = ({ onTicketClick }: TicketProps) => {
  const cardRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768 || "ontouchstart" in window);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const applyTilt = (x: number, y: number) => {
    if (!cardRef.current || isMobile) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    // 카드 중심점 기준으로 위치 계산 (-1 ~ 1)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8; // 최대 8도
    const rotateY = ((x - centerX) / centerX) * 8; // 최대 8도

    // 기울기 효과 적용
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const resetTilt = () => {
    if (!cardRef.current || isMobile) return;

    if (cardRef.current) {
      cardRef.current.style.transform = "";
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile) return;

    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    applyTilt(x, y);
  };

  const handleMouseLeave = () => {
    resetTilt();
  };

  const handleCardClick = () => {
    onTicketClick();
  };

  return (
    <div className="invitation-container">
      <Snowflakes />
      <article
        ref={cardRef}
        className="invitation-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
      >
        <div className="card-content">
          <header className="header-section">
            <div className="emoji" aria-hidden="true">
              🎄
            </div>
            <h1 className="title">{PARTY_INFO.title}</h1>
            <p className="subtitle">{PARTY_INFO.subtitle}</p>
          </header>

          <PartyDetails />

          <MessageSection />
        </div>
      </article>
    </div>
  );
};

export default Ticket;
