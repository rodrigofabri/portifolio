
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");

const zoomInBtn = document.getElementById("zoomIn");
const zoomOutBtn = document.getElementById("zoomOut");

// Só executa nas páginas que possuem galeria
if (modal && modalImg && zoomInBtn && zoomOutBtn) {

  let scale = 1;
  let isDragging = false;
  let startX, startY;
  let translateX = 0;
  let translateY = 0;

  function updateTransform() {
    modalImg.style.transform =
      `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px)) scale(${scale})`;
  }

  // ABRIR IMAGENS
  document.querySelectorAll("img:not(#modalImage)").forEach(img => {
    img.addEventListener("click", () => {

      modal.style.display = "flex";
      modalImg.src = img.src;

      scale = 1;
      translateX = 0;
      translateY = 0;

      updateTransform();
    });
  });

  // IMPEDIR ARRASTE NATIVO
  modalImg.ondragstart = () => false;

  // FECHAR MODAL
  document.querySelector(".close-modal").onclick = () => {
    modal.style.display = "none";
  };

  modal.onclick = (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  };

  // ZOOM +
  zoomInBtn.onclick = () => {
    scale += 0.2;
    updateTransform();
  };

  // ZOOM -
  zoomOutBtn.onclick = () => {
    if (scale > 0.4) {
      scale -= 0.2;
      updateTransform();
    }
  };

  // ZOOM PELO SCROLL
  modalImg.addEventListener("wheel", (e) => {
    e.preventDefault();

    if (e.deltaY < 0) {
      scale += 0.1;
    } else {
      scale -= 0.1;
    }

    if (scale < 0.4) scale = 0.4;

    updateTransform();
  }, { passive: false });

  // NOTEBOOK - ARRASTAR COM MOUSE
  modalImg.addEventListener("mousedown", (e) => {
    e.preventDefault();

    isDragging = true;

    startX = e.clientX - translateX;
    startY = e.clientY - translateY;

    modalImg.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    translateX = e.clientX - startX;
    translateY = e.clientY - startY;

    updateTransform();
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
    modalImg.style.cursor = "grab";
  });

  // CELULAR - ARRASTAR COM O DEDO
  modalImg.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;

    isDragging = true;

    startX = e.touches[0].clientX - translateX;
    startY = e.touches[0].clientY - translateY;
  }, { passive: true });

  modalImg.addEventListener("touchmove", (e) => {
    if (!isDragging || e.touches.length !== 1) return;

    e.preventDefault();

    translateX = e.touches[0].clientX - startX;
    translateY = e.touches[0].clientY - startY;

    updateTransform();
  }, { passive: false });

  modalImg.addEventListener("touchend", () => {
    isDragging = false;
  });

  modalImg.addEventListener("touchcancel", () => {
    isDragging = false;
  });

}
