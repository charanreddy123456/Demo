function HeroSection() {
  return (
    <div className="section">
      <h1>Spice Garden Restaurant</h1>
      <p style={{ textAlign: "center" }}>Authentic Taste & Quality Food</p>

      <div className="gallery-box">
        <img src="images\Home.webp" alt="Hero" />
      </div>

      <div >
        <button>Order Now</button>
        <button>Book Table</button>
      </div>
    </div>
  );
}
export default HeroSection;