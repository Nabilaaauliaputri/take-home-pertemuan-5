const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

// Ambil data dari localStorage saat halaman dimuat
document.addEventListener("DOMContentLoaded", loadTasks);

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const task = input.value.trim();

  if (task === "") return;

  addTask(task);
  saveTaskToLocalStorage(task);
  input.value = "";
});

// Fungsi menambahkan task ke tampilan
function addTask(task, completed = false) {
  const li = document.createElement("li");
  li.textContent = task;

  if (completed) li.classList.add("completed");

  // Klik = tandai selesai
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  // Tombol hapus
  const delBtn = document.createElement("button");
  delBtn.textContent = "×";
  delBtn.classList.add("delete-btn");
  delBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // agar klik tombol tidak ikut menandai selesai
    li.remove();
    updateLocalStorage();
  });

  li.appendChild(delBtn);
  list.appendChild(li);
}

// Simpan ke localStorage
function saveTaskToLocalStorage(task) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: task, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Muat kembali dari localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((t) => addTask(t.text, t.completed));
}

// Perbarui localStorage (saat hapus/ubah status)
function updateLocalStorage() {
  const tasks = [];
  document.querySelectorAll("#todoList li").forEach((li) => {
    tasks.push({
      text: li.childNodes[0].textContent,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}