function Statistic({ courseResults }) {
  const scores = courseResults.map((s) => s.score);
  const min = Math.min(...scores);
  const max = Math.max(...scores);
  const avg = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(0);

  return (
    <div className="stats-panel"> {/* Use this class for the white box */}
      <div className="stat-group">
        <p>AVERAGE</p>
        <strong>{avg}</strong>
      </div>
      <div className="stat-group">
        <p>MIN</p>
        <strong>{min}</strong>
      </div>
      <div className="stat-group">
        <p>MAX</p>
        <strong>{max}</strong>
      </div>
    </div>
  );
}
export default Statistic;