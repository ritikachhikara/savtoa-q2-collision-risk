# Situational Awareness & Collision Risk System (Question 2)

## Overview
This project simulates a maritime situational awareness system that helps an operator visualize surrounding traffic and identify potential collision risks using CPA and TCPA calculations.

The application runs locally in a browser using HTML, CSS, and JavaScript.

## Features
- Own vessel and multiple target vessels
- Real-time simulated movement
- CPA (Closest Point of Approach) calculation
- TCPA (Time to Closest Point of Approach) calculation
- Risk classification: Safe, Warning, Danger
- Visual and textual alerts
- Start/Pause simulation control

## Technologies Use
- HTML5 Canvas
- JavaScript
- CSS

## Project Structure
- index.html – UI and canvas
- style.css – Styling
- utils.js – Math utility functions
- risk.js – CPA/TCPA and risk analysis logic
- simulation.js – Vessel movement and rendering

## How to Run
1. Open `index.html` in any modern web browser
2. Click **Start / Pause** to begin the simulation

## Risk Logic
- CPA is calculated using relative position and velocity vectors
- TCPA determines when the closest approach occurs
- Risk levels are based on configurable distance and time thresholds

## Extensibility
- Add more targets dynamically
- Improve UI with zoom and pan
- Adjust risk thresholds
- Integrate real sensor data in the future
