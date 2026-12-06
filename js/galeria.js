
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");

const zoomInBtn = document.getElementById("zoomIn");
const zoomOutBtn = document.getElementById("zoomOut");

// Só executa nas páginas que possuem galeria
if (modal && modalImg && zoomInBtn && zoomOutBtn) {

  let scale = 1;
  let isDragging = false;
  let isPinching = false;

  let startX, startY;
  let translateX = 0;
  let translateY = 0;

  let initialDistance = 0;
  let initialScale = 1;

  function updateTransform() {
    modalImg.style.transform =
      `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px)) scale(${scale})`;
  }

  function getDistance(touch1, touch2) {
    const dx = touch2.clientX - touch1.clientX;
    const dy = touch2.clientY - touch1.clientY;

    return Math.sqrt(dx * dx + dy * dy);
  }

  function limitScale(value) {
    return Math.min(4, Math.max(0.4, value));
  }

  // ABRIR IMAGENS
  document.querySelectorAll("img:not(#modalImage)").forEach(img => {
    img.addEventListener("click", () => {

      modal.style.display = "flex";
      modalImg.src = img.src;

      scale = 1;
      translateX = 0;
      translateY = 0;

      isDragging = false;
      isPinching = false;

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
    scale = limitScale(scale + 0.2);
    updateTransform();
  };

  // ZOOM -
  zoomOutBtn.onclick = () => {
    scale = limitScale(scale - 0.2);
    updateTransform();
  };

  // ZOOM PELO SCROLL
  modalImg.addEventListener("wheel", (e) => {
    e.preventDefault();

    if (e.deltaY < 0) {
      scale += 0.1;
    } else {
      scale -= 0.1;
    }

    scale = limitScale(scale);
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

  // CELULAR - TOQUE, ARRASTE E PINÇA
  modalImg.addEventListener("touchstart", (e) => {

    // DOIS DEDOS - INICIAR PINÇA
    if (e.touches.length === 2) {

      isDragging = false;
      isPinching = true;

      initialDistance = getDistance(
        e.touches[0],
        e.touches[1]
      );

      initialScale = scale;

      return;
    }

    // UM DEDO - INICIAR ARRASTE
    if (e.touches.length === 1 && !isPinching) {

      isDragging = true;

      startX = e.touches[0].clientX - translateX;
      startY = e.touches[0].clientY - translateY;
    }

  }, { passive: false });


  modalImg.addEventListener("touchmove", (e) => {

    // PINÇA COM DOIS DEDOS
    if (e.touches.length === 2 && isPinching) {

      e.preventDefault();

      const currentDistance = getDistance(
        e.touches[0],
        e.touches[1]
      );

      scale = limitScale(
        initialScale * (currentDistance / initialDistance)
      );

      updateTransform();

      return;
    }

    // ARRASTE COM UM DEDO
    if (e.touches.length === 1 && isDragging && !isPinching) {

      e.preventDefault();

      translateX = e.touches[0].clientX - startX;
      translateY = e.touches[0].clientY - startY;

      updateTransform();
    }

  }, { passive: false });


  modalImg.addEventListener("touchend", (e) => {

    // TERMINOU A PINÇA
    if (e.touches.length < 2) {
      isPinching = false;
    }

    // SE SOBROU UM DEDO, CONTINUA PERMITINDO ARRASTAR
    if (e.touches.length === 1) {

      isDragging = true;

      startX = e.touches[0].clientX - translateX;
      startY = e.touches[0].clientY - translateY;

    } else {
      isDragging = false;
    }

  });

  modalImg.addEventListener("touchcancel", () => {
    isDragging = false;
    isPinching = false;
  });

}
