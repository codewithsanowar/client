import React from 'react';
import { Link } from 'react-router-dom';

import './tutorials.css';

const tutorials = [
  { id: 1, title: "HTML Tutorial", desc: "The word hypertext markup language is composed of the words \"hypertext\" and \"mar...", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", link: "https://www.w3schools.com/html/default.asp" },
  { id: 2, title: "CSS Tutorial", desc: "CSS stands for Cascading Style Sheets. It describes how HTML elements are to be ...", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", link: "https://www.w3schools.com/css/default.asp" },
  { id: 3, title: "JavaScript Tutorial", desc: "JavaScript is a lightweight, cross-platform, OOP language.", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", link: "https://www.w3schools.com/js/default.asp" },
  { id: 4, title: "Python Tutorial", desc: "Python is a high-level, interpreted, general-purpose programming language.", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", link: "https://www.w3schools.com/python/default.asp" },
  { id: 5, title: "C Tutorial", desc: "C language is considered as the mother language of all", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg", link: "https://www.w3schools.com/c/index.php" },
  { id: 6, title: "React Tutorial", desc: "React is an open-source front-end JavaScript library. This series will", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", link: "https://www.w3schools.com/react/default.asp" },
  { id: 7, title: "Java Tutorial", desc: "Java is a programming language, created in 1995. More than 3 billion", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", link: "https://www.w3schools.com/java/default.asp" },
  { id: 8, title: "C++ Tutorial", desc: "C++ is a cross-platform language that can be used to create high-", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg", link: "https://www.w3schools.com/cpp/default.asp" },
  { id: 9, title: "TypeScript Tutorial", desc: "TypeScript is a strongly typed programming language that builds on JavaScript.", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", link: "https://www.w3schools.com/typescript/index.php" },
  { id: 10, title: "Node.js Tutorial", desc: "Node.js is an event-driven I/O runtime for JavaScript.", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", link: "https://www.w3schools.com/nodejs/default.asp" },
  { id: 11, title: "SQL Tutorial", desc: "SQL is a standard language for storing, manipulating and retrieving data.", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", link: "https://www.w3schools.com/sql/default.asp" },
  { id: 12, title: "Git Tutorial", desc: "Git is a distributed version control system for tracking changes.", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", link: "https://www.w3schools.com/git/default.asp" },
  { id: 13, title: "PHP Tutorial", desc: "PHP is a popular general-purpose scripting language that is especially suited for web development.", img: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg", link: "https://www.w3schools.com/php/default.asp" }
];

const Tutorials = () => {


  return (
    <div className="tutorials-container">
      <div className="tutorials-wrapper">
        
        {/* Header */}
        <div className="tutorials-header">
          <h1>Tutorials</h1>
        </div>

        {/* Grid */}
        <div className="tutorials-grid">
          {tutorials.map(tut => (
            <div key={tut.id} className="tutorial-card">
              
              <div className="tutorial-image">
                <img src={tut.img} alt={tut.title} />
              </div>

              <h3>{tut.title}</h3>

              <p>{tut.desc}</p>

<a
                href={tut.link}
                target="_blank"
                rel="noopener noreferrer"
                className="tutorial-btn"
              >
                Start Learning!
              </a>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Tutorials;
