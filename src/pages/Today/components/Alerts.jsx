
import React, { useState } from "react";

import {
  AlertCircle,
  LockKeyhole,
  CameraOff
} from "lucide-react";

const initialAlerts = [
  {
    id: 1,
    title: "Silver counter empty",
    description: "Urgent · Ground floor · Open 3 min",
    icon: AlertCircle,
    type: "urgent"
  },
  {
    id: 2,
    title: "Cash drawer open, no staff at till",
    description: "Urgent · Main billing till · Open 2 min",
    icon: LockKeyhole,
    type: "urgent"
  },
  {
    id: 3,
    title: "Camera offline: Sales floor 2",
    description: "Warning · Sales floor 2 · Open 18 min",
    icon: CameraOff,
    type: "warning"
  }
];

function Alerts() {

  const [alerts, setAlerts] = useState(initialAlerts);

  const [showAll, setShowAll] = useState(false);

  function acknowledgeAlert(id) {

    setAlerts(previous =>
      previous.filter(alert => alert.id !== id)
    );

  }

  return (

    <div className="bottom-card alerts-card">

      <div className="section-heading">

        <div className="heading-left">

          <h3>Needs attention</h3>

          <span className="open-count">
            <AlertCircle size={13} />
            {alerts.length} open
          </span>

        </div>

        <button
          className="view-alerts"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Hide details" : "View all alerts"}
        </button>

      </div>

      <div className="alerts-list">

        {alerts.length === 0 ? (

          <p className="no-alerts">
            All alerts have been acknowledged.
          </p>

        ) : (

          alerts.map(alert => {

            const Icon = alert.icon;

            return (

              <div className="alert-item" key={alert.id}>

                <div className={`alert-icon ${alert.type}`}>

                  <Icon size={19} />

                </div>

                <div className="alert-info">

                  <h4>{alert.title}</h4>

                  <p>{alert.description}</p>

                  {showAll && (
                    <small>
                      Alert ID: {alert.id}
                    </small>
                  )}

                </div>

                <button
                  className="acknowledge-btn"
                  onClick={() => acknowledgeAlert(alert.id)}
                >
                  Acknowledge
                </button>

              </div>

            );

          })

        )}

      </div>

    </div>

  );

}

export default Alerts;
