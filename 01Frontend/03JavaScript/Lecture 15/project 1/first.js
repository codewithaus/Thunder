const inputField = document.querySelector('#profile-count');
const search = document.querySelector('#search-btn');
const rootContainer = document.querySelector('#root');

search.addEventListener('click', async() =>{

    const count = inputField.value;
    if(!count || count < 1) return;

    const response = await fetch(`https://api.github.com/users?per_page=${count}`);
    const data = await response.json();

    rootContainer.innerHTML = '';

    for(const user of data){

        const cardHTML = `
            <div class="profile-card">
               <img src = "${user.avatar_url}" alt="Avatar" class="profile-avatar">
               <h3 class="profile-name"> ${user.login}</h3>
               <a href="${user.html_url}" target="_blank" class="profile-username">@${user.login}</a>
               <a href="${user.html_url}" target="_blank" class="view-btn">View Profile</a>
            </div>
        `;

        rootContainer.insertAdjacentHTML('beforeend', cardHTML);
    }

});