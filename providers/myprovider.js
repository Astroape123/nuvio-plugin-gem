function getStreams(tmdbId, mediaType, season, episode) {
  return new Promise(function(resolve) {
    var testUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
    resolve([
      {
        name: "My Provider",
        title: "Test Stream (Big Buck Bunny 1080p)",
        url: testUrl,
        quality: "1080p"
      }
    ]);
  });
}

module.exports = { getStreams };
