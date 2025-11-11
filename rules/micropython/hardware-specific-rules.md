## Hardware Specific Rules

- **MicroPython Libraries** — Use the MicroPython standard libraries and modules (e.g., `machine`, `time`), and be aware they implement only a subset of standard Python functionality
- **GPIO Pin Configuration** — When using hardware features (e.g., GPIO pins), use the `machine.Pin` class and specify pin modes (`Pin.IN`, `Pin.OUT`, `Pin.OPEN_DRAIN`) and pull states (`Pin.PULL_UP`, `Pin.PULL_DOWN`, `None`)
- **Object-Oriented Hardware Interfaces** — Prefer using object-oriented structure for hardware interfaces (e.g., encapsulate device drivers as Python classes for maintainability)
- **Hardware Exception Handling** — Handle hardware exceptions (e.g., invalid pin access) gracefully and document any hardware-specific limitations in code comments
- **Feature Compatibility** — For microcontroller programming, avoid using library features not supported by MicroPython or the RP2040 chip
- **Initialization Code Organization** — Ensure all initialization code (e.g., pin setup, peripheral configuration) is placed in clear and accessible functions or class methods