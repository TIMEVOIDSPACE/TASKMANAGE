// Application Data
const appData = {
  users: [
    {
      id: "user1",
      name: "John Smith",
      email: "john@company.com",
      role: "Admin",
      workspaceId: "ws1",
      avatar: "JS",
      joinedAt: "2024-01-15"
    },
    {
      id: "user2",
      name: "Sarah Johnson",
      email: "sarah@company.com",
      role: "Member",
      workspaceId: "ws1",
      avatar: "SJ",
      joinedAt: "2024-01-20"
    },
    {
      id: "user3",
      name: "Mike Wilson",
      email: "mike@company.com",
      role: "Member",
      workspaceId: "ws1",
      avatar: "MW",
      joinedAt: "2024-02-01"
    }
  ],
  categories: [
    {
      id: "cat1",
      name: "Marketing",
      color: "#3B82F6",
      workspaceId: "ws1"
    },
    {
      id: "cat2",
      name: "Design",
      color: "#8B5CF6",
      workspaceId: "ws1"
    },
    {
      id: "cat3",
      name: "Content",
      color: "#10B981",
      workspaceId: "ws1"
    },
    {
      id: "cat4",
      name: "Research",
      color: "#F59E0B",
      workspaceId: "ws1"
    }
  ],
  tasks: [
    {
      id: "task1",
      name: "Create Marketing Campaign",
      dueDate: "2024-11-01",
      assignedTo: "user2",
      category: "cat1",
      status: "todo",
      description: "Develop Q4 marketing campaign for new product launch",
      workspaceId: "ws1",
      createdBy: "user1",
      createdAt: "2024-10-15"
    },
    {
      id: "task2",
      name: "Design Social Media Assets",
      dueDate: "2024-10-25",
      assignedTo: "user3",
      category: "cat2",
      status: "done",
      description: "Create graphics for social media promotion",
      workspaceId: "ws1",
      createdBy: "user1",
      createdAt: "2024-10-10"
    },
    {
      id: "task3",
      name: "Write Blog Post",
      dueDate: "2024-10-30",
      assignedTo: "user2",
      category: "cat3",
      status: "todo",
      description: "Write blog post about new features",
      workspaceId: "ws1",
      createdBy: "user1",
      createdAt: "2024-10-20"
    },
    {
      id: "task4",
      name: "Market Research",
      dueDate: "2024-11-05",
      assignedTo: "user3",
      category: "cat4",
      status: "todo",
      description: "Research competitor strategies",
      workspaceId: "ws1",
      createdBy: "user2",
      createdAt: "2024-10-22"
    },
    {
      id: "task5",
      name: "Update Website",
      dueDate: "2024-10-28",
      assignedTo: "user1",
      category: "cat1",
      status: "todo",
      description: "Update homepage with new content",
      workspaceId: "ws1",
      createdBy: "user1",
      createdAt: "2024-10-25"
    }
  ],
  inviteLinks: [
    {
      id: "inv1",
      code: "abc123xyz",
      workspaceId: "ws1",
      createdBy: "user1",
      createdAt: "2024-10-20",
      expiresAt: "2024-11-20",
      used: false
    }
  ]
};

// Application State
let currentUser = null;
let currentView = 'dashboard';
let editingElement = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupEventListeners();
  showLoginScreen();
}

function setupEventListeners() {
  // Login form
  document.getElementById('login-form').addEventListener('submit', handleLogin);
  
  // Navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const view = e.currentTarget.getAttribute('data-view');
      switchView(view);
    });
  });
  
  // Logout
  document.getElementById('logout-btn').addEventListener('click', logout);
  
  // Task actions
  document.getElementById('add-task-btn').addEventListener('click', () => openTaskModal());
  document.getElementById('add-task-btn-2').addEventListener('click', () => openTaskModal());
  
  // Category actions - Fixed event listener
  const addCategoryBtn = document.getElementById('add-category-btn');
  if (addCategoryBtn) {
    addCategoryBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Add Category button clicked'); // Debug log
      openCategoryModal();
    });
  }
  
  // User actions
  document.getElementById('generate-invite-btn').addEventListener('click', generateInviteLink);
  
  // Modal event listeners
  setupModalEventListeners();
  
  // Filters
  document.getElementById('status-filter').addEventListener('change', applyTaskFilters);
  document.getElementById('category-filter').addEventListener('change', applyTaskFilters);
}

function setupModalEventListeners() {
  // Task modal
  document.getElementById('task-form').addEventListener('submit', handleTaskSubmit);
  document.getElementById('close-task-modal').addEventListener('click', closeTaskModal);
  document.getElementById('cancel-task').addEventListener('click', closeTaskModal);
  
  // Category modal
  document.getElementById('category-form').addEventListener('submit', handleCategorySubmit);
  document.getElementById('close-category-modal').addEventListener('click', closeCategoryModal);
  document.getElementById('cancel-category').addEventListener('click', closeCategoryModal);
  
  // Link modal
  document.getElementById('close-link-modal').addEventListener('click', closeLinkModal);
  document.getElementById('close-link-modal-2').addEventListener('click', closeLinkModal);
  document.getElementById('copy-link-btn').addEventListener('click', copyLink);
  
  // Modal overlays
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const user = appData.users.find(u => u.email === email);
  
  if (user) {
    currentUser = user;
    showMainApp();
    switchView('dashboard');
    showToast('Login successful!', 'success');
  } else {
    showToast('Invalid email address', 'error');
  }
}

function showMainApp() {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('main-app').classList.remove('hidden');
  
  // Update header
  document.getElementById('user-name').textContent = currentUser.name;
  document.getElementById('user-avatar').textContent = currentUser.avatar;
  
  // Show admin sections if user is admin
  if (currentUser.role === 'Admin') {
    document.querySelectorAll('.admin-only').forEach(el => {
      el.classList.add('show');
    });
  }
  
  // Re-setup event listeners after DOM updates
  setupCategoryButton();
}

function setupCategoryButton() {
  // Ensure category button event listener is properly attached
  const addCategoryBtn = document.getElementById('add-category-btn');
  if (addCategoryBtn) {
    // Remove any existing listeners to avoid duplicates
    addCategoryBtn.removeEventListener('click', openCategoryModal);
    // Add fresh event listener
    addCategoryBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      console.log('Category button clicked'); // Debug log
      openCategoryModal();
    });
  }
}

function switchView(view) {
  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  document.querySelector(`[data-view="${view}"]`).classList.add('active');
  
  // Update content
  document.querySelectorAll('.content-view').forEach(contentView => {
    contentView.classList.remove('active');
  });
  document.getElementById(`${view}-view`).classList.add('active');
  
  currentView = view;
  
  // Load content for the view
  switch(view) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'tasks':
      loadTasks();
      break;
    case 'users':
      loadUsers();
      break;
    case 'categories':
      loadCategories();
      setupCategoryButton(); // Ensure button is set up when view loads
      break;
  }
}

function loadDashboard() {
  const tasks = appData.tasks.filter(t => t.workspaceId === currentUser.workspaceId);
  const completedTasks = tasks.filter(t => t.status === 'done');
  const pendingTasks = tasks.filter(t => t.status === 'todo');
  const overdueTasks = tasks.filter(t => {
    const today = new Date();
    const dueDate = new Date(t.dueDate);
    return t.status === 'todo' && dueDate < today;
  });
  
  // Update stats
  document.getElementById('total-tasks').textContent = tasks.length;
  document.getElementById('completed-tasks').textContent = completedTasks.length;
  document.getElementById('pending-tasks').textContent = pendingTasks.length;
  document.getElementById('overdue-tasks').textContent = overdueTasks.length;
  
  // Load recent tasks
  const recentTasks = tasks.slice(0, 5);
  const recentTasksList = document.getElementById('recent-tasks-list');
  recentTasksList.innerHTML = '';
  
  if (recentTasks.length === 0) {
    recentTasksList.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: var(--space-16);">No tasks found</p>';
  } else {
    recentTasks.forEach(task => {
      const taskElement = createTaskElement(task, true);
      recentTasksList.appendChild(taskElement);
    });
  }
}

function loadTasks() {
  const tasks = appData.tasks.filter(t => t.workspaceId === currentUser.workspaceId);
  populateTaskFilters();
  renderTasks(tasks);
}

function populateTaskFilters() {
  // Populate category filter
  const categoryFilter = document.getElementById('category-filter');
  categoryFilter.innerHTML = '<option value="all">All Categories</option>';
  
  appData.categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category.id;
    option.textContent = category.name;
    categoryFilter.appendChild(option);
  });
}

function renderTasks(tasks) {
  const tasksContainer = document.getElementById('tasks-container');
  tasksContainer.innerHTML = '';
  
  if (tasks.length === 0) {
    tasksContainer.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: var(--space-16);">No tasks found</p>';
  } else {
    tasks.forEach(task => {
      const taskElement = createTaskElement(task);
      tasksContainer.appendChild(taskElement);
    });
  }
}

function createTaskElement(task, isCompact = false) {
  const assignee = appData.users.find(u => u.id === task.assignedTo);
  const category = appData.categories.find(c => c.id === task.category);
  
  const taskDiv = document.createElement('div');
  taskDiv.className = 'task-item';
  taskDiv.dataset.taskId = task.id;
  
  const isOverdue = new Date(task.dueDate) < new Date() && task.status === 'todo';
  
  taskDiv.innerHTML = `
    <div class="task-header">
      <div>
        <h4 class="task-title editable" data-field="name" data-task-id="${task.id}">${task.name}</h4>
        <p class="task-description editable" data-field="description" data-task-id="${task.id}">${task.description || 'Click to add description'}</p>
      </div>
      <div class="task-actions">
        <button class="btn btn--outline btn--sm" onclick="generateTaskReminderLink('${task.id}')">
          <i class="fas fa-link"></i> Remind
        </button>
        ${currentUser.role === 'Admin' ? `
          <button class="btn btn--outline btn--sm" onclick="deleteTask('${task.id}')">
            <i class="fas fa-trash"></i> Delete
          </button>
        ` : ''}
      </div>
    </div>
    <div class="task-meta">
      <div class="task-meta-left">
        <span class="status-badge status-${task.status}" onclick="toggleTaskStatus('${task.id}')">${task.status === 'todo' ? 'Todo' : 'Done'}</span>
        <span class="category-badge editable-select" data-field="category" data-task-id="${task.id}" style="background-color: ${category.color}20; color: ${category.color};">${category.name}</span>
        <div class="assignee-info editable-select" data-field="assignedTo" data-task-id="${task.id}">
          <div class="assignee-avatar">${assignee.avatar}</div>
          <span>${assignee.name}</span>
        </div>
        ${!isCompact ? `<span class="due-date editable ${isOverdue ? 'overdue' : ''}" data-field="dueDate" data-task-id="${task.id}">Due: ${formatDate(task.dueDate)}</span>` : ''}
      </div>
    </div>
  `;
  
  setupInlineEditing(taskDiv);
  return taskDiv;
}

function setupInlineEditing(element) {
  // Text field editing
  element.querySelectorAll('.editable').forEach(field => {
    field.addEventListener('click', function() {
      if (this.classList.contains('editing')) return;
      
      const originalValue = this.textContent;
      const fieldName = this.dataset.field;
      const taskId = this.dataset.taskId;
      
      if (fieldName === 'dueDate') {
        const dateValue = extractDateFromText(originalValue);
        const input = document.createElement('input');
        input.type = 'date';
        input.value = dateValue;
        input.className = 'form-control editing';
        
        this.style.display = 'none';
        this.parentNode.insertBefore(input, this);
        input.focus();
        
        const saveEdit = () => {
          const newValue = input.value;
          if (newValue !== dateValue) {
            updateTaskField(taskId, fieldName, newValue);
            this.textContent = `Due: ${formatDate(newValue)}`;
            this.classList.toggle('overdue', new Date(newValue) < new Date() && getTaskById(taskId).status === 'todo');
          }
          this.style.display = '';
          input.remove();
        };
        
        input.addEventListener('blur', saveEdit);
        input.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') saveEdit();
          if (e.key === 'Escape') {
            this.style.display = '';
            input.remove();
          }
        });
      } else {
        this.contentEditable = true;
        this.classList.add('editing');
        this.focus();
        
        // Select all text
        const range = document.createRange();
        range.selectNodeContents(this);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        
        const saveEdit = () => {
          const newValue = this.textContent.trim();
          if (newValue !== originalValue && newValue !== '') {
            updateTaskField(taskId, fieldName, newValue);
          } else if (newValue === '') {
            this.textContent = originalValue;
          }
          this.contentEditable = false;
          this.classList.remove('editing');
        };
        
        this.addEventListener('blur', saveEdit);
        this.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            saveEdit();
          }
          if (e.key === 'Escape') {
            this.textContent = originalValue;
            this.contentEditable = false;
            this.classList.remove('editing');
          }
        });
      }
    });
  });
  
  // Select field editing
  element.querySelectorAll('.editable-select').forEach(field => {
    field.addEventListener('click', function() {
      const fieldName = this.dataset.field;
      const taskId = this.dataset.taskId;
      const task = getTaskById(taskId);
      
      if (fieldName === 'category') {
        showCategorySelect(this, task);
      } else if (fieldName === 'assignedTo') {
        showAssigneeSelect(this, task);
      }
    });
  });
}

