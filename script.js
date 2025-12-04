// Page Navigation
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(pageName + '-page');
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Visitor Counter Animation
let visitorCount = 42069;
setInterval(() => {
    visitorCount += Math.floor(Math.random() * 3);
    document.getElementById('visitorCount').textContent = visitorCount;
}, 5000);

// Image Gallery Functions
let images = [];

function addImage() {
    const urlInput = document.getElementById('imageUrl');
    const url = urlInput.value.trim();
    
    if (url) {
        const imageObj = {
            id: Date.now(),
            url: url
        };
        
        images.push(imageObj);
        urlInput.value = '';
        renderImages();
    }
}

function removeImage(id) {
    images = images.filter(img => img.id !== id);
    renderImages();
}

function renderImages() {
    const imageGrid = document.getElementById('imageGrid');
    
    if (images.length === 0) {
        imageGrid.innerHTML = '<div class="no-items">No images yet! Add some URLs above ^_^</div>';
        return;
    }
    
    imageGrid.innerHTML = '';
    
    images.forEach(img => {
        const imageItem = document.createElement('div');
        imageItem.className = 'image-item';
        
        const imgElement = document.createElement('img');
        imgElement.src = img.url;
        imgElement.alt = 'Gallery Image';
        imgElement.onerror = function() {
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999"%3EImage Error%3C/text%3E%3C/svg%3E';
        };
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '✕';
        deleteBtn.onclick = () => removeImage(img.id);
        
        imageItem.appendChild(imgElement);
        imageItem.appendChild(deleteBtn);
        imageGrid.appendChild(imageItem);
    });
}

// Add image on Enter key press
document.addEventListener('DOMContentLoaded', () => {
    const imageUrlInput = document.getElementById('imageUrl');
    if (imageUrlInput) {
        imageUrlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addImage();
            }
        });
    }
});

// Todo List Functions
let todos = [];

function addTodo() {
    const todoInput = document.getElementById('todoInput');
    const text = todoInput.value.trim();
    
    if (text) {
        const todoObj = {
            id: Date.now(),
            text: text
        };
        
        todos.push(todoObj);
        todoInput.value = '';
        renderTodos();
    }
}

function removeTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

function renderTodos() {
    const todoList = document.getElementById('todoList');
    
    if (todos.length === 0) {
        todoList.innerHTML = '<div class="no-items">No tasks yet! Add something to do! ☆</div>';
        return;
    }
    
    todoList.innerHTML = '';
    
    todos.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.className = 'todo-item';
        
        const todoText = document.createElement('span');
        todoText.className = 'todo-text';
        todoText.textContent = todo.text;
        
        const doneBtn = document.createElement('button');
        doneBtn.className = 'done-btn';
        doneBtn.textContent = '✓ Done';
        doneBtn.onclick = () => removeTodo(todo.id);
        
        todoItem.appendChild(todoText);
        todoItem.appendChild(doneBtn);
        todoList.appendChild(todoItem);
    });
}

// Add todo on Enter key press
document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todoInput');
    if (todoInput) {
        todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                addTodo();
            }
        });
    }
});

// Contact Form Validation and Submission
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function submitForm() {
    // Get form values
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    // Get error elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    // Get input elements
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    
    // Reset errors
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    nameInput.classList.remove('error');
    emailInput.classList.remove('error');
    messageInput.classList.remove('error');
    
    let hasError = false;
    
    // Validate name
    if (!name) {
        nameError.textContent = 'Name is required!';
        nameInput.classList.add('error');
        hasError = true;
    }
    
    // Validate email
    if (!email) {
        emailError.textContent = 'Email is required!';
        emailInput.classList.add('error');
        hasError = true;
    } else if (!validateEmail(email)) {
        emailError.textContent = 'Invalid email format!';
        emailInput.classList.add('error');
        hasError = true;
    }
    
    // Validate message
    if (!message) {
        messageError.textContent = 'Message is required!';
        messageInput.classList.add('error');
        hasError = true;
    }
    
    // If no errors, show success message
    if (!hasError) {
        document.getElementById('contactForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        
        // Reset form after 3 seconds
        setTimeout(() => {
            nameInput.value = '';
            emailInput.value = '';
            messageInput.value = '';
            document.getElementById('contactForm').style.display = 'block';
            document.getElementById('successMessage').style.display = 'none';
        }, 3000);
    }
}

// Clear error when user starts typing
document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');
    
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            document.getElementById('nameError').textContent = '';
            nameInput.classList.remove('error');
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            document.getElementById('emailError').textContent = '';
            emailInput.classList.remove('error');
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('input', () => {
            document.getElementById('messageError').textContent = '';
            messageInput.classList.remove('error');
        });
    }
});