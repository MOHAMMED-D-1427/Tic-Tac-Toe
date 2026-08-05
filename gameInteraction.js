
let x = document.querySelector("#x");
let o = document.querySelector("#o");
let cols = document.querySelector(".columns");
let oTurn = document.querySelector(".oturn")
let xTurn = document.querySelector(".xturn")

let msgText = document.querySelector(".winer");
let oSpan = document.querySelectorAll(".owintimes");
let xSpan = document.querySelectorAll(".xwintimes");
let msgB = document.querySelector(".msgbackground");
// ______________ to know the height of the page
let docHeight = document.documentElement.scrollHeight;
msgB.style.setProperty("height", `${docHeight}px`);
// ______________

let gameOverSound = new Audio("game_over.mp3");
let startGameSound = new Audio("start_game.mp3");
let draw = new Audio("draw.mp3");

let playerTurn = 'o';
let Winer = "";
let drawCounter = 0;
let oWinTimes = 0;
let xWinTimes = 0;

let theTrilogy = null;
// -------------> O information
let oTrilogy = [["1","2","3"],["4","5","6"],["7","8","9"],
["1","5","9"],["1","4","7"],["3","6","9"],
["3","5","7"],["2","5","8"]];
let oTrilogyC = JSON.parse(JSON.stringify(oTrilogy));
let oTrilogyIndex = null;
// -------------> X information
let xTrilogy = [["1","2","3"],["4","5","6"],["7","8","9"],
["1","5","9"],["1","4","7"],["3","6","9"],
["3","5","7"],["2","5","8"]];
let xTrilogyC = JSON.parse(JSON.stringify(xTrilogy));
let xTrilogyIndex = null;

oTurn.style.opacity = 1;
xTurn.style.opacity = 0.5;
cols.addEventListener("click", (e)=>{
    if(Winer === ""){
        if(e.target.classList.contains("empty") && playerTurn==="o"){
            e.target.className = "o";
            // ------------ O style
            o.style.cssText = "display: block;position:absolute; font-size: 5rem; color:rgb(25, 135, 84)  "
            e.target.appendChild(o.cloneNode(true));
            playerTurn = "x";
            drawCounter++
            oTurn.style.opacity = 0.5;
            xTurn.style.opacity = 1;
            // ----------------- O wins
            for (ot of oTrilogy){
                if (ot.includes(e.target.id)){
                    ot.splice(ot.indexOf(e.target.id), 1);
                    if(ot.length == 0){
                        oTrilogyIndex = oTrilogy.indexOf(ot);
                        Winer = "Player O wins!";
                        gameOverSound.volume = 0.7;
                        gameOverSound.play();
                        cols.style.pointerEvents = "none"
                        break
                    }
                }
            };
        }else if(e.target.classList.contains("empty") && playerTurn==="x"){
            e.target.className = "x";
            // ------------ X style
            x.style.cssText = "position:absolute; font-size: 5rem; color:rgb(165, 30, 30) "
            e.target.appendChild(x.cloneNode(true));
            playerTurn = "o";
            drawCounter++
            oTurn.style.opacity = 1;
            xTurn.style.opacity = 0.5;
            // ----------------- X wins
            for (xt of xTrilogy){
                if (xt.includes(e.target.id)){
                    xt.splice(xt.indexOf(e.target.id), 1);
                    if(xt.length == 0){
                        xTrilogyIndex = xTrilogy.indexOf(xt);
                        Winer = "Player X wins!";
                        gameOverSound.volume = 0.7;
                        gameOverSound.play();
                        cols.style.pointerEvents = "none"
                        break
                    };
                };
            };
        };
    };
    // --------------> styling winer trilogy
    // ------------- for x
    if(xTrilogyIndex!==null){
        theTrilogy = xTrilogyC[xTrilogyIndex];
        console.log(xTrilogy,xTrilogyC,theTrilogy);

        let div1 = document.getElementById(theTrilogy[0]);
        let i1 = div1.querySelector("i");
        i1.style.cssText += "text-shadow: 0px 0px 20px rgb(0, 255, 255);"
        let div2 = document.getElementById(theTrilogy[1]);
        let i2 = div2.querySelector("i");
        i2.style.cssText += "text-shadow: 0px 0px 20px rgb(0, 255, 255);"
        let div3 = document.getElementById(theTrilogy[2]);
        let i3 = div3.querySelector("i");
        i3.style.cssText += "text-shadow: 0px 0px 20px rgb(0, 255, 255);"

        msgText.textContent = Winer;
        msgText.style.cssText = "color: rgb(165, 30, 30);"

        xWinTimes += 1;
        oSpan[0].textContent = oWinTimes;
        xSpan[0].textContent = xWinTimes;
        xSpan[1].textContent = xWinTimes;
        oSpan[1].textContent = oWinTimes;

        setTimeout(()=>{msgB.style.display = "flex"}, 1200);

    };
    // ------------- for o
    if(oTrilogyIndex!==null){
        theTrilogy = oTrilogyC[oTrilogyIndex];
    
        let div1 = document.getElementById(theTrilogy[0]);
        let i1 = div1.querySelector("i");
        i1.style.cssText += "text-shadow: 0px 0px 20px rgb(0, 255, 255);"
        let div2 = document.getElementById(theTrilogy[1]);
        let i2 = div2.querySelector("i");
        i2.style.cssText += "text-shadow: 0px 0px 20px rgb(0, 255, 255);"
        let div3 = document.getElementById(theTrilogy[2]);
        let i3 = div3.querySelector("i");
        i3.style.cssText += "text-shadow: 0px 0px 20px rgb(0, 255, 255);"

        msgText.textContent = Winer;
        msgText.style.cssText = "color: rgb(25, 135, 84);"

        oWinTimes += 1;
        oSpan[0].textContent = oWinTimes;
        xSpan[0].textContent = xWinTimes;
        oSpan[1].textContent = oWinTimes;
        xSpan[1].textContent = xWinTimes;
        
        setTimeout(()=>{msgB.style.display = "flex"}, 1200);

    };
    // --------------------- draw
    if(drawCounter===9 && Winer==""){
        Winer = 'Draw!';
        msgText.textContent = Winer;
        msgText.style.cssText = "color: rgb(105, 105, 105);"
        oSpan[0].textContent = oWinTimes;
        xSpan[0].textContent = xWinTimes;
        oSpan[1].textContent = oWinTimes;
        xSpan[1].textContent = xWinTimes;

        cols.style.pointerEvents = "none"
        
        setTimeout(()=>{msgB.style.display = "flex"}, 1200);

        draw.volume = 0.1;
        draw.play();
    };
});
// -------------------------- MSG buttons

