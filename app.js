


// let tasks = [
//     { id: 1, title: "Task 1", description: "Description for Task 1", status: "pending" },
//     { id: 2, title: "Task 2", description: "Description for Task 2", status: "pending" },
//     { id: 3, title: "Task 3", description: "Description for Task 3", status: "pending" }
// ];

// let currentFilter = "all";
// let editingId = null;

// const taskListDiv = document.getElementById("taskList");
// const openModalBtn = document.getElementById("openModalBtn");
// const taskModal = document.getElementById("taskModal");
// const closeModalBtn = document.getElementById("closeModalBtn");
// const modalCloseSpan = document.querySelector(".close");
// const taskForm = document.getElementById("taskForm");
// const modalTitle = document.getElementById("modalTitle");
// const taskTitleInput = document.getElementById("taskTitle");
// const taskDescriptionInput = document.getElementById("taskDescription");
// const taskStatusSelect = document.getElementById("taskStatus");

// function displayTasks() {
//     let filteredTasks = tasks;
    
//     if (currentFilter !== "all") {
//         filteredTasks = tasks.filter(task => task.status === currentFilter);
//     }
    
//     if (filteredTasks.length === 0) {
//         taskListDiv.innerHTML = '<p style="text-align:center; color:#999;">No tasks found</p>';
//         return;
//     }
    
//     taskListDiv.innerHTML = filteredTasks.map(task => `
//         <div class="task-card ${task.status.replace(' ', '-')}" data-id="${task.id}">
//             <div class="task-info">
//                 <div class="task-title">${escapeHtml(task.title)}</div>
//                 <div class="task-description">${escapeHtml(task.description)}</div>
//                 <div class="task-status status-${task.status.replace(' ', '-')}">${task.status.toUpperCase()}</div>
//             </div>
//             <div class="task-actions">
//                 <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
//             </div>
//         </div>
//     `).join("");
    
//     document.querySelectorAll('.task-card').forEach(card => {
//         card.addEventListener('click', (e) => {
//             if (!e.target.classList.contains('delete-btn')) {
//                 const taskId = parseInt(card.dataset.id);
//                 editTask(taskId);
//             }
//         });
//     });
// }

// function escapeHtml(text) {
//     const div = document.createElement('div');
//     div.textContent = text;
//     return div.innerHTML;
// }

// function addTask(title, description, status) {
//     const newTask = {
//         id: Date.now(),
//         title: title,
//         description: description,
//         status: status
//     };
//     tasks.push(newTask);
//     displayTasks();
// }

// function updateTask(id, title, description, status) {
//     const taskIndex = tasks.findIndex(t => t.id === id);
//     if (taskIndex !== -1) {
//         tasks[taskIndex] = { ...tasks[taskIndex], title, description, status };
//         displayTasks();
//     }
// }

// function deleteTask(id) {
//     tasks = tasks.filter(task => task.id !== id);
//     displayTasks();
// }

// function editTask(id) {
//     const task = tasks.find(t => t.id === id);
//     if (task) {
//         editingId = id;
//         modalTitle.textContent = "Edit Task";
//         taskTitleInput.value = task.title;
//         taskDescriptionInput.value = task.description;
//         taskStatusSelect.value = task.status;
//         openModal();
//     }
// }

// function openAddModal() {
//     editingId = null;
//     modalTitle.textContent = "Add Task";
//     taskForm.reset();
//     taskStatusSelect.value = "pending";
//     openModal();
// }

// function openModal() {
//     taskModal.style.display = "block";
// }

// function closeModal() {
//     taskModal.style.display = "none";
//     editingId = null;
//     taskForm.reset();
// }

// function handleFormSubmit(e) {
//     e.preventDefault();
    
//     const title = taskTitleInput.value.trim();
//     const description = taskDescriptionInput.value.trim();
//     const status = taskStatusSelect.value;
    
//     if (!title) {
//         alert("Please enter task title!");
//         return;
//     }
    
//     if (editingId) {
//         updateTask(editingId, title, description, status);
//     } else {
//         addTask(title, description, status);
//     }
    
//     closeModal();
// }
// function setFilter(status) {
//     currentFilter = status;
    
//     document.querySelectorAll('.filter-btn').forEach(btn => {
//         if (btn.dataset.status === status) {
//             btn.classList.add('active');
//         } else {
//             btn.classList.remove('active');
//         }
//     });
    
//     displayTasks();
// }

// function init() {
//     openModalBtn.addEventListener("click", openAddModal);
//     closeModalBtn.addEventListener("click", closeModal);
//     modalCloseSpan.addEventListener("click", closeModal);
//     taskForm.addEventListener("submit", handleFormSubmit);
    
//     window.addEventListener("click", (e) => {
//         if (e.target === taskModal) {
//             closeModal();
//         }
//     });
    
//     document.querySelectorAll('.filter-btn').forEach(btn => {
//         btn.addEventListener('click', () => {
//             setFilter(btn.dataset.status);
//         });
//     });
    
//     displayTasks();
// }

// init();






// const passwordInput = document.getElementById('passwordInput');
// const toggleBtn = document.getElementById('togglePassword');
// const strengthBar = document.getElementById('strengthBar');
// const strengthText = document.getElementById('strengthText');
// const strengthContainer = document.querySelector('.strength-text').parentElement;

