// 1. Create the container overlay
const overlay = document.createElement('div');
overlay.style.position = 'fixed';
overlay.style.top = '0';
overlay.style.left = '0';
overlay.style.width = '100vw';
overlay.style.height = '100vh';
overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.4)'; 
overlay.style.zIndex = '999999'; 
overlay.style.display = 'flex';
overlay.style.flexDirection = 'column';
overlay.style.justifyContent = 'center';
overlay.style.alignItems = 'center';
overlay.style.pointerEvents = 'auto'; 

// 2. Create the Timer Text
let timeLeft = 5; 
const timerText = document.createElement('div');
timerText.innerText = `0:0${timeLeft}`;
timerText.style.fontSize = '90px';
timerText.style.color = '#ffffff';
timerText.style.fontFamily = 'Arial, sans-serif';
timerText.style.fontWeight = 'bold';
timerText.style.marginBottom = '20px';
timerText.style.textShadow = '2px 2px 10px rgba(0,0,0,0.5)';
overlay.appendChild(timerText);

// 3. Create the GIF Image Element
const catGif = document.createElement('img');
// We point directly to Tenor's media server URL for this exact GIF asset
catGif.src = "https://media.tenor.com/tWkZg9n1xBUAAAAi/meow-zhe.gif";
catGif.style.maxHeight = '70vh';
catGif.style.maxWidth = '80vw';
catGif.style.transition = 'all 0.5s ease-in-out';
overlay.appendChild(catGif);

// 4. Temporarily disable page scrolling
const originalOverflow = document.body.style.overflow;
document.body.style.overflow = 'hidden';

// 5. Append everything to the website body
document.body.appendChild(overlay);

// 6. The Countdown Interval
const countdown = setInterval(() => {
  timeLeft -= 1;
  timerText.innerText = `0:0${timeLeft}`;

  if (timeLeft <= 0) {
    clearInterval(countdown);
    
    // Smooth exit animation
    catGif.style.transform = 'translateY(100vh)';
    timerText.style.opacity = '0';
    timerText.style.transition = 'opacity 0.3s';
    
    setTimeout(() => {
      overlay.remove();
      document.body.style.overflow = originalOverflow; 
    }, 500);
  }
}, 1000);