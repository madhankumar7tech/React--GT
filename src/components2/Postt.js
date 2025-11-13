import React, { useState } from "react";
import axios from "axios";

function Post() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("https://jsonplaceholder.typicode.com/posts", {
        name: name,
      })
      .then((res) => {
        console.log("Data added successfully", res.data);
      })
      .catch((err) => {
        console.log("Error occurred:", err);
      });
  };

  return (
    <div>
      <h2>POST API Example</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Post;
 