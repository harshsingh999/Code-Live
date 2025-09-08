import React, { useEffect, useRef, useState } from "react";
import Codemirror from "codemirror";
import "codemirror/lib/codemirror.css";

// Languages
import "codemirror/mode/javascript/javascript";
import "codemirror/mode/python/python";
import "codemirror/mode/clike/clike";
import "codemirror/mode/rust/rust";
import "codemirror/mode/go/go";

// Addons
import "codemirror/addon/edit/closetag";
import "codemirror/addon/edit/closebrackets";

const Editor = () => {
  const editorRef = useRef(null);
  const [cmInstance, setCmInstance] = useState(null);
  const [language, setLanguage] = useState("javascript");

  useEffect(() => {
    const cm = Codemirror.fromTextArea(
      document.getElementById("realtimeEditor"),
      {
        mode: "javascript",
        theme: "default",
        autoCloseTags: true,
        autoCloseBrackets: true,
        lineNumbers: true,
      }
    );
    editorRef.current = cm;
    setCmInstance(cm);
  }, []);

  useEffect(() => {
    if (cmInstance) {
      const mode =
        language === "cpp" || language === "java"
          ? "text/x-c++src"
          : language === "python"
          ? "python"
          : language === "rust"
          ? "rust"
          : language === "go"
          ? "go"
          : "javascript";
      cmInstance.setOption("mode", mode);
    }
  }, [language, cmInstance]);

  return (
    <div>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{ marginBottom: "10px" }}
      >
        <option value="javascript">JavaScript</option>
        <option value="python">Python</option>
        <option value="cpp">C++</option>
        <option value="java">Java</option>
        <option value="rust">Rust</option>
        <option value="go">Go</option>
      </select>
      <textarea id="realtimeEditor"></textarea>
    </div>
  );
};

export default Editor;
