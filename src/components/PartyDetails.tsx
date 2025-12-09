import React from "react";
import toast from "react-hot-toast";
import { PARTY_INFO } from "../constants/partyInfo";
import DetailItem from "./DetailItem";
import "./PartyDetails.css";

const PartyDetails = () => {
  const handleLocationClick = (
    e: React.MouseEvent<HTMLAnchorElement>
  ): void => {
    e.stopPropagation();
  };

  const handleAccountClick = async (
    e: React.MouseEvent<HTMLButtonElement>
  ): Promise<void> => {
    e.stopPropagation();

    try {
      await navigator.clipboard.writeText(PARTY_INFO.fee.account.number);
      toast.success("계좌번호가 복사되었습니다!");
    } catch (err) {
      console.error("클립보드 복사 실패:", err);
      toast.error("복사에 실패했습니다. 다시 시도해주세요.");
    }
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

        <DetailItem
          label="참가비"
          value={
            <div className="fee-info">
              <span className="fee-amount">{PARTY_INFO.fee.amount}</span>
              <button
                className="account-button"
                onClick={handleAccountClick}
                aria-label="계좌번호 복사"
              >
                <span className="account-info">
                  {PARTY_INFO.fee.account.bank} {PARTY_INFO.fee.account.number}{" "}
                  ({PARTY_INFO.fee.account.owner})
                </span>
                <span className="copy-icon">📋</span>
              </button>
            </div>
          }
        />
      </dl>
    </section>
  );
};

export default PartyDetails;
