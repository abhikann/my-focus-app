# Changelog

All notable changes to the Daily Focus Dashboard will be documented in this file.

## [Unreleased]

### Added
- **Configurable Time Duration:** Users can now set custom sprint lengths. Added a text input field to manually type the number of minutes, and a dropdown for quick presets (5, 15, 25, 50 minutes). A "Set" button commits the duration to the timer. 
- **Dynamic Active state Background:** The application background now smoothly transitions from slate blue to emerald green when the timer is actively running, to visually reinforce that a focus session is underway.
- **Success Sound:** Replaced the simple beep sequence with a programmatic 4-note major chord arpeggio (C5, E5, G5, C6) powered by the Web Audio API. This chime acts as a gentler success notification when the Pomodoro finishes.

### Changed
- Refactored `POMODORO_TIME_SEC` from `const` to `let` to support mutable timer states based on user input.
