// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyChyZgW9egGj96G2HGWimiiaPSrZdQjfH8",
  authDomain: "todo-siam-project.firebaseapp.com",
  projectId: "todo-siam-project",
  storageBucket: "todo-siam-project.firebasestorage.app",
  messagingSenderId: "369832685962",
  appId: "1:369832685962:web:a79d159d1e6e9d176fd873",
  measurementId: "G-Q5B838N6HG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig