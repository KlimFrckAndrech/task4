var currentImageIndex = 0;
var images = document.getElementsByTagName("img");
var timer = null;
images[currentImageIndex].style.display = "block";

function showImage(index) {
  images[currentImageIndex].style.display = "none";
  currentImageIndex = (index + images.length) % images.length;
  images[currentImageIndex].style.display = "block";
}

function previousImage() { showImage(currentImageIndex - 1); }
function nextImage() { showImage(currentImageIndex + 1); }

function togglePlay() {
  var button = document.getElementById("play");
  if (timer === null) {
    timer = setInterval(nextImage, 3000);
    button.textContent = "Стоп";
  } else {
    clearInterval(timer);
    timer = null;
    button.textContent = "Старт";
  }
}

document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowLeft") {
    previousImage();
  } else if (event.key === "ArrowRight") {
    nextImage();
  }
});
