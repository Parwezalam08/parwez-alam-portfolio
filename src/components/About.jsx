export default function About() {
  return (
    <section id="about" className="section-block">
      <div className="section-header">
        <h2 className="section-title">
          Who I <span>Am</span>
        </h2>
      </div>

      <div className="container about-grid">
        <div className="about-text">
          <p>
            I'm Parwez Alam, a Computer Science and Engineering student focused
            on Full Stack Web Development and problem-solving.
          </p>
          <p>
            I build websites and web applications, working across frontend,
            backend and databases. I also practice Data Structures &amp;
            Algorithms in Java to strengthen my problem-solving skills.
          </p>
          <p>
            I believe in learning through practice, writing better code, and
            improving with every project I build. I'm working towards becoming a
            skilled software developer who can build useful, reliable, and
            well-structured applications.
          </p>
        </div>

        <div className="about-image-wrap">
          <img src="/extra.jpg" alt="Parwez Alam" className="about-img" />
        </div>
      </div>
    </section>
  );
}