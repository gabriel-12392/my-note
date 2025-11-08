const input = document.getElementById("userInput");
const saveBtn = document.getElementById("saveBtn");
const savedText = document.getElementById("savedText");

// ჩატვირთვისას წინა მონაცემის ჩვენება
const saved = localStorage.getItem("myData");
if (saved) {
  savedText.textContent = saved;
}

// ღილაკის მოქმედება
saveBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text) {
    localStorage.setItem("myData", text);
    savedText.textContent = text;
    input.value = "";
  }
});
