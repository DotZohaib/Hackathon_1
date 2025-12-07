---
title: "Module 4: Quantum Algorithms"
description: "Master groundbreaking quantum algorithms including Deutsch-Jozsa, Grover's, and Shor's"
sidebar_position: 4
---

# Module 4: Quantum Algorithms

## 🎯 Learning Objectives

Master the most important quantum algorithms that demonstrate quantum advantage over classical computing.

## 1. Deutsch-Jozsa Algorithm

### Problem
Determine if a function f:{0,1}^n → {0,1} is constant or balanced.

- **Constant**: f(x) returns same value for all inputs
- **Balanced**: f(x) returns 0 for half inputs, 1 for other half

### Classical vs Quantum

**Classical**: Requires up to 2^(n-1) + 1 queries in worst case  
**Quantum**: Requires only **1 query** regardless of n

### Algorithm Steps

1. Initialize qubits in |0⟩ state
2. Apply Hadamard gates to create superposition
3. Apply oracle function
4. Apply Hadamard gates again
5. Measure - if all 0s, function is constant, else balanced

### Significance
First algorithm to demonstrate quantum advantage for a specific problem.

## 2. Grover's Search Algorithm

### Problem  
Search an unsorted database of N items to find specific item.

### Classical Approach
O(N) time - must check each item sequentially.

### Quantum Approach
O(√N) time - **quadratic speedup**!

### How It Works

1. **Initialization**: Create equal superposition of all possible states
2. **Oracle**: Marks the target state by flipping its phase  
3. **Diffusion**: Amplifies amplitude of marked state
4. **Repeat**: Steps 2-3 √N times
5. **Measurement**: High probability of measuring target state

### Applications

- Database search
- Finding solutions to NP problems
- Cryptanalysis
- Pattern matching

### Example

Searching 1 million items:
- **Classical**: ~1,000,000 operations  
- **Grover's**: ~1,000 operations (1000x speedup!)

## 3. Shor's Factoring Algorithm  

### Problem
Factor large composite number N into prime factors.

### Why It Matters

**RSA Encryption** security depends on difficulty of factoring large numbers.  
If N = p × q where p, q are large primes, finding p and q is computationally hard classically.

### Classical Difficulty
Best known classical algorithm: ~exp(∛(log N)) time

### Quantum Approach
Shor's algorithm: **polynomial time** O((log N)³)  
**Exponential speedup** over classical methods!

### Algorithm Overview

1. Pick random number a < N
2. Use quantum period-finding to find period r of f(x) = a^x mod N
3. Use classical post-processing to extract factors
4. Verify factors

### Quantum Fourier Transform (QFT)

Heart of Shor's algorithm - quantum version of classical Fourier transform.  
Exponentially faster: O((log N)²) vs O(N log N) classical.

### Implications

- Can break RSA encryption
- Drives development of post-quantum cryptography
- Demonstrates clear quantum advantage for cryptanalysis

### Example

Factoring 2048-bit RSA key:
- **Classical supercomputer**: Billions of years  
- **Fault-tolerant quantum computer**: Hours/days

## 4. Quantum Fourier Transform (QFT)

### Classical DFT
Transforms data from time domain to frequency domain.  
Complexity: O(N log N) with FFT

### Quantum FT
Transforms quantum state amplitudes.  
Complexity: O((log N)²) - **exponential speedup**!

### Applications

- Period finding (Shor's algorithm)
- Phase estimation
- Quantum simulation
- Solving linear systems

### Circuit Structure

Uses Hadamard gates and controlled-phase rotation gates in specific pattern.

## 5. Quantum Phase Estimation

### Purpose
Estimate eigenvalue (phase) of unitary operator U.

### Importance
Fundamental subroutine in many quantum algorithms:
- Shor's factoring
- Quantum simulation
- Solving linear equations (HHL algorithm)

### Algorithm Steps

1. Prepare eigenstate of U
2. Apply controlled-U operations  
3. Apply inverse QFT
4. Measure to get phase estimate

### Accuracy
Achieves exponential precision improvement over classical methods.

## 6. Quantum Algorithm Comparison  

| Algorithm | Problem | Speedup | Applications |
|-----------|---------|---------|--------------|
| **Deutsch-Jozsa** | Function query | Exponential | Proof of concept |
| **Grover's** | Unstructured search | Quadratic (√N) | Database search, NP problems |
| **Shor's** | Factoring | Exponential | Breaking RSA, number theory |
| **QFT** | Fourier transform | Exponential | Signal processing, period finding |
| **Phase Estimation** | Eigenvalue | Exponential | Quantum simulation, linear algebra |

## 7. Algorithm Complexity Classes

### BQP (Bounded-Error Quantum Polynomial)
Problems solvable efficiently by quantum computer.

### Relationships
- **P ⊆ BQP**: Everything classical computer can do efficiently
- **BQP ⊄ NP**: Quantum computers can solve some hard problems
- **BQP vs NP**: Relationship unknown (major open question)

## 8. Practical Considerations

### NISQ Era Limitations

Current quantum computers face:
- **Limited qubits**: Most algorithms need many qubits  
- **High error rates**: Affect algorithm accuracy
- **Short coherence**: Limits circuit depth

### Variational Algorithms

Alternative approach for NISQ devices:
- **VQE** (Variational Quantum Eigensolver)
- **QAOA** (Quantum Approximate Optimization)
- Hybrid quantum-classical algorithms

## 🎓 Summary

**Key Takeaways**:
- Deutsch-Jozsa proves quantum advantage exists
- Grover's provides quadratic speedup for search
- Shor's can break RSA encryption (exponential speedup)
- QFT is exponentially faster than classical Fourier transform
- Phase estimation is critical subroutine for many algorithms
- Current NISQ devices limit practical implementation

## 📚 Further Reading

- "Quantum Algorithms" by Michele Mosca
- Qiskit Textbook - Quantum Algorithms chapter
- Nielsen & Chuang chapters on quantum algorithms

## ⏭️ Next Module

In **Module 5: Quantum Hardware & Platforms**, explore different quantum hardware technologies and access real quantum computers.

[Continue to Module 5 →](/docs/vla-systems/module-4-vla-foundations)
