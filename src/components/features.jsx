export const Features = () => {
  const features = [
    {
      title: "Track Expenses",
      description: "Record and manage your daily expenses."
    },
    {
      title: "Budget Planning",
      description: "Set monthly budgets and monitor spending."
    },
    {
      title: "Analytics Dashboard",
      description: "Visualize spending patterns with charts."
    }
  ];

  return (
    <section className="features" id="features">
      <h2>Features</h2>

      <div className="feature-container">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="feature-card"
          >
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
