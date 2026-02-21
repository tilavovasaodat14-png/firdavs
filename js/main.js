let searchInput = document.getElementById('usernameInput');
let searchBtn = document.querySelector('.search-btn');
let userCard = document.getElementById('userCard');
let notFound = document.getElementById('notFound');
let loader = document.getElementById('loader');

let renderUserData = (user) => {
    userCard.innerHTML = `
        <div class="banner"></div>
        <div class="content">
            <div class="main-info">
                <img src="${user.avatar_url}" alt="${user.login}" class="avatar-large">
                <div class="text-info">
                    <h1>${user.name || user.login}</h1>
                    <p class="username">${user.login}</p>
                </div>
            </div>
            <p class="user-bio">${user.bio || "Bio mavjud emas"}</p>
            <div class="stats-grid">
                <div class="stat-box">
                    <span class="num">${user.public_repos}</span>
                    <span class="label">Repos</span>
                </div>
                <div class="stat-box">
                    <span class="num">${user.followers}</span>
                    <span class="label">Followers</span>
                </div>
                <div class="stat-box">
                    <span class="num">${user.following}</span>
                    <span class="label">Following</span>
                </div>
            </div>
        </div>
    `;
    userCard.style.display = 'block';
};

let searchUser = () => {
    let username = searchInput.value.trim();
    if (!username) return;

    userCard.style.display = 'none';
    notFound.style.display = 'none';
    loader.style.display = 'block';

    fetch(`https://api.github.com/users/${username}`)
        .then(response => response.json())
        .then(res => {
            loader.style.display = 'none';

            if (res.status === "404" || res.message === "Not Found") {
                notFound.style.display = 'block';
                userCard.style.display = 'none';
            } else {
                renderUserData(res);
            }

            searchInput.value = "";
        })
        .catch(() => {
            loader.style.display = 'none';
            notFound.style.display = 'block';
            searchInput.value = "";
        });
};

searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    searchUser();
});