function showCategorySelect(element, task) {
  const select = document.createElement('select');
  select.className = 'form-control editing';
  
  appData.categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category.id;
    option.textContent = category.name;
    option.selected = category.id === task.category;
    select.appendChild(option);
  });
  
  element.style.display = 'none';
  element.parentNode.insertBefore(select, element);
  select.focus();
  
  const saveEdit = () => {
    const newCategoryId = select.value;
    if (newCategoryId !== task.category) {
      const newCategory = appData.categories.find(c => c.id === newCategoryId);
      updateTaskField(task.id, 'category', newCategoryId);
      element.textContent = newCategory.name;
      element.style.backgroundColor = newCategory.color + '20';
      element.style.color = newCategory.color;
    }
    element.style.display = '';
    select.remove();
  };
  
  select.addEventListener('blur', saveEdit);
  select.addEventListener('change', saveEdit);
  select.addEventListener('keypress', (e) => {
    if (e.key === 'Escape') {
      element.style.display = '';
      select.remove();
    }
  });
}

function showAssigneeSelect(element, task) {
  const select = document.createElement('select');
  select.className = 'form-control editing';
  
  appData.users.forEach(user => {
    const option = document.createElement('option');
    option.value = user.id;
    option.textContent = user.name;
    option.selected = user.id === task.assignedTo;
    select.appendChild(option);
  });
  
  element.style.display = 'none';
  element.parentNode.insertBefore(select, element);
  select.focus();
  
  const saveEdit = () => {
    const newAssigneeId = select.value;
    if (newAssigneeId !== task.assignedTo) {
      const newAssignee = appData.users.find(u => u.id === newAssigneeId);
      updateTaskField(task.id, 'assignedTo', newAssigneeId);
      element.querySelector('.assignee-avatar').textContent = newAssignee.avatar;
      element.querySelector('span').textContent = newAssignee.name;
    }
    element.style.display = '';
    select.remove();
  };
  
  select.addEventListener('blur', saveEdit);
  select.addEventListener('change', saveEdit);
  select.addEventListener('keypress', (e) => {
    if (e.key === 'Escape') {
      element.style.display = '';
      select.remove();
    }
  });
}

function updateTaskField(taskId, field, value) {
  const task = appData.tasks.find(t => t.id === taskId);
  if (task) {
    task[field] = value;
    showToast('Task updated successfully!', 'success');
    
    // Update dashboard if we're on it
    if (currentView === 'dashboard') {
      loadDashboard();
    }
  }
}

function toggleTaskStatus(taskId) {
  const task = appData.tasks.find(t => t.id === taskId);
  if (task) {
    task.status = task.status === 'todo' ? 'done' : 'todo';
    showToast(`Task marked as ${task.status}!`, 'success');
    refreshCurrentView();
  }
}

function deleteTask(taskId) {
  if (confirm('Are you sure you want to delete this task?')) {
    const taskIndex = appData.tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
      appData.tasks.splice(taskIndex, 1);
      showToast('Task deleted successfully!', 'success');
      refreshCurrentView();
    }
  }
}

