# Smart Street Light Fault Detection and Monitoring System

Team Green Wave · Smart Mobility and Transportation

A browser-based simulation of ten street lights with automatic lighting, fault reporting, connection status and a centralized dashboard.

## Run locally

Open `index.html` in a modern browser. No installation or internet connection is required.

Alternatively, from this directory run `python -m http.server 8000` and open http://localhost:8000.

## Try the dashboard

- Move the ambient light slider below 40% to turn healthy connected lights on. At 40% or higher they turn off.
- Select a light and toggle its lamp fault to simulate a failed lamp.
- Toggle its Wi-Fi link to simulate a disconnection or reconnection.
- Review the location and event in the alert log. Reset restores the initial simulation.

## How it works

The dashboard maintains ten simulated light states in JavaScript. Connected, healthy lights follow the ambient threshold. A connected faulty light is reported as a lamp fault. An offline light is shown as offline, and its local lamp fault is reported on reconnection. The alert log keeps the latest 50 events. Status is simulated and does not persist after reload.

## Hardware implementation

A future prototype could use a light sensor, a Wi-Fi-enabled microcontroller and a low-voltage LED per node. A current sensor can help identify lamp failures. Each node would report its location and measurements to a central dashboard. Real deployments need calibrated thresholds, connection heartbeat timeouts and appropriate electrical engineering. Use supervised low-voltage demonstrations; mains street lighting requires qualified professionals.

## Project files

- `index.html` — dashboard structure
- `style.css` — responsive styling
- `app.js` — simulation and event handling

This repository contains a software demonstration. Physical sensors, Wi-Fi communication and an audible alarm are not implemented. Visual alerts appear immediately when simulated states change.
