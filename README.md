# Overlay Assistant

A powerful, unobtrusive Electron-based overlay for Etherpad. Designed to stay on top of your other windows (including full-screen applications like Zoom) to keep your notes always accessible.

## Features

*   **Always On Top:** Stays visible above all other windows, including full-screen presentation modes.
*   **Frameless Design:** Minimalist interface that maximizes screen real estate for your content.
*   **Etherpad Integration:** Seamlessly connects to any Etherpad server (defaults to Wikimedia Etherpad).
*   **Global Hotkeys:** Quickly show, hide, or focus the overlay from anywhere in your OS.
*   **Customizable Appearance:**
    *   **Opacity Control:** Adjust window transparency to see through to your work behind the overlay.
    *   **Themes:** Choose between Light and Dark modes.
*   **Privacy & Security:**
    *   **Content Protection:** Option to prevent the window from being captured in screenshots or screen recordings.
*   **Smart Window Management:** Remembers your window position and size between sessions.

## Hotkeys

Control the application globally, even when it's not in focus:

| Action | Windows / Linux | macOS |
| :--- | :--- | :--- |
| **Toggle Visibility** (Show/Hide) | `Ctrl` + `Shift` + `E` | `Cmd` + `Shift` + `E` |
| **Focus Window** (Bring to Front) | `Ctrl` + `Shift` + `D` | `Cmd` + `Shift` + `D` |

> **Note:** These hotkeys can be customized in the Settings menu.

## Getting Started

### Prerequisites

*   Node.js (v14 or higher recommended)
*   npm (Node Package Manager)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd overlay-assistant
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Project

To start the application in development mode:

```bash
npm start
```

Or to run with hot-reloading for development:

```bash
npm run dev
```

## Exporting the Project

To build the application for distribution (Windows x64):

1.  Run the package script:
    ```bash
    npm run package
    ```

2.  Locate the executable:
    The built application will be available in the `release/` directory within the project folder.
