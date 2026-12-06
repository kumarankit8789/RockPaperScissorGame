let modes = document.querySelector("#modes");
let rock = document.querySelector("#rock");
let paper = document.querySelector("#paper");
let scissor = document.querySelector("#scissor");
let btn = document.querySelector("#draw");
let reset = document.querySelector("#reset");
let line = document.querySelector("#line");
let game = document.querySelector("#game");
let output = document.querySelector("#outputs");
let youscore = document.querySelector("#youscore");
let comscore = document.querySelector("#comscore");
let footer = document.querySelector("#footer");
let keys = document.querySelector("#keys");
let dark = false;

let gain = "";
let com = 0;
let your = 0;
const games = ["rock","paper","scissor"];

document.addEventListener("keydown",(event)=>{
    output.innerText = "";
    if(event.key === "Enter"){
        btn.click();
    }
    else if(event.key === "Backspace"){
        reset.click();
    }
    else if(event.key === "1"){
        if(gain != ""){
            output.innerText = `You have already selected ${gain}.`;
        }
        else gain = "rock";
    }
    else if(event.key === "2"){
        if(gain != ""){
            output.innerText = `You have already selected ${gain}.`;
        }
        else gain = "paper";
    }
    else if(event.key === "3"){
        if(gain != ""){
            output.innerText = `You have already selected ${gain}.`;
        }
        else gain = "scissor";
    }
    else if((event.key != "Enter") || (event.key != "Backspace") || (event.key != "1") || (event.key != "2") || (event.key != "3")){
        gain = "";
        if(!dark){
            output.style.color = "black";
        }
        else{
            output.style.color = "white";
        }
        output.innerText = "Plese Select Valid Key!";
    }
    vaerify(gain);
    // if(gain === "rock"){
    //     // paper.style.visibility = "hidden";
    //     // scissor.style.visibility = "hidden";
    //     paper.style.display = "none";
    //     scissor.style.display = "none";
    //     game.style.justifyContent = "center";
    // }
    // else if(gain === "paper"){
    //     // rock.style.visibility = "hidden";
    //     // scissor.style.visibility = "hidden";
    //     rock.style.display = "none";
    //     scissor.style.display = "none";
    //     game.style.justifyContent = "center";
    // }
    // else if(gain === "scissor"){
    //     // rock.style.visibility = "hidden";
    //     // paper.style.visibility = "hidden";
    //     rock.style.display = "none";
    //     paper.style.display = "none";
    //     game.style.justifyContent = "center";
    // }
})

document.addEventListener("keyup",(event)=>{
    
})

btn.addEventListener("mouseenter",()=>{
    btn.style.backgroundColor = "rgb(123, 186, 29)";
    btn.style.color = "white";
})

btn.addEventListener("click",()=>{
    btn.style.backgroundColor = "rgb(123, 186, 29)";
    btn.style.color = "#00105B";
})

btn.addEventListener("mouseleave",()=>{
    btn.style.backgroundColor = "greenyellow";
    btn.style.color = "black";
})

reset.addEventListener("mouseenter",()=>{
    reset.style.backgroundColor = "red";
    reset.style.color = "white";
})

reset.addEventListener("click",()=>{
    reset.style.backgroundColor = "crimson";
    reset.style.color = "#00105B";
})

reset.addEventListener("mouseleave",()=>{
    reset.style.backgroundColor = "crimson";
    reset.style.color = "black";
})

const check = (event)=>{
    if (!event.target.classList.contains("image")) return;
    output.innerText = "";
    gain = event.target.id;
    vaerify(gain);
    // if(gain === "rock"){
    //     // paper.style.visibility = "hidden";
    //     // scissor.style.visibility = "hidden";
    //     paper.style.display = "none";
    //     scissor.style.display = "none";
    //     game.style.justifyContent = "center";
    // }
    // else if(gain === "paper"){
    //     // rock.style.visibility = "hidden";
    //     // scissor.style.visibility = "hidden";
    //     rock.style.display = "none";
    //     scissor.style.display = "none";
    //     game.style.justifyContent = "center";
    // }
    // else{
    //     // rock.style.visibility = "hidden";
    //     // paper.style.visibility = "hidden";
    //     rock.style.display = "none";
    //     paper.style.display = "none";
    //     game.style.justifyContent = "center";
    // }
}

