const openButton = document.getElementById("openGarden");
const content = document.getElementById("gardenContent");
openButton.addEventListener("click", () => {
  content.classList.remove("hidden");
  content.querySelectorAll(".section").forEach((section, index) => {
    section.animate([{opacity:0, transform:"translateY(18px)"},{opacity:1, transform:"translateY(0)"}], {
      duration:650, delay:index*90, easing:"ease-out", fill:"both"
    });
  });
  openButton.textContent = "Your little garden is open ♡";
  openButton.disabled = true;
  document.getElementById("greeting").scrollIntoView({behavior:"smooth", block:"start"});
  sprinkleFlowers();
});
document.querySelectorAll(".note-flower").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("noteReveal").textContent = button.dataset.note;
  });
});
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.photo;
    lightbox.classList.remove("hidden");
  });
});
function closeLightbox(){ lightbox.classList.add("hidden"); lightboxImage.src=""; }
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if(event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if(event.key === "Escape") closeLightbox(); });
function sprinkleFlowers(){
  const symbols = ["✿","❀","✧","🌸","🌷"];
  for(let i=0;i<18;i++){
    const item=document.createElement("span");
    item.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    item.style.cssText=`position:fixed;z-index:20;left:${Math.random()*100}vw;top:-30px;color:#c88d95;font-size:${14+Math.random()*18}px;pointer-events:none;transition:transform ${2+Math.random()*2}s linear,opacity 3s`;
    document.body.appendChild(item);
    requestAnimationFrame(()=>{item.style.transform=`translateY(${window.innerHeight+70}px) rotate(${Math.random()*360}deg)`;item.style.opacity="0"});
    setTimeout(()=>item.remove(),4200);
  }
}
