
import React from "react";

import {
  CheckCircle2,
  Info
} from "lucide-react";

const counters = [
  {
    name: "Gold",
    status: "Staffed",
    available: true
  },
  {
    name: "Diamond",
    status: "Staffed",
    available: true
  },
  {
    name: "Bridal",
    status: "Staffed",
    available: true
  },
  {
    name: "Silver",
    status: "Empty for 3 min",
    available: false
  }
];

function Counters() {

  return (

    <div className="bottom-card counters-card">

      <div className="counter-heading">

        <h3>Counters now</h3>

        <p>Live staffing across showroom floors</p>

      </div>

      <div className="counter-list">

        {counters.map(counter => (

          <div className="counter-row" key={counter.name}>

            <span className="counter-name">
              {counter.name}
            </span>

            <span
              className={
                counter.available
                  ? "counter-status staffed"
                  : "counter-status empty"
              }
            >

              <CheckCircle2 size={14}
                style={{
                  display: counter.available ? "block" : "none"
                }}
              />

              {!counter.available && (
                <Info size={14} />
              )}

              {counter.status}

            </span>

          </div>

        ))}

      </div>

      <div className="counter-note">

        <Info size={16} />

        <span>
          Staff are not included in visitor counts.
        </span>

      </div>

    </div>

  );

}

export default Counters;
