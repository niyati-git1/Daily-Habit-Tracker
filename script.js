const API_URL = "http://127.0.0.1:5000/api/habits";

const habitInput = document.getElementById("habit-input");
const habitList = document.getElementById("habit-list");

// Load habits on page load
window.onload = fetchHabits;

// Fetch all habits
function fetchHabits() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            habitList.innerHTML = "";

            data.forEach((habit, index) => {
                const li = document.createElement("li");
                li.className = "habit-item";

                li.innerHTML = `
                    <span class="habit-name ${habit.completed ? 'done' : ''}">
                        ${index + 1}. ${habit.name}
                    </span>
                    <div class="buttons">
                        <button onclick="markDone('${habit._id}')">
                            ${habit.completed ? 'Undo' : 'Done'}
                        </button>
                        <button class="delete" onclick="deleteHabit('${habit._id}')">
                            Delete
                        </button>
                    </div>
                `;

                habitList.appendChild(li);
            });
        })
        .catch(err => console.error("Fetch error:", err));
}

// Add habit
function addHabit() {
    const habit = habitInput.value.trim();
    if (!habit) return;

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: habit })
    })
    .then(() => {
        habitInput.value = "";
        fetchHabits();
    })
    .catch(err => console.error("Add error:", err));
}

// Mark habit as done / undo
function markDone(id) {
    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(fetchHabits)
    .catch(err => console.error("Done error:", err));
}

// Delete habit
function deleteHabit(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(fetchHabits)
    .catch(err => console.error("Delete error:", err));
}