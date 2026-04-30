# Nebula C++ Studio

Nebula C++ Studio is a browser-first C++ IDE built with HTML, CSS, and JavaScript.
It is designed for Chromebook workflows where you do not want to enable a Linux distro.

## Features

- C++ syntax highlighting and smart editor powered by Monaco
- Multi-file project explorer with search, rename, duplicate, delete, import, and zip export
- Compile and run C++ in browser through Wandbox cloud compiler API
- Error line detection with Monaco markers from compiler diagnostics
- Presets for standard C++, OpenGL/GLFW, SDL2, and extension-added profiles
- Downloadable/importable extension packs (JSON)
- Styled frosted scrollbars that match the UI theme
- Custom visual effects: gradient background, glow, custom CSS injection
- Built-in render lab canvas for visual output and UI animation
- Game Lab with one-click 2D starter kit, lightweight 3D starter kit, and live in-app preview
- Sprite/tileset importer with drag-and-drop asset browser
- 2D Scene Editor canvas with snap-to-grid placement, move, scale, delete, and save scene JSON
- One-click 2D Physics helper pack and 3D Orbit/FPS controller pack

## Game Workflow

1. Create a starter using **New 2D Game** or **New 3D Game**.
2. Import sprite assets in **Asset Browser**.
3. Drag assets into **2D Scene Editor**.
4. Click **Save Scene** to generate:
  - `games/2d/scene.json`
  - `games/2d/scene.generated.js`
5. Click **Run Game** to preview with the latest assets and scene props.
6. Use **2D Physics Pack** or **3D Control Pack** to install lightweight gameplay helpers.

## Run

No terminal setup is required.

1. Open `index.html` directly in your browser.
2. Start coding immediately.

This project is built to work from a normal file open flow (including Chromebook usage without enabling Linux distro mode).

## Notes

- The compiler engine is cloud-hosted (`https://wandbox.org/api/compile.json`).
- OpenGL/SDL2 presets are starter templates and link flags for supported compilers/libraries.
- If compile calls fail in a specific network, check browser/network privacy restrictions and internet access.

## Extension Format

Extension files are JSON manifests with this shape:

```json
{
  "id": "my-pack",
  "name": "My Pack",
  "description": "Optional text",
  "payload": {
    "profiles": [
      {
        "id": "profile-id",
        "name": "Profile Name",
        "compiler": "gcc-head",
        "options": "warning,cpp20",
        "rawFlags": "-O2",
        "mainTemplate": "#include <iostream>\\nint main(){}"
      }
    ],
    "styleVars": {
      "--bg-a": "#111111",
      "--bg-b": "#222222"
    },
    "customCss": ".panel { border-radius: 30px; }"
  }
}
```
