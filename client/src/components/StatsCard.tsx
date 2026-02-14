import React from "react";

interface StatsCardProps {
  icon: string;
  label: string;
  value: string;
  middle?: boolean;
}

const StatsCard: React.FC<StatsCardProps> = ({
  icon,
  label,
  value,
  middle,
}) => {
  const cardStyle: React.CSSProperties = {
    backgroundColor: "white",
    borderRadius: "16px",
    padding: "2rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    boxShadow: middle
      ? "0 10px 25px rgba(16, 185, 129, 0.25)"
      : "0 4px 6px rgba(0, 0, 0, 0.1)",
    border: middle ? "2px solid #10b981" : "2px solid #e5e7eb",
    transition: "all 0.3s ease",
    cursor: "pointer",
    minHeight: "180px",
    flex: 1,
    transform: middle ? "scale(1.05)" : "scale(1)",
  };

  const iconStyle: React.CSSProperties = {
    width: "64px",
    height: "64px",
    objectFit: "contain",
    filter: middle ? "hue-rotate(90deg) saturate(1.2)" : "none",
  };

  const valueStyle: React.CSSProperties = {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: middle ? "#059669" : "#1f2937",
    margin: 0,
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: "500",
    color: "#6b7280",
    margin: "0.5rem 0 0 0",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = middle ? "scale(1.08)" : "scale(1.03)";
    e.currentTarget.style.boxShadow = middle
      ? "0 15px 35px rgba(16, 185, 129, 0.35)"
      : "0 8px 16px rgba(16, 185, 129, 0.15)";
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = middle ? "scale(1.05)" : "scale(1)";
    e.currentTarget.style.boxShadow = middle
      ? "0 10px 25px rgba(16, 185, 129, 0.25)"
      : "0 4px 6px rgba(0, 0, 0, 0.1)";
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img src={icon} alt={label} style={iconStyle} />
      <div style={{ textAlign: "center" }}>
        <p style={valueStyle}>{value}</p>
        <p style={labelStyle}>{label}</p>
      </div>
    </div>
  );
};

export default StatsCard;
