
import React from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const visitorData = [
  { time: "10 AM", female: 4, male: 2, unclear: 1 },
  { time: "11 AM", female: 8, male: 5, unclear: 1 },
  { time: "12 PM", female: 12, male: 7, unclear: 1 },
  { time: "1 PM", female: 10, male: 6, unclear: 1 },
  { time: "2 PM", female: 7, male: 5, unclear: 0 },
  { time: "3 PM", female: 9, male: 6, unclear: 1 },
  { time: "4 PM", female: 13, male: 8, unclear: 1 },
  { time: "5 PM", female: 16, male: 10, unclear: 2 },
  { time: "6 PM", female: 17, male: 10, unclear: 1 },
  { time: "7 PM", female: 12, male: 9, unclear: 1 },
  { time: "8 PM", female: 0, male: 0, unclear: 0 },
  { time: "9 PM", female: 0, male: 0, unclear: 0 }
];

function VisitorChart() {

  return (

    <div className="chart-card visitor-chart">

      <div className="chart-heading">

        <h3>Visitors by hour</h3>

        <p>
          10 AM to 9 PM · Split by Female, Male, and Not clear
        </p>

      </div>

      <div className="bar-chart">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={visitorData}
            margin={{
              top: 12,
              right: 12,
              left: 0,
              bottom: 0
            }}
          >

            <CartesianGrid
              strokeDasharray="0"
              vertical={false}
              stroke="#e5e1e3"
            />

            <XAxis
              dataKey="time"
              tick={{ fontSize: 12, fill: "#69636a" }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              domain={[0, 30]}
              ticks={[0, 15, 30]}
              tick={{ fontSize: 12, fill: "#69636a" }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Legend
              verticalAlign="top"
              align="right"
              height={40}
              iconType="circle"
            />

            <Bar
              dataKey="unclear"
              name="Not clear"
              stackId="visitors"
              fill="#75666d"
            />

            <Bar
              dataKey="male"
              name="Male"
              stackId="visitors"
              fill="#c79735"
            />

            <Bar
              dataKey="female"
              name="Female"
              stackId="visitors"
              fill="#801d50"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default VisitorChart;
