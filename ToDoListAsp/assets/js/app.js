// API Configuration
const API_URL = '/api/tasks.asp';

// State
let tasks = [];
let editingTaskId = null;

// DOM Elements
const taskDialog = document.getElementById('taskDialog');
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const loadingIndicator = document.getElementById('loadingIndicator');
const emptyState = document.getElementById('emptyState');
const btnAddTask = document.getElementById('btnAddTask');
const btnCloseDialog = document.getElementById('btnCloseDialog');
const btnCancelEdit = document.getElementById('btnCancelEdit');
const dialogTitle = document.getElementById('dialogTitle');
const btnSubmitText = document.getElementById('btnSubmitText');
const iconSubmit = document.getElementById('iconSubmit');

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    fetchTasks();
    
    btnAddTask.addEventListener('click', openAddDialog);
    btnCloseDialog.addEventListener('click', closeDialog);
    btnCancelEdit.addEventListener('click', cancelEdit);
    taskForm.addEventListener('submit', handleSubmit);
    
    // Close dialog on overlay click
    taskDialog.addEventListener('click', (e) => {
        if (e.target === taskDialog) {
            closeDialog();
        }
    });
});

// Fetch all tasks
async function fetchTasks() {
    try {
        loadingIndicator.style.display = 'block';
        emptyState.style.display = 'none';
        taskList.innerHTML = '';
        
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (data.success) {
            tasks = data.data;
            renderTasks();
        } else {
            showToast('Error loading tasks: ' + data.message, 'error');
        }
    } catch (error) {
        showToast('Error loading tasks', 'error');
        console.error('Error:', error);
    } finally {
        loadingIndicator.style.display = 'none';
    }
}

// Render tasks
function renderTasks() {
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
        taskList.innerHTML = '';
        return;
    }
    
    emptyState.style.display = 'none';
    
    taskList.innerHTML = tasks.map(task => `
        <div class="task-item ${task.isDone ? 'completed' : ''}">
            <div class="task-content">
                <div class="task-info">
                    <div class="task-header">
                        <h3 class="task-title ${task.isDone ? 'completed' : ''}">${escapeHtml(task.title)}</h3>
                        ${task.isDone ? '<span class="badge-completed">Completed</span>' : ''}
                    </div>
                    ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
                    ${task.dueDate ? `
                        <div class="task-date">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            <span>${formatDate(task.dueDate)}</span>
                        </div>
                    ` : ''}
                </div>
                <div class="task-actions">
                    <button class="btn-icon btn-complete ${task.isDone ? 'completed' : ''}" 
                            onclick="toggleComplete(${task.id})"
                            title="${task.isDone ? 'Mark as incomplete' : 'Mark as complete'}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </button>
                    <button class="btn-icon btn-edit" 
                            onclick="openEditDialog(${task.id})"
                            title="Edit task">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn-icon btn-delete" 
                            onclick="deleteTask(${task.id})"
                            title="Delete task">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Open add dialog
function openAddDialog() {
    editingTaskId = null;
    dialogTitle.textContent = 'Add New Task';
    btnSubmitText.textContent = 'Add Task';
    iconSubmit.innerHTML = '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>';
    btnCancelEdit.style.display = 'none';
    taskForm.reset();
    document.getElementById('taskId').value = '';
    taskDialog.style.display = 'flex';
}

// Open edit dialog
function openEditDialog(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    editingTaskId = taskId;
    dialogTitle.textContent = 'Edit Task';
    btnSubmitText.textContent = 'Update Task';
    iconSubmit.innerHTML = '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline>';
    btnCancelEdit.style.display = 'inline-flex';
    
    document.getElementById('taskId').value = task.id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description || '';
    document.getElementById('taskDueDate').value = task.dueDate || '';
    
    taskDialog.style.display = 'flex';
}

// Close dialog
function closeDialog() {
    taskDialog.style.display = 'none';
    taskForm.reset();
    editingTaskId = null;
}

// Cancel edit
function cancelEdit() {
    closeDialog();
}

// Handle form submit
async function handleSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const dueDate = document.getElementById('taskDueDate').value;
    
    if (!title) {
        document.getElementById('titleError').textContent = 'Title is required';
        return;
    }
    
    document.getElementById('titleError').textContent = '';
    
    const taskData = {
        title,
        description,
        dueDate,
        isDone: false
    };
    
    try {
        let response;
        
        if (editingTaskId) {
            // Update existing task
            const existingTask = tasks.find(t => t.id === editingTaskId);
            taskData.id = editingTaskId;
            taskData.isDone = existingTask.isDone;
            
            response = await fetch(`${API_URL}?id=${editingTaskId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(taskData)
            });
        } else {
            // Create new task
            response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(taskData)
            });
        }
        
        const data = await response.json();
        
        if (data.success) {
            showToast(editingTaskId ? 'Task updated successfully' : 'Task created successfully', 'success');
            closeDialog();
            fetchTasks();
        } else {
            showToast('Error: ' + data.message, 'error');
        }
    } catch (error) {
        showToast('Error saving task', 'error');
        console.error('Error:', error);
    }
}

// Toggle task completion
async function toggleComplete(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    
    const updatedTask = {
        id: taskId,
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        isDone: !task.isDone
    };
    
    try {
        const response = await fetch(`${API_URL}?id=${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedTask)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast(updatedTask.isDone ? 'Task completed!' : 'Task marked as incomplete', 'success');
            fetchTasks();
        } else {
            showToast('Error: ' + data.message, 'error');
        }
    } catch (error) {
        showToast('Error updating task', 'error');
        console.error('Error:', error);
    }
}

// Delete task
async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}?id=${taskId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (data.success) {
            showToast('Task deleted successfully', 'success');
            fetchTasks();
        } else {
            showToast('Error: ' + data.message, 'error');
        }
    } catch (error) {
        showToast('Error deleting task', 'error');
        console.error('Error:', error);
    }
}

// Utility functions
function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}
