function About() {
  return (
    <>
      <div className="page-container">
        <h1>About Everbright School</h1>
        <p>
          Everbright School is more than just a place of learning — it is a
          community that inspires curiosity, creativity, and character. Since
          its foundation, our school has been committed to nurturing young minds
          and preparing them for a brighter tomorrow. We believe education is
          not only about academic excellence but also about shaping values,
          fostering discipline, and encouraging lifelong learning.
        </p>

        <p>
          With a dedicated team of teachers, modern facilities, and a student-
          centered approach, Everbright School provides a balanced environment
          where knowledge, skills, and values come together. Our mission is to
          empower every learner to explore their potential, embrace challenges,
          and contribute positively to society.
        </p>

        <div className="about-mission">
          <h2>Our Mission & Vision</h2>
          <p>
            Our mission is to create a nurturing and inclusive environment that
            empowers students to grow academically, emotionally, and socially.
            Our vision is to be a beacon of learning where every child is
            inspired to dream big and achieve greatness.
          </p>
        </div>

        <div className="about-quotes">
          <blockquote>
            “Education is not preparation for life; education is life itself.”
            <span> – John Dewey</span>
          </blockquote>
          <blockquote>
            “The roots of education are bitter, but the fruit is sweet.”
            <span> – Aristotle</span>
          </blockquote>
        </div>

        <div className="about-images">
          <img src="school.jpeg" alt="Everbright School Building" />
          <img src="classroom2.jpeg" alt="Everbright Students" />
        </div>
      </div>
    </>
  );
}

export default About;
