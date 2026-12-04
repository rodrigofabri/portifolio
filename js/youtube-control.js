
let youtubePlayers = [];

function onYouTubeIframeAPIReady() {
  const videos = document.querySelectorAll(
    'iframe[src*="youtube.com/embed/"]'
  );

  videos.forEach((video, index) => {
    video.id = "youtube-player-" + index;

    const player = new YT.Player(video, {
      events: {
        onReady: function (event) {
          youtubePlayers.push(event.target);
        },

        onStateChange: function (event) {
          if (event.data === YT.PlayerState.PLAYING) {
            youtubePlayers.forEach((otherPlayer) => {
              if (otherPlayer !== event.target) {
                otherPlayer.pauseVideo();
              }
            });
          }
        }
      }
    });
  });
}
