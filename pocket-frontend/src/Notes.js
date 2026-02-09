function Notes() {
  const sampleNotes = ["Buy milk", "Read book", "Workout"];

  return (
    <div>
      <h2>Pocket Notes</h2>
      <ul>
        {sampleNotes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

export default Notes;
