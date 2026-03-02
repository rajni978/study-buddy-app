let time = 1500;
let timeInterval = null;

function updateTimerDisplay () {
    let minute = Math.floor(time / 60);
    let seconds = time % 60;

     document.getElementById("timer").innerText = 
     minute + ":" + (seconds < 10? "0": "") + seconds;
}

function startTimer () {
    if (timeInterval) return;

timeInterval = setInterval(() => {
        if(time>0) {
        time--;
        updateTimerDisplay();
    } else {
        clearInterval(timeInterval);
        timeInterval = null;
        alert("Yay 🎉 Time's up! Take a break.")
    } 
},1000);
 
}
 
function resetTimer () {
    clearInterval(timeInterval);
    timeInterval = null;
    time = 1500;
    updateTimerDisplay();
}

updateTimerDisplay();


 
 let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

 function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
 }

  function renderTasks () {
    const taskList = document.getElementById("taskList");
     taskList.innerHTML = "";

     let completed = 0;

     tasks.forEach((task,index) => {
        const div = document.createElement("div");
        div.className = "task";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.onchange = function () {
            tasks[index].done = checkbox.checked;
            saveTasks();
            renderTasks();
        };

        const span = document.createElement("span");
        span.innerText = task.text;

         if(task.done) {
            span.style.textDecoration ="line-through";
            completed++;
         }

         const toggleBtn = document.createElement("button");
         toggleBtn.innerText = task.done? "undo" :"Done";
         toggleBtn.className = "toggle-btn";
         
         toggleBtn.onclick = function () {
            tasks[index].done = !tasks[index].done;
            saveTasks();
            renderTasks();
         };

         const deleteBtn = document.createElement("button");
         deleteBtn.innerText = "Delete";
         deleteBtn.className = "delete-btn";

         deleteBtn.onclick = function () {
            tasks.splice(index,1);
            saveTasks();
            renderTasks();
         };

          div.appendChild(span);
          div.appendChild(toggleBtn);
          div.appendChild(deleteBtn);
        
         taskList.appendChild(div);
     
        });
     
   let progressPercent = tasks.length
   ? (completed / tasks.length) * 100
   :0;

   document.getElementById("progress").style.width =
   progressPercent + "%";
    }
    

     function addTask () {
        const input = document.getElementById("taskInput");

        if(input.value.trim() === "") return;

        tasks.push({
        text : input.value,
        done:false
        });

        input.value = "";
        saveTasks();
        renderTasks();
     }

     renderTasks();
     const input = document.getElementById("taskInput");
     input.addEventListener("keydown",function(event) {
        if(event.key === "Enter") {
            addTask();
        }
     });

     const quotes = [
          "Small steps every day 🌸",
          "You can do this 💪",
         "Stay focused and shine ✨",
        "Consistency is power 🔥",
        "Believe in yourself 💖"
     ];

     function showQuote () {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        document.getElementById("quote").innerText =
        quotes[randomIndex];
     }

     showQuote();

     setInterval(showQuote,5000);

     function toggleTheme() {
        document.body.classList.toggle("dark");
     }
