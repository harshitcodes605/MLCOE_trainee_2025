Single-Player Pong Game 
A classic single-player Pong game built entirely with HTML, CSS, and JavaScript using the HTML5 Canvas API. The player controls a paddle with their mouse and competes against a simple AI opponent.

Features---

Player vs. AI: Test your reflexes against a computer-controlled opponent.

Multiple Difficulty Levels: Choose from three distinct difficulty settings:

Easy: A relaxed pace for beginners.

Medium: A balanced challenge for most players.

Hard: A fast-paced and difficult opponent for experts.

Score Tracking: The first player to reach 10 points wins the match.

Simple Controls: The player's paddle is intuitively controlled by mouse movement.

Clean & Responsive UI: A minimalist design that focuses on the gameplay, with screens for difficulty selection and game-over states.

How to Play---

Clone the repository or download the files.

Open the index.html file in your favorite web browser.

You will be prompted to select a difficulty level. Click on "Easy," "Medium," or "Hard" to begin.

Move your mouse up and down within the game area to control the left paddle.

The objective is to hit the ball past the AI opponent's paddle.

The first player to score 10 points wins!

After the game ends, you can click the "Restart Game" button to return to the difficulty selection screen.

Technologies Used---

This project was built using fundamental web technologies, without any external libraries or frameworks.

HTML5: For the basic structure and game container.

CSS3: For styling the game elements, buttons, and layout.

JavaScript (ES6+): For all the game logic, including:

Canvas API for rendering the paddles, ball, and scores.

DOM manipulation for handling game states (start, game over).

Event listeners for mouse controls.

File Structure---

The project is organized into three main files:

pong-game/
├── index.html      # The main HTML file with the game canvas and UI elements.
├── style.css       # The CSS file for all styling.
└── script.js       # The JavaScript file containing the entire game logic.

Code Overview---

The core logic resides in script.js:

Game Initialization (runGame): Sets up the initial positions and properties of the player, computer paddle, and ball. It also starts the main game loop.

Game Loop (gameLoop): The engine of the game. It runs 60 times per second (setInterval(gameLoop, 1000/60)) and is responsible for calling the update and drawing functions in each frame.

Update Logic (update): Handles all the game's state changes, such as:

Moving the ball and updating its velocity.

Implementing the simple AI for the computer paddle.

Detecting collisions between the ball and paddles or walls.

Checking for scoring conditions and resetting the ball.

Drawing Functions (drawRect, drawCircle, drawText): Helper functions that render all the visual elements onto the canvas.

Collision Detection (isColliding): A utility function that checks for overlap between the ball and a paddle.