import React, { useState } from "react";
import { colors } from "../utils/colors";

interface SidebarProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onToggle }) => {
  const [activeItem, setActiveItem] = useState<string>("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Tanks", icon: "🛢️" },
    { name: "Suppliers", icon: "🚚" },
    { name: "Buyers", icon: "🏢" },
    { name: "Reports", icon: "📈" },
    { name: "Settings", icon: "⚙️" },
  ];

  const sidebarStyle: React.CSSProperties = {
    position: "fixed",
    left: 0,
    top: 0,
    height: "100vh",
    width: isOpen ? "280px" : "80px",
    backgroundColor: colors.background.primary,
    boxShadow: "2px 0 10px rgba(0, 0, 0, 0.08)",
    transition: "width 0.3s ease",
    zIndex: 1000,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  };

  const logoContainerStyle: React.CSSProperties = {
    padding: "2rem 1.5rem",
    borderBottom: `1px solid ${colors.border.light}`,
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    background: `linear-gradient(135deg, ${colors.primary[900]} 0%, ${colors.primary[600]} 100%)`,
  };

  const logoStyle: React.CSSProperties = {
    width: "60px",
    height: "60px",
    borderRadius: "10px",
    overflow: "hidden", // prevents image overflow
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const logoImageStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "contain", // keeps proportions
  };

  const logoTextStyle: React.CSSProperties = {
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "#1f2937",
    whiteSpace: "nowrap",
    opacity: isOpen ? 1 : 0,
    transition: "opacity 0.3s ease",
  };

  const navContainerStyle: React.CSSProperties = {
    flex: 1,
    padding: "1.5rem 0",
    overflowY: "auto",
    overflowX: "hidden",
  };

  const menuItemStyle = (isActive: boolean): React.CSSProperties => ({
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    padding: "1rem 1.5rem",
    margin: "0.25rem 1rem",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    backgroundColor: isActive ? "#10b981" : "transparent",
    color: isActive ? "#fff" : "#6b7280",
    fontWeight: isActive ? "600" : "500",
    fontSize: "0.95rem",
    position: "relative",
  });

  const iconStyle = (isActive: boolean): React.CSSProperties => ({
    fontSize: "1.5rem",
    flexShrink: 0,
    filter: isActive ? "none" : "grayscale(100%)",
    opacity: isActive ? 1 : 0.7,
  });

  const menuTextStyle: React.CSSProperties = {
    whiteSpace: "nowrap",
    opacity: isOpen ? 1 : 0,
    transition: "opacity 0.3s ease",
  };

  const toggleButtonStyle: React.CSSProperties = {
    position: "absolute",
    right: "-15px",
    top: "50%",
    transform: "translateY(-50%)",
    width: "30px",
    height: "30px",
    backgroundColor: "#10b981",
    border: "2px solid #fff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "0.75rem",
    color: "#fff",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.15)",
    transition: "all 0.3s ease",
  };

  const footerStyle: React.CSSProperties = {
    padding: "1.5rem",
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  };

  const userAvatarStyle: React.CSSProperties = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#d1fae5",
    color: "#059669",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "1rem",
    flexShrink: 0,
  };

  const userInfoStyle: React.CSSProperties = {
    opacity: isOpen ? 1 : 0,
    transition: "opacity 0.3s ease",
  };

  const userNameStyle: React.CSSProperties = {
    fontSize: "0.875rem",
    fontWeight: "600",
    color: "#1f2937",
    margin: 0,
  };

  const userRoleStyle: React.CSSProperties = {
    fontSize: "0.75rem",
    color: "#6b7280",
    margin: 0,
  };

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement>,
    isActive: boolean,
  ) => {
    if (!isActive) {
      e.currentTarget.style.backgroundColor = "#f0fdf4";
      e.currentTarget.style.color = "#059669";
    }
  };

  const handleMouseLeave = (
    e: React.MouseEvent<HTMLDivElement>,
    isActive: boolean,
  ) => {
    if (!isActive) {
      e.currentTarget.style.backgroundColor = "transparent";
      e.currentTarget.style.color = "#6b7280";
    }
  };

  const handleToggleHover = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = "#059669";
    e.currentTarget.style.transform = "translateY(-50%) scale(1.1)";
  };

  const handleToggleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = "#10b981";
    e.currentTarget.style.transform = "translateY(-50%) scale(1)";
  };

  return (
    <aside style={sidebarStyle}>
      {/* Logo Section */}
      <div style={logoStyle}>
        <img
          src="/latexMaestroLogo.png"
          alt="Latex Maestro Logo"
          style={logoImageStyle}
        />
      </div>

      {/* Toggle Button */}
      {onToggle && (
        <div
          style={toggleButtonStyle}
          onClick={onToggle}
          onMouseEnter={handleToggleHover}
          onMouseLeave={handleToggleLeave}
        >
          {isOpen ? "◀" : "▶"}
        </div>
      )}

      {/* Navigation Items */}
      <nav style={navContainerStyle}>
        {menuItems.map((item) => {
          const isActive = activeItem === item.name;
          return (
            <div
              key={item.name}
              style={menuItemStyle(isActive)}
              onClick={() => setActiveItem(item.name)}
              onMouseEnter={(e) => handleMouseEnter(e, isActive)}
              onMouseLeave={(e) => handleMouseLeave(e, isActive)}
            >
              <span style={iconStyle(isActive)}>{item.icon}</span>
              <span style={menuTextStyle}>{item.name}</span>
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    right: "0",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "4px",
                    height: "60%",
                    backgroundColor: "#fff",
                    borderRadius: "4px 0 0 4px",
                  }}
                />
              )}
            </div>
          );
        })}
      </nav>

      {/* User Profile Footer */}
      <div style={footerStyle}>
        <div style={userAvatarStyle}>P</div>
        <div style={userInfoStyle}>
          <p style={userNameStyle}>Prasanna</p>
          <p style={userRoleStyle}>Administrator</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
