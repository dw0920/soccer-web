// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Firestore 사용

// 🔽 Firebase 콘솔에서 복사한 설정
const firebaseConfig = {
  apiKey: "AIzaSyCnUYzEyjO33Q-nXztnovfeiCGpFeN1heg",
  authDomain: "soccer-app-3af56.firebaseapp.com",
  projectId: "soccer-app-3af56",
  storageBucket: "soccer-app-3af56.firebasestorage.app",
  messagingSenderId: "287862397036",
  appId: "1:287862397036:web:5b1d0052f5570bd4a6e049"
};

// 🔽 Firebase 초기화
const app = initializeApp(firebaseConfig);

// 🔽 Firestore DB 객체 export
export const db = getFirestore(app);
