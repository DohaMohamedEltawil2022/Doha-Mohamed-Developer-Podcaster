

const words = [
    "Front-End Developer",
    "Podcast Creator",
    "Web Designer",
    "Content Creator"
];

let index = 0;

const changingText = document.getElementById("changingText");

setInterval(() => {

    index++;

    if(index >= words.length){
        index = 0;
    }

    changingText.style.opacity = "0";

    setTimeout(() => {

        changingText.textContent = words[index];
        changingText.style.opacity = "1";

    },300);

},2500);




const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});




const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        navbar.style.background =
        "rgba(15,23,42,.95)";

        navbar.style.boxShadow =
        "0 10px 25px rgba(0,0,0,.25)";

    }

    else{

        navbar.style.background =
        "rgba(15,23,42,.8)";

        navbar.style.boxShadow =
        "none";

    }

});


const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});




const revealElements =
document.querySelectorAll(
".glass-card,.section-title,.skills-container,.social-links"
);

function revealOnScroll(){

    revealElements.forEach((element)=>{

        const windowHeight =
        window.innerHeight;

        const revealTop =
        element.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            element.style.opacity = "1";
            element.style.transform =
            "translateY(0)";

        }

    });

}

revealElements.forEach((element)=>{

    element.style.opacity = "0";

    element.style.transform =
    "translateY(40px)";

    element.style.transition =
    "all .8s ease";

});

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();




const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 150;

        const sectionHeight =
        section.clientHeight;

        if(window.scrollY >= sectionTop){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            .includes(current)
        ){

            link.classList.add("active");

        }

    });

});




document.querySelectorAll(
'a[href^="#"]'
).forEach(anchor=>{

    anchor.addEventListener(
    "click",
    function(e){

        e.preventDefault();

        document.querySelector(
        this.getAttribute("href")
        ).scrollIntoView({

            behavior:"smooth"

        });

    });

});