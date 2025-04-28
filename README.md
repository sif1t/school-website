# School Website

This project is a web application for a Bengali medium school, catering to students from class six to class ten. The website is built using React.js and styled with Tailwind CSS, providing a modern and responsive user interface.

## Project Structure

```
school-website
├── public
│   └── index.html          # Main HTML file serving as the entry point
├── src
│   ├── components          # Contains reusable components
│   │   ├── Header.jsx      # Navigation bar and school logo
│   │   ├── Footer.jsx      # Copyright information and social media links
│   │   └── ClassInfo.jsx   # Information about classes offered
│   ├── pages               # Contains different pages of the website
│   │   ├── HomePage.jsx    # Landing page showcasing school highlights
│   │   ├── AboutPage.jsx   # Information about the school's history, mission, and vision
│   │   ├── AcademicsPage.jsx # Details of academic programs and curriculum
│   │   └── ContactPage.jsx  # Contact form and school contact information
│   ├── App.jsx             # Main application component with routing
│   ├── index.css           # Global CSS styles and Tailwind CSS imports
│   └── index.jsx           # Entry point for the React application
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── package.json            # npm configuration file
└── README.md               # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd school-website
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Features

- Responsive design using Tailwind CSS
- Navigation bar with school logo
- Information about classes and academic programs
- Contact form for inquiries
- Detailed pages for home, about, academics, and contact

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.