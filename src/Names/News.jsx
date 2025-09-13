function News() {
  return (
    <div className="page-container">
      <h1>Latest News & Updates</h1>
      <p>
        Stay up to date with the latest announcements, events, and achievements
        from Everbright School.
      </p>

      <section>
        <h2>Upcoming Science Fair</h2>
        <p>
          Our annual Science Fair will be held on <b>October 15th</b>. Students
          from all grades will showcase their innovative projects. Parents and
          guardians are warmly invited.
        </p>
        <img src="extrac.jpg" alt="Science fair event" />
      </section>

      <section>
        <h2>Sports Day 2025</h2>
        <p>
          The much-awaited Sports Day is scheduled for <b>November 5th</b>.
          Join us for a day of exciting competitions and cheer on our young
          athletes!
        </p>
        <img src="sport.jpg" alt="Sports day event" />
      </section>

      <section>
        <h2>Recent Achievements</h2>
        <ul>
          <li>Grade 10 students won 1st place in the Regional Math Olympiad.</li>
          <li>Our debate team qualified for the National Championship.</li>
          <li>Everbright Choir performed at the City Cultural Festival.</li>
        </ul>
      </section>
    </div>
  );
}

export default News;
