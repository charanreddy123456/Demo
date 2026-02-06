function Header() {
  return (
    <div className="header">
      <a href="/">Home</a>
      <a href="/about">About</a>

      <div className="dropdown">
        <a href="/menu">Menu</a>
        <div className="dropdown-content">
          <a href="/menu#starters">Starters</a>
          <a href="/menu#main">Main Course</a>
          <a href="/menu#desserts">Desserts</a>
          <a href="/menu#drinks">Drinks</a>
        </div>
      </div>

      <a href="/gallery">Gallery</a>
      <a href="/contact">Contact</a>
      <a href="/login">Login</a>
      <a href="/logout">Logout</a>
    </div>
  );
}
export default Header;