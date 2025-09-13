import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import News from "./News";
import Services from "./Services";
import NotFound from "./NotFound";
import Layout1 from "./Layout1"; 


function Home() {
  return (
    <>
     
     <header>
        <h2 className="logo">Everbright School</h2>
      <ul>

       
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>
        <li>
          <NavLink to="/news">News</NavLink>
        </li>
        <li>
          <NavLink to="/services">Services</NavLink>
        </li>
      </ul>
      </header>

      <Routes>
        <Route element={<Layout1 />}>
         <Route
  path="/"
  element={
    <div className="page-container">
      <div className="hero-section">
        <img src="/school.jpeg" alt="Everbright School Banner" className="hero-img" />
        <h1>Welcome to Everbright School</h1>
        <p className="tagline">"Where knowledge meets excellence."</p>
      </div>

      <div className="intro-section">
       
        <p>
          Everbright School is a place where young minds are nurtured to become 
          future leaders. With a perfect blend of academics, creativity, and 
          values, we believe education is not just about books — it is about 
          shaping character, encouraging curiosity, and inspiring lifelong 
          learning. Our dedicated teachers and vibrant community work together 
          to build confidence, discipline, and compassion in every student.
        </p>
        <img src="classroom.jpeg" alt="Students learning in classroom" className="intro-img" />
      </div>

      <div className="quotes-section">
        <h2>Inspiring Thoughts</h2>
        <blockquote>
          “Education is the most powerful weapon which you can use to change the world.”
          <span> Nelson Mandela</span>
        </blockquote>
        <blockquote>
          “The beautiful thing about learning is that no one can take it away from you.”
          <span>  B.B. King</span>
        </blockquote>
        <blockquote>
          “A good education is the foundation for a better future.”
        </blockquote>
        <img src="library.jpg" alt="School library" className="quote-img" />
      </div>
    </div>
  }
/>

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/news" element={<News />} />
          <Route path="/services" element={<Services />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default Home;
