const LiveTV = () => {
  return (
    <div style={{ padding: '1rem' }}>
      <h2>IND24 TV Live Stream</h2>
      <iframe
        width="100%"
        height="500px"
        src="https://www.youtube.com/embed/live_stream?channel=YOUR_CHANNEL_ID"
        title="Live TV"
        frameBorder="0"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default LiveTV;
