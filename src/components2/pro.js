import { useState } from "react";

//props drilling---------------------------------------------------

function CreateContext() {
  const [content, setCourse] = useState("reactjs");

  return (
    <div>
      <h1>{content} welcome to reactjs class</h1>
      <Component1 content={content} />
    </div>
  );
}

function Component1({ content }) {
  return (
    <div>
      <h1>day1</h1>
      <Component2 content={content} />
    </div>
  );
}

function Component2({ content }) {
  return (
    <div>
      <h1>day2</h1>
      <Component3 content={content} />
    </div>
  );
}

function Component3({ content }) {
  return (
    <div>
      <h1>{content} the final section</h1>
    </div>
  );
}

export default CreateContext;
