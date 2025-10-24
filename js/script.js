// Imágenes disponibles
const stereoImages = [
  { left: "img/Bot-I.jpg", right: "img/Bot-D.jpg", anaglyph: "img/Bot-Anag.jpg" },
  { left: "img/Lamp-I.jpg", right: "img/Lamp-D.jpg", anaglyph: "img/Lamp-Anag.jpg" },
  { left: "img/Mesa-I.jpg", right: "img/Mesa-D.jpg", anaglyph: "img/Mesa-Anag.jpg" },
  { left: "img/Cua-I.jpg", right: "img/Cua-D.jpg", anaglyph: "img/Cua-Anag.jpg" },
  { left: "img/Vas-I.jpg", right: "img/Vas-D.jpg", anaglyph: "img/Vas-Anag.jpg" },
  { left: "img/Mio-I.jpg", right: "img/Mio-D.jpg", anaglyph: "img/Mio-Anag.jpg" },
  { left: "img/Per1-I.jpg", right: "img/Per1-D.jpg", anaglyph: "img/Per1-Anag.jpg" },
  { left: "img/Flor-I.jpg", right: "img/Flor-D.jpg", anaglyph: "img/Flor-Anag.jpg" },
  { left: "img/Sant-I.jpg", right: "img/Sant-D.jpg", anaglyph: "img/Sant-Anag.jpg" },
  { left: "img/Per2-I.jpg", right: "img/Per2-D.jpg", anaglyph: "img/Per2-Anag.jpg" },
  { left: "img/Bal-I.jpg", right: "img/Bal-D.jpg", anaglyph: "img/Bal-Anag.jpg" },
  { left: "img/Grot-I.jpg", right: "img/Grot-D.jpg", anaglyph: "img/Grot-Anag.jpg" },
  { left: "img/Oru-I.jpg", right: "img/Oru-D.jpg", anaglyph: "img/Oru-Anag.jpg" },
  { left: "img/Perr-I.jpg", right: "img/Perr-D.jpg", anaglyph: "img/Perr-Anag.jpg" },
  { left: "img/Yoda-I.jpg", right: "img/Yoda-D.jpg", anaglyph: "img/Yoda-Anag.jpg" }
];

let mode = "side"; // side | anaglyph
const carouselContent = document.getElementById("carouselContent");

function renderCarousel() {
  carouselContent.innerHTML = "";

  stereoImages.forEach((img, i) => {
    const active = i === 0 ? "active" : "";
    let content = "";

    if (mode === "side") {
      // 🔹 Modo side-by-side
      content = `
        <div class="carousel-item ${active}">
          <div class="d-flex justify-content-center">
            <img src="${img.left}" class="img-fluid me-1" style="width:50%">
            <img src="${img.right}" class="img-fluid ms-1" style="width:50%">
          </div>
        </div>`;
    } else {
      // 🔹 Modo anaglifo con clic para ampliar
      content = `
        <div class="carousel-item ${active}">
          <img src="${img.anaglyph}" 
               class="d-block mx-auto img-fluid anaglyph-img" 
               alt="Anaglifo 3D"
               style="cursor: zoom-in;"
               data-bs-toggle="modal" 
               data-bs-target="#modalAnaglyph"
               data-img="${img.anaglyph}">
        </div>`;
    }

    carouselContent.insertAdjacentHTML("beforeend", content);
  });
}

// 🔹 Botones de modo
document.getElementById("btnSide").addEventListener("click", () => {
  mode = "side";
  renderCarousel();
});

document.getElementById("btnAnaglyph").addEventListener("click", () => {
  mode = "anaglyph";
  renderCarousel();
});

// 🔹 Detectar clic en una imagen anaglifa
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("anaglyph-img")) {
    const src = e.target.getAttribute("data-img");
    document.getElementById("modalImage").src = src;
  }
});

// 🔹 Inicializa carrusel
renderCarousel();
