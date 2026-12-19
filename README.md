# Shortcut Challenge

A responsive, browser-based quiz for practicing Windows laptop and common application keyboard shortcuts. Answer 20 multiple-choice questions, see immediate feedback, and review your score at the end.

**Live website:** https://sriswathikas.github.io/QUIZ_APP/

## Features

- 20 multiple-choice questions
- Immediate answer feedback, including the correct answer when a selection is wrong
- Question progress and live score
- Final score with a personalized result message
- Restart option
- Responsive desktop and mobile layout
- No frameworks, dependencies, or build step

## Project files

```text
.
|-- index.html   # Main page and quiz interface
|-- styles.css   # Responsive visual styles
|-- script.js    # Questions, scoring, and quiz behavior
|-- README.md
`-- .gitignore
```

The HTML loads `styles.css` and `script.js` using paths relative to the project root. There are no separate image, font, or other asset folders required by the app.

## Run locally

1. Open this project folder in Visual Studio Code.
2. Open **Terminal > New Terminal**. Confirm the terminal is in the folder containing `index.html`; otherwise, change to the project folder:

	```powershell
	cd d:\Waggle_Session
	```

3. Start Python's local web server:

	```powershell
	python -m http.server 8000
	```

	If `python` is not recognized on Windows, try `py -m http.server 8000`.

4. Open [http://localhost:8000](http://localhost:8000) in your browser. The server serves `index.html` from the current folder.
5. To stop the server, focus the terminal and press **Ctrl+C**.

## Publish to GitHub Pages

The repository is `https://github.com/SRISWATHIKAS/QUIZ_APP`. The site files belong at the repository root, alongside `index.html`.

### Push the project files

In the VS Code terminal, review the changes and then run:

```powershell
git status
git add .gitignore README.md index.html script.js styles.css
git commit -m "Prepare quiz app for GitHub Pages"
git push origin main
```

If Git requests authentication, sign in through the configured Git Credential Manager or GitHub authentication flow. Do not put a password or access token directly into the Git remote URL.

### Enable GitHub Pages

1. Open the repository on GitHub: https://github.com/SRISWATHIKAS/QUIZ_APP
2. Select **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Set the branch to **main** and the folder to **/(root)**, then select **Save**.
5. Wait for the Pages deployment to finish. GitHub displays the deployment status in **Settings > Pages**.

The expected project-site URL is [https://sriswathikas.github.io/QUIZ_APP/](https://sriswathikas.github.io/QUIZ_APP/). GitHub Pages can take a few minutes to publish after the first deployment or a new push.

## Play

Choose one answer per question, then select **Next question**. At the end, review the score and select **Try again** to restart.
