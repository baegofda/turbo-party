import React from "react";
import "./DetailItem.css";

interface DetailItemProps {
  label: string;
  value: React.ReactNode;
  valueClassName?: string;
}

const DetailItem: React.FC<DetailItemProps> = ({
  label,
  value,
  valueClassName = "",
}) => {
  return (
    <div className="detail-item">
      <dt className="detail-label">{label}</dt>
      <dd className={`detail-value ${valueClassName}`}>{value}</dd>
    </div>
  );
};

export default DetailItem;

