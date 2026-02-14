import React from "react";
import Header from "../components/Header";
import ButtonsPanel from "../components/ButtonsPanel";
import StatsCard from "../components/StatsCard";
import investedIcon from "../assets/invested.png";
import profitIcon from "../assets/profit.png";
import earnedIcon from "../assets/earned.png";

const Dashboard: React.FC = () => {
  return (
    <main>
      <Header username="Prasanna" />
      <ButtonsPanel />
      <div className="stats">
        <StatsCard icon={investedIcon} label="Invested" value="Rs.200 000" />
        <StatsCard icon={profitIcon} label="Profit" value="Rs.100 000" middle />
        <StatsCard icon={earnedIcon} label="Earned" value="Rs.300 000" />
      </div>
    </main>
  );
};

export default Dashboard;
