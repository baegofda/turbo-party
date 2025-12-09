import { PARTY_INFO } from "../constants/partyInfo";
import MessageSection from "./MessageSection";
import PartyDetails from "./PartyDetails";
import Snowflakes from "./Snowflakes";
import "./Ticket.css";

interface TicketProps {
  onTicketClick: () => void;
}

const Ticket = ({ onTicketClick }: TicketProps) => {
  return (
    <div className="invitation-container">
      <Snowflakes />
      <article className="invitation-card" onClick={onTicketClick}>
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
