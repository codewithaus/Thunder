const answers = {
      q1:  "Sachin Tendulkar",
      q2:  "11",
      q3:  "West Indies",
      q4:  "50",
      q5:  "Brian Lara",
      q6:  "6",
      q7:  "MS Dhoni",
      q8:  "Leg Before Wicket",
      q9:  "Muttiah Muralitharan",
      q10: "6"
    };


const questionBlock = document.querySelectorAll('.question');
const Inputs = document.querySelectorAll('input');
const submit = document.querySelector('button');
let score = 0;

Inputs.forEach((input) =>{

  input.addEventListener('change',()=>{
    
    if(input.value === answers[input.name]){
      input.parentElement.classList.add("correct");
      score++;
    }
    else{
      input.parentElement.classList.add("wrong");
    }

    const closestParent = input.closest(".options");
    if(closestParent){
      closestParent.style.pointerEvents = "none";
      closestParent.style.opacity = "0.50"
    }

  });
});


submit.addEventListener('click',()=>{
  questionBlock.forEach((questions) => {
    const checkedRadio = questions.querySelector(`input[type="radio"]:checked`);
  
    if(!checkedRadio){
      questions.classList.add("missed");
      questions.style.pointerEvents = "none";
    }
    else{
      questions.classList.remove("missed");
    }
  });

  const Result = document.querySelector("#result");
  Result.style.display = "block";
  Result.innerText = `Quiz Submitted 🎉 and your score: ${score}`;
});


const Reset = document.querySelector('#reset');
Reset.addEventListener('click',()=>{
  window.location.reload();
});