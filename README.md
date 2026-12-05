# Password Generator

JavaScript Learning Journey — Week 3, Day 21

## Project Overview

A responsive Password Generator built with HTML, CSS and vanilla JavaScript. The application allows users to generate random passwords by selecting their preferred password length and character types.

## Features

- Adjustable password length from 4 to 32 characters
- Interactive range slider
- Uppercase letters (A–Z)
- Lowercase letters (a–z)
- Numbers (0–9)
- Special characters
- Character selection validation
- Random password generation
- Copy password to clipboard
- Copy confirmation and error messages
- Responsive design

## JavaScript Concepts Practised

- Variables (`let` and `const`)
- Conditional statements
- Logical operators
- String manipulation
- String concatenation
- String indexing
- `do...while` loop
- `Math.random()`
- `Math.floor()`
- Type conversion with `Number()`
- DOM manipulation
- Event listeners
- Checkbox states (`.checked`)
- Clipboard API
- Basic Promise handling with `.then()`

## How It Works

1. Select the desired password length using the range slider.
2. Choose the character types to include.
3. Click **Generate Password**.
4. The application combines the selected character sets.
5. A `do...while` loop selects random characters until the required password length is reached.
6. Click **Copy** to copy the generated password to the clipboard.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

- `index.html` — application structure
- `style.css` — styling and responsive design
- `script.js` — application logic
- `README.md` — project documentation

## Learning Objectives

The main objective of this project was to understand how the `do...while` loop works, generate random values, manage multiple user settings and interact with the Clipboard API.

This project also reinforces previously learned JavaScript fundamentals through practical application.

## Future Improvements

- Create a reusable reset function
- Combine checkbox event listeners
- Add password strength indicators
- Improve clipboard error handling
- Implement cryptographically secure password generation

## Security Notice

This project was created for educational purposes. It uses `Math.random()`, which is not suitable for generating cryptographically secure passwords.

## Author

GitHub: [aledjan1](https://github.com/aledjan1)

## Live Demo 

https://aledjan1.github.io/Password-Generator/

---

Part of my JavaScript Learning Journey — building practical projects and improving my programming and problem-solving skills.
