import React from "react";
import "./Table.css";

export const Table = (data) => {
  const dataElements = data.map((row) => {
    return (
      <tr>
        <th>Company</th>
        <th>Contact</th>
        <th>Country</th>
      </tr>
    );
  });
  return (
    <div className="formatted-text">
      <table id="customers">{dataElements}</table>
    </div>
  );
};
