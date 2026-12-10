const MINUTES_IN_HOUR = 60;

export function getReleaseYear(releaseDate) {
  return releaseDate ? releaseDate.slice(0, 4) : '—';
}

export function formatRating(voteAverage) {
  return voteAverage ? voteAverage.toFixed(1) : '—';
}

export function formatRuntime(runtimeMinutes) {
  if (!runtimeMinutes) {
    return null;
  }

  const hours = Math.floor(runtimeMinutes / MINUTES_IN_HOUR);
  const minutes = runtimeMinutes % MINUTES_IN_HOUR;

  return hours > 0 ? `${hours} год ${minutes} хв` : `${minutes} хв`;
}

export function pickTrailerKey(videos) {
  const youtubeVideos = videos.filter((video) => video.site === 'YouTube');
  const trailer =
    youtubeVideos.find((video) => video.type === 'Trailer') ?? youtubeVideos[0];

  return trailer ? trailer.key : null;
}
