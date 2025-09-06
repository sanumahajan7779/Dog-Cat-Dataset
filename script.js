
const upload = document.getElementById("imageUpload");
const preview = document.getElementById("preview");
const classifyBtn = document.getElementById("classifyBtn");
const result = document.getElementById("result");

let uploadedImage = null;

// Preview uploaded image
upload.addEventListener("change", () => {
  const file = upload.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => {
      preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
      uploadedImage = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Fake SVM classifier (random for demo)
classifyBtn.addEventListener("click", () => {
  if (!uploadedImage) {
    result.textContent = "⚠️ Please upload an image first!";
    return;
  }

  // Simulate classification
  const labels = ["🐱 Cat", "🐶 Dog"];
  const prediction = labels[Math.floor(Math.random() * labels.length)];

  result.textContent = "Prediction: " + prediction;
});
