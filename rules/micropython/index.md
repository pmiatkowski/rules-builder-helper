# MicroPython Coding Standards

This section contains coding standards and best practices for MicroPython development, specifically targeting the Raspberry Pi Pico and similar microcontrollers.

## Overview

MicroPython is a lean implementation of Python 3 optimized for microcontrollers and constrained environments. These rules focus on writing efficient, maintainable code that works within the limitations of microcontroller hardware while following Python best practices.

## Key Considerations

- **Memory Constraints**: MicroPython runs on devices with limited RAM (typically 264KB on RP2040)
- **Hardware Integration**: Direct interaction with GPIO pins, sensors, and peripherals
- **Performance Optimization**: Code must be efficient to run on relatively slow processors
- **Limited Library Support**: Only a subset of standard Python libraries is available

## Categories

- [Code Style and Formatting](./code-style-formatting.md) — General Python/MicroPython style guidelines and conventions
- [Hardware Specific Rules](./hardware-specific-rules.md) — Guidelines for interacting with microcontroller hardware
- [Resource and Performance Management](./resource-performance-management.md) — Optimization techniques for constrained environments
- [Testing and Documentation](./testing-documentation.md) — Best practices for testing and documenting MicroPython code
- [Portability and Compatibility](./portability-compatibility.md) — Guidelines for writing portable MicroPython code