function generateTaskReminderLink(taskId) {
  const task = appData.tasks.find(t => t.id === taskId);
  if (task) {
    const link = `${window.location.origin}/task/${taskId}/remind?token=${generateToken()}`;
    showLinkModal('Task Reminder Link', link, `Reminder link for task: ${task.name}`);
  }
}

function loadUsers() {
  const users = appData.users.filter(u => u.workspaceId === currentUser.workspaceId);
  const usersContainer = document.getElementById('users-container');
  
  usersContainer.innerHTML = '';
  
  users.forEach(user => {
    const userDiv = document.createElement('div');
    userDiv.className = 'user-item';
    
    userDiv.innerHTML = `
      <div class="user-header">
        <div class="user-info">
          <div class="user-avatar">${user.avatar}</div>
          <div class="user-details">
            <h4 class="editable" data-field="name" data-user-id="${user.id}">${user.name}</h4>
            <p class="editable" data-field="email" data-user-id="${user.id}">${user.email} • ${user.role}</p>
          </div>
        </div>
        <div class="user-actions">
          <span class="status--success">Joined ${formatDate(user.joinedAt)}</span>
        </div>
      </div>
    `;
    
    // Setup inline editing for user details
    userDiv.querySelectorAll('.editable').forEach(field => {
      field.addEventListener('click', function() {
        if (this.classList.contains('editing')) return;
        
        const originalValue = this.textContent;
        const fieldName = this.dataset.field;
        const userId = this.dataset.userId;
        
        this.contentEditable = true;
        this.classList.add('editing');
        this.focus();
        
        const saveEdit = () => {
          const newValue = this.textContent.trim();
          if (newValue !== originalValue && newValue !== '') {
            updateUserField(userId, fieldName, newValue);
          } else if (newValue === '') {
            this.textContent = originalValue;
          }
          this.contentEditable = false;
          this.classList.remove('editing');
        };
        
        this.addEventListener('blur', saveEdit);
        this.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            saveEdit();
          }
          if (e.key === 'Escape') {
            this.textContent = originalValue;
            this.contentEditable = false;
            this.classList.remove('editing');
          }
        });
      });
    });
    
    usersContainer.appendChild(userDiv);
  });
}

function updateUserField(userId, field, value) {
  const user = appData.users.find(u => u.id === userId);
  if (user) {
    user[field] = value;
    showToast('User updated successfully!', 'success');
  }
}

function generateInviteLink() {
  const inviteCode = generateToken();
  const link = `${window.location.origin}/invite/${inviteCode}`;
  
  // Add to invite links
  appData.inviteLinks.push({
    id: `inv${Date.now()}`,
    code: inviteCode,
    workspaceId: currentUser.workspaceId,
    createdBy: currentUser.id,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
    used: false
  });
  
  showLinkModal('Invite Link Generated', link, 'Send this link to invite new users to join your workspace.');
}

function loadCategories() {
  const categories = appData.categories.filter(c => c.workspaceId === currentUser.workspaceId);
  const categoriesContainer = document.getElementById('categories-container');
  
  categoriesContainer.innerHTML = '';
  
  categories.forEach(category => {
    const categoryDiv = document.createElement('div');
    categoryDiv.className = 'category-item';
    
    const usage = appData.tasks.filter(t => t.category === category.id).length;
    
    categoryDiv.innerHTML = `
      <div class="category-header">
        <div class="category-info">
          <div class="category-color-indicator" style="background-color: ${category.color}"></div>
          <h4 class="category-name editable" data-field="name" data-category-id="${category.id}">${category.name}</h4>
        </div>
        <div class="category-actions">
          <button class="btn btn--outline btn--sm" onclick="deleteCategory('${category.id}')">
            <i class="fas fa-trash"></i> Delete
          </button>
        </div>
      </div>
      <div class="category-usage">Used in ${usage} task${usage !== 1 ? 's' : ''}</div>
    `;
    
    // Setup inline editing for category name
    const nameField = categoryDiv.querySelector('.editable');
    nameField.addEventListener('click', function() {
      if (this.classList.contains('editing')) return;
      
      const originalValue = this.textContent;
      const categoryId = this.dataset.categoryId;
      
      this.contentEditable = true;
      this.classList.add('editing');
      this.focus();
      
      const saveEdit = () => {
        const newValue = this.textContent.trim();
        if (newValue !== originalValue && newValue !== '') {
          updateCategoryField(categoryId, 'name', newValue);
        } else if (newValue === '') {
          this.textContent = originalValue;
        }
        this.contentEditable = false;
        this.classList.remove('editing');
      };
      
      this.addEventListener('blur', saveEdit);
      this.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          saveEdit();
        }
        if (e.key === 'Escape') {
          this.textContent = originalValue;
          this.contentEditable = false;
          this.classList.remove('editing');
        }
      });
    });
    
    categoriesContainer.appendChild(categoryDiv);
  });
}

