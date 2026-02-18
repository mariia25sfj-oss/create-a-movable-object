// Select the element
const box = document.getElementById("box");

// Current position
let x = 100;
let y = 100;

// Movement speed
const speed = 20;


// -------- Arrow key movement --------
document.addEventListener("keydown", (event) => {

  // Move up
  if (event.key === "ArrowUp") y -= speed;

  // Move down
  if (event.key === "ArrowDown") y += speed;

  // Move left
  if (event.key === "ArrowLeft") x -= speed;

  // Move right
  if (event.key === "ArrowRight") x += speed;

  keepInside();
  updatePosition();
});


// -------- Click to move --------
document.addEventListener("click", (event) => {

  // Center box to mouse click
  x = event.clientX - box.offsetWidth / 2;
  y = event.clientY - box.offsetHeight / 2;

  keepInside();
  updatePosition();
});


// -------- Update CSS position --------
function updatePosition() {
  box.style.left = x + "px";
  box.style.top = y + "px";
}


// -------- Keep inside screen --------
function keepInside() {
  const maxX = window.innerWidth - box.offsetWidth;
  const maxY = window.innerHeight - box.offsetHeight;

  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;
}