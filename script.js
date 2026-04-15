const gridContainer = document.querySelector("#container");
const button = document.querySelector("#resize");

for (let i = 0; i < 16; i++) {
    const divRow = document.createElement("div");
    gridContainer.appendChild(divRow);
    for (let j = 0; j < 16; j++) {
        const div = document.createElement("div");
        div.classList.add("eac");
        divRow.appendChild(div);
    }
    
}

gridContainer.addEventListener("mouseover", (e) => {
    if(e.target.classList.contains("eac")) {
        e.target.style.backgroundColor = "white";
    }
})

button.addEventListener("click", () => {
    const squareNumber = prompt("How many squares?",);
    if(squareNumber <= 100) {
        gridContainer.innerHTML = "";
        for (let i = 0; i < squareNumber; i++) {
        const divRow = document.createElement("div");
        gridContainer.appendChild(divRow);
            for (let j = 0; j < squareNumber; j++) {
                const div = document.createElement("div");
                div.classList.add("eac");
                divRow.appendChild(div);
                }
        }
    } else {
        alert("Too many! 100 max!");
    }
})