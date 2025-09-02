

export default function YouTubeFallback() {
  return (
    <iframe
      width="100%"
      height="100%"
      src="https://www.youtube.com/embed/QLc85beh7BA?autoplay=1&mute=1&loop=1&playlist=QLc85beh7BA"
      title="YouTube video player"
      frameBorder="0"
      allow="autoplay; encrypted-media"
      allowFullScreen
      style={{ marginTop: "15px" }}
    ></iframe>
  );
}
