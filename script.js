document.querySelectorAll(".nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

document.querySelector(".nav-links").classList.remove("active");

});

});

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll("section").forEach(sec=>{

sec.style.opacity="0";
sec.style.transform="translateY(40px)";
sec.style.transition="1s";

observer.observe(sec);

});