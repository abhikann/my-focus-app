# Daily Focus Dashboard - System Architecture

This document visualizes the connections and data flow between the components of the Daily Focus Dashboard application. 

Since this is a lightweight frontend application, the "architecture" mostly focuses on the Document Object Model (DOM) interactions and the JavaScript logic controlling state.

## Architecture Diagram

```mermaid
graph TD
    subindex(("index.html \n (DOM)"))
    subjs(("app.js \n (Logic)"))
    subcss(("style.css & Tailwind \n (Styles)"))

    %% UI Components Map
    subgraph UI Components
        UI_Input["Goal Input"]
        UI_Display["Goal Display"]
        Timer_Face["Time Display (00:00)"]
        Control_Btn["Start/Pause/Reset Buttons"]
        Config_Input["Duration Settings (Custom/Preset)"]
        Body_Bg["Background Container"]
    end

    %% Javascript Logic Map
    subgraph State & Logic
        State_Time[("Timer State \n (timeRemaining)")]
        State_Running[("Status State \n (isRunning)")]
        Web_Audio["Web Audio API \n (Success Chime)"]
    end

    %% Connections
    subindex --> UI Components
    subcss -.-> |"Classes (Tailwind & CSS)"| subindex
    subjs --> State & Logic

    %% Interactions
    UI_Input -->|"onKeyPress 'Enter'"| UI_Display
    Config_Input -->|"onClick 'Set'"| State_Time

    Control_Btn -->|"onClick"| State_Running
    State_Running -->|"Toggle"| Body_Bg
    State_Running -->|"Start/Stop Interval"| State_Time
    
    State_Time -->|"Update DOM"| Timer_Face
    State_Time -->|"On Zero"| Web_Audio

    classDef default fill:#1E293B,stroke:#64748B,stroke-width:2px,color:#fff;
    classDef highlight fill:#4F46E5,stroke:#8B5CF6,stroke-width:2px,color:#fff;
    classDef state fill:#0F172A,stroke:#38BDF8,stroke-width:2px,color:#fff;
    
    class UI_Input,UI_Display,Timer_Face,Control_Btn,Config_Input,Body_Bg highlight;
    class State_Time,State_Running,Web_Audio state;
```

## Description of Data Flow
1. **Goal Setting:** User types into the `Goal Input`. When committed, the input field is hidden, and the text is injected into the `Goal Display`.
2. **Timer Configuration:** User inputs a time via the custom input or preset dropdown. The logic updates the `Timer State` (specifically `POMODORO_TIME_SEC` and `timeRemaining`) and immediately renders the new time on the `Time Display`.
3. **Execution:** 
    - The logical loop relies on JavaScript's `setInterval()`.
    - Every second, `timeRemaining` decreases by 1.
    - `app.js` runs a function to update the `Time Display` on the DOM to reflect `timeRemaining`.
    - `app.js` updates the classlist of the `Background Container` to change colors depending on `isRunning`.
4. **Completion:** When `timeRemaining` hits 0, the interval clears, and the `Web Audio API` is invoked to play a success melody.
