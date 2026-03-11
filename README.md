# Daily Focus Dashboard

A clean, modern Vanilla JS application designed to help you set a daily intention and maintain focus using a configurable Pomodoro timer. Built with HTML, JavaScript, and Tailwind CSS.

## Features

- **Goal Tracking:** Set a daily focus goal. Click on it to edit at any time.
- **Configurable Timer:** Select your focus sprint from a list of presets (5, 15, 25, or 50 minutes) or input a custom minute value.
- **Dynamic Background:** The backdrop visually changes to deep green while you are "in the zone", acting as a visual indicator of an active session.
- **Success Chime:** A pleasant 4-note chord alerts you when your focus sprint is complete.
- **Sleek Aesthetic:** Features modern glassmorphism UI, gradient text, and subtle hover animations out of the box.

## How to Use

1. No build steps required. Open `index.html` in your web browser.
2. Type your intention in the text box under **What is your goal for today?** and press `Enter`.
3. To customize the timer duration:
    - **Presets:** Choose a preset time like "15 min (Short)" from the dropdown and click **Set**.
    - **Custom:** Type any minute value into the "Min" box (e.g., 45) and click **Set**. 
4. Click **Start** to begin the timer.
5. You can **Pause** the timer at any time or click the circular arrow icon to **Reset** the current duration.

## Technology Stack
- HTML5
- JavaScript (Vanilla) 
- Tailwind CSS (via CDN)
- Web Audio API (for sound generation)
