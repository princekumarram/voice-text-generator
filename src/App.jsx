import React, { useState, useEffect, useRef } from "react";

  function App() {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState("");
  const [texts, setTexts] = useState([]);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      console.log("Transcript:", transcript);

      if (transcript.toLowerCase().includes("hey app")) {
        setRecognizedText("Listening after wake phrase...");
      } else {
        const corrected = await autoCorrectText(transcript);
        setRecognizedText("");
        setTexts((prev) => [{ id: Date.now(), text: corrected }, ...prev]);
      }
    };

    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
  }, []);

  const handleListen = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const autoCorrectText = async (text) => {
    try {
      const res = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          text,
          language: "en-US",
        }),
      });

      const data = await res.json();
      let correctedText = text;

      data.matches.forEach((match) => {
        if (match.replacements.length > 0) {
          correctedText = correctedText.replace(
            match.context.text.substring(match.context.offset, match.context.offset + match.context.length),
            match.replacements[0].value
          );
        }
      });
      return correctedText;
    } catch {
      return text;
    }
  };

  const removeText = (id) => {
    setTexts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4">🎤 Voice Text Generator</h1>
      <p className="mb-4 text-gray-300">Say <span className="font-semibold text-blue-400">"Hey App"</span> to activate, then speak your message.</p>

      <button
        onClick={handleListen}
        className={`px-6 py-2 rounded-lg font-semibold transition ${
          isListening
            ? "bg-red-500 hover:bg-red-600"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isListening ? "Listening..." : "Start Listening"}
      </button>

      {recognizedText && (
        <div className="mt-4 bg-gray-800 rounded-xl p-4 w-full max-w-md text-center text-yellow-300">
          {recognizedText}
        </div>
      )}

      <div className="mt-6 w-full max-w-md space-y-4">
        {texts.map((item) => (
          <div
            key={item.id}
            className="bg-gray-800 p-4 rounded-xl flex justify-between items-center shadow-md"
          >
            <p className="text-gray-200 text-sm">{item.text}</p>
            <button
              onClick={() => removeText(item.id)}
              className="text-red-400 hover:text-red-600 font-bold text-sm"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

 
export default App