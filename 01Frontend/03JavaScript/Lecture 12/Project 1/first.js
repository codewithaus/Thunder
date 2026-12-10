const quotes = [
  "Success is built one small step at a time.",
  "Discipline beats motivation on difficult days.",
  "Every expert was once a beginner.",
  "Progress matters more than perfection.",
  "Small actions create big results.",
  "Consistency is a superpower.",
  "Learning never goes to waste.",
  "Mistakes are proof of effort.",
  "Focus on growth, not speed.",
  "Dream big, start small.",
  "Hard work compounds over time.",
  "Stay curious and keep learning.",
  "Challenges create stronger minds.",
  "Your future is shaped today.",
  "Patience is part of success.",
  "Effort always teaches something.",
  "Confidence comes from practice.",
  "One task at a time.",
  "Keep moving even when it's slow.",
  "Success follows persistence.",
  "The best investment is in yourself.",
  "Knowledge grows when shared.",
  "Start before you feel ready.",
  "Growth begins outside comfort zones.",
  "Every day is a fresh opportunity.",
  "Action creates momentum.",
  "Great things take time.",
  "Believe in the process.",
  "Stay humble, keep improving.",
  "Learning is a lifelong journey.",
  "Your habits shape your future.",
  "Difficult roads build strong people.",
  "Progress is progress, no matter how small.",
  "Keep showing up.",
  "The journey teaches more than the destination.",
  "Success starts with self-belief.",
  "Do more of what moves you forward.",
  "Stay focused on what matters.",
  "Every problem hides a lesson.",
  "Growth requires patience and effort.",
  "Take the next step, then another.",
  "Skills are built through repetition.",
  "Be better than yesterday.",
  "Consistency creates excellence.",
  "Turn setbacks into comebacks.",
  "Learning is earning.",
  "Stay committed to your goals.",
  "Your limits are often assumptions.",
  "Make today count.",
  "Never stop improving."
];

const btn = document.querySelector('button');
const h2 = document.querySelector('h2');

btn.addEventListener('click',() => {
    
    // 0-49 index
    const index = Math.floor(Math.random()*50);
    h2.textContent = quotes[index];
});