let rematch = document.querySelector(".rematch");
let newgame = document.querySelector(".newgame");

rematch.onclick = (e)=>{
    let divs = cols.querySelectorAll("div");
    for(d of divs){
        d.className = "empty";
        i = d.querySelector("i");
        if(i){
            i.remove();
        };
    };
    setTimeout(()=>{msgB.style.display = "none";}, 850)
    oTrilogy = JSON.parse(JSON.stringify(oTrilogyC));
    xTrilogy = JSON.parse(JSON.stringify(xTrilogyC))

    Winer = "";
    drawCounter = 0;
    oTrilogyIndex = null;
    xTrilogyIndex = null;

    startGameSound.play();

    
    cols.style.pointerEvents = "initial"
};
newgame.onclick = (e)=>{
    let divs = cols.querySelectorAll("div");
    for(d of divs){
        d.className = "empty";
        i = d.querySelector("i");
        if(i){
            i.remove();
        };
    };
    oSpan[0].textContent = 0;
    xSpan[0].textContent = 0;
    oSpan[1].textContent = 0;
    xSpan[1].textContent = 0;
    oWinTimes = 0;
    xWinTimes = 0;
    setTimeout(()=>{msgB.style.display = "none";}, 850);

    oTrilogy = JSON.parse(JSON.stringify(oTrilogyC));
    xTrilogy = JSON.parse(JSON.stringify(xTrilogyC))

    Winer = "";
    drawCounter = 0;
    oTrilogyIndex = null;
    xTrilogyIndex = null;
    theTrilogy = null;

    startGameSound.play();

    cols.style.pointerEvents = "initial"
};

// ___________________________________________________
// ___________________ About _______________________

let i = document.querySelector(".about i");
let about = document.querySelector(".about");
let contactBtn = document.querySelector(".about button");
let i2 = document.querySelector(".contact i");
let contact = document.querySelector(".contact");
let contactContainer = document.querySelector(".centeringContact");
let aboutContainer = document.querySelector(".aboutContainer");

// ----------------> About functions _____________________
function showAboutF(){
    about.style.cssText = "transform-origin: center center; \
    transform: rotateX(0); transition: 0.8s";
    aboutContainer.style.cssText = " width: 100%;\
    height: 100%;\
    background: #00000057;z-index: 10;"
};
function hideAboutF(){
    about.style.cssText = "transform-origin: center \
    center; transform: rotateX(90deg); \
    transition: 0.8s";
    aboutB.classList.remove("illuminate");
    aboutContainer.style.cssText = "background: transperant;";
    setTimeout(()=>aboutContainer.style.cssText = " width: 0;\
    height: 0",1000)
};

