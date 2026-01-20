// ===========================
// Minimal JS (menu + simple testimonial paging)
// ===========================

const drawer = document.querySelector(".drawer");
const openBtn = document.querySelector("[data-open-drawer]");
const closeBtn = document.querySelector("[data-close-drawer]");

function openDrawer(){
  if(!drawer) return;
  drawer.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeDrawer(){
  if(!drawer) return;
  drawer.classList.remove("open");
  document.body.style.overflow = "";
}

openBtn?.addEventListener("click", openDrawer);
closeBtn?.addEventListener("click", closeDrawer);

drawer?.addEventListener("click", (e)=>{
  if(e.target === drawer) closeDrawer();
});

// --- testimonials simple “pager” (optional look-alike dots) ---
const tSections = document.querySelectorAll("[data-testimonial-page]");
const dots = document.querySelectorAll("[data-dot]");

function setPage(i){
  tSections.forEach((el, idx)=> el.style.display = idx === i ? "grid" : "none");
  dots.forEach((d, idx)=> d.classList.toggle("active", idx === i));
}

dots.forEach((d, i)=> d.addEventListener("click", ()=> setPage(i)));

if(tSections.length){
  setPage(0);
}
