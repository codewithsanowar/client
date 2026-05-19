// app/resources/page.jsx
import "./notes.css"

const sections = [
  {
    title: "📘 Download Handbooks",
    items: [
      { img: "https://cdn.thenewstack.io/media/2021/11/ab06a958-pythonlogo.png", title: "Python Handbook", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/YouTube/The%20Ultimate%20Python%20Handbook.pdf" },
      { img: "https://www.codewithharry.com/img/notes/c.webp", title: "C Handbook", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/YouTube/The%20Ultimate%20C%20Handbook.pdf" },
      { img: "https://tse4.mm.bing.net/th/id/OIP.S-sXozyvtrUrtTzemQXpFwHaEK?pid=Api&P=0&h=180", title: "HTML Handbook", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/YouTube/The%20Ultimate%20HTML%20handbook.pdf" },
      { img: "https://tse4.mm.bing.net/th/id/OIP.BF1gm09YTcQYAvdvUejrvwHaEE?pid=Api&P=0&h=180", title: "SQL Handbook", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/YouTube/MySQL%20Handbook.pdf" },
      { img: "https://tse4.mm.bing.net/th/id/OIP.gf_XcvKMkfwiQLxTVqGiaAHaDt?pid=Api&P=0&h=180", title: "MongoDB Handbook", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/YouTube/MongoDB%20Handbook.pdf" },
    ],
  },
  {
    title: "📝 Download Notes",
    items: [
      { img: "https://tse3.mm.bing.net/th/id/OIP.BibxFDe8Rt0MG-wA9gbQtgHaD8?pid=Api&P=0&h=180", title: "Python Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/Python_Complete_Notes.pdf" },
      { img: "https://tse3.mm.bing.net/th/id/OIP.ha-Y6Wxu2-4Memmv5QKyCgHaHa?pid=Api&P=0&h=180", title: "C Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/C_Complete_Notes.pdf" },
      { img: "https://tse2.mm.bing.net/th/id/OIP.1Qir_0eCwma2VsYFP4rJEwHaDG?pid=Api&P=0&h=180", title: "Android Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/Android_CompleteNotes.pdf" },
      { img: "https://tse1.mm.bing.net/th/id/OIP.WaCOgSUgMm-RNN1PhMBPWgHaEK?pid=Api&P=0&h=180", title: "Java Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/Java_Complete_Notes.pdf" },
      { img: "https://tse2.mm.bing.net/th/id/OIP.nw_pcrcshauTSNeLJsLHEAHaEK?pid=Api&P=0&h=180", title: "HTML Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/HTML_Complete_Notes.pdf" },
      { img: "https://tse3.mm.bing.net/th/id/OIP.67lOaTG7umikH5yOZfBIAwHaEK?pid=Api&P=0&h=180", title: "CSS Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/CSS_Complete_Notes.pdf" },
      { img: "https://miro.medium.com/v2/resize:fit:752/0*XN7kA2hIxCeOi6B_.png", title: "DSA Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/DSA_CompleteNotes.pdf" },
      { img: "https://tse4.mm.bing.net/th/id/OIP.BOKMsJuO_kF1JyZuGGGGdwHaEK?pid=Api&P=0&h=180", title: "JavaScript Notes", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/notes/JS_Chapterwise_Notes.pdf" },
    ],
  },
  {
    title: "📄 Download Cheatsheets",
    items: [
      { img: "https://tse4.mm.bing.net/th/id/OIP.4frF7WqRRFZDPRxyx5dBPwHaFb?pid=Api&P=0&h=180", title: "Python Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/Python%20Cheatsheet.pdf" },
      { img: "https://www.pngplay.com/wp-content/uploads/5/Alphabet-C-PNG-HD-Quality.png", title: "C CheatSheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/C%20Language%20CheatSheet.pdf" },
      { img: "https://tse4.mm.bing.net/th/id/OIP.NM9yle_ZEmgL495LC1e1GQHaDt?pid=Api&P=0&h=180", title: "C++ Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/C%2B%2B%20Cheatsheet.pdf" },
      { img: "https://tse2.mm.bing.net/th/id/OIP.ot7tWiPCYC01pV0kGmK3qQHaE8?pid=Api&P=0&h=180", title: "Java Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/Java%20Cheatsheet.pdf" },
      { img: "https://tse1.mm.bing.net/th/id/OIP.712nG2KfdR4TWeU7R6-tQwHaD4?pid=Api&P=0&h=180", title: "HTML Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/HTML%20Cheatsheet.pdf" },
      { img: "https://tse2.mm.bing.net/th/id/OIP.SXGXOPblbNeKgzghjwShPQHaEk?pid=Api&P=0&h=180", title: "CSS Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/CSS%20Cheatsheet.pdf" },
      { img: "https://tse4.mm.bing.net/th/id/OIP.QkWdXg-DPPf5PG63X8wDhwHaEK?pid=Api&P=0&h=180", title: "Flask Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/Flask%20Cheatsheet.pdf" },
      { img: "https://miro.medium.com/v2/resize:fit:509/1*ZceN2Nhvg2YvMig2qNN3Fg.jpeg", title: "JavaScript Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/JavaScript%20Cheatsheet.pdf" },
      { img: "https://tse1.mm.bing.net/th/id/OIP.jadIRHrPU79CncOkggkjXAHaEK?pid=Api&P=0&h=180", title: "PHP Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/Php%20Cheatsheet.pdf" },
      { img: "https://tse3.mm.bing.net/th/id/OIP.wI9i5jASnPw-QtForQfkEQHaEK?pid=Api&P=0&h=180", title: "MySQL Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/MySQL%20Cheatsheet.pdf" },
      { img: "https://tse4.mm.bing.net/th/id/OIP.HNrZJBsuCs3WEjwyUHfHUwHaEK?pid=Api&P=0&h=180", title: "Django Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/Django%20Cheatsheet.pdf" },
      { img: "https://tse3.mm.bing.net/th/id/OIP.iWsHU_6Lw7Ss3zTt95gQZgHaD8?pid=Api&P=0&h=180", title: "MongoDB Cheatsheet", link: "https://cwh-full-next-space.fra1.cdn.digitaloceanspaces.com/cheatsheets/MongoDb%20Cheatsheet.pdf" },
    ],
  },
];

export default function Resources() {
  return (
    <div className="resources">
      <header className="header">
        <h1>Programming Resources</h1>
        <p>Download Handbooks, Notes & Cheatsheets</p>
      </header>

      <div className="container">
        {sections.map((section, i) => (
          <section key={i}>
            <h2>{section.title}</h2>
            <div className="notes-grid">
              {section.items.map((item, idx) => (
                <div className="note-card" key={idx}>
                  <img src={item.img} alt={item.title} />
                  <h3>{item.title}</h3>
                  <a href={item.link} target="_blank">
                    <button>Download</button>
                  </a>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <footer className="footer">
        © 2026 CodeWithSanowar | All Rights Reserved
      </footer>
    </div>
  );
}

