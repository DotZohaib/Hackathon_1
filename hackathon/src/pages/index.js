import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";

export default function Home() {
  return (
    <Layout
      title="Quantum Computing Fundamentals Textbook"
      description="Complete quantum computing curriculum covering fundamentals, quantum algorithms, quantum hardware, and quantum programming."
    >
      {/* HERO SECTION */}
      <header
        style={{
          padding: "100px 20px",
          textAlign: "center",
          background: "linear-gradient(135deg, #1a0033 0%, #6600cc 50%, #00d4ff 100%)",
          color: "white",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at 20% 50%, rgba(0, 212, 255, 0.2), transparent 50%), radial-gradient(circle at 80% 50%, rgba(153, 51, 255, 0.2), transparent 50%)",
          animation: "quantumPulse 4s ease-in-out infinite",
        }}></div>

        <h1 style={{
          fontSize: "64px",
          fontWeight: "800",
          marginBottom: "25px",
          position: "relative",
          zIndex: 1,
          textShadow: "0 0 30px rgba(0, 212, 255, 0.5)",
        }}>
          Quantum Computing Fundamentals
        </h1>
        <p style={{
          fontSize: "24px",
          maxWidth: "900px",
          margin: "0 auto",
          lineHeight: "1.7",
          position: "relative",
          zIndex: 1,
          color: "#e6e6ff",
        }}>
          Master the quantum universe through comprehensive learning: quantum mechanics,
          quantum algorithms, quantum hardware, quantum programming with Qiskit and Cirq,
          and cutting-edge quantum applications.
        </p>

        <div style={{ marginTop: "50px", position: "relative", zIndex: 1 }}>
          <Link
            className="button button--primary button--lg"
            to="/docs/introduction/intro"
            style={{
              fontSize: "18px",
              padding: "15px 40px",
              boxShadow: "0 8px 30px rgba(0, 212, 255, 0.5)",
            }}
          >
            Begin Quantum Journey →
          </Link>
        </div>
      </header>

      {/* ABOUT SECTION */}
      <section style={{ padding: "80px 20px", maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{
          fontSize: "42px",
          marginBottom: "25px",
          textAlign: "center",
          background: "linear-gradient(135deg, #6600cc, #00d4ff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: "800",
        }}>
          What This Textbook Covers
        </h2>
        <p style={{
          fontSize: "20px",
          lineHeight: "1.8",
          color: "#555",
          textAlign: "center",
          maxWidth: "900px",
          margin: "0 auto",
        }}>
          This is a comprehensive quantum computing curriculum designed for both beginners and
          advanced learners. Explore quantum mechanics foundations, master quantum algorithms,
          understand quantum hardware architectures, and program real quantum computers using
          industry-standard tools like Qiskit and Cirq.
        </p>
      </section>

      {/* MODULE CARDS */}
      <section style={{ padding: "80px 20px", background: "linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)" }}>
        <h2 style={{
          fontSize: "38px",
          marginBottom: "60px",
          textAlign: "center",
          fontWeight: "700",
        }}>
          Explore All Modules
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* MODULE 1 */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Module 1: Introduction to Quantum Computing</h3>
            <p style={cardText}>
              Discover the quantum revolution. Learn how quantum computing differs from classical
              computing, explore quantum advantage, and understand real-world applications.
            </p>
            <Link style={cardBtn} to="/docs/introduction/intro">
              Explore Module →
            </Link>
          </div>

          {/* MODULE 2 */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Module 2: Quantum Mathematics & Foundations</h3>
            <p style={cardText}>
              Master essential mathematics: linear algebra, complex numbers, probability theory,
              and Hilbert spaces that power quantum computation.
            </p>
            <Link style={cardBtn} to="/docs/ros2-foundations/module-1-ros2">
              Explore Module →
            </Link>
          </div>

          {/* MODULE 3 */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Module 3: Quantum Gates & Circuits</h3>
            <p style={cardText}>
              Understand qubits, superposition, and entanglement. Learn single and multi-qubit
              gates to design sophisticated quantum circuits.
            </p>
            <Link style={cardBtn} to="/docs/simulation/module-2-simulation">
              Explore Module →
            </Link>
          </div>

          {/* MODULE 4 */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Module 4: Quantum Algorithms</h3>
            <p style={cardText}>
              Explore groundbreaking algorithms: Deutsch-Jozsa, Grover's search, Shor's factoring,
              and Quantum Fourier Transform.
            </p>
            <Link style={cardBtn} to="/docs/hardware-basics/module-3-hardware">
              Explore Module →
            </Link>
          </div>

          {/* MODULE 5 */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Module 5: Quantum Hardware & Platforms</h3>
            <p style={cardText}>
              Dive into quantum hardware: superconducting qubits, ion traps, photonic systems,
              and access to IBM, Google, and IonQ quantum computers.
            </p>
            <Link style={cardBtn} to="/docs/vla-systems/module-4-vla-foundations">
              Explore Module →
            </Link>
          </div>

          {/* MODULE 6 */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Module 6: Quantum Programming</h3>
            <p style={cardText}>
              Program real quantum computers with Qiskit and Cirq. Write quantum circuits,
              run on simulators, and execute on actual quantum hardware.
            </p>
            <Link style={cardBtn} to="/docs/advanced-ai-control/module-5-advanced-ai">
              Explore Module →
            </Link>
          </div>

          {/* MODULE 7 */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Module 7: Advanced Quantum Applications</h3>
            <p style={cardText}>
              Discover quantum machine learning, quantum chemistry, quantum cryptography,
              quantum optimization, and the future of quantum computing.
            </p>
            <Link style={cardBtn} to="/docs/humanoid-design/module-6-humanoid-design">
              Explore Module →
            </Link>
          </div>

          {/* APPENDIX */}
          <div style={cardStyle}>
            <h3 style={cardTitle}>Appendix & Resources</h3>
            <p style={cardText}>
              Comprehensive glossary, research papers, quantum computing platforms,
              and additional resources for deep diving into quantum technologies.
            </p>
            <Link style={cardBtn} to="/docs/appendix/glossary">
              View Resources →
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ padding: "100px 20px", background: "white" }}>
        <h2 style={{ textAlign: "center", fontSize: "38px", marginBottom: "60px", fontWeight: "700" }}>
          Why This Textbook is Quantum-Ready
        </h2>

        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "40px",
          }}
        >
          <div style={featureBox}>
            <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "15px", color: "#6600cc" }}>
              🔬 Research-Based Content
            </h3>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#555" }}>
              Built on cutting-edge quantum research with content aligned to current
              quantum computing developments from IBM, Google, and leading institutions.
            </p>
          </div>

          <div style={featureBox}>
            <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "15px", color: "#6600cc" }}>
              💻 Hands-On Programming
            </h3>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#555" }}>
              Every module includes practical quantum programming exercises with Qiskit
              and Cirq, from simulators to real quantum hardware execution.
            </p>
          </div>

          <div style={featureBox}>
            <h3 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "15px", color: "#6600cc" }}>
              🚀 Industry-Aligned Curriculum
            </h3>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#555" }}>
              Content reflects what's used in quantum computing companies like IBM Quantum,
              Google Quantum AI, IonQ, Rigetti, and D-Wave systems.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        style={{
          padding: "100px 20px",
          background: "linear-gradient(135deg, #1a0033, #6600cc)",
          color: "white",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "48px", marginBottom: "25px", fontWeight: "800" }}>
          Enter the Quantum Realm
        </h2>
        <p style={{ fontSize: "22px", marginBottom: "50px", color: "#e6e6ff", maxWidth: "800px", margin: "0 auto 50px" }}>
          The quantum revolution is here. Master quantum computing fundamentals and
          be part of the next technological breakthrough.
        </p>

        <Link
          className="button button--primary button--lg"
          to="/docs/introduction/intro"
          style={{
            fontSize: "18px",
            padding: "15px 40px",
            boxShadow: "0 8px 30px rgba(0, 212, 255, 0.5)",
          }}
        >
          Start Learning Now →
        </Link>
      </section>
    </Layout>
  );
}

/* ======== STYLES ======== */
const cardStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "16px",
  boxShadow: "0 8px 30px rgba(102, 0, 204, 0.15)",
  border: "1px solid rgba(0, 212, 255, 0.2)",
  transition: "all 0.4s ease",
  cursor: "pointer",
};

const cardTitle = {
  fontSize: "24px",
  fontWeight: "700",
  marginBottom: "15px",
  color: "#6600cc",
};

const cardText = {
  fontSize: "16px",
  color: "#555",
  marginBottom: "25px",
  lineHeight: "1.7",
};

const cardBtn = {
  textDecoration: "none",
  background: "linear-gradient(135deg, #6600cc, #00d4ff)",
  padding: "12px 24px",
  color: "white",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: "600",
  display: "inline-block",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 15px rgba(0, 212, 255, 0.3)",
};

const featureBox = {
  padding: "30px",
  background: "#f8f9ff",
  borderRadius: "12px",
  textAlign: "left",
  border: "2px solid rgba(102, 0, 204, 0.1)",
  transition: "all 0.3s ease",
};
