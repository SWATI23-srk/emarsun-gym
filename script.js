// Generate Floating Glow Particles
document.addEventListener("DOMContentLoaded", function() {
    const particleContainer = document.querySelector('.glow-particles');
    for (let i = 0; i < 20; i++) {
        let particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.top = Math.random() * 100 + "%";
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (Math.random() * 3 + 2) + "s";
        particleContainer.appendChild(particle);
    }
});

// Membership plans
// Price Toggle Functionality
document.getElementById('price-toggle').addEventListener('change', function () {
    let isYearly = this.checked;
    document.querySelectorAll('.price-value').forEach(price => {
        price.innerText = isYearly ? price.getAttribute('data-yearly') : price.getAttribute('data-monthly');
    });
});
//Fitness plan
function flipCard(card) {
    card.classList.toggle("flipped");
}

// Auto Flip Cards Every 3 Seconds
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".program-card");
    let flipState = false;

    setInterval(() => {
        flipState = !flipState;
        cards.forEach((card, index) => {
            setTimeout(() => {
                if (flipState) {
                    card.classList.add("flipped");
                } else {
                    card.classList.remove("flipped");
                }
            }, index * 500); // Delay each card for a wave effect
        });
    }, 5000); // Flip every 3 seconds
});

//BMI
function calculateBMI() {
    let height = document.getElementById("height").value / 100; // Convert cm to meters
    let weight = document.getElementById("weight").value;
    let bmiOutput = document.getElementById("bmi-output");
    let programIcon = document.getElementById("program-icon");
    let programSuggestion = document.getElementById("program-suggestion");

    if (height === 0 || weight === 0) {
        alert("Please enter valid height and weight!");
        return;
    }

    let bmi = (weight / (height * height)).toFixed(2);
    let suggestion = "";
    let iconSrc = "";

    if (bmi < 18.5) {
        suggestion = "Recommended Program: Weight Gain";
        iconSrc = "https://cdn-icons-png.flaticon.com/512/2382/2382461.png"; // Weight gain icon
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        suggestion = "Recommended Program: Physical Fitness";
        iconSrc = "https://cdn-icons-png.flaticon.com/512/3522/3522053.png"; // Fitness icon
    } else if (bmi >= 25 && bmi <= 29.9) {
        suggestion = "Recommended Program: Fat Lose";
        iconSrc = "https://cdn-icons-png.flaticon.com/512/1046/1046784.png"; // Fat loss icon
    } else {
        suggestion = "Recommended Program: Fat Lose & Strength";
        iconSrc = "https://cdn-icons-png.flaticon.com/512/1094/1094321.png"; // Strength icon
    }

    document.getElementById("bmi-result").innerText = `Your BMI is: ${bmi}`;
    programSuggestion.innerText = suggestion;
    programIcon.src = iconSrc;
    programIcon.style.display = "block"; // Show icon

    // Show with animation
    bmiOutput.classList.add("show");
}

//Icon
document.querySelectorAll('.icon').forEach(icon => {
    icon.addEventListener('mouseover', () => {
        icon.style.transform = "scale(1.1)";
    });
  
    icon.addEventListener('mouseout', () => {
        icon.style.transform = "scale(1)";
    });
  });