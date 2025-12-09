import profileImage from "../assets/profile.jpg";
import { PARTY_INFO } from "../constants/partyInfo";
import "./MessageSection.css";

const MessageSection = () => {
  return (
    <section
      className="message-section"
      aria-labelledby="invitation-message-heading"
    >
      <h2 id="invitation-message-heading" className="visually-hidden">
        초대 메시지
      </h2>
      <figure className="profile-image-container">
        <img
          src={profileImage}
          alt="털보 프로필 사진"
          className="profile-image"
          width={100}
          height={100}
          draggable="false"
        />
      </figure>
      <div className="message-text">
        <p>{PARTY_INFO.message.greeting}</p>
        <p>{PARTY_INFO.message.body}</p>
        <p>{PARTY_INFO.message.closing}</p>
      </div>
    </section>
  );
};

export default MessageSection;
