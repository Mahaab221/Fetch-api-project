const fetchBtn = document.getElementById('fetchBtn');
const userList = document.getElementById('userList');

fetchBtn.addEventListener('click', () => {
    userList.innerHTML = "Loading users...";

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(users => {
            userList.innerHTML = '';
            users.forEach(user => {
                const userCard = document.createElement('div');
                userCard.classList.add('user-card');
                userCard.innerHTML = `
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Phone:</strong> ${user.phone}</p>
                    <p><strong>Website:</strong> ${user.website}</p>
                `;
                userList.appendChild(userCard);
            });
        })
        .catch(error => {
            userList.innerHTML = "Failed to fetch users.";
            console.error('Error:', error);
        });
});
