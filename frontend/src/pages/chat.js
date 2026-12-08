import React, { useState, useRef } from "react";
import "../App.css";

function Chat() {

  const [selectedFile, setSelectedFile] = useState(null);

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [uploadSuccess, setUploadSuccess] = useState(false);

  const fileInputRef = useRef();

  // FILE SELECT
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // FILE UPLOAD
  const uploadFile = async () => {

    if (!selectedFile) {
      alert("Select a file");
      return;
    }

    const formData = new FormData();

    formData.append("file", selectedFile);

    try {

      const response = await fetch(
        "http://localhost:5000/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      await response.json();

      setUploadSuccess(true);

      alert("File uploaded successfully ✅");

    } catch (err) {

      console.log(err);

      alert("Upload failed ❌");
    }
  };

  // ASK QUESTION
  const askQuestion = async () => {

    if (!question.trim()) return;

    try {

      const response = await fetch(
        "http://localhost:5000/query",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            question,
          }),
        }
      );

      const data = await response.json();

      setMessages([
        ...messages,
        {
          type: "user",
          text: question,
        },

        {
          type: "bot",
          text: data.answer,
        },
      ]);

      setQuestion("");

    } catch (err) {

      console.log(err);

      alert("Error getting response ❌");
    }
  };

  // CLEAR CHAT
  const clearChat = async () => {

    try {

      await fetch("http://localhost:5000/clear", {
        method: "POST",
      });

      setMessages([]);

      setSelectedFile(null);

      setQuestion("");

      setUploadSuccess(false);
      
      alert("Memory cleared ✅");
      
      fileInputRef.current.value = "";


    } catch (err) {

      console.log(err);

      alert("Clear failed ❌");
    }
  };

  return (

    <div className="app-container">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2>Upload</h2>

        <input
  type="file"
  ref={fileInputRef}
  onChange={handleFileChange}
        />

        <div className="button-group">

          <button
            className="upload-btn"
            onClick={uploadFile}
          >
            Upload File
          </button>

          <button
            className="clear-btn"
            onClick={clearChat}
          >
            Clear File
          </button>

        </div>

        {uploadSuccess && (
          <p className="success">
            File processed successfully
          </p>
        )}

      </div>

      {/* CHAT AREA */}
      <div className="chat-area">

        <h1 className="title">
          RAG Chatbot
        </h1>

        {/* CHAT BOX */}
        <div className="chat-box">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={msg.type}
            >
              {msg.text}
            </div>
          ))}

        </div>

        {/* INPUT AREA */}
        <div className="input-box">

          <input
            type="text"
            placeholder="Ask a question..."
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
          />

          <button
            className="send-btn"
            onClick={askQuestion}
          >
            ➤
          </button>

        </div>

      </div>

    </div>
  );
}

export default Chat;