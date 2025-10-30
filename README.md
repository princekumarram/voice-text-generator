 # 🎤 Voice Text Generator App

A simple and smart **React.js + Tailwind CSS** application that listens for a **wake phrase (“Hey App”)**, captures your **voice**, converts it into text, automatically **corrects grammar**, and displays it in a beautiful and easy-to-use interface.

---

## 🚀 Features

✅ **Wake Phrase Activation** – Say “Hey App” to activate listening mode.  
✅ **Speech-to-Text Conversion** – Converts your spoken words into text using the free **Web Speech API** (built into browsers).  
✅ **Auto Grammar Correction** – Uses **LanguageTool API** to automatically correct grammar and spelling mistakes.  
✅ **Dynamic Text Container** – Displays recognized and corrected text in stylish boxes.  
✅ **Auto-Remove Option** – Each generated text has a remove button to delete it.  
✅ **Newest First** – The latest generated text appears at the top.  
✅ **Free & Easy Setup** – No API keys or subscriptions needed.  
✅ **Clean UI** – Designed using **Tailwind CSS** for a smooth and modern look.  

---

## 🧰 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **React.js** | For building the user interface |
| **Tailwind CSS** | For fast, responsive, and clean styling |
| **Web Speech API** | To convert voice into text (free and built-in) |
| **LanguageTool API** | For automatic grammar and spelling correction |

---

## 🖼️ App Preview (Features Overview)

- 🗣️ Say **“Hey App”** → starts listening.  
- 🎙️ Speak your sentence → recognized by browser.  
- ✨ Text is **auto-corrected** and displayed beautifully.  
- 🧹 Click “✕” to remove any text.  
- 🆕 New text appears at the **top of the list**.

---

## 🧩 Folder Structure

```
voice-text-generator/
├── src/
│ ├── App.jsx
│ ├── main.jsx
│ └── ...
├── public/
│ └── index.html
├── package.json
├── tailwind.config.js
└── README.md

```


---

## ⚙️ How to Run the Project

### 1️⃣ Clone this repository
```bash
git clone https://github.com/your-username/voice-text-generator.git
cd voice-text-generator
