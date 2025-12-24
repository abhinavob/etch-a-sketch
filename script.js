const container = document.createElement("div");
container.classList.add("container");
document.body.appendChild(container);

const gridContainer = document.createElement("div");
gridContainer.classList.add("grid-container");

for (let i = 0; i < 16; i++) {
    const gridRow = document.createElement("div");
    gridRow.classList.add("grid-row");
    for (let j = 0; j < 16; j++) {
        const box = document.createElement("div");
        box.classList.add("box");
        box.addEventListener("mouseenter", () => box.style.backgroundColor = "black");
        gridRow.appendChild(box);
    }
    gridContainer.appendChild(gridRow);
}

container.appendChild(gridContainer);