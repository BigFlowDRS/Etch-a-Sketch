const container = document.createElement("div");

function create_screen(number){
    container.innerHTML = "";
    for(let i = 0; i < number*number; i++){
        const box = document.createElement("div");
        box.classList.add("box");
        box.style.flex = `1 1 calc(100% / ${number})`
        box.style.height = `calc(80vh / ${number})`
        box.style.opacity = 0.1;
        box.addEventListener("mouseenter", function(e){
            let currentOpacity = parseFloat(e.target.style.opacity);
            console.log(currentOpacity)
            e.target.style.backgroundColor = "blue";
            if (currentOpacity < 1) {
                e.target.style.opacity = currentOpacity + 0.1;
            }
        })
        
        container.appendChild(box);  
    }
}

create_screen(16)

container.classList.add("container");
document.body.appendChild(container)

const box = document.createElement("div");

function reset_screen(){
    const number = parseInt(prompt("enter the number of squares per side (1-100)"));
    if(number > 100) number = 100;
    if(number <= 0) number = 1;
    create_screen(number);
}

const reset_button = document.querySelector(".reset_button");
reset_button.addEventListener("click", reset_screen);