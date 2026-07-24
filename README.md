# Stack Visualizer

An interactive, web-based visualizer and algorithm tracer for the **Stack (LIFO - Last In, First Out)** data structure. Built with React, TypeScript, Tailwind CSS, Motion, and Lucide Icons.

![Stack Visualizer Header](assets/stack-visualizer-preview.png)

---

## 🌟 Key Features

1. **Interactive Stack Container (LIFO Engine)**
   - Visualizes Push, Pop, Peek, Search, and Clear operations in real-time.
   - Dynamic **TOP Pointer** tracking showing active index and memory stack array.
   - Stack Overflow and Underflow safety boundary detection.
   - Variable capacity slider (3 to 10 slots) and animation speed controls (0.5x to 2x).

2. **Step-by-Step Algorithm & Pseudocode Tracing**
   - Active line highlighting for procedural algorithms.
   - Line-by-line explanation tooltips for Push, Pop, Peek, and Search algorithms.
   - Real-time step status tracker (Pending, Executing, Completed, Failed).

3. **CPU Call Stack & Recursion Simulator**
   - Simulates language runtime Call Stacks (V8, JVM, C/C++) during function execution.
   - Step-by-step trace of recursive calls (e.g., `factorial(n)`).
   - Visualizes parameter frames, return addresses, and frame popping.

4. **Audit History & Timeline Snapshot**
   - Comprehensive operation audit log recording timestamps, values, and result messages.
   - **Time Travel Restore**: Click to restore the stack state to any historical snapshot.

5. **Theory & Mastery Quiz**
   - In-depth articles covering LIFO mechanics, operational complexities $O(1)$, compiler applications, and comparative analysis against Queues and Arrays.
   - Interactive 8-question quiz with score tracking, confetti celebratory effects, and detailed answer explanations.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `bun`

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/stack-visualizer.git
   cd stack-visualizer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

---

## 📁 Project Structure

```
.
├── assets/                  # Static assets and documentation diagrams
├── src/
│   ├── components/          # React visual components
│   │   ├── Navbar.tsx             # Header navigation and stats pill
│   │   ├── StackCanvas.tsx        # Interactive stack container & top pointer
│   │   ├── Controls.tsx           # Push, Pop, Peek, Search, and Speed sliders
│   │   ├── AlgorithmSteps.tsx     # Step-by-step operation execution tracker
│   │   ├── PseudocodePanel.tsx    # Syntax-highlighted pseudocode line tracer
│   │   ├── HistoryLog.tsx         # Audit log timeline & state restoration
│   │   ├── CallStackSimulator.tsx # Function call frame and recursion tracer
│   │   ├── TheorySection.tsx      # Educational theory & complexity matrix
│   │   └── QuizSection.tsx        # Interactive quiz & score evaluation
│   ├── data/
│   │   └── theoryAndQuizData.ts   # Pseudocode templates & quiz question bank
│   ├── types.ts                   # TypeScript interfaces & type definitions
│   ├── App.tsx                    # Main state engine & layout container
│   ├── main.tsx                   # React root entry point
│   └── index.css                  # Tailwind CSS styling imports
├── index.html               # Main HTML entry point
├── style.css                # Standalone CSS styling sheet
├── script.js                # Standalone Vanilla JS stack visualizer engine
├── package.json             # NPM dependencies and scripts
├── LICENSE                  # Apache 2.0 Open Source License
└── README.md                # Project documentation
```

---

## 🛠️ Stack Operations Reference

| Operation | Time Complexity | Space Complexity | Description |
|-----------|-----------------|------------------|-------------|
| **PUSH(x)** | $O(1)$ | $O(1)$ | Inserts item `x` onto the top of the stack. |
| **POP()** | $O(1)$ | $O(1)$ | Removes and returns the top item from the stack. |
| **PEEK()** | $O(1)$ | $O(1)$ | Reads the value at the top pointer without mutating state. |
| **SEARCH(x)**| $O(N)$ | $O(1)$ | Scans down from top to find the offset position of `x`. |

---

## 📄 License

Distributed under the Apache License 2.0. See `LICENSE` for details.
