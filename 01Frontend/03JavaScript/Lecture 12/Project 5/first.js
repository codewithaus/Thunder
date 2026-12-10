const TextArea = document.getElementById('comment');
const Textcount = document.getElementById('1');
const Wordcount = document.getElementById('2');

TextArea.addEventListener('input',()=>{
    const text = TextArea.value;
    const totalText = text.trim();
    
    const arr = totalText.split(" ");
    const filtered = arr.filter((val) => val !== "");

    Textcount.textContent = `TextCount: ${totalText.length}`;

    if(totalText === "")
        Wordcount.textContent = `WordCount: 0`;
    else
    Wordcount.textContent = `WordCount: ${filtered.length}`;
});