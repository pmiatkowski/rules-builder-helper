## Portability and Compatibility

- **MicroPython Subset Adherence** — Avoid using features outside the MicroPython subset of Python to maximize portability between devices and firmwares
- **Hardware Abstraction** — Structure code so that hardware-specific pieces can be easily refactored or swapped out
- **Reusable Drivers** — Where possible, extend or wrap MicroPython modules to create reusable drivers or interface layers that remain compatible with future MicroPython releases