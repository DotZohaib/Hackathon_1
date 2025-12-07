
export const knowledgeBase = [
   {
      title: "Introduction to Quantum Computing",
      path: "/docs/intro",
      content: `
# Module 1: Introduction to Quantum Computing

## 🎯 Learning Objectives

By the end of this module, you will:
- Understand what quantum computing is and how it differs from classical computing
- Learn about the history and evolution of quantum computing
- Explore quantum advantage and why it matters
- Discover real-world applications of quantum computing
- Understand the current state and future potential of quantum technologies

## 1. The Quantum Revolution

### What is Quantum Computing?

Quantum computing harnesses the principles of **quantum mechanics**—the physics of the very small—to process information in fundamentally different ways than classical computers. While classical computers use bits (0s and 1s), quantum computers use **qubits** (quantum bits) that can exist in **superposition** of both states simultaneously.

This quantum behavior enables quantum computers to explore multiple solutions to problems at the same time, potentially solving certain complex problems exponentially faster than any classical computer.

### Why Quantum Computing Matters

Classical computers, despite their incredible speed and power, hit fundamental limits when tackling certain types of problems:
- **Cryptography**: Breaking RSA encryption
- **Drug Discovery**: Simulating molecular interactions
- **Optimization**: Finding optimal solutions in massive search spaces
- **Machine Learning**: Training complex neural networks
- **Financial Modeling**: Risk analysis and portfolio optimization

Quantum computers can potentially revolutionize these fields by leveraging quantum phenomena like superposition, entanglement, and interference.

## 2. Classical vs. Quantum Computing

### Classical Computing Fundamentals

**Classical Bit**: Can be either 0 OR 1 at any given time
- Transistor-based
- Deterministic operations
- Limited parallelism
- Scales linearly with problem size

**Classical Logic Gates**: AND, OR, NOT, NAND, XOR
**Classical Algorithms**: Follow step-by-step instructions

### Quantum Computing Fundamentals

**Qubit (Quantum Bit)**: Can be 0, 1, OR both simultaneously (superposition)
- Quantum state-based (atoms, photons, superconducting circuits)
- Probabilistic measurements
- Massive quantum parallelism
- Can scale exponentially for certain problems

**Quantum Gates**: Hadamard, Pauli-X/Y/Z, CNOT, Toffoli
**Quantum Algorithms**: Exploit quantum interference and entanglement

### Key Differences

| Aspect | Classical Computing | Quantum Computing |
|--------|-------------------|------------------|
| **Basic Unit** | Bit (0 or 1) | Qubit (0, 1, or both) |
| **State** | Definite | Superposition |
| **Correlation** | None | Entanglement |
| **Measurement** | Preserves state | Collapses superposition |
| **Parallelism** | Limited | Exponential |
| **Error Rates** | Very low | Higher (requires error correction) |

## 3. Quantum Advantage

### What is Quantum Advantage?

**Quantum Advantage** (formerly "quantum supremacy") refers to the point where a quantum computer can solve a problem that is practically impossible for any classical computer to solve in a reasonable timeframe.

### Demonstrated Quantum Advantage

**Google's Sycamore Processor (2019)**:
- Performed a specific calculation in 200 seconds
- Would take the world's fastest supercomputer ~10,000 years
- Proof that quantum computers can outperform classical computers

**IBM Quantum Processors**:
- Demonstrated quantum advantage in various specific tasks
- Public access to real quantum hardware via IBM Quantum Experience

### Problems Where Quantum Helps

1. **Factoring Large Numbers** (Shor's Algorithm)
   - Breaks RSA encryption
   - Exponentially faster than classical algorithms

2. **Database Search** (Grover's Algorithm)
   - Quadratic speedup for unstructured search
   - Searching N items in √N time

3. **Molecular Simulation**
   - Simulating quantum systems naturally on quantum hardware
   - Drug discovery and materials science

4. **Optimization Problems**
   - QAOA (Quantum Approximate Optimization Algorithm)
   - Supply chain, logistics, financial portfolios

5. **Machine Learning**
   - Quantum neural networks
   - Quantum kernel methods

## 4. History of Quantum Computing

### Timeline

- **1981**: Richard Feynman proposes quantum computers
- **1985**: David Deutsch describes universal quantum Turing machine
- **1994**: Peter Shor develops algorithm for factoring (Shor's Algorithm)
- **1996**: Lov Grover develops quantum search algorithm
- **2001**: First experimental implementation of Shor's algorithm
- **2011**: D-Wave releases first commercial commercial quantum annealer
- **2016**: IBM launches IBM Quantum Experience (cloud quantum computing)
- **2019**: Google achieves quantum advantage with Sycamore
- **2021+**: Era of NISQ (Noisy Intermediate-Scale Quantum) computers

### Key Pioneers

- **Richard Feynman**: Proposed quantum simulation
- **David Deutsch**: Quantum Turing machine
- **Peter Shor**: Factorization algorithm
- **Lov Grover**: Quantum search algorithm
- **Charles Bennett & Gilles Brassard**: Quantum cryptography (BB84)

## 5. Real-World Applications

### Current Applications

1. **Quantum Cryptography (QKD)**
   - Absolutely secure communication
   - Already deployed in some financial institutions

2. **Quantum Simulation**
   - Simulating chemical reactions
   - Materials discovery

3. **Optimization**
   - Traffic flow optimization
   - Portfolio optimization
   - Supply chain logistics

4. **Quantum Sensing**
   - Ultra-precise measurements
   - Medical imaging
   - Navigation systems

### Future Applications

1. **Drug Discovery**
   - Simulating protein folding
   - Designing new medications

2. **Climate Modeling**
   - Complex weather simulations
   - Understanding climate patterns

3. **Artificial Intelligence**
   - Quantum machine learning
   - Enhanced pattern recognition

4. **Financial Modeling**
   - Risk analysis
   - Fraud detection
   - High-frequency trading

## 6. Current State of Quantum Computing

### NISQ Era (Noisy Intermediate-Scale Quantum)

We are currently in the **NISQ** era, characterized by:
- Quantum computers with 50-1000 qubits
- Significant noise and errors
- Limited coherence times
- No full fault tolerance yet

### Major Quantum Computing Platforms

1. **IBM Quantum**
   - Superconducting qubits
   - Public cloud access
   - Qiskit programming framework

2. **Google Quantum AI**
   - Sycamore processor
   - Cirq programming framework
   - Achieved quantum advantage

3. **IonQ**
   - Trapped ion technology
   - High-fidelity gates
   - Cloud access via AWS, Azure, GCP

4. **Rigetti Computing**
   - Superconducting quantum processors
   - Forest SDK (PyQuil)

5. **D-Wave**
   - Quantum annealing
   - Specialized for optimization

## 7. Challenges and Limitations

### Technical Challenges

1. **Decoherence**
   - Quantum states are fragile
   - Environmental noise destroys quantum information

2. **Error Rates**
   - Current quantum gates have ~0.1% - 1% error rates
   - Need quantum error correction

3. **Scaling**
   - Difficult to build large-scale quantum computers
   - Requires extreme cooling (near absolute zero)

4. **Programming Complexity**
   - Quantum algorithms are mathematically complex
   - New paradigm for developers

### Current Limitations

- Most problems still better suited for classical computers
- Quantum computers excel only at specific problem types
- High operational costs
- Requires specialized knowledge

## 8. The Future of Quantum Computing

### Short Term (2-5 years)

- Improved NISQ devices with better error rates
- More accessible quantum programming tools
- Hybrid quantum-classical algorithms
- Specialized quantum applications in chemistry and finance

### Medium Term (5-15 years)

- Fault-tolerant quantum computers
- Practical quantum advantage in multiple domains
- Quantum internet for secure communication
- Integration with classical AI systems

### Long Term (15+ years)

- General-purpose quantum computers
- Quantum AI revolution
- Breaking current encryption standards
- Transformative impact on science and technology
`
   },
   {
      title: "The Robotic Nervous System - ROS 2",
      path: "/docs/ros2-foundations/module-1-ros2",
      content: `
# Module 1: The Robotic Nervous System - ROS 2

## Decoding the Future of Humanoid Robotics

Welcome, future architects of physical intelligence! In this module we learn the **concepts and architecture** of ROS 2 and how it serves as the central framework for humanoid robotics.

## Learning Outcomes

Upon completing this module, you will be able to:

* Explain the architectural differences and advantages of ROS 2 over ROS 1.
* Describe nodes, topics, services, and actions and when to use each.
* Map AI agent components (perception, planning, control) onto ROS 2 architecture.
* Outline URDF/Xacro modeling workflow and visualization with RViz2.
* Apply debugging and best-practice approaches conceptually in a development process.

## Why ROS 2 Matters

Key points:
- Distributed, reliable communication via DDS.
- Improved real-time support and QoS control.
- Language-agnostic ecosystem allowing Python/C++ interop.
- Strong community and industry adoption.

## Core Concepts (High Level)

### Nodes, Topics, Publishers/Subscribers
Nodes are independent processes. Topics are named channels for asynchronous streaming data. Publishers send, subscribers receive.

### Services vs Actions
Services: synchronous request/response for short operations.  
Actions: long-running goals with feedback and cancellation.

### DDS and QoS
DDS provides discovery and QoS (reliability, durability, deadline) that determine communication behavior.

### Real-time & Safety
ROS 2 supports real-time patterns but real hard-real-time requires OS/kernel configuration and careful system design.

## Hands-on (Non-executable, Conceptual Steps)

1. **Workspace planning**: create a workspace layout with one package per functional area (perception, planning, control).
2. **Node design**: list required nodes, their responsibilities, and the topics/services/actions they use.
3. **Message design**: define the high-level messages and expected fields (names and semantics).
4. **Simulation test plan**: design test cases to validate message flows and failure scenarios.
5. **Debug checklist**: common checks (QoS mismatch, message size, stalled executors).
`
   },
   {
      title: "Physical AI & Humanoid Robotics Curriculum",
      path: "/docs/curriculum",
      content: `
# Physical AI & Humanoid Robotics
**Focus and Theme:** AI Systems in the Physical World. Embodied Intelligence.
**Goal:** Bridging the gap between the digital brain and the physical body. Students apply their AI knowledge to control Humanoid Robots in simulated and real-world environments.

## Quarter Overview
The future of AI extends beyond digital spaces into the physical world. This capstone quarter introduces Physical AI—AI systems that function in reality and comprehend physical laws. Students learn to design, simulate, and deploy humanoid robots capable of natural human interactions using ROS 2, Gazebo, and NVIDIA Isaac.

## Module 1: The Robotic Nervous System (ROS 2)
**Focus:** Middleware for robot control.
- ROS 2 Nodes, Topics, and Services.
- Bridging Python Agents to ROS controllers using rclpy.
- Understanding URDF (Unified Robot Description Format) for humanoids.

## Module 2: The Digital Twin (Gazebo & Unity)
**Focus:** Physics simulation and environment building.
- Simulating physics, gravity, and collisions in Gazebo.
- High-fidelity rendering and human-robot interaction in Unity.
- Simulating sensors: LiDAR, Depth Cameras, and IMUs.

## Module 3: The AI-Robot Brain (NVIDIA Isaac™)
**Focus:** Advanced perception and training.
- NVIDIA Isaac Sim: Photorealistic simulation and synthetic data generation.
- Isaac ROS: Hardware-accelerated VSLAM (Visual SLAM) and navigation.
- Nav2: Path planning for bipedal humanoid movement.

## Module 4: Vision-Language-Action (VLA)
**Focus:** The convergence of LLMs and Robotics.
- Voice-to-Action: Using OpenAI Whisper for voice commands.
- Cognitive Planning: Using LLMs to translate natural language ("Clean the room") into a sequence of ROS 2 actions.

## Capstone Project: The Autonomous Humanoid
A final project where a simulated robot:
1. Receives a voice command.
2. Plans a path.
3. Navigates obstacles.
4. Identifies an object using computer vision.
5. Manipulates it.
`
   }
];
