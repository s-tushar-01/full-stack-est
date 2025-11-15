import { useState } from "react";

export default function Form() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await fetch("https://your-api.com/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body })
    });
  };

  return (
    <form onSubmit={submit}>
      <input 
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}
