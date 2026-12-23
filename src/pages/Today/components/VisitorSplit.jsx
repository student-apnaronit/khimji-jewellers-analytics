
import React from "react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip
} from "recharts";

const splitData = [
  { name: "Female", value: 108, color: "#801d50" },
  { name: "Male", value: 68, color: "#c79735" },
  { name: "Not clear", value: 10, color: "#75666d" }
];

function VisitorSplit() {

  return (

    <div className="chart-card split-card">

      <div className="chart-heading">

        <h3>Visitor split</h3>

        <p>Total 186 visitors today</p>

      </div>

      <div className="donut-container">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={splitData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={91}
              paddingAngle={1}
              startAngle={90}
              endAngle={-270}
              stroke="none"
            >

              {splitData.map((entry) => (

                <Cell
                  key={entry.name}
                  fill={entry.color}
                />

              ))}

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

        <div className="donut-center">

          <strong>186</strong>

          <span>Visitors</span>

        </div>

      </div>

      <div className="visitor-legend">

        {splitData.map((item) => (

          <div className="legend-row" key={item.name}>

            <div className="legend-name">

              <span
                className="legend-dot"
                style={{ background: item.color }}
              />

              <span>{item.name}</span>

            </div>

            <strong>{item.value}</strong>

          </div>

        ))}

      </div>

    </div>

  );

}

export default VisitorSplit;
