export const Navbar = ({ logo, links }) => {
  return (
    <nav className="navbar">
      <h2>{logo}</h2>

      <ul className="nav-links">
  {links.map((link) => (
    <li key={link.name}>
      <a href={link.url}>{link.name}</a>
    </li>
  ))}
</ul>
    </nav>
  );
};
