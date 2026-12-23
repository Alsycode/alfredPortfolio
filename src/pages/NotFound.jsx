// src/pages/NotFound.jsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  useEffect(() => {
    const previous = document.title;
    document.title = "Page not found · Alfred Shyam";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <main className="not-found">
      <p className="not-found__code">404</p>
      <h1>This page doesn&apos;t exist.</h1>
      <p>The link may be old, or the project may have moved.</p>
      <div className="not-found__links">
        <Link to="/">Go to the homepage</Link>
        <a href="/#work">See my work</a>
        <a href="/#contact">Get in touch</a>
      </div>
    </main>
  );
};

export default NotFound;
