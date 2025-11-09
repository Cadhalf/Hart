const form = document.getElementById('signupForm');
const messageDiv = document.getElementById('message');
const usersList = document.getElementById('usersList');

// Load and display users on page load
loadUsers();

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userData = {
        name: document.getElementById('name').value,
        username: document.getElementById('username').value,
        email: document.getElementById('email').value,
        bio: document.getElementById('bio').value,
        createdAt: new Date().toISOString()
    };

    try {
        // Try to save to backend (if running Node server)
        const response = await fetch('/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        }).catch(() => null);

        // Save to localStorage as fallback
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if username already exists
        if (users.some(u => u.username === userData.username)) {
            showMessage('Username already exists!', 'error');
            return;
        }

        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));

        showMessage(`Welcome, ${userData.name}! Account created successfully.`, 'success');
        form.reset();
        loadUsers();
    } catch (error) {
        showMessage('Error creating account. Please try again.', 'error');
    }
});

function loadUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    usersList.innerHTML = '';

    if (users.length === 0) {
        usersList.innerHTML = '<p style="color: #999;">No users yet</p>';
        return;
    }

    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Username:</strong> @${user.username}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            ${user.bio ? `<p class="bio">${user.bio}</p>` : ''}
        `;
        usersList.appendChild(userCard);
    });
}

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    setTimeout(() => {
        messageDiv.className = 'message';
    }, 4000);
}