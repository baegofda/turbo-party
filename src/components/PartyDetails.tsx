import React from "react";
import { PARTY_INFO } from "../constants/partyInfo";
import DetailItem from "./DetailItem";
import "./PartyDetails.css";

const PartyDetails = () => {
  const handleLocationClick = (
    e: React.MouseEvent<HTMLAnchorElement>
  ): void => {
    e.stopPropagation();
  };

  return (
    <section
      className="details-section"
      aria-labelledby="party-details-heading"
    >
      <h2 id="party-details-heading" className="visually-hidden">
        파티 상세 정보
      </h2>
      <dl className="detail-list">
        <DetailItem
          label="일시"
          value={<time dateTime="2025-12-24T19:00">{PARTY_INFO.date}</time>}
        />

        <DetailItem
          label="장소"
          value={
            <a
              href={PARTY_INFO.location.url}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-link"
              onClick={handleLocationClick}
              aria-label={`${PARTY_INFO.location.name} 위치 보기 (새 창에서 열림)`}
            >
              {PARTY_INFO.location.name}
              <span className="link-icon" aria-hidden="true">
                📍
              </span>
            </a>
          }
        />

        <DetailItem label="드레스코드" value={PARTY_INFO.dressCode} />
      </dl>
    </section>
  );
};

export default PartyDetails;
