import React from "react";

const ButtonsPanel: React.FC = () => {
  const containerStyle: React.CSSProperties = {
    display: "flex",
    gap: "1.5rem",
    justifyContent: "center",
    marginBottom: "2.5rem",
    padding: "0 1rem",
  };

  const buttonStyle: React.CSSProperties = {
    padding: "0.875rem 2.5rem",
    fontSize: "1rem",
    fontWeight: "600",
    border: "2px solid #10b981",
    borderRadius: "12px",
    backgroundColor: "#10b981",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 6px rgba(16, 185, 129, 0.2)",
    minWidth: "140px",
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = "#059669";
    e.currentTarget.style.borderColor = "#059669";
    e.currentTarget.style.transform = "translateY(-2px)";
    e.currentTarget.style.boxShadow = "0 6px 12px rgba(16, 185, 129, 0.3)";
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = "#10b981";
    e.currentTarget.style.borderColor = "#10b981";
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 6px rgba(16, 185, 129, 0.2)";
  };

  return (
    <div style={containerStyle}>
      <button
        style={buttonStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        Suppliers
      </button>
      <button
        style={buttonStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        Buyers
      </button>
    </div>
  );
};

export default ButtonsPanel;
