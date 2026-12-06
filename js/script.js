// PAUSAR OUTROS VÍDEOS AO REPRODUZIR
const videos = document.querySelectorAll('.videos-duplos video');

videos.forEach(video => {
  video.addEventListener('play', () => {
    videos.forEach(outroVideo => {
      if (outroVideo !== video) {
        outroVideo.pause();
      }
    });
  });
});