let vaerify = (gain)=>{
    if(gain === "rock"){
        // paper.style.visibility = "hidden";
        // scissor.style.visibility = "hidden";
        paper.style.display = "none";
        scissor.style.display = "none";
        game.style.justifyContent = "center";
    }
    else if(gain === "paper"){
        // rock.style.visibility = "hidden";
        // scissor.style.visibility = "hidden";
        rock.style.display = "none";
        scissor.style.display = "none";
        game.style.justifyContent = "center";
    }
    else if(gain === "scissor"){
        // rock.style.visibility = "hidden";
        // paper.style.visibility = "hidden";
        rock.style.display = "none";
        paper.style.display = "none";
        game.style.justifyContent = "center";
    }
}

game.addEventListener("click",check)

btn.addEventListener("click",()=>{
    if (gain === "") {
        output.style.color = "skyblue";
        output.innerText = "Please Select Any Options First!";
        return;
    }
    const index = Math.floor((Math.random()*3));
    const value = games[index];
    
    if(gain === value){
        output.style.color = "blue";
        output.innerText = "Match Drawn, Try Again!";
    }
    else if(((gain === "rock") && (value === "paper"))
        || ((gain === "paper") && (value === "scissor"))
        || ((gain === "scissor") && (value === "rock"))){
            output.innerText = "Oppos, Better Luck Next Time!";
            output.style.color = "red";
            com += 1;
            comscore.innerText = com;
    }
    else if(((gain === "rock") && (value === "scissor"))
        || ((gain === "paper") && (value === "rock"))
        || ((gain === "scissor") && (value === "paper"))){
            output.innerText = `Computer choose ${value}. Hurrah, You Won!`;
            output.style.color = "green";
            your += 1;
            youscore.innerText = your;
    }
    else{
        output.style.color = "skyblue";
        output.innerText = "Plese Select Any Options First!";
    }
    // rock.style.visibility = "visible";
    // paper.style.visibility = "visible";
    // scissor.style.visibility = "visible";
    rock.style.display = "block";
    paper.style.display = "block";
    scissor.style.display = "block";
    game.style.justifyContent = "space-between";
    gain = "";

})

modes.addEventListener("click",()=>{
    if(!dark){
        dark = true;
        rock.style.border = "10px dashed white";
        paper.style.border = "10px dashed white";
        scissor.style.border = "10px dashed white";
        btn.style.color = "black";
        line.style.border = "2px dashed white";
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        modes.src = "light.png";
        footer.style.backgroundColor = "rgb(32, 32, 32)";
        footer.style.color = "rgb(51, 103, 243)";
        keys.style.color = "orange";
    }else{
        dark = false;
        rock.style.border = "10px dashed black";
        paper.style.border = "10px dashed black";
        scissor.style.border = "10px dashed black";
        btn.style.color = "black";
        line.style.border = "2px dashed black";
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        modes.src = "dark.png";
        footer.style.backgroundColor = "black";
        footer.style.color = "red";
        keys.style.color = "aqua";
    }
})

reset.addEventListener("click",()=>{
    youscore.innerText = "0";
    comscore.innerText = "0";
    your = 0;
    com = 0;
    gain = "";
    output.innerText = "";
    // rock.style.visibility = "visible";
    // paper.style.visibility = "visible";
    // scissor.style.visibility = "visible";
    rock.style.display = "block";
    paper.style.display = "block";
    scissor.style.display = "block";
    game.style.justifyContent = "space-between";
})