# OTP Animation UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/otp-animation-ui/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the 17-second screen recording.

## What is visible in the video

- Heading: **OTP Animation UI**
- Dark navy/black page and orange framed demonstration area
- Centered verification card with the title **Verification**
- Supporting text: **Enter the 4-digit code sent to you**
- Four one-character OTP inputs
- Three controls: **Success**, **Fail**, and **Reset**
- A small loader and status message area
- A lower code-preview panel showing the HTML structure
- Success is shown as a green pill, failure as a red pill, and reset clears the state

## Source extraction note

The video clearly exposes the HTML structure and several exact attributes:
`input-group`, `otp-input`, `maxlength="1"`, `autofocus`, `loader`, `status-message`, `status-icon`, and `status-text`.

The full CSS and JavaScript source are not legible in the recording. The project preserves the readable HTML structure and reconstructs the styling, transitions, input behavior, and button logic to reproduce the visible interaction. It is not claimed to be a byte-for-byte extraction of hidden source.

## Run

1. Extract this ZIP.
2. Open `index.html` in Chrome, Firefox, Safari, or Edge.
3. Enter digits in the four boxes. Input advances automatically; Backspace moves back.
4. Use **Success** or **Fail** to see the animated status.
5. Use **Reset** to clear the inputs and return to the initial state.

No npm install, build step, or external dependency is required.

## Files

- `index.html` — OTP UI and visible HTML source panel
- `style.css` — responsive styling, spinner, and status animations
- `script.js` — digit handling, paste support, and status controls
- `README.md` — project notes and run instructions

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
