import { useEffect, useState } from "react";

// Header shared by the four React pages.
function Header() {
  return (
    <header>
      <h1>Christa Smith's Crazy Snake | ITIS3135</h1>
      <p className="tagline">
        <em>Design made simple and affordable!</em>
      </p>

      <hr />

      <nav>
        <a href="#home">Home</a>{" || "}
        <a href="#introduction">Introduction</a>{" || "}
        <a href="#contract">Contract</a>{" || "}
        <a href="#about">About</a>
      </nav>
    </header>
  );
}

// Footer shared by the four React pages.
function Footer() {
  return (
    <footer>
      <hr />

      <p>
        <a href="https://webpages.charlotte.edu/csmit721/">Charlotte.edu</a>{" || "}
        <a href="https://github.com/csmit721-netizen">GitHub</a>{" || "}
        <a href="https://csmit721-netizen.github.io/">GitHub.io</a>{" || "}
        <a href="https://www.freecodecamp.org/christasmith">freeCodeCamp</a>{" || "}
        <a href="http://codecademy.com/profiles/christasmith">Codecademy</a>{" || "}
        <a href="https://www.linkedin.com/in/christa-smith-5453ba388/">LinkedIn</a>
      </p>

      <p>
        Designed by{" "}
        <a href="https://webpages.charlotte.edu/csmit721/">
          Christa Smith's Designs
        </a>{" "}
        ©2026
      </p>

      <p>
        Certified in{" "}
        <a href="https://www.freecodecamp.org/certification/christasmith/responsive-web-design">
          Responsive Web Design
        </a>
      </p>
    </footer>
  );
}

// Home page.
function Home() {
  return (
    <main>
      <h2>ITIS 3135 Course Site</h2>

      <img className="snake-logo" src="/images/snake.jpg" alt="Snake" />

      <p>
        This is where I will keep all of the content for my ITIS 3135 course.
      </p>
    </main>
  );
}

// Introduction page.
function Introduction() {
  return (
    <main>
      <h2>Christa Smith: Introduction</h2>

      <p className="centered">
        I understand that this is a public document, and I won't put anything
        here I wouldn't want anyone to see. - CS 8/24/2026
      </p>

      <h3>Christa Smith ~ Crazy Snake</h3>

      <figure>
        <img
          src="/images/mirrorselfie.jpg"
          alt="Digi cam mirror selfie"
          className="preview-image"
        />
        <figcaption className="centered">
          <em>Digi cam mirror selfie.</em>
        </figcaption>
      </figure>

      <p>
        I am a senior computer science student with a concentration in cyber
        security while also working toward a minor in criminal justice. My
        goals include getting my Bachelor's and then working my way onto my
        Master's. I also plan to knock down a bunch of certifications this
        winter. I love going out, reading, playing guitar, and hanging out
        with friends. My favorite genre of music is rock. I love The Clash.
      </p>

      <ul>
        <li><strong>Personal Background:</strong> Born in OKC.</li>
        <li>
          <strong>Professional Background:</strong> I am currently a Probation
          Office Tech in Charlotte!
        </li>
        <li><strong>Academic Background:</strong> Associate's in Arts, 2025.</li>
        <li>
          <strong>Primary Work Computer:</strong> HP ZBook laptop, Windows 11,
          X G2i.
        </li>
        <li><strong>Primary Work Location:</strong> My house.</li>
        <li>
          <strong>Alternate Computer &amp; Location:</strong> My desktop and
          the library.
        </li>
        <li>
          <strong>Courses I'm Taking, &amp; Why:</strong>
          <ol>
            <li>
              <strong>
                ITSC 3146 - Introduction to Operating Systems &amp; Networking:
              </strong>{" "}
              Requirement. I am excited to actually learn more about
              cybersecurity.
            </li>
            <li>
              <strong>
                ITIS 3135 - Front End Web Application Development:
              </strong>{" "}
              Requirement. I am really intrigued by this class.
            </li>
            <li>
              <strong>ITSC 4214 - Usable Privacy &amp; Security:</strong>{" "}
              Requirement. I feel like this class will be really introspective.
            </li>
            <li>
              <strong>
                ITSC 3200 - Introduction to Information Security &amp; Privacy:
              </strong>{" "}
              Requirement. I am very excited about this one because it goes
              more in depth into cybersecurity, which is my main focus.
            </li>
            <li>
              <strong>CJUS 2340 - Criminological Theory:</strong>{" "}
              Another class for my minor! I am excited because I find myself
              not getting disinterested at all in these classes.
            </li>
          </ol>
        </li>
      </ul>

      <blockquote className="centered">
        <p>“Hope is the thing with feathers…”</p>
        <p><em>- Emily Dickinson</em></p>
      </blockquote>

      <p className="centered">
        <a href="https://webpages.charlotte.edu/csmit721/">CLT Web</a>{" || "}
        <a href="https://csmit721-netizen.github.io/">GitHub.io</a>{" || "}
        <a href="https://github.com/csmit721-netizen">GitHub</a>{" || "}
        <a href="https://www.freecodecamp.org/certification/christasmith/responsive-web-design">
          freeCodeCamp
        </a>
      </p>
    </main>
  );
}

