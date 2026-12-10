const parent = document.getElementById('root');
const body = document.querySelector('body');

parent.addEventListener('click',(e) => {
    body.style.backgroundColor = e.target.id;
});