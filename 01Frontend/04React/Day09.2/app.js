

let count = 0;

function render(){
    
    document.getElementById('root').innerHTML = `
      <h1>This is  your Raw application</h1>
      <h1>Counter: ${count}</h1>
      <button onClick="IncCount()">Increment</button>
      <button onClick="DecCount()">Decrement</button>
    `
}

function IncCount(){
    count++;
    render();
}

function DecCount(){
    count--;
    render();
}


render();