function updateCategoryField(categoryId, field, value) {
  const category = appData.categories.find(c => c.id === categoryId);
  if (category) {
    category[field] = value;
    showToast('Category updated successfully!', 'success');
    populateTaskFilters();
  }
}

function deleteCategory(categoryId) {
  const category = appData.categories.find(c => c.id === categoryId);
  const tasksUsingCategory = appData.tasks.filter(t => t.category === categoryId);
  
  if (tasksUsingCategory.length > 0) {
    if (confirm(`This category is used by ${tasksUsingCategory.length} task(s). Delete anyway? Tasks will be moved to the first available category.`)) {
      // Move tasks to first category
      const firstCategory = appData.categories.find(c => c.id !== categoryId);
      tasksUsingCategory.forEach(task => {
        task.category = firstCategory.id;
      });
    } else {
      return;
    }
  }
  
  if (confirm(`Are you sure you want to delete the "${category.name}" category?`)) {
    const categoryIndex = appData.categories.findIndex(c => c.id === categoryId);
    if (categoryIndex !== -1) {
      appData.categories.splice(categoryIndex, 1);
      showToast('Category deleted successfully!', 'success');
      loadCategories();
      populateTaskFilters();
    }
  }
}

// Modal Functions
function openTaskModal(taskId = null) {
  const modal = document.getElementById('task-modal');
  const form = document.getElementById('task-form');
  const title = document.getElementById('task-modal-title');
  
  // Populate users
  const assigneeSelect = document.getElementById('task-assigned-to');
  assigneeSelect.innerHTML = '';
  appData.users.forEach(user => {
    const option = document.createElement('option');
    option.value = user.id;
    option.textContent = user.name;
    assigneeSelect.appendChild(option);
  });
  
  // Populate categories
  const categorySelect = document.getElementById('task-category');
  categorySelect.innerHTML = '';
  appData.categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category.id;
    option.textContent = category.name;
    categorySelect.appendChild(option);
  });
  
  if (taskId) {
    // Edit mode
    const task = appData.tasks.find(t => t.id === taskId);
    title.textContent = 'Edit Task';
    
    document.getElementById('task-name').value = task.name;
    document.getElementById('task-due-date').value = task.dueDate;
    document.getElementById('task-assigned-to').value = task.assignedTo;
    document.getElementById('task-category').value = task.category;
    document.getElementById('task-description').value = task.description || '';
  } else {
    // Add mode
    title.textContent = 'Add Task';
    form.reset();
    
    // Set default due date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('task-due-date').value = tomorrow.toISOString().split('T')[0];
  }
  
  modal.classList.remove('hidden');
}

function openCategoryModal(categoryId = null) {
  console.log('openCategoryModal called with ID:', categoryId); // Debug log
  
  const modal = document.getElementById('category-modal');
  const form = document.getElementById('category-form');
  const title = document.getElementById('category-modal-title');
  
  console.log('Modal element found:', !!modal); // Debug log
  
  if (categoryId) {
    // Edit mode
    const category = appData.categories.find(c => c.id === categoryId);
    title.textContent = 'Edit Category';
    
    document.getElementById('category-name').value = category.name;
    document.getElementById('category-color').value = category.color;
  } else {
    // Add mode
    title.textContent = 'Add Category';
    form.reset();
    document.getElementById('category-color').value = '#3B82F6';
  }
  
  modal.classList.remove('hidden');
  console.log('Modal should now be visible'); // Debug log
}

