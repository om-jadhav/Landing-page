export const Footer = () => {
  const links = [
    { name: "GitHub", url: "https://github.com/om-jadhav" },
    { name: "LinkedIn", url: "https://linkedin.com" },
    { name: "Contact", url: "#contact" }
  ];

  return (
    <footer className="footer" id="contact">
      <div className="footer-content">
        <h3>ExpenseTracker</h3>
        <p>Track your expenses smarter and build better habits.</p>
      </div>

      <ul className="footer-links">
        {links.map((link) => (
          <li key={link.name}>
            <a href={link.url}>{link.name}</a>
          </li>
        ))}
      </ul>

      <div className="footer-bottom">
  <p>© {new Date().getFullYear()} ExpenseTracker. All rights reserved.</p>
  <p className="small-text">
    Built for learning and demonstration purposes.
  </p>
</div>
    </footer>
  );
};
