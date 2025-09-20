import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBctTmmuVb51WmY_dtyOUjKZZQS7wMEKoU",
  authDomain: "clone-96a68.firebaseapp.com",
  projectId: "clone-96a68",
  storageBucket: "clone-96a68.firebasestorage.app",
  messagingSenderId: "833629828109",
  appId: "1:833629828109:web:07ffa7afd8dcece46dd144",
  measurementId: "G-X07FTRGJFG",
};

const firebaseApp = firebase.initializeApp(firebaseConfig);

export const auth = firebaseApp.auth();
export const db = firebaseApp.firestore();
export default firebase;
