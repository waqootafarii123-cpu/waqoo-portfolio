// Welcome Message
window.onload = () => {
    console.log("Welcome to Waqoo Portfolio");
};

// Navbar Shadow
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.boxShadow = "0 5px 20px rgba(139,92,246,.4)";
    }else{
        header.style.boxShadow = "none";
    }
});

// Typing Effect

const text = "Frontend Web Developer";
let index = 0;

function typing(){

    document.querySelector(".hero h2").textContent =
        text.slice(0,index);

    index++;

    if(index > text.length){
        index = 0;
    }

}

setInterval(typing,150);

// Button Animation

const btn = document.querySelector(".btn");

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.1)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

// Fade Animation

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".card,.project").forEach(item=>{

item.style.opacity="0";
item.style.transform="translateY(50px)";
item.style.transition="1s";

observer.observe(item);

});