/* Intro sequence: centered ÉLIXIR wordmark moves into its real header position. */
(() => {
  const loader = document.querySelector(".intro-loader");
  const headerLogo = document.querySelector(".header .logo");
  if (!loader || !headerLogo) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    // Respect reduced motion, but keep the branded opening screen visible.
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.classList.add("is-leaving");
        setTimeout(() => loader.remove(), 500);
      }, 1100);
    }, { once: true });
    if (document.readyState === "complete") {
      setTimeout(() => {
        loader.classList.add("is-leaving");
        setTimeout(() => loader.remove(), 500);
      }, 1100);
    }
    return;
  }

  const finishIntro = () => {
    const brand = loader.querySelector(".loader-brand");
    const start = brand.getBoundingClientRect();
    const end = headerLogo.getBoundingClientRect();

    // Keep the real header wordmark invisible while its animated twin travels.
    headerLogo.classList.add("logo-hidden");
    const flight = document.createElement("div");
    flight.className = "logo-flight";
    flight.innerHTML = 'ÉLIXIR<span>®</span>';
    document.body.appendChild(flight);

    const targetStyle = getComputedStyle(headerLogo);
    const targetFontSize = targetStyle.fontSize || "28px";
    flight.style.left = `${start.left}px`;
    flight.style.top = `${start.top}px`;
    flight.style.fontSize = `${Math.min(start.height * 0.82, 92)}px`;
    flight.style.letterSpacing = `${Math.max(3, start.height * 0.15)}px`;

    const dx = end.left - start.left;
    const dy = end.top - start.top;
    const scaleX = end.width / start.width;
    const scaleY = end.height / start.height;

    loader.classList.add("is-leaving");
    const move = flight.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) scale(${scaleX},${scaleY})`, opacity: 1 }
    ], {
      duration: 1050,
      easing: "cubic-bezier(.72,0,.2,1)",
      fill: "forwards"
    });

    loader.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 820, delay: 180, easing: "ease", fill: "forwards" }
    );

    move.onfinish = () => {
      headerLogo.classList.remove("logo-hidden");
      flight.remove();
      loader.classList.add("is-done");
      loader.remove();
    };
  };

  // Give the wordmark a moment to register before revealing the page.
  window.addEventListener("load", () => {
    setTimeout(finishIntro, 1250);
  }, { once: true });

  // Safety fallback if the page's load event was already fired.
  if (document.readyState === "complete") setTimeout(finishIntro, 1250);
})();

document.documentElement.classList.add("js-enabled");

/* One coordinated reveal system: headings, copy, photos and product elements
   enter only when they approach the viewport. */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealSelectors = [
    ".hero-content > *",
    ".hero-index", ".hero-vertical",
    ".section-kicker",
    ".manifesto-grid > *",
    ".manifesto-photo",
    ".editorial-image", ".editorial-text",
    ".collection-heading > *",
    ".filters",
    ".perfume-stage", ".showcase-details", ".carousel-pagination", ".swipe-hint",
    ".campaign-content > *", ".campaign-caption",
    ".experience-intro > *", ".experience-item",
    ".newsletter > *",
    ".footer > *"
  ];

  const targets = [...new Set(document.querySelectorAll(revealSelectors.join(",")))];
  targets.forEach((el, index) => {
    el.classList.remove("reveal", "visible");
    el.classList.add("scroll-reveal");
    if (el.matches(".manifesto-photo, .editorial-image, .perfume-stage, .campaign-content")) {
      el.classList.add("zoom-in");
    } else if (el.matches(".editorial-image.from-left")) {
      el.classList.add("from-left");
    }
    const siblings = el.parentElement ? [...el.parentElement.children] : [];
    const siblingIndex = Math.max(0, siblings.indexOf(el));
    el.style.setProperty("--reveal-delay", `${Math.min(siblingIndex * 105, 420)}ms`);
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px -7% 0px"
  });

  targets.forEach(el => observer.observe(el));
})();
const products = {
  "01": {name:"No. 01 — Santal", category:"AMADERADO · CÁLIDO", filter:"woody", notes:"Sándalo · Cedro · Vainilla suave", price:48000, image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85", description:"Una composición cálida y envolvente. Maderas suaves, especias sutiles y un fondo cremoso que acompaña sin imponerse."},
  "02": {name:"No. 02 — Fleur", category:"FLORAL · LUMINOSO", filter:"floral", notes:"Rosa blanca · Peonía · Almizcle", price:45000, image:"https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=85", description:"Una interpretación luminosa de las notas florales: delicada, moderna y con una presencia serena."},
  "03": {name:"No. 03 — Neroli", category:"FRESCO · CÍTRICO", filter:"fresh", notes:"Neroli · Bergamota · Té verde", price:42000, image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85", description:"Una salida fresca y vibrante que evoca luz, aire limpio y tardes largas. Ideal para quienes prefieren la sutileza."},
  "04": {name:"No. 04 — Ombre", category:"AMADERADO · INTENSO", filter:"woody", notes:"Ámbar oscuro · Vetiver · Maderas", price:52000, image:"https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=85", description:"Profundo y expresivo. Un perfil de carácter con notas amaderadas y un acabado elegante de larga impresión."}
};
let cart = [];
const money = n => "$ " + n.toLocaleString("es-AR");
const cartDrawer = document.querySelector(".cart-drawer");
const cartBackdrop = document.querySelector(".cart-backdrop");
const toast = document.querySelector(".toast");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function openCart() {
  cartDrawer.classList.add("open"); cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open"); cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden","true"); document.body.style.overflow="";
}
document.querySelectorAll(".cart-trigger").forEach(b=>b.addEventListener("click",openCart));
document.querySelector(".close-cart").addEventListener("click",closeCart);
cartBackdrop.addEventListener("click",closeCart);

function addToCart(id) {
  const found = cart.find(item=>item.id===id);
  if(found) found.qty++; else cart.push({id,qty:1});
  renderCart(); notify(products[id].name + " agregado a tu bolsa");
}
function renderCart() {
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count);
  const container=document.querySelector(".cart-items");
  if(!cart.length) {container.innerHTML='<p class="empty-cart">Tu bolsa está esperando una nueva esencia.</p>';}
  else {
    container.innerHTML=cart.map(item=>{
      const p=products[item.id];
      return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity"><button data-qty="${item.id}" data-change="-1" aria-label="Restar">−</button><span>${item.qty}</span><button data-qty="${item.id}" data-change="1" aria-label="Sumar">+</button></div></div><button class="remove" data-remove="${item.id}">QUITAR</button></div>`;
    }).join("");
  }
  const total=cart.reduce((sum,item)=>sum+products[item.id].price*item.qty,0);
  document.querySelector(".cart-total").textContent=money(total);
}
/* 3D product carousel: click, arrows, pagination and touch swipe. */
const carousel = document.querySelector(".perfume-showcase");
const slides = [...document.querySelectorAll(".perfume-slide")];
const dots = [...document.querySelectorAll(".carousel-dot")];
let activeSlide = 0;
let touchStartX = 0;
function setActiveSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    slide.classList.remove("is-active","is-prev","is-next","is-far");
    const diff = (i - activeSlide + slides.length) % slides.length;
    if (diff === 0) slide.classList.add("is-active");
    else if (diff === 1) slide.classList.add("is-next");
    else if (diff === slides.length - 1) slide.classList.add("is-prev");
    else slide.classList.add("is-far");
    slide.setAttribute("aria-pressed", diff === 0 ? "true" : "false");
  });
  dots.forEach((dot,i)=>dot.classList.toggle("active",i===activeSlide));
  const id = slides[activeSlide].dataset.id;
  const p = products[id];
  carousel.querySelector(".showcase-index").textContent = `${String(activeSlide+1).padStart(2,"0")} — ${String(slides.length).padStart(2,"0")}`;
  carousel.querySelector(".showcase-category").textContent = p.category;
  carousel.querySelector(".showcase-copy h3").textContent = p.name;
  carousel.querySelector(".showcase-description").textContent = p.description;
  carousel.querySelector(".showcase-price").textContent = money(p.price);
  carousel.querySelector(".showcase-add").dataset.add = id;
}
carousel.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");
  if(add){addToCart(add.dataset.add);return;}
  const slide=e.target.closest(".perfume-slide");
  if(slide){setActiveSlide(slides.indexOf(slide));showProduct(slide.dataset.id);return;}
  if(e.target.closest(".carousel-arrow.prev")) setActiveSlide(activeSlide-1);
  if(e.target.closest(".carousel-arrow.next")) setActiveSlide(activeSlide+1);
  const dot=e.target.closest("[data-go]");
  if(dot) setActiveSlide(Number(dot.dataset.go));
});
carousel.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].screenX;},{passive:true});
carousel.addEventListener("touchend",e=>{
  const dx=e.changedTouches[0].screenX-touchStartX;
  if(Math.abs(dx)>40) setActiveSlide(activeSlide+(dx<0?1:-1));
},{passive:true});
setActiveSlide(0);
document.querySelector(".cart-items").addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]");
  const remove=e.target.closest("[data-remove]");
  if(qty){const item=cart.find(x=>x.id===qty.dataset.qty);item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);renderCart();}
  if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);renderCart();}
});
const modal=document.querySelector(".modal-backdrop");
function bottleMarkup(id) {
  return `<div class="perfume-bottle bottle-${id}"><span class="bottle-cap"></span><span class="bottle-neck"></span><span class="bottle-shoulder"></span><span class="bottle-glass"><i class="bottle-liquid"></i><i class="bottle-label"><b>ÉLIXIR</b><small>EAU DE PARFUM</small><em>${id}</em></i></span></div>`;
}
function showProduct(id){
  const p=products[id];modal.dataset.id=id;
  modal.querySelector(".modal-bottle-mount").innerHTML=bottleMarkup(id);
  modal.querySelector(".modal-number").textContent="ÉLIXIR COLLECTION / "+id;
  modal.querySelector(".modal-object-number").textContent=id;
  modal.querySelector(".modal-category").textContent=p.category;
  modal.querySelector("h2").textContent=p.name;
  modal.querySelector(".modal-description").textContent=p.description;
  modal.querySelector(".modal-notes").textContent=p.notes;
  modal.querySelector(".modal-price").textContent=money(p.price);
  modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
modal.querySelector(".modal-close").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
modal.querySelector(".modal-add").addEventListener("click",()=>{addToCart(modal.dataset.id);closeModal();});
document.querySelector(".checkout-button").addEventListener("click",()=>notify("Esta tienda es una demo conceptual: no procesa pagos."));

document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));button.classList.add("active");
  const category=button.dataset.filter;
  const matching=slides.map((slide,i)=>({slide,i})).filter(({slide})=>category==="all"||products[slide.dataset.id].filter===category);
  slides.forEach(slide=>slide.classList.toggle("filtered-out",!matching.some(x=>x.slide===slide)));
  if(matching.length) setActiveSlide(matching.some(x=>x.i===activeSlide)?activeSlide:matching[0].i);
}));
document.querySelector("#newsletterForm").addEventListener("submit",e=>{
  e.preventDefault();const email=document.querySelector("#email");
  document.querySelector(".newsletter-message").textContent="¡Gracias! "+email.value+" quedó en nuestra lista de novedades.";
  e.target.reset();
});
const menuToggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
menuToggle.addEventListener("click",()=>{
  const opened=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",opened);
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeModal();}});

renderCart();
