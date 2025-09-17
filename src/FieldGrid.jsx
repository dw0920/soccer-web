import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";
import "./FieldGrid.css"; // CSS 파일을 import 합니다.

function FieldGrid({ tempGoal, setTempGoal, records, setRecords }) {
  const [playerName, setPlayerName] = useState("");
  const [time, setTime] = useState("");
  const [selectedZone, setSelectedZone] = useState(null); // 선택된 구역을 저장할 상태
  const navigate = useNavigate();

  // '기록 저장' 버튼을 눌렀을 때 실행될 함수
  const handleSave = async () => {
    // 필수 정보가 선택되었는지 먼저 확인
    if (selectedZone === null) {
      alert("경기장 구역을 선택해주세요.");
      return;
    }
    if (!tempGoal) {
      alert("골 정보가 없습니다. 이전 화면으로 돌아가 다시 시도해주세요.");
      return;
    }

    // 저장할 데이터 객체 (기본값 처리 포함)
    const newRecord = {
      name: playerName.trim() || "(이름 없음)",
      time: time.trim() || "0",
      goalRow: tempGoal.row,
      goalCol: tempGoal.col,
      fieldZone: selectedZone,
    };

    try {
      await addDoc(collection(db, "records"), newRecord);
      // 부모 컴포넌트의 상태를 업데이트할 때는 함수형 업데이트를 사용하는 것이 안전합니다.
      setRecords(prevRecords => [...prevRecords, newRecord]);

      // 모든 상태 초기화 후 메인 페이지로 이동
      setPlayerName("");
      setTime("");
      setSelectedZone(null);
      setTempGoal(null);
      navigate("/");
    } catch (error) {
      console.error("Firestore 저장 실패:", error);
    }
  };

  return (
    <div className="field-container">
      <h2>🏟️ 경기장 구역 선택</h2>
      
      <div className="field-form">
        <input
          type="text"
          placeholder="선수 이름"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
        />
        <input
          type="number"
          placeholder="시간 (분)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      <div className="field-grid">
        {Array.from({ length: 12 }).map((_, idx) => (
          <div
            key={idx}
            className={`field-zone ${selectedZone === idx ? 'active' : ''}`}
            onClick={() => setSelectedZone(idx)}
          >
            {idx + 1}
          </div>
        ))}
      </div>
      
      <button className="save-button" onClick={handleSave}>
        기록 저장
      </button>
    </div>
  );
}

export default FieldGrid;








