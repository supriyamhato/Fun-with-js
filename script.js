
    const body = document.body;
    const toggleModeBtn = document.getElementById("toggleModeBtn");
    const changeBgBtn = document.getElementById("changeBgBtn");
    const hoverFactBtn = document.getElementById("hoverFactBtn");
    const addBoxBtn = document.getElementById("addBoxBtn");
    const boxContainer = document.getElementById("box-container");

    const facts = [
      "Honey never spoils 🍯",
      "Bananas are berries 🍌",
      "Sharks existed before trees 🦈🌳",
      "Octopuses have three hearts 🐙",
      "A day on Venus is longer than a year on Venus 🌌"
    ];

    // Dark/Light Mode Toggle
    toggleModeBtn.addEventListener("click", () => {
      body.classList.toggle("dark");
    });

    // Change Box Colors
    changeBgBtn.addEventListener("click", () => {
      const boxes = document.querySelectorAll(".box");
      boxes.forEach(box => {
        box.style.backgroundColor = getRandomColor();
      });
    });

    // Hover Fact Alert
    hoverFactBtn.addEventListener("mouseenter", () => {
      const fact = facts[Math.floor(Math.random() * facts.length)];
      alert(fact);
    });

    // Add Random Box
    addBoxBtn.addEventListener("click", () => {
      const newBox = document.createElement("div");
      newBox.classList.add("box");
      newBox.textContent =" Hi, I am New Div";
      newBox.style.backgroundColor = getRandomColor();
      boxContainer.appendChild(newBox);
    });

    // Random color generator
    function getRandomColor() {
      const letters = "0123456789ABCDEF";
      let color = "#";
      for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
      }
      return color;
    }
  