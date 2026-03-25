// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// import { getAuth } from "firebase/auth";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyBcTQIqh6kofgTggWGxydCHeJHLs_DfKyM",
//   authDomain: "resume-builder-85206.firebaseapp.com",
//   projectId: "resume-builder-85206",
//   storageBucket: "resume-builder-85206.firebasestorage.app",
//   messagingSenderId: "8166550786",
//   appId: "1:8166550786:web:9923dea3c1a7c6265ae61b",
//   measurementId: "G-HYE6WVNSZR",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);
// export const auth = getAuth(app);
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBcTQIqh6kofgTggWGxydCHeJHLs_DfKyM",
  authDomain: "resume-builder-85206.firebaseapp.com",
  projectId: "resume-builder-85206",
  storageBucket: "resume-builder-85206.firebasestorage.app",
  messagingSenderId: "8166550786",
  appId: "1:8166550786:web:9923dea3c1a7c6265ae61b",
  measurementId: "G-HYE6WVNSZR",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);