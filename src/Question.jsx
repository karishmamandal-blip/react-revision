// You don't need to change this file.
// It shows one question: its number, title, task and your output.

function Question({ number, title, file, task, children }) {
  return (
    <div className="question">
      <h2>Q{number}. {title}</h2>
      <div className="file">Edit: src/questions/{file}</div>
      <p className="task">{task}</p>
      <div className="output">
        <p className="output-label">Your output:</p>
        {children}
      </div>
    </div>
  );
}

export default Question;
