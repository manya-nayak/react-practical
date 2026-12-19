// Routing with React Router (HashRouter works on GitHub Pages)
function App6() {
  const { HashRouter, Routes, Route, Link } = ReactRouterDOM;
  return (
    <div className="demo">
      <span className="label">7. Routing</span>
      <HashRouter>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/services">Services</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>
        <Routes>
          <Route path="/" element={<h1>Welcome to Home Page</h1>} />
          <Route path="/about" element={<h1>Welcome to About Page</h1>} />
          <Route path="/services" element={<h1>Welcome to Services Page</h1>} />
          <Route path="/contact" element={<h1>Welcome to Contact Page</h1>} />
        </Routes>
      </HashRouter>
    </div>
  );
}
