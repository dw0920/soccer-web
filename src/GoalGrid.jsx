import React from "react";
import { useNavigate } from "react-router-dom";
import "./GoalGrid.css";

function GoalGrid({ tempGoal, setTempGoal }) {
  const rows = 3;
  const cols = 3;
  const navigate = useNavigate();

  const handleClick = (r, c) => {
    setTempGoal({ row: r, col: c });
    navigate("/field"); // ✅ 골대 선택 후 자동 이동
  };

  return (
    <div className="goal-container">
      <h2>⚽ 골대에서 골 위치 선택</h2>
      <div className="goal-grid">
        {Array.from({ length: rows }).map((_, r) => (
          <div className="goal-row" key={r}>
            {Array.from({ length: cols }).map((_, c) => (
              <div
                key={c}
                className={`goal-cell ${
                  tempGoal && tempGoal.row === r && tempGoal.col === c ? "active" : ""
                }`}
                onClick={() => handleClick(r, c)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default GoalGrid;




