window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1000);
});

const darkModeBtn = document.getElementById("darkMode");

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        darkModeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';
    }else{
        darkModeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }

});

const typing = document.getElementById("typing");

const words = [
    "Web Developer",
    "UI / UX Designer",
    "Frontend Developer",
    "Full Stack Developer",
    "Mahasiswa IT"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!deleting){

        typing.textContent =
        currentWord.substring(0,charIndex);

        charIndex++;

        if(charIndex > currentWord.length){

            deleting = true;

            setTimeout(typeEffect,1000);

            return;
        }

    }else{

        typing.textContent =
        currentWord.substring(0,charIndex);

        charIndex--;

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){
                wordIndex = 0;
            }

        }

    }

    setTimeout(typeEffect,deleting ? 60 : 120);

}

typeEffect();

const testimonial = [

{
text:"Sangat profesional dan hasil website sangat memuaskan.",
client:"- Ahmad Fauzi"
},

{
text:"Desain modern, responsif, dan mudah digunakan.",
client:"- Siti Aisyah"
},

{
text:"Pengerjaan cepat dengan kualitas yang sangat baik.",
client:"- Budi Santoso"
},

{
text:"Komunikasi sangat baik dan hasil sesuai harapan.",
client:"- Dewi Lestari"
}

];

let testiIndex = 0;

const testiText =
document.getElementById("testi");

const client =
document.getElementById("client");

function changeTestimonial(){

    testiText.style.opacity = 0;
    client.style.opacity = 0;

    setTimeout(()=>{

        testiText.innerHTML =
        '"' + testimonial[testiIndex].text + '"';

        client.innerHTML =
        testimonial[testiIndex].client;

        testiText.style.opacity = 1;
        client.style.opacity = 1;

        testiIndex++;

        if(testiIndex >= testimonial.length){
            testiIndex = 0;
        }

    },500);

}

setInterval(changeTestimonial,4000);

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display="block";

    }else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});

document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});

});

});

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop =
section.offsetTop-120;

if(scrollY >= sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#" + current){

link.classList.add("active");

}

});

});

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.style.opacity="0";
section.style.transform="translateY(80px)";
section.style.transition=".8s";

observer.observe(section);

});

const form =
document.querySelector("form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Terima kasih! Pesan Anda berhasil dikirim.");

form.reset();

});

const cards =
document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.03)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});