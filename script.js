container = document.createElement("div");
container.classList.add("container");
document.body.appendChild(container);

gridContainer = document.createElement("div");
gridContainer.classList.add("grid-container");

for (let i = 0; i < 16; i++) {
    gridRow = document.createElement("div");
    gridRow.classList.add("grid-row");
    for (let j = 0; j < 16; j++) {
        box = document.createElement("div");
        box.classList.add("box");
        gridRow.appendChild(box);
    }
    gridContainer.appendChild(gridRow);
}

container.appendChild(gridContainer);