// const reqLength = document.getElementById('reqLength');
// const reqLower = document.getElementById('reqLower');
// const reqUpper = document.getElementById('reqUpper');
// const reqNumber = document.getElementById('reqNumber');
// const reqSpecial = document.getElementById('reqSpecial');

// function checkPasswordStrength(password) {
//     let strength = 0;
//     let checks = {
//         length: false,
//         lower: false,
//         upper: false,
//         number: false,
//         special: false
//     };
    
//     if (password.length >= 8) {
//         checks.length = true;
//         strength++;
//     }
    
//     if (/[a-z]/.test(password)) {
//         checks.lower = true;
//         strength++;
//     }
    
//     if (/[A-Z]/.test(password)) {
//         checks.upper = true;
//         strength++;
//     }
    
//     if (/[0-9]/.test(password)) {
//         checks.number = true;
//         strength++;
//     }
    
//     if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
//         checks.special = true;
//         strength++;
//     }
    
//     updateRequirements(checks);
    
//     let strengthLevel = '';
//     let strengthClass = '';
    
//     if (password.length === 0) {
//         strengthLevel = '';
//         strengthClass = '';
//     } else if (strength <= 2) {
//         strengthLevel = 'Weak';
//         strengthClass = 'strength-weak';
//     } else if (strength <= 4) {
//         strengthLevel = 'Medium';
//         strengthClass = 'strength-medium';
//     } else {
//         strengthLevel = 'Strong';
//         strengthClass = 'strength-strong';
//     }
    
//     updateStrengthUI(strengthLevel, strengthClass, password.length > 0);
    
//     return { strength, checks, strengthLevel };
// }

// function updateRequirements(checks) {
//     if (checks.length) {
//         reqLength.classList.add('valid');
//         reqLength.classList.remove('invalid');
//     } else {
//         reqLength.classList.add('invalid');
//         reqLength.classList.remove('valid');
//     }
    
//     if (checks.lower) {
//         reqLower.classList.add('valid');
//         reqLower.classList.remove('invalid');
//     } else {
//         reqLower.classList.add('invalid');
//         reqLower.classList.remove('valid');
//     }
    
//     if (checks.upper) {
//         reqUpper.classList.add('valid');
//         reqUpper.classList.remove('invalid');
//     } else {
//         reqUpper.classList.add('invalid');
//         reqUpper.classList.remove('valid');
//     }
    
//     if (checks.number) {
//         reqNumber.classList.add('valid');
//         reqNumber.classList.remove('invalid');
//     } else {
//         reqNumber.classList.add('invalid');
//         reqNumber.classList.remove('valid');
//     }
    
//     if (checks.special) {
//         reqSpecial.classList.add('valid');
//         reqSpecial.classList.remove('invalid');
//     } else {
//         reqSpecial.classList.add('invalid');
//         reqSpecial.classList.remove('valid');
//     }
// }

// function updateStrengthUI(strengthLevel, strengthClass, hasText) {
//     strengthContainer.classList.remove('strength-weak', 'strength-medium', 'strength-strong');
    
//     if (!hasText) {
//         strengthBar.style.width = '0%';
//         strengthText.textContent = 'Enter password';
//         strengthText.style.color = '#999';
//         strengthText.style.background = '#f5f5f5';
//         return;
//     }
    
//     strengthContainer.classList.add(strengthClass);
//     strengthText.textContent = strengthLevel;
    
//     if (strengthLevel === 'Weak') {
//         strengthBar.style.width = '33%';
//     } else if (strengthLevel === 'Medium') {
//         strengthBar.style.width = '66%';
//     } else if (strengthLevel === 'Strong') {
//         strengthBar.style.width = '100%';
//     }
// }

// function togglePasswordVisibility() {
//     const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
//     passwordInput.setAttribute('type', type);
//     toggleBtn.textContent = type === 'password' ? '👁️' : '🔒';
// }

// function handlePasswordInput() {
//     const password = passwordInput.value;
//     checkPasswordStrength(password);
// }

// passwordInput.addEventListener('input', handlePasswordInput);
// toggleBtn.addEventListener('click', togglePasswordVisibility);

// handlePasswordInput();





const display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

function updateDisplay() {
    display.value = currentInput || '0';
}

function handleNumber(num) {
    if (num === '.' && currentInput.includes('.')) return;
    currentInput += num;
    updateDisplay();
}

function handleOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate();
    }
    operator = op;
    previousInput = currentInput;
    currentInput = '';
}

function calculate() {
    if (previousInput === '' || currentInput === '' || operator === '') return;
    
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    switch(operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }
    
    currentInput = result.toString();
    operator = '';
    previousInput = '';
    updateDisplay();
}

function clearAll() {
    currentInput = '';
    operator = '';
    previousInput = '';
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        
        if (button.classList.contains('number') || value === '.') {
            handleNumber(value);
        } else if (button.classList.contains('operator')) {
            handleOperator(value);
        } else if (button.classList.contains('clear')) {
            clearAll();
        } else if (button.classList.contains('delete')) {
            deleteLast();
        } else if (button.classList.contains('equals')) {
            calculate();
        }
    });
});
