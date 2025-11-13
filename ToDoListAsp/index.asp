<%@ Language=VBScript %>
<!--#include file="config.asp"-->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Aplicação de gerenciamento de tarefas - To-do List em ASP Clássico">
    <title><%= APP_TITLE %></title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
    <header class="header">
        <div class="container">
            <div class="header-content">
                <div class="header-logo">
                    <svg class="icon-check" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 11l3 3L22 4"></path>
                        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                    <h1>To-do List</h1>
                </div>
                <button id="btnAddTask" class="btn-add">
                    <svg class="icon-plus" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    Add Task
                </button>
            </div>
        </div>
    </header>

    <main class="main-content">
        <div class="container">
            <!-- Task Form Dialog -->
            <div id="taskDialog" class="dialog-overlay" style="display: none;">
                <div class="dialog-content">
                    <div class="dialog-header">
                        <h2 id="dialogTitle">Add New Task</h2>
                        <button id="btnCloseDialog" class="btn-close" type="button">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>
                    
                    <form id="taskForm" class="task-form">
                        <input type="hidden" id="taskId" value="">
                        
                        <div class="form-group">
                            <label for="taskTitle">Task Title *</label>
                            <input type="text" id="taskTitle" class="form-input" placeholder="Enter task title..." required maxlength="255">
                            <span class="error-message" id="titleError"></span>
                        </div>

                        <div class="form-group">
                            <label for="taskDescription">Description</label>
                            <textarea id="taskDescription" class="form-textarea" placeholder="Add a description (optional)..." rows="3"></textarea>
                        </div>

                        <div class="form-group">
                            <label for="taskDueDate">Due Date</label>
                            <input type="date" id="taskDueDate" class="form-input date-input">
                        </div>

                        <div class="form-actions">
                            <button type="submit" class="btn-submit">
                                <svg id="iconSubmit" class="icon-plus" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                </svg>
                                <span id="btnSubmitText">Add Task</span>
                            </button>
                            <button type="button" id="btnCancelEdit" class="btn-cancel" style="display: none;">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Task List -->
            <div class="task-list-container">
                <div id="loadingIndicator" class="loading">Loading tasks...</div>
                <div id="emptyState" class="empty-state" style="display: none;">
                    <svg class="empty-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <h3>No tasks yet</h3>
                    <p>Create your first task to get started!</p>
                </div>
                <div id="taskList" class="task-list"></div>
            </div>
        </div>
    </main>

    <!-- Toast Notification -->
    <div id="toast" class="toast"></div>

    <script src="assets/js/app.js"></script>
</body>
</html>
