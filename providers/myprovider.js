function getStreams(tmdbId, mediaType, season, episode) {
  console.log("My scraper was triggered!");

  return Promise.resolve([
    {
      name: "My Provider",
      title: "Test Stream (Big Buck Bunny 1080p)",
      url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
      quality: "1080p",
      headers: {}
    }
  ]);
}

module.exports = { getStreams };
