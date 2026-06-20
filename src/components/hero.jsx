export const Hero = ({ title, description}) => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{description}</p>

        <div className="buttons">
          <button>Get Started</button>
          <button>View Demo</button>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://placehold.co/500x300"
          alt="dashboard"
        />
      </div>
    </section>
  );
};