// Contract page.
function Contract() {
  return (
    <main>
      <h2>ITIS 3135 Contract</h2>

      <p>
        I, Christa Smith, agree to abide by the terms of the course contract in
        my Fall 2026 ITIS 3135, Front-End Web Application Development class
        with my instructor, Professor D.I. von Briesen.
      </p>

      <p>
        I understand that all work that I do on publicly available online tools
        will be available to the world and will not put information there that
        is inappropriate for schoolwork, or that I wish to keep private. I also
        understand that it is my work that counts for attendance, not logins or
        showing up for class.
      </p>

      <p>
        As such, failure to turn in assignments may show as absences. I also
        understand that given the structure and content of this class it's
        possible to find many examples online or even view my classmates' code
        directly. I swear that I will only use these resources to learn and
        will not cut and paste code except where I have properly given credit
        and never from my classmates.
      </p>

      <p>
        Signed:<br />
        <em>Christa Smith, 09/07/2026</em>
      </p>
    </main>
  );
}

// About page.
function About() {
  return (
    <main>
      <h2>Welcome to My Personal Home Page!</h2>

      <section>
        <p>
          Hi! I'm Christa, a fourth-year Computer Science student at UNC
          Charlotte with a concentration in Cybersecurity and a minor in
          Criminal Justice. I'm looking forward to finishing my undergraduate
          degree and continuing my education with a Master's degree!
        </p>

        <p>
          This website is a little introduction to who I am, what I enjoy doing,
          and some of the things that are important to me. Feel free to look
          around!
        </p>
      </section>

      <section>
        <h3>A Little More About Me...</h3>

        <ul>
          <li>I love going out and making memories with my friends.</li>
          <li>I have a Dalmatian/Pitbull mix named Jagger.</li>
          <li>I love taking pictures of pretty skies and sunsets.</li>
          <li>
            I'm interested in technology, cybersecurity, and criminal justice.
          </li>
        </ul>
      </section>

      <section>
        <h3>Some Pics!</h3>

        <p>
          Here are a few pictures of some of my favorite people, places, and
          things.
        </p>

        {/* This div groups the photos so CSS can arrange them in a gallery. */}
        <div className="photo-gallery">
          <figure>
            <img src="/images/babysis.jpg" alt="Me and my baby sister" />
            <figcaption>My baby sister and me</figcaption>
          </figure>

          <figure>
            <img src="/images/friends.jpeg" alt="My friends and me" />
            <figcaption>Time with my friends</figcaption>
          </figure>

          <figure>
            <img src="/images/jagger.jpeg" alt="My dog Jagger" />
            <figcaption>My puppy, Jagger</figcaption>
          </figure>

          <figure>
            <img src="/images/sky.jpeg" alt="A pretty sky" />
            <figcaption>One of my favorite views</figcaption>
          </figure>
        </div>
      </section>

      <section>
        <h3>My Coursework</h3>

        <p>
          I'm currently working on projects for my ITIS 3135 Front-End Web
          Application Development course. You can check out my assignments
          and projects on my course website!
        </p>
      </section>

      <p className="centered">
        <em>Thanks for stopping by my personal page!</em>
      </p>
    </main>
  );
}

function App() {
  const [page, setPage] = useState(
    window.location.hash.replace("#", "") || "home"
  );

  // Listen for navigation changes so React displays the selected page.
  useEffect(() => {
    function handleHashChange() {
      setPage(window.location.hash.replace("#", "") || "home");
    }

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  // Update the browser title based on the selected page.
  useEffect(() => {
    const titles = {
      home: "Christa Smith's Crazy Snake | ITIS3135 | ITIS 3135 Course Site",
      introduction: "Christa Smith's Crazy Snake | ITIS3135 | Christa Smith: Introduction",
      contract: "Christa Smith's Crazy Snake | ITIS3135 | ITIS 3135 Contract",
      about: "Christa Smith's Crazy Snake | ITIS3135 | Welcome to My Personal Home Page!"
    };

    document.title = titles[page] || titles.home;
  }, [page]);

  let content;

  if (page === "introduction") {
    content = <Introduction />;
  } else if (page === "contract") {
    content = <Contract />;
  } else if (page === "about") {
    content = <About />;
  } else {
    content = <Home />;
  }

  return (
    // This div centers the website and keeps its content together.
    <div className="site">
      <Header />
      {content}
      <Footer />
    </div>
  );
}

export default App;