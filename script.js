// Typing Effect
const roles = ["Web Designer", "Frontend Developer", "Freelancer"];
let index=0, charIndex=0;
const typing=document.getElementById("typing");
function typeEffect(){
  if(charIndex<roles[index].length){
    typing.textContent+=roles[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect,100);
  } else setTimeout(eraseEffect,1500);
}
function eraseEffect(){
  if(charIndex>0){
    typing.textContent=roles[index].substring(0,charIndex-1);
    charIndex--;
    setTimeout(eraseEffect,60);
  } else { index=(index+1)%roles.length; setTimeout(typeEffect,500);}
}
typeEffect();

// Theme Colors
const colors=document.querySelectorAll(".color");
const settingsBtn=document.getElementById("settingsBtn");
const themeMenu=document.getElementById("themeMenu");
settingsBtn.addEventListener("click",()=>{themeMenu.style.display=themeMenu.style.display==="block"?"none":"block";});
colors.forEach(color=>{color.addEventListener("click",()=>{document.documentElement.style.setProperty("--main-color",color.dataset.color); themeMenu.style.display="none";});});
document.addEventListener("click",e=>{if(!themeMenu.contains(e.target)&&e.target!==settingsBtn)themeMenu.style.display="none";});

// Light/Dark Mode
const modeBtn=document.getElementById("modeBtn");
modeBtn.addEventListener("click",()=>{document.body.classList.toggle("light-mode"); modeBtn.textContent=document.body.classList.contains("light-mode")?"🌞":"🌙";});

// Navigation
const navLinks=document.querySelectorAll(".nav a");
const sections={home:document.getElementById("home"),about:document.getElementById("about"),services:document.getElementById("services"),portfolio:document.getElementById("portfolio"),contact:document.getElementById("contact")};

navLinks.forEach(link=>{
  link.addEventListener("click",e=>{
    e.preventDefault();
    navLinks.forEach(l=>l.classList.remove("active"));
    link.classList.add("active");
    const key=link.dataset.section;
    Object.keys(sections).forEach(k=>{
      if(k===key){ sections[k].classList.remove("section-hidden"); sections[k].classList.add("section-active","fade-in"); }
      else{ sections[k].classList.remove("section-active","fade-in"); sections[k].classList.add("section-hidden"); }
    });
  });
});