// ----------------> Contact functions ____________________
function showContactF(){
    contact.style.cssText = "transform-origin: center center;\
    transform: rotateX(0); transition: 0.8s";
    contactContainer.style.cssText = "background: #00000066;width: 100%;\
    height: 100%; z-index: 10;"
};
function hideContactF(){
    contact.style.cssText = "transform-origin: center center;\
    transform: rotateX(90deg); transition: 0.8s";
    contactB.classList.remove("illuminate");
    contactContainer.style.cssText = "background: transperant;z-index: 10;"
    setTimeout(()=>contactContainer.style.cssText = "width: 0;\
    height: 0; z-index: -1;",1000);
    
};

// ------> Hide about ------------------------
i.addEventListener("click", hideAboutF);

// ------> Hide contact ----------------------------
i2.addEventListener("click", hideContactF);


// -----> Show about by the navbar
aboutB.addEventListener("click", ()=>{
    hideContactF();
    setTimeout(showAboutF, 800);
});

// -----> Show contact by the navbar
contactB.addEventListener("click", ()=>{
    hideAboutF();
    setTimeout(showContactF, 800);
});

// ---> Hide about and show contact
contactBtn.addEventListener("click", ()=>{
    hideAboutF();
    setTimeout(showContactF, 800);
});

// ---------> show and hide in footer
aboutFoot.addEventListener("click", ()=>{
    hideContactF();
    setTimeout(showAboutF, 800);
})

contactFoot.addEventListener("click", ()=>{
    hideAboutF();
    setTimeout(showContactF, 800);
});

// ___________________________________________________
// ___________________ Cotact me _______________________



// ----> Show the phone number of Whatsup
let whats = document.querySelector(".whats");
whats.addEventListener("click", (e)=>{
    w.style.cssText = "opacity: 0; transition: 0.8s"
    function showN(){
        w.textContent = "+212693764562";
        w.style.cssText = "opacity: 1; transition: 0.8s";
    };
    setTimeout(showN, 1000);
    whats.addEventListener("mouseleave", ()=>{
        w.style.cssText = "opacity: 0; transition: 0.8s"
        function hideN(){
            w.textContent = "Contact me on WhatsApp.";
            w.style.cssText = "opacity: 1; transition: 0.8s";
        };
        setTimeout(hideN, 1000);
    });
});
// ----> Show the phone number of Telegram
let telegram = document.querySelector(".telegram");
telegram.addEventListener("click", (e)=>{
    t.style.cssText = "opacity: 0; transition: 0.8s"
    function showN(){
        t.textContent = "+212693764562";
        t.style.cssText = "opacity: 1; transition: 0.8s";
    };
    setTimeout(showN, 1000);
    telegram.addEventListener("mouseleave", ()=>{
        t.style.cssText = "opacity: 0; transition: 0.8s"
        function hideN(){
            t.textContent = "Contact me on Telegram.";
            t.style.cssText = "opacity: 1; transition: 0.8s";
        };
        setTimeout(hideN, 1000);
    });
});


// ___________________________________________________________________
// __________________________________ Navbar Interaction

let bar = document.querySelector(".bar");
let nav = document.querySelector("nav");
let mspan = document.querySelector(".middlespan");

// ---------------- nav
let opened = false;

bar.onclick = ()=>{
    if(opened===false){
        nav.style.cssText = "transform: rotateX(0);\
        transform-origin: center top; height: fit-content;transition: 0.5s;"
        mspan.previousElementSibling.style.cssText = "\
        transform-origin: left center; \
        transform: rotate(38deg); transition: 0.6s;background-color: rgb(192, 20, 20)";
        mspan.nextElementSibling.style.cssText = "\
        transform-origin: left center; \
        transform: rotate(-38deg); transition: 0.6s;background-color: rgb(192, 20, 20)";
        mspan.style.cssText ="opacity:0;margin:3px 0";

        opened = true; 
    }else{
        nav.style.cssText = "transform: rotateX(90deg);\
        transform-origin: center top; transition: 0.5s;";
        mspan.previousElementSibling.style.cssText = "\
        transform-origin: left center; \
        transform: rotate(0); transition: 0.6s;background-color: black";
        mspan.nextElementSibling.style.cssText = "\
        transform-origin: left center; \
        transform: rotate(0); transition: 0.6s;background-color: black";
        mspan.style.cssText ="opacity:1;margin:0;transition: 1s";
        opened = false; 
    }
};

// -------------------------- Set as an active

let ps = document.querySelectorAll("header p");

ps.forEach((p)=>{
    p.addEventListener("click", ()=>{
        ps.forEach((p2)=>{
            p2.classList.remove("illuminate");
        });
        p.classList.add("illuminate");
        console.log(p)
    });
});

console.log(ps)














