import React from "react";

import StatCard from "./components/StatCard";
import VisitorChart from "./components/VisitorChart";
import VisitorSplit from "./components/VisitorSplit";
import Alerts from "./components/Alerts";
import Counters from "./components/Counters";

import {
  Footprints,
  UsersRound,
  Receipt,
  TrendingUp
} from "lucide-react";

import "./Today.css";

function Today() {
  return (
    <div className="content-area">

      <section className="stats-grid">
        <StatCard
          title="Visitors"
          value="186"
          description="10:00 AM – 7:15 PM"
          icon={Footprints}
        />

        <StatCard
          title="Buying groups"
          value="94"
          description="Families and couples"
          icon={UsersRound}
        />

        <StatCard
          title="Bills"
          value="31"
          description="Completed at billing till"
          icon={Receipt}
        />

        <StatCard
          title="Conversion"
          value="33%"
          description="Bills ÷ buying groups"
          icon={TrendingUp}
        />
      </section>

      <section className="charts-grid">
        <VisitorChart />
        <VisitorSplit />
      </section>

      <section className="bottom-grid">
        <Alerts />
        <Counters />
      </section>

    </div>
  );
}

export default Today;