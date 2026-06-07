import { useState, useEffect } from "react";

function NotesApp() {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [editIndex, setEditIndex] =
    useState(null);

  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  }, [notes]);

  const saveNote = () => {
    if (
      title.trim() === "" ||
      note.trim() === ""
    )
      return;

    const newNote = {
      title,
      note,
      createdAt:
        new Date().toLocaleString(),
    };

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editIndex] =
        newNote;
      setNotes(updatedNotes);
      setEditIndex(null);
    } else {
      setNotes([...notes, newNote]);
    }

    setTitle("");
    setNote("");
  };

  const deleteNote = (index) => {
    setNotes(
      notes.filter((_, i) => i !== index)
    );
  };

  const editNote = (index) => {
    setTitle(notes[index].title);
    setNote(notes[index].note);
    setEditIndex(index);
  };

  return (
    <div>
      <h2>📒 Notes App</h2>

      <input
        type="text"
        placeholder="Note Title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <textarea
        rows="4"
        placeholder="Write your note..."
        value={note}
        onChange={(e) =>
          setNote(e.target.value)
        }
      />

      <button onClick={saveNote}>
        {editIndex !== null
          ? "Update Note"
          : "Save Note"}
      </button>

      <ul>
        {notes.map((item, index) => (
          <li key={index}>
            <h3>{item.title}</h3>

            <p>{item.note}</p>

            <p>
              <strong>Created:</strong>{" "}
              {item.createdAt}
            </p>

            <button
              onClick={() =>
                editNote(index)
              }
            >
              Edit
            </button>

            <button
              onClick={() =>
                deleteNote(index)
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesApp;