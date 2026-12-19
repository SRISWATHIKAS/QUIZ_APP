# Shortcut Challenge

A lightweight, browser-based quiz about Windows laptop keyboard shortcuts. The quiz contains 20 medium-level questions and gives immediate feedback when an answer is incorrect.

## Features

- 20 multiple-choice questions about Windows and common app shortcuts
- Immediate feedback that reveals the correct answer after a wrong choice
- Progress indicator and live score
- Final score out of 20 with a personalized message
- Retry button to start a new attempt
- Responsive layout for desktop and mobile screens
- No framework, package installation, or build step required

## Technologies

- HTML5 for the page structure
- CSS3 for styling and responsive layout
- Vanilla JavaScript for questions, feedback, progress, and scoring

## Project files

```text
.
|-- index.html
|-- script.js
|-- styles.css
|-- README.md
`-- .gitignore
```

## Run the quiz

### Option 1: Open the HTML file

Open `index.html` in a modern web browser. In Visual Studio Code, you can also right-click `index.html` and choose **Open with Live Server** if you have the Live Server extension installed.

### Option 2: Start a local server

If Python is installed, open a terminal in the project folder and run:

```powershell
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000) in your browser. Stop the server with `Ctrl+C`.

## How to play

1. Select one answer for each question.
2. If the answer is incorrect, the quiz shows the correct shortcut.
3. Select **Next question** to continue.
4. After the last question, review your score and choose **Try again** for another attempt.
