// Import Firebase modules (v9)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getDatabase, ref, push, onValue, query, orderByChild } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-database.js";
 
// 🔑 Your Firebase config (copy-paste from console Project Settings → SDK setup)
  const firebaseConfig = {
    apiKey: "AIzaSyCzBBvJ50QAOAVrIPqC6rZG2C4GOSwc9wc",
    authDomain: "to-do-list-c6b5f.firebaseapp.com",
    databaseURL: "https://to-do-list-c6b5f-default-rtdb.firebaseio.com",
    projectId: "to-do-list-c6b5f",
    storageBucket: "to-do-list-c6b5f.firebasestorage.app",
    messagingSenderId: "708807785136",
    appId: "1:708807785136:web:8324f38302f98ad14d1975",
    measurementId: "G-3P0GF3V3WV"
  };
 
// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
 
// ✅ Add Task
document.getElementById("addTaskBtn").addEventListener("click", () => {
  const taskInput = document.getElementById("taskInput").value;
  const dateInput = document.getElementById("dateInput").value;
 
  if (taskInput && dateInput) {
    push(ref(db, "tasks"), {
      task: taskInput,
      date: dateInput,
      completed: false
    }).then(() => {
      console.log("Task added!");
      document.getElementById("taskInput").value = "";
      document.getElementById("dateInput").value = "";
    });
  }
});
 
// ✅ Get Tasks (Realtime)
function getTasks() {
  const taskList = document.getElementById("taskList");
  const tasksQuery = query(ref(db, "tasks"), orderByChild("date"));//
 
  onValue(tasksQuery, (snapshot) => {
    taskList.innerHTML = "";
    snapshot.forEach((childSnapshot) => {
      const item = childSnapshot.val();
      const li = document.createElement("li");
      li.textContent = `${item.task} - ${item.date}`;
      taskList.appendChild(li);
    });
  });
}
 
// Load tasks on page start
getTasks();
 
 