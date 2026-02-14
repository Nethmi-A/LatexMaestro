import React from "react";
import { colors } from "../utils/colors";
import Navbar from "./Navbar";

const Header: React.FC<{ username: string }> = ({ username }) => {
  const headerStyle: React.CSSProperties = {
    backgroundColor: colors.primary[700],
    padding: "1rem 0",
    boxShadow: `0 2px 8px ${colors.shadow.md}`,
  };

  const headerContentStyle: React.CSSProperties = {
    padding: "2.5rem 2rem",
    textAlign: "center",
  };

  const headingStyle: React.CSSProperties = {
    fontSize: "2rem",
    fontWeight: "700",
    color: colors.text.inverse,
    margin: 0,
    letterSpacing: "0.025em",
  };

  const subheadingStyle: React.CSSProperties = {
    fontSize: "0.9375rem",
    fontWeight: "400",
    color: colors.primary[100],
    marginTop: "0.5rem",
    opacity: 0.9,
  };

  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "GOOD MORNING";
    if (hour < 18) return "GOOD AFTERNOON";
    return "GOOD EVENING";
  };

  return (
    <header style={headerStyle}>
      <Navbar />
      <div style={headerContentStyle}>
        <h1 style={headingStyle}>
          {getCurrentGreeting()}, {username.toUpperCase()}
        </h1>
        <p style={subheadingStyle}>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </header>
  );
};

export default Header;
