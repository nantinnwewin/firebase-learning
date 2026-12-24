import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore,collection,addDoc } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

  const firebaseConfig = {
  apiKey: "AIzaSyCyHdqRcA6tC5UfjQ0jCEyI5jG0_hy530M",
  authDomain: "fir-learning-fe491.firebaseapp.com",
  projectId: "fir-learning-fe491",
  storageBucket: "fir-learning-fe491.firebasestorage.app",
  messagingSenderId: "1010299277659",
  appId: "1:1010299277659:web:0c984123c20bb17df60a7e"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

 const saveBtn = document.getElementById("save-btn");
 const nameInput = document.getElementById("name");
 const ageInput = document.getElementById("age");


 saveBtn.addEventListener("click", () => {
    const userData = {
        name: nameInput.value,
        age: parseInt(ageInput.value)
    };
    
    addDoc(collection(db, "users"), userData);

    nameInput.value = "";
    ageInput.value = "";

 });