function showLinkModal(title, link, description) {
  const modal = document.getElementById('link-modal');
  
  document.getElementById('link-modal-title').textContent = title;
  document.getElementById('generated-link').value = link;
  document.querySelector('.link-description').textContent = description;
  
  modal.classList.remove('hidden');
}

// Handle form submissions
function handleTaskSubmit(e) {
  e.preventDefault();
  
  const taskData = {
    name: document.getElementById('task-name').value,
    dueDate: document.getElementById('task-due-date').value,
    assignedTo: document.getElementById('task-assigned-to').value,
    category: document.getElementById('task-category').value,
    description: document.getElementById('task-description').value
  };
  
  const newTask = {
    id: `task${Date.now()}`,
    ...taskData,
    status: 'todo',
    workspaceId: currentUser.workspaceId,
    createdBy: currentUser.id,
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  appData.tasks.push(newTask);
  closeTaskModal();
  showToast('Task created successfully!', 'success');
  refreshCurrentView();
}

function handleCategorySubmit(e) {
  e.preventDefault();
  console.log('Category form submitted'); // Debug log
  
  const categoryData = {
    name: document.getElementById('category-name').value,
    color: document.getElementById('category-color').value
  };
  
  console.log('Category data:', categoryData); // Debug log
  
  const newCategory = {
    id: `cat${Date.now()}`,
    ...categoryData,
    workspaceId: currentUser.workspaceId
  };
  
  appData.categories.push(newCategory);
  console.log('New category added:', newCategory); // Debug log
  
  closeCategoryModal();
  showToast('Category created successfully!', 'success');
  refreshCurrentView();
  populateTaskFilters();
}

function applyTaskFilters() {
  const statusFilter = document.getElementById('status-filter').value;
  const categoryFilter = document.getElementById('category-filter').value;
  
  let tasks = appData.tasks.filter(t => t.workspaceId === currentUser.workspaceId);
  
  if (statusFilter !== 'all') {
    tasks = tasks.filter(task => task.status === statusFilter);
  }
  
  if (categoryFilter !== 'all') {
    tasks = tasks.filter(task => task.category === categoryFilter);
  }
  
  renderTasks(tasks);
}

function copyLink() {
  const linkInput = document.getElementById('generated-link');
  linkInput.select();
  linkInput.setSelectionRange(0, 99999);
  
  try {
    document.execCommand('copy');
    showToast('Link copied to clipboard!', 'success');
  } catch (err) {
    console.error('Failed to copy link:', err);
    showToast('Failed to copy link', 'error');
  }
}

// Modal close functions
function closeTaskModal() {
  document.getElementById('task-modal').classList.add('hidden');
  document.getElementById('task-form').reset();
}

function closeCategoryModal() {
  document.getElementById('category-modal').classList.add('hidden');
  document.getElementById('category-form').reset();
}

function closeLinkModal() {
  document.getElementById('link-modal').classList.add('hidden');
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(modal => {
    modal.classList.add('hidden');
  });
}

// Utility functions
function getTaskById(taskId) {
  return appData.tasks.find(t => t.id === taskId);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString();
}

function extractDateFromText(text) {
  // Extract date from "Due: YYYY-MM-DD" format
  const match = text.match(/Due: (.+)/);
  if (match) {
    const date = new Date(match[1]);
    return date.toISOString().split('T')[0];
  }
  return new Date().toISOString().split('T')[0];
}

function generateToken() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

function refreshCurrentView() {
  switchView(currentView);
}

function logout() {
  currentUser = null;
  showLoginScreen();
  showToast('Logged out successfully!', 'info');
}

function showLoginScreen() {
  document.getElementById('main-app').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
}

function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  const icon = toast.querySelector('.toast-icon');
  const messageEl = toast.querySelector('.toast-message');
  
  // Set icon based on type
  const icons = {
    success: 'fas fa-check-circle',
    error: 'fas fa-exclamation-circle',
    info: 'fas fa-info-circle'
  };
  
  icon.className = `toast-icon ${icons[type]}`;
  messageEl.textContent = message;
  toast.className = `toast ${type}`;
  
  // Show toast
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // Hide toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}