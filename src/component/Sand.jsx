import React, { useState, useRef, useEffect } from 'react';
import p5 from 'p5';
import LogoColor from '../assets/rohan_logo_color.png';

const Sand = () => {
  const sketchRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    const sketch = (p) => {
      let grid; // 2D array to store the sand particles
      let velocityGrid; // 2D array to track the velocity of each particle
      let w = 5; // Size of each grid cell
      let cols, rows; // Number of columns and rows in the grid
      let hueValue = 30; // Initial hue for the sand color (sand-like yellow tones)
      let hueLayerChangeThreshold = 250; // Number of particles per layer before hue changes
      let particlesSinceLastHueChange = 0; // Counter to track particles added since the last hue change
      const gravity = 0.1; // Gravitational force to simulate falling sand

      // Function to create a 2D array with the given dimensions, initialized with zeros
      const make2DArray = (cols, rows) => {
        let arr = new Array(cols);
        for (let i = 0; i < arr.length; i++) {
          arr[i] = new Array(rows).fill(0);
        }
        return arr;
      };

      // Helper function to check if a column index is within bounds
      const withinCols = (i) => i >= 0 && i <= cols - 1;

      // Helper function to check if a row index is within bounds
      const withinRows = (j) => j >= 0 && j <= rows - 1;

      // p5 setup function - initializes the canvas and sets up the grid
      p.setup = () => {
        const containerWidth = containerRef.current.offsetWidth;
        const containerHeight = containerRef.current.offsetHeight;
        p.createCanvas(containerWidth, containerHeight); // Create a canvas with the container's dimensions
        p.colorMode(p.HSB, 360, 255, 255); // Use HSB (Hue, Saturation, Brightness) color mode for smooth color transitions
        cols = Math.floor(p.width / w); // Calculate the number of columns
        rows = Math.floor(p.height / w); // Calculate the number of rows
        grid = make2DArray(cols, rows); // Initialize the grid
        velocityGrid = make2DArray(cols, rows); // Initialize the velocity grid
      };

      // p5 draw function - called repeatedly to render the simulation
      p.draw = () => {
        p.clear(); // Clear the canvas with a transparent background

        // If the mouse is pressed, add particles to the grid
        if (p.mouseIsPressed) {
          const mouseCol = Math.floor(p.mouseX / w); // Determine the column under the mouse
          const mouseRow = Math.floor(p.mouseY / w); // Determine the row under the mouse
          const matrix = 5; // Size of the area affected by the mouse
          const extent = Math.floor(matrix / 2); // Range around the mouse position

          // Loop through the area affected by the mouse
          for (let i = -extent; i <= extent; i++) {
            for (let j = -extent; j <= extent; j++) {
              if (p.random(1) < 0.75) { // Random chance to add a particle
                const col = mouseCol + i;
                const row = mouseRow + j;
                if (withinCols(col) && withinRows(row)) { // Check bounds
                  grid[col][row] = hueValue; // Set the particle's color to the current hue
                  velocityGrid[col][row] = 1; // Initialize its velocity

                  // Increment the particle counter and check if it's time to change the hue
                  particlesSinceLastHueChange++;
                  if (particlesSinceLastHueChange >= hueLayerChangeThreshold) {
                    hueValue += 5; // Change the hue slightly
                    if (hueValue > 60) hueValue = 30; // Loop back to the starting hue
                    particlesSinceLastHueChange = 0; // Reset the counter
                  }
                }
              }
            }
          }
        }

        // Render the sand particles on the canvas
        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            if (grid[i][j] > 0) { // Check if there's a particle in the cell
              p.noStroke(); // Disable outlines
              const hue = grid[i][j]; // Get the particle's hue
              p.fill(hue, 120, 255); // Set the fill color with muted saturation
              const x = i * w; // X position of the particle
              const y = j * w; // Y position of the particle
              p.square(x, y, w); // Draw the particle as a square
            }
          }
        }

        // Prepare the next state of the grid and velocity grid
        const nextGrid = make2DArray(cols, rows); // New grid for the next frame
        const nextVelocityGrid = make2DArray(cols, rows); // New velocity grid

        // Update particle positions based on gravity and collisions
        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            const state = grid[i][j]; // Current cell state (hue or empty)
            const velocity = velocityGrid[i][j]; // Current cell velocity
            let moved = false; // Flag to track if the particle moved

            if (state > 0) { // If there's a particle in the cell
              const newPos = Math.floor(j + velocity); // Calculate the new row position

              // Try to move the particle downward
              for (let y = newPos; y > j; y--) {
                const below = grid[i][y]; // Cell directly below
                const dir = p.random(1) < 0.5 ? 1 : -1; // Randomly pick left or right
                const belowA = withinCols(i + dir) ? grid[i + dir][y] : -1; // Diagonal left or right
                const belowB = withinCols(i - dir) ? grid[i - dir][y] : -1; // Opposite diagonal

                if (below === 0) { // Cell below is empty
                  nextGrid[i][y] = state; // Move the particle
                  nextVelocityGrid[i][y] = velocity + gravity; // Update velocity
                  moved = true;
                  break;
                } else if (belowA === 0) { // Diagonal left is empty
                  nextGrid[i + dir][y] = state;
                  nextVelocityGrid[i + dir][y] = velocity + gravity;
                  moved = true;
                  break;
                } else if (belowB === 0) { // Diagonal right is empty
                  nextGrid[i - dir][y] = state;
                  nextVelocityGrid[i - dir][y] = velocity + gravity;
                  moved = true;
                  break;
                }
              }
            }

            // If the particle didn't move, keep it in place
            if (state > 0 && !moved) {
              nextGrid[i][j] = state;
              nextVelocityGrid[i][j] = velocity + gravity;
            }
          }
        }

        // Update the grid and velocity grid for the next frame
        grid = nextGrid;
        velocityGrid = nextVelocityGrid;
      };
    };

    // Initialize the p5 sketch
    const p5Instance = new p5(sketch, sketchRef.current);

    // Cleanup the p5 instance on component unmount
    return () => p5Instance.remove();
  }, []);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', backgroundImage: `url(${LogoColor})`, backgroundRepeat:'no-repeat', backgroundSize:'contain', backgroundPosition:'center' }}><div ref={sketchRef}></div></div>
  );
};

export default Sand;
