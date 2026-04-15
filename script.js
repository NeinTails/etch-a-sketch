const gridContainer = document.querySelector("#container");

for (let i = 1; i < 5; i++) {
    const divRow = document.createElement("div");
    gridContainer.appendChild(divRow);
    for (let j = 1; j < 5; j++) {
        const div = document.createElement("div");
        div.classList.add("eac");
        div.textContent = "Hello";
        divRow.appendChild(div);
    }
    
}