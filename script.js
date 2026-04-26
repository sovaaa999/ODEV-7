const lightRotateInput = document.getElementById("lightRotate");
const lampImage = document.getElementById("lampImage");
const angleValue = document.getElementById("angleValue");

if (lightRotateInput && lampImage && angleValue) {
  const imageByAngle = {
    left: "assets/PE933153.jpg",
    center: "assets/hero-lamp.png",
    right: "assets/PE822322.jpg",
  };

  const pickImageByAngle = (angle) => {
    if (angle <= -20) return imageByAngle.left;
    if (angle >= 20) return imageByAngle.right;
    return imageByAngle.center;
  };

  const updateRotation = () => {
    const angle = Number(lightRotateInput.value) || 0;
    lampImage.src = pickImageByAngle(angle);
    lampImage.style.transform = `rotate(${angle * 0.08}deg)`;
    angleValue.textContent = `${angle}deg`;
  };

  updateRotation();
  lightRotateInput.addEventListener("input", updateRotation);
}
