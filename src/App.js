function App() {
  return (
    <div style={{
      fontFamily: "Poppins, sans-serif",
      textAlign: "center",
      backgroundColor: "#f9f9f9",
      minHeight: "100vh",
      padding: "2rem"
    }}>
      <header>
        <h1>Welcome to MultiVendor Marketplace</h1>
        <p>Your One-Stop Platform for All Vendors</p>
        <button style={{
          padding: "0.8rem 1.5rem",
          border: "none",
          backgroundColor: "#0070f3",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
          marginTop: "1rem"
        }}>
          Get Started
        </button>
      </header>

      <section style={{ marginTop: "3rem" }}>
        <h2>About Our Platform</h2>
        <p>
          This is a demo landing page for our upcoming MultiVendor e-commerce platform.
          Vendors can register, manage their stores, and sell products online.
        </p>
      </section>

      <footer style={{ marginTop: "5rem", color: "#666" }}>
        <p>© 2025 MultiVendor Marketplace. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;