# My React App

## Overview
This is a React application built with Vite. It includes a contact form with validation and masking for phone numbers, styled to match a modern design.

## Features
- **Contact Form**: A user-friendly form with validation for name, email, phone number, and message.
- **Phone Masking**: Supports phone number formats for Ukraine (+380) and France (+33).
- **Formik and Yup**: Used for form handling and validation.
- **Responsive Design**: Styled with CSS for a clean and modern look.

## Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd my-react-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage
1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:3000`.

## Technologies Used
- **React**: JavaScript library for building user interfaces.
- **Vite**: Fast build tool for modern web projects.
- **Formik**: Form management library.
- **Yup**: Validation library.
- **React-IMask**: Input masking library.

## Folder Structure
```
my-react-app/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ContactForm.css
│   │   ├── Form.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
├── package.json
├── vite.config.js
├── README.md
```

## License
This project is licensed under the MIT License.