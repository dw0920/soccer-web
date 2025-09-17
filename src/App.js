import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

import GoalGrid from "./GoalGrid";
import FieldGrid from "./FieldGrid";

function RecordList({ records }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>📋 전체 경기 기록</h2>
      <ul>
        {records.map((rec, idx) => (
          <li key={idx}>
            [{rec.time}분] {rec.name} → 골대({rec.goalRow + 1}, {rec.goalCol + 1}),
            경기장 구역 {rec.fieldZone + 1}
          </li>
        ))}
      </ul>
      <Link to="/goal">
        <button style={{ marginTop: "20px" }}>+ 새 기록 시작</button>
      </Link>
    </div>
  );
}

function App() {
  const [records, setRecords] = useState([]);
  const [tempGoal, setTempGoal] = useState(null);

  // Firestore에서 기록 불러오기
  useEffect(() => {
    async function fetchRecords() {
      const snapshot = await getDocs(collection(db, "records"));
      const data = snapshot.docs.map((doc) => doc.data());
      setRecords(data);
    }
    fetchRecords();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<RecordList records={records} />} />
        <Route
          path="/goal"
          element={<GoalGrid tempGoal={tempGoal} setTempGoal={setTempGoal} />}
        />
        <Route
          path="/field"
          element={
            <FieldGrid
              tempGoal={tempGoal}
              setTempGoal={setTempGoal}
              records={records}
              setRecords={setRecords}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;





