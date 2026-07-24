/**
 * Stack Visualizer - Core Standalone Script Engine
 * Implements LIFO Stack data structure operations and event handlers.
 */

class StandaloneStackVisualizer {
  constructor(capacity = 6) {
    this.items = [10, 20, 30];
    this.capacity = capacity;
    this.history = [];
    this.init();
  }

  init() {
    console.log("Standalone Stack Engine initialized with items:", this.items);
  }

  push(value) {
    if (this.items.length >= this.capacity) {
      console.warn("Stack Overflow! Cannot push onto full stack.");
      return { success: false, error: "STACK_OVERFLOW" };
    }
    this.items.push(value);
    this.logHistory("Push", value, `Pushed ${value} onto stack.`);
    return { success: true, top: this.items.length - 1, items: [...this.items] };
  }

  pop() {
    if (this.items.length === 0) {
      console.warn("Stack Underflow! Cannot pop from empty stack.");
      return { success: false, error: "STACK_UNDERFLOW" };
    }
    const popped = this.items.pop();
    this.logHistory("Pop", popped, `Popped ${popped} from stack.`);
    return { success: true, value: popped, items: [...this.items] };
  }

  peek() {
    if (this.items.length === 0) {
      return { success: false, error: "EMPTY_STACK" };
    }
    const topVal = this.items[this.items.length - 1];
    this.logHistory("Peek", topVal, `Peeked top value: ${topVal}.`);
    return { success: true, value: topVal };
  }

  search(target) {
    const idx = this.items.lastIndexOf(target);
    if (idx !== -1) {
      const offset = this.items.length - idx;
      return { found: true, index: idx, offsetFromTop: offset };
    }
    return { found: false };
  }

  clear() {
    this.items = [];
    this.logHistory("Clear", undefined, "Cleared stack.");
  }

  logHistory(op, value, msg) {
    this.history.unshift({
      id: Date.now(),
      operation: op,
      value: value,
      message: msg,
      timestamp: new Date().toLocaleTimeString(),
      snapshot: [...this.items]
    });
  }
}

// Global initialization
if (typeof window !== 'undefined') {
  window.StackEngine = new StandaloneStackVisualizer();
}
