import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiCode, FiLayers, FiTerminal, FiDollarSign, FiBookOpen, FiTrendingUp } from 'react-icons/fi';
import "./home.css";

const Home = () => {
  const [typewriterText, setTypewriterText] = useState('Learn ');
  const texts = ["C Programming", "Python", "C++", "DSA", "Java", "Data Science", "Web Development", "Machine Learning"];
  const textIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const directionRef = useRef('forward'); // 'forward' or 'backward'
  const timeoutRef = useRef(null);

  useEffect(() => {
    const typeOrDelete = () => {
      const currentText = texts[textIndexRef.current];
      const textLength = currentText.length;
      let newCharIndex = charIndexRef.current;

      if (directionRef.current === 'forward') {
        newCharIndex += 1;
        if (newCharIndex > textLength) {
          // Switch to delete after pause
          directionRef.current = 'backward';
          timeoutRef.current = setTimeout(() => {
            typeOrDelete();
          }, 1500); // Pause after typing
          return;
        }
      } else {
        newCharIndex -= 1;
        if (newCharIndex < 0) {
          // Next text after short pause
          textIndexRef.current = (textIndexRef.current + 1) % texts.length;
          directionRef.current = 'forward';
          charIndexRef.current = 0;
          setTypewriterText('Learn ');
          timeoutRef.current = setTimeout(() => {
            typeOrDelete();
          }, 500); // Pause after deleting
          return;
        }
      }

      charIndexRef.current = newCharIndex;
      setTypewriterText('Learn ' + currentText.slice(0, newCharIndex));
      
      // Schedule next tick
      const speed = directionRef.current === 'forward' ? 120 : 60;
      timeoutRef.current = setTimeout(typeOrDelete, speed);
    };

    typeOrDelete();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);


  const practiceCards = [
    {
      id: 1,
      title: "Web Development",
      desc: "Learn HTML, CSS, JavaScript and modern frameworks to build responsive websites and web applications.",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"
    },
    {
      id: 2,
      title: "Data Science & AI",
      desc: "Master Python, data analysis, machine learning and artificial intelligence with hands-on projects.",
      img: "saingup.jpg"
    },
    {
      id: 3,
      title: "Data Structures & Algorithms",
      desc: "Learn DSA and crack interviews at top companies like Google and Microsoft.",
      img: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=600&q=80"
    }
  ];

const offerings = [
  {
    id: 1,
    title: "Beginner-Friendly",
    desc: "Step-by-step courses designed for absolute beginners.",
    icon: <FiTerminal />
  },
  {
    id: 2,
    title: "Advanced Concepts",
    desc: "Deep dive into advanced programming and software engineering topics.",
    icon: <FiLayers />
  },
  {
    id: 3,
    title: "Real-World Projects",
    desc: "Build practical projects used in real companies and startups.",
    icon: <FiCode />
  },
  {
    id: 4,
    title: "Affordable Pricing",
    desc: "Premium quality courses available at budget-friendly prices.",
    icon: <FiDollarSign />
  },
  {
    id: 5,
    title: "Resources & Notes",
    desc: "Get templates, notes, source code, and learning materials.",
    icon: <FiBookOpen />
  },
  {
    id: 6,
    title: "Industry Insights",
    desc: "Learn modern technologies and current industry trends.",
    icon: <FiTrendingUp />
  },
  {
    id: 7,
    title: "Live Coding Sessions",
    desc: "Attend interactive live coding classes and solve problems together.",
    icon: <FiCode />
  },
  {
    id: 8,
    title: "Interview Preparation",
    desc: "Prepare for coding interviews with DSA, aptitude, and mock interviews.",
    icon: <FiLayers />
  }
];
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <div className="overlay"></div>
        </div>

        <div className="hero-content">
          <div className="badge">Learn skills and coding the right way</div>

          <h1>Welcome to CodeWithSanowar</h1>

          <h2>
            {typewriterText}<span className="cursor">|</span>
          </h2>

          <p>
            Confused about which course to take? We've got you covered! Browse courses <br />and discover the best option for you. It's free! <span>CodeWithSanowar</span> is my effort to teach<br />the basics and those coding techniques in a short time that took me years to<br />master.
          </p>


          <div className="hero-buttons">
            <Link to="/courses" className="btn-dark">Explore Courses</Link>
            <Link to="/notes" className="btn-light">Read Articles</Link>
          </div>
        </div>
      </section>

      {/* PRACTICE */}
      <section className="practice">
        <h2>Code Smarter with Real-World Practice</h2>
        <p>Learn with real-world scenarios and practical exercises.</p>

        <div className="practice-grid">
          {practiceCards.map(card => (
            <div key={card.id} className="card">
              <img src={card.img} alt={card.title} />
              <div className="card-content">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="offerings">
        <h2>Master Coding with Our Core Offerings</h2>

        <div className="offerings-grid">
          {offerings.map(item => (
            <div key={item.id} className="offer-card">
              <div className="icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="testimonials">
        <h2 className="testimonials-title">Testimonials</h2>

        <div className="testimonials-container">

          {/* CARD 1 */}
          <div className="testimonial-card">
            <span className="quote">❝</span>
            <p>
              I don't have words to thank this man, I'm really grateful to have this
              channel and website in my daily routine. If you're a mere beginner,
              then you can trust this guy and can put your time into his content.
              I can assure you that it'll be worth it.
            </p>

            <h4>Mohit Kumar</h4>
            <span className="role">Web Developer</span>
          </div>

          {/* CARD 2 */}
          <div className="testimonial-card">
            <span className="quote">❝</span>
            <p>
              For everyone who wants to level up their #Coding and #Dev skills -
              seriously, this channel is for you! Both basic and advanced stacks
              are covered, and one can learn according to their skill levels.
              And the icing on the cake is, most of the content is available for free.
            </p>

            <h4>Rakesh Shetty</h4>
            <span className="role">Web Developer</span>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Home;
