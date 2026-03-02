import Statistic from "./Statistics";
function Scores({ courseName, courseResults }) {
  return (
    <div className="scores">
      <h2>{courseName}</h2>
      <table>
        <thead>
          <tr>
            <th>First name</th>
            <th>Last name</th>
            <th>Score</th>
            <th>Status</th> {/* Added this header */}
          </tr>
        </thead>
        <tbody>
          {courseResults.map((result, index) => (
            <tr key={index}>
              <td>{result.firstName}</td>
              <td>{result.lastName}</td>
              {/* Add a class for styling if they fail */}
              <td className={result.score < 50 ? "warning" : ""}>
                {result.score}
              </td>
              <td>{result.score < 50 ? "Fail" : "Pass"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Statistic courseResults={courseResults} />
    </div>
  );
}

export default Scores;