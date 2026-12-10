const container = document.getElementById('container');
const Result = document.getElementById('result');

const val1 = document.getElementById('boys');
const val2 = document.getElementById('girls');

const Btn = document.getElementById('submit');

Btn.addEventListener('click',()=>{


    if(!/^[A-Za-z]+$/.test(val1.value) || !/^[A-Za-z]+$/.test(val2.value)){
        window.alert("Type your name FUCKER tera toh waise bhi nhi hoga 😂");
        return;
    }else
    {
        const res1 = val1.value.length;
        const res2 = val2.value.length;

        const finalResult = ((res1*res1) * (res2*res2))%101;

        Result.textContent = `Result is: ${finalResult}%`;

        if(finalResult >= 80){
            const body = document.querySelector('body');
            
            // 1. Body par ek pyaara sa Romantic Gradient background (Pinkish-Red vibe)
            body.style.background = "linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)";
            body.style.transition = "all 0.8s ease"; // Smooth entry ke liye

            // 2. Romantic aur happy emojis
            const emoji = document.getElementById('emo');
            emoji.textContent = "💖👩‍❤️‍👨✨";
            emoji.style.fontSize = "2rem";

            // 3. Container ko ek elegant white-pinkish glass look dena
            container.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
            // Neon pink/red glow shadow
            container.style.boxShadow = "0px 10px 40px rgba(255, 26, 83, 0.5)";
            container.style.borderRadius = "20px"; // Soft corners
            container.style.transition = "all 0.5s ease";

            // 4. Input fields aur selectors ke borders ko soft pink touch dena
            const borderStyle = "2px solid #ff4d6d";
            val1.style.border = borderStyle;
            val2.style.border = borderStyle;

            const one = document.getElementById('1');
            const two = document.getElementById('2');
            if(one) one.style.border = borderStyle;
            if(two) two.style.border = borderStyle;
        
            // 5. Result box ko highlight karna
            Result.style.border = "2px dashed #ff1a53";
            Result.style.color = "#ff1a53";
            Result.style.fontWeight = "bold";
            Result.style.fontSize = "1.5rem";

            // 6. Heading text ko badalna aur sundar banana
            const h1 = document.querySelector('h1');
            h1.textContent = "Perfect Match! Made For Each Other! 💘";
            h1.style.color = "#ffffff";
            h1.style.textShadow = "2px 2px 8px rgba(0, 0, 0, 0.3)";
        }
    }

});