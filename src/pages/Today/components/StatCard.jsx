
import React from "react";

function StatCard({ title, value, description, icon: Icon }) {

  return (
    <div className="stat-card">

      <div className="stat-heading">

        <span>{title}</span>

        <Icon size={18} />

      </div>

      <h2>{value}</h2>

      <p>{description}</p>

    </div>
  );
}

export default StatCard;
