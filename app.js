const STORAGE_KEY = "nebula-cpp-studio-state-v1";
const CUSTOM_CSS_KEY = "nebula-cpp-custom-css-v1";
const FX_KEY = "nebula-cpp-fx-v1";
const MONACO_BASE_URL = "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.47.0/min";

const COMPILERS = [
  { id: "gcc-head", label: "GCC Latest" },
  { id: "clang-head", label: "Clang Latest" },
  { id: "clang-17", label: "Clang 17" },
  { id: "gcc-13.2.0", label: "GCC 13.2" }
];

const BASE_PRESETS = [
  {
    id: "cpp17-standard",
    name: "C++17 Standard",
    compiler: "gcc-head",
    options: "warning,cpp17",
    rawFlags: "-O2",
    mainTemplate: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string user = "world";\n    std::cout << "Hello, " << user << "!" << std::endl;\n    return 0;\n}\n`
  },
  {
    id: "cpp23-modern",
    name: "C++23 Modern",
    compiler: "clang-head",
    options: "warning,cpp23",
    rawFlags: "-O3 -Wall -Wextra",
    mainTemplate: `#include <format>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "Nebula";\n    std::cout << std::format("{} C++23 profile ready\\n", name);\n    return 0;\n}\n`
  },
  {
    id: "opengl-glfw-template",
    name: "OpenGL + GLFW Template",
    compiler: "clang-head",
    options: "warning,cpp20",
    rawFlags: "-O2 -lglfw -lGL -lGLEW",
    mainTemplate: `#include <GL/glew.h>\n#include <GLFW/glfw3.h>\n#include <iostream>\n\nint main() {\n    if (!glfwInit()) {\n        std::cerr << "Failed to initialize GLFW\\n";\n        return -1;\n    }\n\n    GLFWwindow* window = glfwCreateWindow(800, 600, "OpenGL Preset", nullptr, nullptr);\n    if (!window) {\n        std::cerr << "Failed to create window\\n";\n        glfwTerminate();\n        return -1;\n    }\n\n    glfwMakeContextCurrent(window);\n    glewInit();\n\n    while (!glfwWindowShouldClose(window)) {\n        glClear(GL_COLOR_BUFFER_BIT);\n        glfwSwapBuffers(window);\n        glfwPollEvents();\n    }\n\n    glfwDestroyWindow(window);\n    glfwTerminate();\n    return 0;\n}\n`
  },
  {
    id: "sdl2-template",
    name: "SDL2 Template",
    compiler: "gcc-head",
    options: "warning,cpp20",
    rawFlags: "-O2 -lSDL2",
    mainTemplate: `#include <SDL2/SDL.h>\n#include <iostream>\n\nint main() {\n    if (SDL_Init(SDL_INIT_VIDEO) != 0) {\n        std::cerr << "SDL init failed: " << SDL_GetError() << "\\n";\n        return 1;\n    }\n\n    SDL_Window* window = SDL_CreateWindow(\n        "SDL2 Preset",\n        SDL_WINDOWPOS_CENTERED,\n        SDL_WINDOWPOS_CENTERED,\n        800,\n        600,\n        SDL_WINDOW_SHOWN\n    );\n\n    if (!window) {\n        std::cerr << "Window creation failed: " << SDL_GetError() << "\\n";\n        SDL_Quit();\n        return 1;\n    }\n\n    SDL_Delay(1200);\n    SDL_DestroyWindow(window);\n    SDL_Quit();\n    return 0;\n}\n`
  }
];

const BUILTIN_EXTENSIONS = [
  {
    id: "graphics-bundle",
    name: "Graphics Preset Pack",
    description: "Adds OpenGL debug and Vulkan starter profiles.",
    payload: {
      profiles: [
        {
          id: "opengl-debug-pack",
          name: "OpenGL Debug Profile",
          compiler: "clang-head",
          options: "warning,cpp20",
          rawFlags: "-O0 -g -fsanitize=address -lglfw -lGL -lGLEW",
          mainTemplate: `#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<float> frameTimes { 16.6f, 17.1f, 15.8f };\n    for (float ms : frameTimes) {\n        std::cout << "Frame ms: " << ms << "\\n";\n    }\n    return 0;\n}\n`
        },
        {
          id: "vulkan-starter-pack",
          name: "Vulkan Starter Profile",
          compiler: "gcc-head",
          options: "warning,cpp20",
          rawFlags: "-O2 -lvulkan",
          mainTemplate: `#include <iostream>\n\nint main() {\n    std::cout << "Vulkan preset selected. Add your setup code here.\\n";\n    return 0;\n}\n`
        }
      ]
    }
  },
  {
    id: "competitive-pack",
    name: "Competitive Coding Pack",
    description: "Fast compile profile and snippet for contests.",
    payload: {
      profiles: [
        {
          id: "cp-fast-io",
          name: "Contest Fast IO",
          compiler: "gcc-head",
          options: "warning,cpp20",
          rawFlags: "-O2 -pipe -static -s",
          mainTemplate: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n;\n    cin >> n;\n    cout << n << "\\n";\n    return 0;\n}\n`
        }
      ]
    }
  },
  {
    id: "frost-theme-pack",
    name: "Frost Glass Theme Pack",
    description: "Applies a cool grayscale UI style overlay.",
    payload: {
      styleVars: {
        "--bg-a": "#0d1014",
        "--bg-b": "#1f2531",
        "--bg-c": "#151922"
      },
      customCss: ".panel { border-radius: 24px; } .btn { letter-spacing: 0.01em; }"
    }
  }
];

const GAME_2D_FILES = {
  "games/2d/index.html": `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nebula 2D Starter</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <canvas id="gameCanvas" width="960" height="540"></canvas>
    <div id="hud">Arrow keys or WASD to move. Collect all stars.</div>
    <script src="game.js"></script>
  </body>
</html>
`,
  "games/2d/style.css": `html,
body {
  margin: 0;
  background: radial-gradient(circle at top, #1d2230, #0e1118 70%);
  height: 100%;
  color: #dfe7ff;
  font-family: "Space Grotesk", sans-serif;
}

body {
  display: grid;
  place-items: center;
  gap: 10px;
}

#gameCanvas {
  width: min(95vw, 960px);
  aspect-ratio: 16 / 9;
  border: 1px solid rgba(214, 224, 248, 0.35);
  border-radius: 14px;
  background: linear-gradient(180deg, #1a2130, #0c1017);
}

#hud {
  font-size: 14px;
  opacity: 0.9;
}
`,
  "games/2d/game.js": `const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = { x: 80, y: 80, size: 24, speed: 280 };
const keys = new Set();
const stars = Array.from({ length: 16 }, () => ({
  x: 40 + Math.random() * (canvas.width - 80),
  y: 40 + Math.random() * (canvas.height - 80),
  size: 5 + Math.random() * 6,
  alive: true
}));

const editorAssets = Array.isArray(window.NEBULA_ASSETS) ? window.NEBULA_ASSETS : [];
const editorSceneObjects = Array.isArray(window.NEBULA_SCENE_OBJECTS) ? window.NEBULA_SCENE_OBJECTS : [];
const editorImageCache = new Map();

let score = 0;
let lastTime = performance.now();

if (window.NebulaPhysics2D) {
  console.log("NebulaPhysics2D helpers loaded.");
}

window.addEventListener("keydown", (event) => keys.add(event.key.toLowerCase()));
window.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getAssetById(assetId) {
  return editorAssets.find((asset) => asset.id === assetId);
}

function getAssetImage(assetId) {
  if (editorImageCache.has(assetId)) {
    return editorImageCache.get(assetId);
  }

  const asset = getAssetById(assetId);
  if (!asset) {
    return null;
  }

  const image = new Image();
  image.src = asset.dataUrl;
  editorImageCache.set(assetId, image);
  return image;
}

function drawEditorScene() {
  for (const object of editorSceneObjects) {
    const x = Number(object.x) || 0;
    const y = Number(object.y) || 0;
    const w = Math.max(8, Number(object.w) || 32);
    const h = Math.max(8, Number(object.h) || 32);
    const image = getAssetImage(object.assetId);

    if (image && image.complete) {
      ctx.drawImage(image, x - w * 0.5, y - h * 0.5, w, h);
      continue;
    }

    ctx.fillStyle = "rgba(188, 201, 228, 0.6)";
    ctx.fillRect(x - w * 0.5, y - h * 0.5, w, h);
  }
}

function update(dt) {
  const move = player.speed * dt;
  if (keys.has("arrowleft") || keys.has("a")) player.x -= move;
  if (keys.has("arrowright") || keys.has("d")) player.x += move;
  if (keys.has("arrowup") || keys.has("w")) player.y -= move;
  if (keys.has("arrowdown") || keys.has("s")) player.y += move;

  player.x = clamp(player.x, player.size * 0.5, canvas.width - player.size * 0.5);
  player.y = clamp(player.y, player.size * 0.5, canvas.height - player.size * 0.5);

  for (const star of stars) {
    if (!star.alive) continue;
    const dx = star.x - player.x;
    const dy = star.y - player.y;
    if (Math.hypot(dx, dy) < star.size + player.size * 0.45) {
      star.alive = false;
      score += 1;
      console.log("Collected star", score);
    }
  }
}

function draw() {
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#25314a");
  gradient.addColorStop(1, "#121723");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawEditorScene();

  for (const star of stars) {
    if (!star.alive) continue;
    ctx.fillStyle = "#d7e4ff";
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#7de2b4";
  ctx.fillRect(player.x - player.size * 0.5, player.y - player.size * 0.5, player.size, player.size);

  ctx.fillStyle = "#e8efff";
  ctx.font = "600 20px Space Grotesk";
  ctx.fillText("Stars: " + score + " / " + stars.length, 18, 32);
  ctx.fillText("Scene Props: " + editorSceneObjects.length, 18, 58);

  if (score === stars.length) {
    ctx.fillStyle = "#d8e6ff";
    ctx.font = "700 40px Space Grotesk";
    ctx.fillText("Stage Clear", canvas.width * 0.5 - 110, canvas.height * 0.5);
  }
}

function frame(now) {
  const dt = (now - lastTime) / 1000;
  lastTime = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
`
};

const GAME_3D_FILES = {
  "games/3d/index.html": `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Nebula 3D Starter</title>
    <style>
      html, body {
        margin: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: radial-gradient(circle at top, #1a2233, #0a0d13 75%);
        color: #e6ecff;
        font-family: "Space Grotesk", sans-serif;
      }
      #info {
        position: fixed;
        left: 16px;
        top: 12px;
        z-index: 2;
        font-size: 14px;
        padding: 7px 10px;
        border-radius: 10px;
        border: 1px solid rgba(228, 235, 253, 0.28);
        background: rgba(8, 10, 15, 0.45);
      }
      #scene {
        width: 100%;
        height: 100%;
      }
    </style>
  </head>
  <body>
    <div id="info">Drag to orbit. Scroll to zoom.</div>
    <canvas id="scene"></canvas>
    <script src="https://unpkg.com/three@0.162.0/build/three.min.js"></script>
    <script src="game.js"></script>
  </body>
</html>
`,
  "games/3d/game.js": `const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0c111a");

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(2.8, 1.6, 4.2);

const keyLight = new THREE.DirectionalLight("#e8eeff", 1.2);
keyLight.position.set(2, 4, 3);
scene.add(keyLight);

const fillLight = new THREE.HemisphereLight("#7ea1ff", "#182030", 0.65);
scene.add(fillLight);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(14, 14),
  new THREE.MeshStandardMaterial({ color: "#121722", roughness: 0.9, metalness: 0.1 })
);
floor.rotation.x = -Math.PI * 0.5;
floor.position.y = -1.1;
scene.add(floor);

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: "#8ab0ff", roughness: 0.35, metalness: 0.45 })
);
scene.add(cube);

const ring = new THREE.Mesh(
  new THREE.TorusGeometry(1.45, 0.05, 24, 120),
  new THREE.MeshStandardMaterial({ color: "#d6e2ff", roughness: 0.4, metalness: 0.6 })
);
ring.rotation.x = Math.PI * 0.5;
scene.add(ring);

let yaw = 0.45;
let pitch = 0.26;
let radius = 5.0;
let drag = false;
let lastX = 0;
let lastY = 0;

canvas.addEventListener("pointerdown", (event) => {
  drag = true;
  lastX = event.clientX;
  lastY = event.clientY;
});

window.addEventListener("pointerup", () => {
  drag = false;
});

window.addEventListener("pointermove", (event) => {
  if (!drag) return;
  const dx = event.clientX - lastX;
  const dy = event.clientY - lastY;
  yaw -= dx * 0.004;
  pitch = Math.max(-1.2, Math.min(1.2, pitch - dy * 0.004));
  lastX = event.clientX;
  lastY = event.clientY;
});

window.addEventListener("wheel", (event) => {
  radius = Math.max(2.4, Math.min(8.0, radius + event.deltaY * 0.003));
}, { passive: true });

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

window.addEventListener("resize", resize);
resize();

function animate(time) {
  const t = time * 0.001;
  cube.rotation.x = t * 0.7;
  cube.rotation.y = t * 1.1;
  ring.rotation.z = -t * 0.45;

  camera.position.x = Math.cos(yaw) * Math.cos(pitch) * radius;
  camera.position.y = Math.sin(pitch) * radius * 0.74;
  camera.position.z = Math.sin(yaw) * Math.cos(pitch) * radius;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
console.log("3D starter ready");
`
};

const PHYSICS_2D_PACK_FILES = {
  "games/2d/physics2d-lite.js": `window.NebulaPhysics2D = (() => {
  function createBody(options = {}) {
    return {
      x: Number(options.x || 0),
      y: Number(options.y || 0),
      w: Math.max(4, Number(options.w || 24)),
      h: Math.max(4, Number(options.h || 24)),
      vx: Number(options.vx || 0),
      vy: Number(options.vy || 0),
      gravityScale: Number.isFinite(Number(options.gravityScale)) ? Number(options.gravityScale) : 1,
      bounce: Number.isFinite(Number(options.bounce)) ? Number(options.bounce) : 0,
      friction: Number.isFinite(Number(options.friction)) ? Number(options.friction) : 0.08,
      isStatic: Boolean(options.isStatic),
      grounded: false
    };
  }

  function intersects(a, b) {
    return (
      Math.abs(a.x - b.x) * 2 < a.w + b.w &&
      Math.abs(a.y - b.y) * 2 < a.h + b.h
    );
  }

  function integrate(body, dt, gravity = 900) {
    if (body.isStatic) return;
    body.vy += gravity * body.gravityScale * dt;
    body.x += body.vx * dt;
    body.y += body.vy * dt;
    body.grounded = false;
  }

  function resolveDynamicVsStatic(body, solid) {
    if (body.isStatic || !intersects(body, solid)) return false;

    const overlapX = (body.w + solid.w) * 0.5 - Math.abs(body.x - solid.x);
    const overlapY = (body.h + solid.h) * 0.5 - Math.abs(body.y - solid.y);

    if (overlapX < overlapY) {
      body.x += body.x < solid.x ? -overlapX : overlapX;
      body.vx = -body.vx * body.bounce;
      body.vx *= 1 - body.friction;
    } else {
      const fromAbove = body.y < solid.y;
      body.y += fromAbove ? -overlapY : overlapY;
      body.vy = fromAbove ? 0 : -body.vy * body.bounce;
      if (fromAbove) body.grounded = true;
    }

    return true;
  }

  function stepWorld(world, dt, gravity = 900) {
    const dynamics = Array.isArray(world.dynamicBodies) ? world.dynamicBodies : [];
    const statics = Array.isArray(world.staticBodies) ? world.staticBodies : [];

    for (const body of dynamics) {
      integrate(body, dt, gravity);
      for (const solid of statics) {
        resolveDynamicVsStatic(body, solid);
      }
    }
  }

  return {
    createBody,
    intersects,
    integrate,
    resolveDynamicVsStatic,
    stepWorld
  };
})();
`
};

const CONTROLS_3D_PACK_FILES = {
  "games/3d/controllers-lite.js": `window.NebulaControllers = (() => {
  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function createOrbitController(camera, domElement, options = {}) {
    let yaw = Number(options.yaw || 0.4);
    let pitch = Number(options.pitch || 0.2);
    let radius = Number(options.radius || 5.0);
    const target = options.target || { x: 0, y: 0, z: 0 };

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    domElement.addEventListener("pointerdown", (event) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
    });

    window.addEventListener("pointerup", () => {
      dragging = false;
    });

    window.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      yaw -= dx * 0.004;
      pitch = clamp(pitch - dy * 0.004, -1.3, 1.3);
      lastX = event.clientX;
      lastY = event.clientY;
    });

    domElement.addEventListener("wheel", (event) => {
      radius = clamp(radius + event.deltaY * 0.003, 1.8, 14);
    }, { passive: true });

    function update() {
      camera.position.x = target.x + Math.cos(yaw) * Math.cos(pitch) * radius;
      camera.position.y = target.y + Math.sin(pitch) * radius;
      camera.position.z = target.z + Math.sin(yaw) * Math.cos(pitch) * radius;
      camera.lookAt(target.x, target.y, target.z);
    }

    return {
      update,
      setTarget(x, y, z) {
        target.x = x;
        target.y = y;
        target.z = z;
      }
    };
  }

  function createFpsController(camera, domElement, options = {}) {
    const speed = Number(options.speed || 3.5);
    const turnSpeed = Number(options.turnSpeed || 0.0022);
    const keys = new Set();
    let yaw = Number(options.yaw || 0);
    let pitch = Number(options.pitch || 0);

    const state = {
      active: false
    };

    domElement.addEventListener("click", () => {
      if (!state.active && domElement.requestPointerLock) {
        domElement.requestPointerLock();
      }
    });

    document.addEventListener("pointerlockchange", () => {
      state.active = document.pointerLockElement === domElement;
    });

    window.addEventListener("keydown", (event) => keys.add(event.key.toLowerCase()));
    window.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));

    window.addEventListener("mousemove", (event) => {
      if (!state.active) return;
      yaw -= event.movementX * turnSpeed;
      pitch = clamp(pitch - event.movementY * turnSpeed, -1.45, 1.45);
    });

    function update(dt) {
      const forward = (keys.has("w") ? 1 : 0) - (keys.has("s") ? 1 : 0);
      const strafe = (keys.has("d") ? 1 : 0) - (keys.has("a") ? 1 : 0);
      const dx = Math.cos(yaw) * forward + Math.cos(yaw + Math.PI * 0.5) * strafe;
      const dz = Math.sin(yaw) * forward + Math.sin(yaw + Math.PI * 0.5) * strafe;

      camera.position.x += dx * speed * dt;
      camera.position.z += dz * speed * dt;
      camera.rotation.order = "YXZ";
      camera.rotation.y = yaw;
      camera.rotation.x = pitch;
    }

    return {
      update,
      state
    };
  }

  return {
    createOrbitController,
    createFpsController
  };
})();
`
};

const state = {
  files: new Map(),
  folders: new Set(["src"]),
  openFiles: [],
  activeFile: null,
  explorerFilter: "",
  assets: [],
  selectedAssetId: null,
  sceneObjects: [],
  selectedSceneObjectId: null,
  sceneGrid: 32,
  sceneSnap: true,
  presets: BASE_PRESETS.map((preset) => ({ ...preset })),
  installedExtensions: new Set(),
  currentCompiler: "gcc-head",
  currentPresetId: "cpp17-standard",
  renderActive: true
};

const ui = {
  editor: null,
  compilerSelect: document.getElementById("compilerSelect"),
  presetSelect: document.getElementById("presetSelect"),
  applyPresetBtn: document.getElementById("applyPresetBtn"),
  compileBtn: document.getElementById("compileBtn"),
  explorerTree: document.getElementById("explorerTree"),
  addFileBtn: document.getElementById("addFileBtn"),
  addFolderBtn: document.getElementById("addFolderBtn"),
  renameFileBtn: document.getElementById("renameFileBtn"),
  duplicateFileBtn: document.getElementById("duplicateFileBtn"),
  deleteFileBtn: document.getElementById("deleteFileBtn"),
  explorerSearchInput: document.getElementById("explorerSearchInput"),
  new2dGameBtn: document.getElementById("new2dGameBtn"),
  new3dGameBtn: document.getElementById("new3dGameBtn"),
  openGameEntryBtn: document.getElementById("openGameEntryBtn"),
  assetImport: document.getElementById("assetImport"),
  tileWidthInput: document.getElementById("tileWidthInput"),
  tileHeightInput: document.getElementById("tileHeightInput"),
  buildTilesetBtn: document.getElementById("buildTilesetBtn"),
  clearAssetsBtn: document.getElementById("clearAssetsBtn"),
  assetBrowser: document.getElementById("assetBrowser"),
  add2dPhysicsBtn: document.getElementById("add2dPhysicsBtn"),
  add3dControlsBtn: document.getElementById("add3dControlsBtn"),
  fileTabs: document.getElementById("fileTabs"),
  folderImport: document.getElementById("folderImport"),
  fileImport: document.getElementById("fileImport"),
  exportProjectBtn: document.getElementById("exportProjectBtn"),
  newProjectBtn: document.getElementById("newProjectBtn"),
  extensionList: document.getElementById("extensionList"),
  extensionImport: document.getElementById("extensionImport"),
  stdinInput: document.getElementById("stdinInput"),
  rawFlagsInput: document.getElementById("rawFlagsInput"),
  outputConsole: document.getElementById("outputConsole"),
  gamePreview: document.getElementById("gamePreview"),
  gameConsole: document.getElementById("gameConsole"),
  runGameBtn: document.getElementById("runGameBtn"),
  stopGameBtn: document.getElementById("stopGameBtn"),
  sceneEditorCanvas: document.getElementById("sceneEditorCanvas"),
  saveSceneBtn: document.getElementById("saveSceneBtn"),
  clearSceneBtn: document.getElementById("clearSceneBtn"),
  sceneGridInput: document.getElementById("sceneGridInput"),
  sceneSnapInput: document.getElementById("sceneSnapInput"),
  compileStatus: document.getElementById("compileStatus"),
  clearOutputBtn: document.getElementById("clearOutputBtn"),
  renderCanvas: document.getElementById("renderCanvas"),
  toggleRenderBtn: document.getElementById("toggleRenderBtn"),
  bgAInput: document.getElementById("bgAInput"),
  bgBInput: document.getElementById("bgBInput"),
  glassInput: document.getElementById("glassInput"),
  glowInput: document.getElementById("glowInput"),
  customCssInput: document.getElementById("customCssInput"),
  applyCssBtn: document.getElementById("applyCssBtn"),
  resetCssBtn: document.getElementById("resetCssBtn"),
  customStyleTag: document.getElementById("custom-style-tag")
};

const assetImageCache = new Map();
const sceneEditorRuntime = {
  ctx: null,
  dragObjectId: null,
  dragOffsetX: 0,
  dragOffsetY: 0,
  movedDuringDrag: false
};

function debounce(fn, wait = 350) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

function normalizePath(path) {
  return path
    .replaceAll("\\", "/")
    .replace(/^\.\//, "")
    .replace(/^\/+/, "")
    .replace(/\/{2,}/g, "/")
    .trim();
}

function inferLanguage(path) {
  const ext = path.split(".").pop()?.toLowerCase() || "";
  if (["cpp", "cc", "cxx", "hpp", "hh", "h"].includes(ext)) {
    return "cpp";
  }
  if (["js", "ts"].includes(ext)) {
    return "javascript";
  }
  if (["json"].includes(ext)) {
    return "json";
  }
  if (["md"].includes(ext)) {
    return "markdown";
  }
  if (["html", "htm"].includes(ext)) {
    return "html";
  }
  return "plaintext";
}

function setStatus(text, kind) {
  ui.compileStatus.textContent = text;
  ui.compileStatus.className = `status-chip ${kind}`;
}

function ensureFolderPath(path) {
  const normalized = normalizePath(path);
  if (!normalized) {
    return;
  }

  const segments = normalized.split("/");
  let current = "";
  for (const segment of segments) {
    current = current ? `${current}/${segment}` : segment;
    state.folders.add(current);
  }
}

function createFileModel(path, content) {
  const uri = monaco.Uri.parse(`inmemory://model/${path}`);
  const language = inferLanguage(path);
  const existing = monaco.editor.getModel(uri);
  if (existing) {
    existing.setValue(content);
    monaco.editor.setModelLanguage(existing, language);
    return existing;
  }

  const model = monaco.editor.createModel(content, language, uri);
  model.onDidChangeContent(debouncedPersist);
  return model;
}

function addFile(path, content = "", openAfter = true) {
  const normalizedPath = normalizePath(path);
  if (!normalizedPath) {
    return;
  }

  const folderPath = normalizedPath.includes("/")
    ? normalizedPath.slice(0, normalizedPath.lastIndexOf("/"))
    : "";
  ensureFolderPath(folderPath);

  let model = null;
  if (window.monaco) {
    model = createFileModel(normalizedPath, content);
  }

  state.files.set(normalizedPath, {
    path: normalizedPath,
    model,
    content
  });

  if (openAfter) {
    openFile(normalizedPath);
  }

  renderExplorer();
  renderTabs();
  persistState();
}

function openFile(path) {
  const file = state.files.get(path);
  if (!file || !ui.editor) {
    return;
  }

  if (!file.model) {
    file.model = createFileModel(path, file.content || "");
  }

  ui.editor.setModel(file.model);
  state.activeFile = path;

  if (!state.openFiles.includes(path)) {
    state.openFiles.push(path);
  }

  renderExplorer();
  renderTabs();
}

function closeFile(path) {
  state.openFiles = state.openFiles.filter((item) => item !== path);
  if (state.activeFile === path) {
    const fallback = state.openFiles[0] || [...state.files.keys()][0] || null;
    if (fallback) {
      openFile(fallback);
    }
  }
  renderTabs();
}

function getFileContent(fileRecord) {
  if (fileRecord?.model) {
    return fileRecord.model.getValue();
  }
  return fileRecord?.content || "";
}

function renderTabs() {
  ui.fileTabs.innerHTML = "";
  if (state.openFiles.length === 0) {
    return;
  }

  for (const path of state.openFiles) {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = `file-tab ${path === state.activeFile ? "active" : ""}`;
    tab.textContent = path.split("/").pop() || path;
    tab.title = path;
    tab.addEventListener("click", () => openFile(path));
    tab.addEventListener("auxclick", (event) => {
      if (event.button === 1) {
        closeFile(path);
      }
    });
    ui.fileTabs.appendChild(tab);
  }
}

function dirnamePath(path) {
  const normalized = normalizePath(path);
  if (!normalized.includes("/")) {
    return "";
  }
  return normalized.slice(0, normalized.lastIndexOf("/"));
}

function resolveRelativePath(baseFilePath, targetPath) {
  const cleanTarget = (targetPath || "").trim();
  if (!cleanTarget || /^(https?:|data:|blob:|\/\/|\/)/i.test(cleanTarget)) {
    return null;
  }

  const baseDir = dirnamePath(baseFilePath);
  const parts = `${baseDir ? `${baseDir}/` : ""}${cleanTarget}`.split("/");
  const resolved = [];

  for (const part of parts) {
    if (!part || part === ".") {
      continue;
    }
    if (part === "..") {
      resolved.pop();
      continue;
    }
    resolved.push(part);
  }

  return resolved.join("/");
}

function buildCopyPath(path) {
  const normalized = normalizePath(path);
  const dot = normalized.lastIndexOf(".");
  const slash = normalized.lastIndexOf("/");
  const hasExt = dot > slash;
  const base = hasExt ? normalized.slice(0, dot) : normalized;
  const ext = hasExt ? normalized.slice(dot) : "";

  let index = 1;
  let candidate = `${base}_copy${ext}`;
  while (state.files.has(candidate)) {
    index += 1;
    candidate = `${base}_copy${index}${ext}`;
  }
  return candidate;
}

function upsertFile(path, content) {
  const normalized = normalizePath(path);
  if (!normalized) {
    return false;
  }

  if (!state.files.has(normalized)) {
    addFile(normalized, content, false);
    return true;
  }

  const replace = window.confirm(`${normalized} already exists. Replace it?`);
  if (!replace) {
    return false;
  }

  const existing = state.files.get(normalized);
  if (!existing.model) {
    existing.model = createFileModel(normalized, existing.content || "");
  }
  existing.model.setValue(content);
  existing.content = content;
  return true;
}

function buildId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function getAssetById(assetId) {
  return state.assets.find((asset) => asset.id === assetId) || null;
}

function writeFileSilently(path, content, openAfter = false) {
  const normalized = normalizePath(path);
  if (!normalized) {
    return;
  }

  if (!state.files.has(normalized)) {
    addFile(normalized, content, false);
  } else {
    const record = state.files.get(normalized);
    if (!record.model) {
      record.model = createFileModel(normalized, getFileContent(record));
    }
    record.model.setValue(content);
    record.content = content;
  }

  if (openAfter) {
    openFile(normalized);
  }

  renderExplorer();
  renderTabs();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function ensureScriptTagInHtml(htmlText, scriptPath) {
  const existsPattern = new RegExp(`<script\\b[^>]*src=["']${escapeRegExp(scriptPath)}["'][^>]*>\\s*</script>`, "i");
  if (existsPattern.test(htmlText)) {
    return htmlText;
  }

  const gameScriptPattern = /<script\b[^>]*src=["']game\.js["'][^>]*>\s*<\/script>/i;
  if (gameScriptPattern.test(htmlText)) {
    return htmlText.replace(gameScriptPattern, `<script src="${scriptPath}"></script>\n    $&`);
  }

  if (/<\/body>/i.test(htmlText)) {
    return htmlText.replace(/<\/body>/i, `  <script src="${scriptPath}"></script>\n</body>`);
  }

  return `${htmlText}\n<script src="${scriptPath}"></script>`;
}

function renameActiveFile() {
  if (!state.activeFile || !state.files.has(state.activeFile)) {
    window.alert("Open a file first.");
    return;
  }

  const oldPath = state.activeFile;
  const proposed = window.prompt("Rename file to", oldPath);
  const newPath = normalizePath(proposed || "");

  if (!newPath || newPath === oldPath) {
    return;
  }

  if (state.files.has(newPath)) {
    window.alert("A file already exists at that path.");
    return;
  }

  const oldRecord = state.files.get(oldPath);
  const content = getFileContent(oldRecord);
  if (oldRecord.model) {
    oldRecord.model.dispose();
  }

  state.files.delete(oldPath);
  state.openFiles = state.openFiles.filter((item) => item !== oldPath);

  addFile(newPath, content, true);
  renderExplorer();
  renderTabs();
  persistState();
}

function duplicateActiveFile() {
  if (!state.activeFile || !state.files.has(state.activeFile)) {
    window.alert("Open a file first.");
    return;
  }

  const source = state.files.get(state.activeFile);
  const targetPath = normalizePath(
    window.prompt("Duplicate file as", buildCopyPath(state.activeFile)) || ""
  );

  if (!targetPath) {
    return;
  }
  if (state.files.has(targetPath)) {
    window.alert("A file already exists at that path.");
    return;
  }

  addFile(targetPath, getFileContent(source), true);
}

function deleteActiveFile() {
  if (!state.activeFile || !state.files.has(state.activeFile)) {
    window.alert("Open a file first.");
    return;
  }

  const targetPath = state.activeFile;
  const confirmed = window.confirm(`Delete ${targetPath}?`);
  if (!confirmed) {
    return;
  }

  const file = state.files.get(targetPath);
  if (file?.model) {
    file.model.dispose();
  }

  state.files.delete(targetPath);
  state.openFiles = state.openFiles.filter((item) => item !== targetPath);
  state.activeFile = null;

  const fallback = state.openFiles[0] || [...state.files.keys()][0] || null;
  if (fallback) {
    openFile(fallback);
  } else if (ui.editor) {
    ui.editor.setModel(null);
  }

  renderExplorer();
  renderTabs();
  persistState();
}

function buildTree() {
  const root = {
    folders: new Map(),
    files: []
  };

  const folderPaths = [...state.folders].sort((a, b) => a.localeCompare(b));
  for (const folderPath of folderPaths) {
    const parts = folderPath.split("/");
    let pointer = root;
    for (const part of parts) {
      if (!pointer.folders.has(part)) {
        pointer.folders.set(part, { folders: new Map(), files: [] });
      }
      pointer = pointer.folders.get(part);
    }
  }

  const filePaths = [...state.files.keys()].sort((a, b) => a.localeCompare(b));
  for (const filePath of filePaths) {
    const parts = filePath.split("/");
    const fileName = parts.pop();
    let pointer = root;
    for (const folder of parts) {
      if (!pointer.folders.has(folder)) {
        pointer.folders.set(folder, { folders: new Map(), files: [] });
      }
      pointer = pointer.folders.get(folder);
    }
    pointer.files.push(fileName);
  }

  return root;
}

function renderTreeNode(node, currentPath = "") {
  const list = document.createElement("ul");
  list.className = "explorer-list";

  const folders = [...node.folders.entries()].sort(([a], [b]) => a.localeCompare(b));
  for (const [folderName, folderNode] of folders) {
    const folderPath = currentPath ? `${currentPath}/${folderName}` : folderName;
    const item = document.createElement("li");
    item.className = "explorer-node";

    const label = document.createElement("div");
    label.className = "explorer-item folder";
    label.innerHTML = `<span class="explorer-icon">D</span><span>${folderName}</span>`;

    item.appendChild(label);
    item.appendChild(renderTreeNode(folderNode, folderPath));
    list.appendChild(item);
  }

  for (const fileName of node.files) {
    const filePath = currentPath ? `${currentPath}/${fileName}` : fileName;
    const item = document.createElement("li");
    item.className = "explorer-node";

    const label = document.createElement("div");
    const activeClass = filePath === state.activeFile ? "active" : "";
    label.className = `explorer-item file ${activeClass}`.trim();
    label.innerHTML = `<span class="explorer-icon">F</span><span>${fileName}</span>`;
    label.title = filePath;
    label.addEventListener("click", () => openFile(filePath));

    item.appendChild(label);
    list.appendChild(item);
  }

  return list;
}

function renderFilteredExplorer() {
  const query = state.explorerFilter.trim().toLowerCase();
  const list = document.createElement("ul");
  list.className = "explorer-list";

  const matchedFiles = [...state.files.keys()]
    .filter((path) => path.toLowerCase().includes(query))
    .sort((a, b) => a.localeCompare(b));

  if (matchedFiles.length === 0) {
    const empty = document.createElement("div");
    empty.className = "explorer-item";
    empty.textContent = "No matching files.";
    ui.explorerTree.appendChild(empty);
    return;
  }

  for (const filePath of matchedFiles) {
    const item = document.createElement("li");
    item.className = "explorer-node";

    const label = document.createElement("div");
    const activeClass = filePath === state.activeFile ? "active" : "";
    label.className = `explorer-item file ${activeClass}`.trim();
    label.innerHTML = `<span class="explorer-icon">F</span><span>${filePath.split("/").pop()}</span>`;
    label.title = filePath;
    label.addEventListener("click", () => openFile(filePath));

    const pathNote = document.createElement("div");
    pathNote.className = "explorer-path-note";
    pathNote.textContent = filePath;

    item.appendChild(label);
    item.appendChild(pathNote);
    list.appendChild(item);
  }

  ui.explorerTree.appendChild(list);
}

function renderExplorer() {
  ui.explorerTree.innerHTML = "";

  if (state.explorerFilter.trim()) {
    renderFilteredExplorer();
    return;
  }

  const tree = buildTree();
  ui.explorerTree.appendChild(renderTreeNode(tree));
}

function refreshCompilerSelect() {
  ui.compilerSelect.innerHTML = "";
  for (const compiler of COMPILERS) {
    const option = document.createElement("option");
    option.value = compiler.id;
    option.textContent = compiler.label;
    if (compiler.id === state.currentCompiler) {
      option.selected = true;
    }
    ui.compilerSelect.appendChild(option);
  }
}

function refreshPresetSelect() {
  ui.presetSelect.innerHTML = "";
  for (const preset of state.presets) {
    const option = document.createElement("option");
    option.value = preset.id;
    option.textContent = preset.name;
    if (preset.id === state.currentPresetId) {
      option.selected = true;
    }
    ui.presetSelect.appendChild(option);
  }
}

function getPresetById(id) {
  return state.presets.find((preset) => preset.id === id) || state.presets[0];
}

function chooseMainFile() {
  if (state.activeFile && inferLanguage(state.activeFile) === "cpp") {
    return state.activeFile;
  }

  const cppFile = [...state.files.keys()].find((path) => inferLanguage(path) === "cpp");
  return cppFile || [...state.files.keys()][0];
}

function clearAllMarkers() {
  for (const fileRecord of state.files.values()) {
    if (fileRecord.model) {
      monaco.editor.setModelMarkers(fileRecord.model, "cpp-compile", []);
    }
  }
}

function parseDiagnostics(rawText, mainFilePath) {
  const grouped = new Map();
  const regex = /(^|\n)([^:\n]+):(\d+):(\d+):\s*(fatal error|error|warning|note):\s*([^\n]+)/g;
  let match = regex.exec(rawText);

  while (match) {
    let file = normalizePath(match[2].trim());
    const line = Number(match[3]);
    const col = Number(match[4]);
    const severityText = match[5];
    const message = match[6];

    if (["prog.cc", "<stdin>", "main.cpp"].includes(file)) {
      file = mainFilePath;
    }

    if (!grouped.has(file)) {
      grouped.set(file, []);
    }

    const severity = severityText.includes("warning")
      ? monaco.MarkerSeverity.Warning
      : monaco.MarkerSeverity.Error;

    grouped.get(file).push({
      startLineNumber: line,
      startColumn: col,
      endLineNumber: line,
      endColumn: col + 1,
      message,
      severity,
      source: "compiler"
    });

    match = regex.exec(rawText);
  }

  return grouped;
}

function applyDiagnostics(diagnosticText, mainFilePath) {
  clearAllMarkers();
  if (!diagnosticText.trim()) {
    return;
  }

  const grouped = parseDiagnostics(diagnosticText, mainFilePath);

  for (const [path, markers] of grouped.entries()) {
    const fileRecord = state.files.get(path);
    if (!fileRecord) {
      continue;
    }
    if (!fileRecord.model) {
      fileRecord.model = createFileModel(path, fileRecord.content || "");
    }
    monaco.editor.setModelMarkers(fileRecord.model, "cpp-compile", markers);
  }
}

function printOutput(lines) {
  ui.outputConsole.textContent = lines.filter(Boolean).join("\n\n").trim();
}

function safeJsonForScript(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function getCanvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY
  };
}

function sanitizeBaseName(name) {
  return name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "") || "asset";
}

function serializeAssetsForRuntime() {
  return state.assets.map((asset) => ({
    id: asset.id,
    name: asset.name,
    dataUrl: asset.dataUrl,
    width: asset.width,
    height: asset.height
  }));
}

function getSceneObjectById(objectId) {
  return state.sceneObjects.find((item) => item.id === objectId) || null;
}

function snapCoordinate(value) {
  if (!state.sceneSnap || !state.sceneGrid) {
    return value;
  }
  return Math.round(value / state.sceneGrid) * state.sceneGrid;
}

function getSceneAssetImage(assetId) {
  if (assetImageCache.has(assetId)) {
    return assetImageCache.get(assetId);
  }

  const asset = getAssetById(assetId);
  if (!asset) {
    return null;
  }

  const image = new Image();
  image.src = asset.dataUrl;
  image.onload = () => {
    drawSceneEditor();
  };
  assetImageCache.set(assetId, image);
  return image;
}

function drawSceneEditor() {
  const canvas = ui.sceneEditorCanvas;
  const ctx = sceneEditorRuntime.ctx;
  if (!canvas || !ctx) {
    return;
  }

  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#1b2332");
  gradient.addColorStop(1, "#0d1118");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const step = Math.max(8, Number(state.sceneGrid) || 32);
  ctx.strokeStyle = "rgba(205, 216, 236, 0.1)";
  ctx.lineWidth = 1;
  for (let x = 0; x < canvas.width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(canvas.width, y + 0.5);
    ctx.stroke();
  }

  for (const object of state.sceneObjects) {
    const x = Number(object.x) || 0;
    const y = Number(object.y) || 0;
    const w = Math.max(8, Number(object.w) || 32);
    const h = Math.max(8, Number(object.h) || 32);
    const image = getSceneAssetImage(object.assetId);

    if (image && image.complete) {
      ctx.drawImage(image, x - w * 0.5, y - h * 0.5, w, h);
    } else {
      ctx.fillStyle = "rgba(196, 206, 225, 0.56)";
      ctx.fillRect(x - w * 0.5, y - h * 0.5, w, h);
    }

    const isSelected = object.id === state.selectedSceneObjectId;
    if (isSelected) {
      ctx.strokeStyle = "rgba(236, 243, 255, 0.96)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - w * 0.5 - 1, y - h * 0.5 - 1, w + 2, h + 2);
    }
  }

  if (state.sceneObjects.length === 0) {
    ctx.fillStyle = "rgba(218, 227, 244, 0.75)";
    ctx.font = "600 15px Space Grotesk";
    ctx.fillText("Drag assets here to place props", 20, 32);
  }
}

function hitTestSceneObject(x, y) {
  for (let i = state.sceneObjects.length - 1; i >= 0; i -= 1) {
    const object = state.sceneObjects[i];
    const w = Math.max(8, Number(object.w) || 32);
    const h = Math.max(8, Number(object.h) || 32);
    if (
      x >= object.x - w * 0.5 &&
      x <= object.x + w * 0.5 &&
      y >= object.y - h * 0.5 &&
      y <= object.y + h * 0.5
    ) {
      return object;
    }
  }
  return null;
}

function addSceneObject(assetId, x, y) {
  const asset = getAssetById(assetId);
  if (!asset) {
    return;
  }

  const maxSize = 120;
  const scale = Math.min(maxSize / asset.width, maxSize / asset.height, 1);
  const w = Math.max(16, Math.round(asset.width * scale));
  const h = Math.max(16, Math.round(asset.height * scale));

  const object = {
    id: buildId("scene"),
    assetId,
    x: snapCoordinate(x),
    y: snapCoordinate(y),
    w,
    h
  };

  state.sceneObjects.push(object);
  state.selectedSceneObjectId = object.id;
  drawSceneEditor();
  persistState();
}

function renderAssetBrowser() {
  if (!ui.assetBrowser) {
    return;
  }

  ui.assetBrowser.innerHTML = "";

  if (state.assets.length === 0) {
    const empty = document.createElement("div");
    empty.className = "asset-meta";
    empty.textContent = "Import PNG/JPG sprite assets to start building a scene.";
    ui.assetBrowser.appendChild(empty);
    return;
  }

  for (const asset of state.assets) {
    const card = document.createElement("article");
    const selectedClass = asset.id === state.selectedAssetId ? "active" : "";
    card.className = `asset-card ${selectedClass}`.trim();
    card.draggable = true;

    card.addEventListener("click", () => {
      state.selectedAssetId = asset.id;
      renderAssetBrowser();
    });

    card.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", asset.id);
      event.dataTransfer.effectAllowed = "copy";
      state.selectedAssetId = asset.id;
      renderAssetBrowser();
    });

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "asset-thumb-wrap";

    const thumb = document.createElement("img");
    thumb.className = "asset-thumb";
    thumb.src = asset.dataUrl;
    thumb.alt = asset.name;

    const meta = document.createElement("div");
    meta.className = "asset-meta";
    meta.innerHTML = `<strong>${asset.name}</strong><span>${asset.width} x ${asset.height}</span>`;

    thumbWrap.appendChild(thumb);
    card.appendChild(thumbWrap);
    card.appendChild(meta);
    ui.assetBrowser.appendChild(card);
  }
}

async function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

async function getImageSize(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => reject(new Error("Invalid image asset"));
    image.src = dataUrl;
  });
}

async function importSpriteAssets(fileList) {
  const files = [...fileList].filter((file) => file.type.startsWith("image/"));
  if (files.length === 0) {
    return;
  }

  for (const file of files) {
    const dataUrl = await fileToDataUrl(file);
    const size = await getImageSize(dataUrl);

    state.assets.push({
      id: buildId("asset"),
      name: file.name,
      type: file.type,
      dataUrl,
      width: size.width,
      height: size.height
    });
  }

  state.selectedAssetId = state.assets[state.assets.length - 1]?.id || state.selectedAssetId;
  renderAssetBrowser();
  drawSceneEditor();
  persistState();
  appendGameLog(`Imported ${files.length} asset(s)`);
}

function clearAssets() {
  if (state.assets.length === 0) {
    return;
  }

  const confirmed = window.confirm("Clear all imported assets and scene objects?");
  if (!confirmed) {
    return;
  }

  state.assets = [];
  state.selectedAssetId = null;
  state.sceneObjects = [];
  state.selectedSceneObjectId = null;
  assetImageCache.clear();
  renderAssetBrowser();
  drawSceneEditor();
  persistState();
  appendGameLog("Assets cleared");
}

function buildTilesetMetadata() {
  if (!state.selectedAssetId) {
    window.alert("Select an asset first.");
    return;
  }

  const asset = getAssetById(state.selectedAssetId);
  if (!asset) {
    return;
  }

  const tileWidth = Math.max(1, Number(ui.tileWidthInput.value) || 32);
  const tileHeight = Math.max(1, Number(ui.tileHeightInput.value) || 32);
  const columns = Math.floor(asset.width / tileWidth);
  const rows = Math.floor(asset.height / tileHeight);

  if (columns < 1 || rows < 1) {
    window.alert("Tile size is larger than the selected image.");
    return;
  }

  const frames = [];
  let index = 0;
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      frames.push({
        frame: index,
        x: x * tileWidth,
        y: y * tileHeight,
        w: tileWidth,
        h: tileHeight
      });
      index += 1;
    }
  }

  const metadata = {
    sourceAssetId: asset.id,
    sourceName: asset.name,
    imageWidth: asset.width,
    imageHeight: asset.height,
    tileWidth,
    tileHeight,
    columns,
    rows,
    totalFrames: frames.length,
    frames
  };

  const tilesetPath = `games/2d/assets/${sanitizeBaseName(asset.name)}.tileset.json`;
  writeFileSilently(tilesetPath, JSON.stringify(metadata, null, 2), true);
  persistState();
  appendGameLog(`Tileset metadata saved: ${tilesetPath}`);
}

function clearSceneEditor() {
  if (state.sceneObjects.length === 0) {
    return;
  }

  const confirmed = window.confirm("Clear all placed scene objects?");
  if (!confirmed) {
    return;
  }

  state.sceneObjects = [];
  state.selectedSceneObjectId = null;
  drawSceneEditor();
  persistState();
}

function saveSceneToProject() {
  const scenePayload = {
    grid: state.sceneGrid,
    snap: state.sceneSnap,
    objects: state.sceneObjects.map((item) => ({
      id: item.id,
      assetId: item.assetId,
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h
    }))
  };

  writeFileSilently("games/2d/scene.json", JSON.stringify(scenePayload, null, 2), false);

  const generated = [
    `window.NEBULA_ASSETS = ${safeJsonForScript(serializeAssetsForRuntime())};`,
    `window.NEBULA_SCENE_OBJECTS = ${safeJsonForScript(scenePayload.objects)};`
  ].join("\n");

  writeFileSilently("games/2d/scene.generated.js", `${generated}\n`, false);

  if (state.files.has("games/2d/index.html")) {
    const htmlRecord = state.files.get("games/2d/index.html");
    const updatedHtml = ensureScriptTagInHtml(getFileContent(htmlRecord), "scene.generated.js");
    writeFileSilently("games/2d/index.html", updatedHtml, false);
  }

  persistState();
  appendGameLog("Scene saved to games/2d/scene.json and games/2d/scene.generated.js");
}

function handleSceneCanvasPointerDown(event) {
  const canvas = ui.sceneEditorCanvas;
  if (!canvas) {
    return;
  }

  const point = getCanvasPoint(canvas, event);
  const hit = hitTestSceneObject(point.x, point.y);

  if (!hit) {
    state.selectedSceneObjectId = null;
    drawSceneEditor();
    return;
  }

  state.selectedSceneObjectId = hit.id;
  sceneEditorRuntime.dragObjectId = hit.id;
  sceneEditorRuntime.dragOffsetX = point.x - hit.x;
  sceneEditorRuntime.dragOffsetY = point.y - hit.y;
  sceneEditorRuntime.movedDuringDrag = false;
  drawSceneEditor();
}

function handleSceneCanvasPointerMove(event) {
  if (!sceneEditorRuntime.dragObjectId) {
    return;
  }

  const canvas = ui.sceneEditorCanvas;
  if (!canvas) {
    return;
  }

  const point = getCanvasPoint(canvas, event);
  const target = getSceneObjectById(sceneEditorRuntime.dragObjectId);
  if (!target) {
    return;
  }

  target.x = snapCoordinate(point.x - sceneEditorRuntime.dragOffsetX);
  target.y = snapCoordinate(point.y - sceneEditorRuntime.dragOffsetY);
  sceneEditorRuntime.movedDuringDrag = true;
  drawSceneEditor();
}

function handleSceneCanvasPointerUp() {
  if (!sceneEditorRuntime.dragObjectId) {
    return;
  }

  const moved = sceneEditorRuntime.movedDuringDrag;
  sceneEditorRuntime.dragObjectId = null;
  sceneEditorRuntime.movedDuringDrag = false;
  if (moved) {
    persistState();
  }
}

function handleSceneCanvasDrop(event) {
  event.preventDefault();
  const assetId = event.dataTransfer.getData("text/plain");
  if (!assetId) {
    return;
  }

  const point = getCanvasPoint(ui.sceneEditorCanvas, event);
  addSceneObject(assetId, point.x, point.y);
}

function handleSceneCanvasWheel(event) {
  if (!state.selectedSceneObjectId) {
    return;
  }

  const object = getSceneObjectById(state.selectedSceneObjectId);
  if (!object) {
    return;
  }

  event.preventDefault();
  const ratio = event.deltaY < 0 ? 1.08 : 0.92;
  object.w = Math.max(8, Math.round(object.w * ratio));
  object.h = Math.max(8, Math.round(object.h * ratio));
  drawSceneEditor();
  persistState();
}

function handleSceneDeleteKey(event) {
  const activeTag = document.activeElement?.tagName?.toLowerCase() || "";
  if (["input", "textarea", "select"].includes(activeTag)) {
    return;
  }

  if (!state.selectedSceneObjectId) {
    return;
  }

  if (!["Delete", "Backspace"].includes(event.key)) {
    return;
  }

  state.sceneObjects = state.sceneObjects.filter((item) => item.id !== state.selectedSceneObjectId);
  state.selectedSceneObjectId = null;
  drawSceneEditor();
  persistState();
}

function initSceneEditor() {
  const canvas = ui.sceneEditorCanvas;
  if (!canvas) {
    return;
  }

  sceneEditorRuntime.ctx = canvas.getContext("2d");
  if (!sceneEditorRuntime.ctx) {
    return;
  }

  canvas.addEventListener("dragover", (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  });

  canvas.addEventListener("drop", handleSceneCanvasDrop);
  canvas.addEventListener("mousedown", handleSceneCanvasPointerDown);
  canvas.addEventListener("wheel", handleSceneCanvasWheel, { passive: false });
  window.addEventListener("mousemove", handleSceneCanvasPointerMove);
  window.addEventListener("mouseup", handleSceneCanvasPointerUp);
  window.addEventListener("keydown", handleSceneDeleteKey);

  ui.sceneGridInput.value = String(state.sceneGrid);
  ui.sceneSnapInput.checked = state.sceneSnap;

  drawSceneEditor();
}

function appendGameLog(message) {
  if (!ui.gameConsole) {
    return;
  }

  const stamp = new Date().toLocaleTimeString();
  const line = `[${stamp}] ${message}`;
  const lines = ui.gameConsole.textContent ? ui.gameConsole.textContent.split("\n") : [];
  lines.push(line);

  // Keep the game log small enough to stay snappy on low-end devices.
  const sliced = lines.slice(-140);
  ui.gameConsole.textContent = sliced.join("\n").trim();
  ui.gameConsole.scrollTop = ui.gameConsole.scrollHeight;
}

function buildProjectContentMap() {
  const contentMap = new Map();
  for (const [path, record] of state.files.entries()) {
    contentMap.set(path, getFileContent(record));
  }
  return contentMap;
}

function inlinePreviewAssets(htmlText, htmlPath, contentMap) {
  let output = htmlText;

  output = output.replace(
    /<link\b([^>]*?)href=["']([^"']+)["']([^>]*?)>/gi,
    (fullTag, before, href, after) => {
      const resolvedPath = resolveRelativePath(htmlPath, href);
      if (!resolvedPath || !contentMap.has(resolvedPath)) {
        return fullTag;
      }
      const css = contentMap.get(resolvedPath);
      return `<style data-inline-source="${resolvedPath}">\n${css}\n</style>`;
    }
  );

  output = output.replace(
    /<script\b([^>]*?)src=["']([^"']+)["']([^>]*)>\s*<\/script>/gi,
    (fullTag, before, src, after) => {
      const resolvedPath = resolveRelativePath(htmlPath, src);
      if (!resolvedPath || !contentMap.has(resolvedPath)) {
        return fullTag;
      }
      const script = contentMap.get(resolvedPath);
      return `<script data-inline-source="${resolvedPath}">\n${script}\n</script>`;
    }
  );

  return output;
}

function withConsoleBridge(htmlText) {
  const bridgeScript = `<script>(function(){
  const normalize = (value) => {
    if (typeof value === "string") return value;
    try { return JSON.stringify(value); } catch (error) { return String(value); }
  };
  const send = (type, args) => {
    try {
      parent.postMessage({ source: "nebula-game-console", type, args: args.map(normalize) }, "*");
    } catch (error) {
      // Ignore cross-context restrictions if a browser blocks this path.
    }
  };

  ["log", "warn", "error"].forEach((method) => {
    const original = console[method];
    console[method] = (...args) => {
      send(method, args);
      original.apply(console, args);
    };
  });

  window.addEventListener("error", (event) => {
    send("error", [event.message]);
  });

  window.addEventListener("unhandledrejection", (event) => {
    send("error", [String(event.reason)]);
  });
})();</script>`;

  if (/<head[^>]*>/i.test(htmlText)) {
    return htmlText.replace(/<head([^>]*)>/i, `<head$1>${bridgeScript}`);
  }

  return `${bridgeScript}\n${htmlText}`;
}

function injectEditorRuntimeData(htmlText) {
  const runtimeScript = [
    `<script>window.NEBULA_ASSETS = ${safeJsonForScript(serializeAssetsForRuntime())};`,
    `window.NEBULA_SCENE_OBJECTS = ${safeJsonForScript(state.sceneObjects)};</script>`
  ].join("\n");

  if (/<head[^>]*>/i.test(htmlText)) {
    return htmlText.replace(/<head([^>]*)>/i, `<head$1>${runtimeScript}`);
  }

  return `${runtimeScript}\n${htmlText}`;
}

function apply2DPhysicsPack() {
  if (!state.files.has("games/2d/index.html")) {
    createGameStarter(GAME_2D_FILES, "games/2d/game.js");
  }

  for (const [path, content] of Object.entries(PHYSICS_2D_PACK_FILES)) {
    writeFileSilently(path, content, false);
  }

  const indexPath = "games/2d/index.html";
  if (state.files.has(indexPath)) {
    const html = getFileContent(state.files.get(indexPath));
    const updated = ensureScriptTagInHtml(html, "physics2d-lite.js");
    writeFileSilently(indexPath, updated, false);
  }

  appendGameLog("2D physics helper pack added");
  writeFileSilently("games/2d/physics2d-lite.js", PHYSICS_2D_PACK_FILES["games/2d/physics2d-lite.js"], true);
  persistState();
}

function apply3DControlPack() {
  if (!state.files.has("games/3d/index.html")) {
    createGameStarter(GAME_3D_FILES, "games/3d/game.js");
  }

  for (const [path, content] of Object.entries(CONTROLS_3D_PACK_FILES)) {
    writeFileSilently(path, content, false);
  }

  const indexPath = "games/3d/index.html";
  if (state.files.has(indexPath)) {
    const html = getFileContent(state.files.get(indexPath));
    const updated = ensureScriptTagInHtml(html, "controllers-lite.js");
    writeFileSilently(indexPath, updated, false);
  }

  appendGameLog("3D controller pack added (Orbit + FPS)");
  writeFileSilently("games/3d/controllers-lite.js", CONTROLS_3D_PACK_FILES["games/3d/controllers-lite.js"], true);
  persistState();
}

function findGameEntryPath() {
  const candidates = [];
  if (state.activeFile && inferLanguage(state.activeFile) === "html") {
    candidates.push(state.activeFile);
  }

  candidates.push(
    "games/2d/index.html",
    "games/3d/index.html",
    "game/index.html",
    "index.html"
  );

  for (const path of candidates) {
    if (state.files.has(path)) {
      return path;
    }
  }

  return [...state.files.keys()].find((path) => inferLanguage(path) === "html") || null;
}

function openGameEntryFile() {
  const entry = findGameEntryPath();
  if (!entry) {
    window.alert("No HTML game entry file found yet.");
    return;
  }

  openFile(entry);
}

function stopGamePreview() {
  if (!ui.gamePreview) {
    return;
  }
  ui.gamePreview.srcdoc = "<html><body style='margin:0;background:#0a0d12;color:#d7e2fb;font-family:Space Grotesk,sans-serif;display:grid;place-items:center;'>Game preview stopped.</body></html>";
  appendGameLog("Preview stopped");
}

function runGamePreview() {
  const entryPath = findGameEntryPath();
  if (!entryPath) {
    window.alert("No HTML game entry file found. Create a starter first.");
    return;
  }

  const entryRecord = state.files.get(entryPath);
  const html = getFileContent(entryRecord);
  if (!html.trim()) {
    window.alert("The entry HTML file is empty.");
    return;
  }

  const contentMap = buildProjectContentMap();
  const inlined = inlinePreviewAssets(html, entryPath, contentMap);
  const withRuntime = injectEditorRuntimeData(inlined);
  const srcdoc = withConsoleBridge(withRuntime);

  ui.gamePreview.srcdoc = srcdoc;
  appendGameLog(`Running ${entryPath}`);
}

function createGameStarter(files, focusFile) {
  let changed = false;
  for (const [path, content] of Object.entries(files)) {
    const updated = upsertFile(path, content);
    changed = changed || updated;
  }

  if (!changed) {
    return;
  }

  openFile(focusFile);
  renderExplorer();
  persistState();
}

function create2DGameStarter() {
  createGameStarter(GAME_2D_FILES, "games/2d/game.js");
  appendGameLog("2D starter files created");
}

function create3DGameStarter() {
  createGameStarter(GAME_3D_FILES, "games/3d/game.js");
  appendGameLog("3D starter files created");
}

function handleGamePreviewMessage(event) {
  const payload = event.data;
  if (!payload || payload.source !== "nebula-game-console") {
    return;
  }

  const args = Array.isArray(payload.args) ? payload.args.join(" ") : String(payload.args || "");
  appendGameLog(`${String(payload.type || "log").toUpperCase()}: ${args}`);
}

let monacoWorkerProxyUrl = null;

function ensureMonacoWorkerProxyUrl() {
  if (monacoWorkerProxyUrl) {
    return monacoWorkerProxyUrl;
  }

  const workerBootstrap = [
    `self.MonacoEnvironment = { baseUrl: \"${MONACO_BASE_URL}\" };`,
    `importScripts(\"${MONACO_BASE_URL}/vs/base/worker/workerMain.js\");`
  ].join("\n");

  const blob = new Blob([workerBootstrap], { type: "text/javascript" });
  monacoWorkerProxyUrl = URL.createObjectURL(blob);
  return monacoWorkerProxyUrl;
}

async function compileProject() {
  const mainPath = chooseMainFile();
  if (!mainPath) {
    setStatus("No source", "error");
    ui.outputConsole.textContent = "Create a C++ source file before compiling.";
    return;
  }

  const preset = getPresetById(state.currentPresetId);
  const compiler = ui.compilerSelect.value || preset.compiler || state.currentCompiler;
  const stdin = ui.stdinInput.value;
  const rawFlags = [preset.rawFlags, ui.rawFlagsInput.value].filter(Boolean).join(" ").trim();

  const allFiles = [...state.files.entries()];
  const mainRecord = state.files.get(mainPath);
  const mainCode = getFileContent(mainRecord);
  const supportFiles = allFiles
    .filter(([path]) => path !== mainPath)
    .map(([path, record]) => ({ file: path, code: getFileContent(record) }));

  const payload = {
    compiler,
    code: mainCode,
    codes: supportFiles,
    options: preset.options,
    stdin,
    "compiler-option-raw": rawFlags,
    "runtime-option-raw": ""
  };

  setStatus("Running", "running");
  ui.compileBtn.disabled = true;
  printOutput(["Compiling project in cloud backend..."]);

  try {
    const response = await fetch("https://wandbox.org/api/compile.json", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Compile API returned HTTP ${response.status}`);
    }

    const result = await response.json();
    const compilerText = [
      result.compiler_output,
      result.compiler_error,
      result.compiler_message
    ]
      .filter(Boolean)
      .join("\n");

    const runtimeText = [
      result.program_output,
      result.program_error,
      result.program_message
    ]
      .filter(Boolean)
      .join("\n");

    applyDiagnostics(compilerText, mainPath);

    const success = result.status === "0" || result.status === 0;
    setStatus(success ? "Success" : "Failed", success ? "success" : "error");

    printOutput([
      `[Compiler] ${compiler}`,
      `[Preset] ${preset.name}`,
      `[Status] ${success ? "success" : "failed"}`,
      compilerText ? `[Compiler Log]\n${compilerText}` : "[Compiler Log]\nNo compiler diagnostics.",
      runtimeText ? `[Program Output]\n${runtimeText}` : "[Program Output]\nNo runtime output."
    ]);
  } catch (error) {
    setStatus("API Error", "error");
    clearAllMarkers();
    printOutput([
      "Compilation request failed.",
      String(error),
      "This IDE can run directly from index.html. If this fails, check internet access and browser privacy/network policies."
    ]);
  } finally {
    ui.compileBtn.disabled = false;
    persistState();
  }
}

function applyPresetToCode() {
  const preset = getPresetById(ui.presetSelect.value);
  if (!preset) {
    return;
  }

  state.currentPresetId = preset.id;
  state.currentCompiler = preset.compiler;
  ui.compilerSelect.value = preset.compiler;
  ui.rawFlagsInput.value = preset.rawFlags || "";

  const targetFile = chooseMainFile() || "src/main.cpp";
  if (!state.files.has(targetFile)) {
    addFile(targetFile, preset.mainTemplate, true);
    return;
  }

  const replace = window.confirm(
    `Replace contents of ${targetFile} with preset template \"${preset.name}\"?`
  );

  if (replace) {
    const record = state.files.get(targetFile);
    if (!record.model) {
      record.model = createFileModel(targetFile, getFileContent(record));
    }
    record.model.setValue(preset.mainTemplate || "");
    openFile(targetFile);
    persistState();
  }
}

function installExtension(extension) {
  if (!extension?.id || !extension?.payload) {
    return;
  }

  if (state.installedExtensions.has(extension.id)) {
    return;
  }

  state.installedExtensions.add(extension.id);

  if (Array.isArray(extension.payload.profiles)) {
    for (const profile of extension.payload.profiles) {
      if (!state.presets.some((preset) => preset.id === profile.id)) {
        state.presets.push({ ...profile });
      }
    }
  }

  if (extension.payload.styleVars) {
    for (const [key, value] of Object.entries(extension.payload.styleVars)) {
      document.documentElement.style.setProperty(key, value);
      syncColorInputsFromRoot(key, value);
    }
  }

  if (typeof extension.payload.customCss === "string" && extension.payload.customCss.trim()) {
    const mergedCss = `${ui.customCssInput.value}\n${extension.payload.customCss}`.trim();
    ui.customCssInput.value = mergedCss;
    ui.customStyleTag.textContent = mergedCss;
    localStorage.setItem(CUSTOM_CSS_KEY, mergedCss);
  }

  refreshPresetSelect();
  renderExtensionList();
  persistState();
}

function downloadExtension(extension) {
  const blob = new Blob([JSON.stringify(extension, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${extension.id}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function renderExtensionList() {
  ui.extensionList.innerHTML = "";

  for (const extension of BUILTIN_EXTENSIONS) {
    const card = document.createElement("article");
    card.className = "extension-card";

    const title = document.createElement("h3");
    title.textContent = extension.name;

    const description = document.createElement("p");
    description.textContent = extension.description;

    const actions = document.createElement("div");
    actions.className = "actions";

    const installButton = document.createElement("button");
    installButton.className = "btn subtle";
    installButton.type = "button";
    installButton.textContent = state.installedExtensions.has(extension.id)
      ? "Installed"
      : "Install";
    installButton.disabled = state.installedExtensions.has(extension.id);
    installButton.addEventListener("click", () => installExtension(extension));

    const downloadButton = document.createElement("button");
    downloadButton.className = "btn ghost";
    downloadButton.type = "button";
    downloadButton.textContent = "Download";
    downloadButton.addEventListener("click", () => downloadExtension(extension));

    actions.appendChild(installButton);
    actions.appendChild(downloadButton);

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(actions);

    ui.extensionList.appendChild(card);
  }
}

function applyFxSettings(settings) {
  const merged = {
    bgA: settings?.bgA || "#101015",
    bgB: settings?.bgB || "#2a2f39",
    glass: settings?.glass || "#d9dce2",
    glow: Number.isFinite(Number(settings?.glow)) ? Number(settings.glow) : 45
  };

  ui.bgAInput.value = merged.bgA;
  ui.bgBInput.value = merged.bgB;
  ui.glassInput.value = merged.glass;
  ui.glowInput.value = String(merged.glow);

  document.documentElement.style.setProperty("--bg-a", merged.bgA);
  document.documentElement.style.setProperty("--bg-b", merged.bgB);
  document.documentElement.style.setProperty("--panel-border", `${merged.glass}66`);
  document.documentElement.style.setProperty("--accent", `${merged.glass}`);
  document.documentElement.style.setProperty("--glow-alpha", String(Math.max(0, Math.min(1, merged.glow / 100))));

  localStorage.setItem(FX_KEY, JSON.stringify(merged));
}

function syncColorInputsFromRoot(cssVar, value) {
  if (cssVar === "--bg-a") {
    ui.bgAInput.value = value;
  }
  if (cssVar === "--bg-b") {
    ui.bgBInput.value = value;
  }
}

function loadFxSettings() {
  const raw = localStorage.getItem(FX_KEY);
  if (!raw) {
    applyFxSettings();
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    applyFxSettings(parsed);
  } catch {
    applyFxSettings();
  }
}

function loadCustomCss() {
  const css = localStorage.getItem(CUSTOM_CSS_KEY) || "";
  ui.customCssInput.value = css;
  ui.customStyleTag.textContent = css;
}

function applyCustomCss() {
  const css = ui.customCssInput.value;
  ui.customStyleTag.textContent = css;
  localStorage.setItem(CUSTOM_CSS_KEY, css);
}

function resetCustomCss() {
  ui.customCssInput.value = "";
  ui.customStyleTag.textContent = "";
  localStorage.removeItem(CUSTOM_CSS_KEY);
}

async function importDirectory(fileList) {
  const files = [...fileList];
  if (files.length === 0) {
    return;
  }

  for (const file of files) {
    const relativePath = normalizePath(file.webkitRelativePath || file.name);
    if (!relativePath) {
      continue;
    }

    const text = await file.text();
    addFile(relativePath, text, false);
  }

  const firstPath = normalizePath(files[0].webkitRelativePath || files[0].name);
  if (firstPath) {
    openFile(firstPath);
  }

  persistState();
}

async function importFiles(fileList) {
  const files = [...fileList];
  if (files.length === 0) {
    return;
  }

  for (const file of files) {
    const filePath = normalizePath(file.name);
    const text = await file.text();
    addFile(filePath, text, false);
  }

  openFile(normalizePath(files[0].name));
  persistState();
}

function exportProjectZip() {
  const zip = new JSZip();
  for (const folderPath of state.folders) {
    zip.folder(folderPath);
  }

  for (const [path, record] of state.files.entries()) {
    zip.file(path, getFileContent(record));
  }

  zip.generateAsync({ type: "blob" }).then((blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "nebula-cpp-project.zip";
    a.click();
    URL.revokeObjectURL(url);
  });
}

function resetProject() {
  const confirmed = window.confirm("Create a fresh project? Current files in the IDE will be replaced.");
  if (!confirmed) {
    return;
  }

  for (const file of state.files.values()) {
    if (file.model) {
      file.model.dispose();
    }
  }

  state.files.clear();
  state.folders = new Set(["src"]);
  state.openFiles = [];
  state.activeFile = null;

  seedDefaultProject();
  persistState();
}

async function importExtensionFromFile(file) {
  if (!file) {
    return;
  }

  try {
    const text = await file.text();
    const extension = JSON.parse(text);
    if (!extension.id || !extension.name || !extension.payload) {
      throw new Error("Invalid extension manifest");
    }

    BUILTIN_EXTENSIONS.unshift(extension);
    installExtension(extension);
    renderExtensionList();
    ui.outputConsole.textContent = `Extension \"${extension.name}\" imported and installed.`;
  } catch (error) {
    ui.outputConsole.textContent = `Failed to import extension: ${String(error)}`;
  }
}

function captureSerializableState() {
  const files = [...state.files.entries()].map(([path, record]) => [path, getFileContent(record)]);
  const payload = {
    files,
    folders: [...state.folders],
    openFiles: state.openFiles,
    activeFile: state.activeFile,
    explorerFilter: state.explorerFilter,
    assets: state.assets,
    selectedAssetId: state.selectedAssetId,
    sceneObjects: state.sceneObjects,
    selectedSceneObjectId: state.selectedSceneObjectId,
    sceneGrid: state.sceneGrid,
    sceneSnap: state.sceneSnap,
    currentCompiler: ui.compilerSelect.value || state.currentCompiler,
    currentPresetId: ui.presetSelect.value || state.currentPresetId,
    stdin: ui.stdinInput.value,
    rawFlags: ui.rawFlagsInput.value,
    installedExtensions: [...state.installedExtensions]
  };
  return payload;
}

function persistState() {
  const payload = captureSerializableState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    appendGameLog(`State persistence warning: ${String(error)}`);
  }
}

const debouncedPersist = debounce(persistState, 300);

function restoreState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    seedDefaultProject();
    return;
  }

  try {
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed.installedExtensions)) {
      for (const id of parsed.installedExtensions) {
        const extension = BUILTIN_EXTENSIONS.find((item) => item.id === id);
        if (extension) {
          installExtension(extension);
        }
      }
    }

    state.folders = new Set(parsed.folders || ["src"]);

    const files = Array.isArray(parsed.files) ? parsed.files : [];
    if (files.length === 0) {
      seedDefaultProject();
      return;
    }

    for (const [path, content] of files) {
      addFile(path, content, false);
    }

    state.openFiles = Array.isArray(parsed.openFiles) ? parsed.openFiles : [...state.files.keys()].slice(0, 1);
    state.activeFile = parsed.activeFile && state.files.has(parsed.activeFile)
      ? parsed.activeFile
      : state.openFiles[0];

    state.currentCompiler = parsed.currentCompiler || state.currentCompiler;
    state.currentPresetId = parsed.currentPresetId || state.currentPresetId;
    state.explorerFilter = parsed.explorerFilter || "";
    state.assets = Array.isArray(parsed.assets) ? parsed.assets : [];
    state.selectedAssetId = parsed.selectedAssetId || state.assets[0]?.id || null;
    state.sceneObjects = Array.isArray(parsed.sceneObjects) ? parsed.sceneObjects : [];
    state.selectedSceneObjectId = parsed.selectedSceneObjectId || null;
    state.sceneGrid = Math.max(8, Number(parsed.sceneGrid) || 32);
    state.sceneSnap = parsed.sceneSnap !== false;

    ui.stdinInput.value = parsed.stdin || "";
    ui.rawFlagsInput.value = parsed.rawFlags || "";
    ui.explorerSearchInput.value = state.explorerFilter;
    ui.sceneGridInput.value = String(state.sceneGrid);
    ui.sceneSnapInput.checked = state.sceneSnap;

    refreshCompilerSelect();
    refreshPresetSelect();

    if (state.currentCompiler) {
      ui.compilerSelect.value = state.currentCompiler;
    }
    if (state.currentPresetId) {
      ui.presetSelect.value = state.currentPresetId;
    }

    openFile(state.activeFile || [...state.files.keys()][0]);
    renderAssetBrowser();
    drawSceneEditor();
  } catch {
    seedDefaultProject();
  }
}

function seedDefaultProject() {
  state.explorerFilter = "";
  state.assets = [];
  state.selectedAssetId = null;
  state.sceneObjects = [];
  state.selectedSceneObjectId = null;
  state.sceneGrid = 32;
  state.sceneSnap = true;
  assetImageCache.clear();

  ui.explorerSearchInput.value = "";
  ui.sceneGridInput.value = String(state.sceneGrid);
  ui.sceneSnapInput.checked = state.sceneSnap;

  addFile(
    "src/main.cpp",
    `#include <iostream>\n#include <string>\n\nint main() {\n    std::string mode = "Nebula C++ Studio";\n    std::cout << mode << " is ready to compile on Chromebook without Linux distro setup.\\n";\n    std::cout << "Include <iostream>, <string>, and your own files from the explorer.\\n";\n    return 0;\n}\n`,
    false
  );

  addFile(
    "include/utils.hpp",
    `#pragma once\n#include <string>\n\nstd::string greet(const std::string& name);\n`,
    false
  );

  addFile(
    "src/utils.cpp",
    `#include \"../include/utils.hpp\"\n\nstd::string greet(const std::string& name) {\n    return \"Hello \" + name + \" from utils.cpp\";\n}\n`,
    false
  );

  state.openFiles = ["src/main.cpp"];
  state.activeFile = "src/main.cpp";

  refreshCompilerSelect();
  refreshPresetSelect();

  ui.compilerSelect.value = state.currentCompiler;
  ui.presetSelect.value = state.currentPresetId;

  openFile("src/main.cpp");
  renderAssetBrowser();
  drawSceneEditor();
}

function bindEvents() {
  ui.compileBtn.addEventListener("click", compileProject);
  ui.clearOutputBtn.addEventListener("click", () => {
    ui.outputConsole.textContent = "";
  });

  window.addEventListener("message", handleGamePreviewMessage);

  ui.compilerSelect.addEventListener("change", () => {
    state.currentCompiler = ui.compilerSelect.value;
    persistState();
  });

  ui.presetSelect.addEventListener("change", () => {
    state.currentPresetId = ui.presetSelect.value;
    persistState();
  });

  ui.applyPresetBtn.addEventListener("click", applyPresetToCode);

  ui.addFileBtn.addEventListener("click", () => {
    const path = window.prompt("New file path", "src/new_file.cpp");
    const normalized = normalizePath(path || "");
    if (!normalized) {
      return;
    }
    if (state.files.has(normalized)) {
      window.alert("File already exists.");
      return;
    }
    addFile(normalized, "", true);
  });

  ui.addFolderBtn.addEventListener("click", () => {
    const path = window.prompt("New folder path", "src/new_folder");
    const normalized = normalizePath(path || "");
    if (!normalized) {
      return;
    }
    ensureFolderPath(normalized);
    renderExplorer();
    persistState();
  });

  ui.renameFileBtn.addEventListener("click", renameActiveFile);
  ui.duplicateFileBtn.addEventListener("click", duplicateActiveFile);
  ui.deleteFileBtn.addEventListener("click", deleteActiveFile);

  ui.explorerSearchInput.addEventListener("input", () => {
    state.explorerFilter = ui.explorerSearchInput.value || "";
    renderExplorer();
  });

  ui.new2dGameBtn.addEventListener("click", create2DGameStarter);
  ui.new3dGameBtn.addEventListener("click", create3DGameStarter);
  ui.openGameEntryBtn.addEventListener("click", openGameEntryFile);
  ui.runGameBtn.addEventListener("click", runGamePreview);
  ui.stopGameBtn.addEventListener("click", stopGamePreview);

  ui.assetImport.addEventListener("change", async (event) => {
    await importSpriteAssets(event.target.files || []);
    ui.assetImport.value = "";
  });

  ui.buildTilesetBtn.addEventListener("click", buildTilesetMetadata);
  ui.clearAssetsBtn.addEventListener("click", clearAssets);
  ui.add2dPhysicsBtn.addEventListener("click", apply2DPhysicsPack);
  ui.add3dControlsBtn.addEventListener("click", apply3DControlPack);

  ui.saveSceneBtn.addEventListener("click", saveSceneToProject);
  ui.clearSceneBtn.addEventListener("click", clearSceneEditor);

  ui.sceneGridInput.addEventListener("input", () => {
    state.sceneGrid = Math.max(8, Number(ui.sceneGridInput.value) || 32);
    drawSceneEditor();
    persistState();
  });

  ui.sceneSnapInput.addEventListener("change", () => {
    state.sceneSnap = Boolean(ui.sceneSnapInput.checked);
    drawSceneEditor();
    persistState();
  });

  ui.folderImport.addEventListener("change", async (event) => {
    await importDirectory(event.target.files || []);
    ui.folderImport.value = "";
  });

  ui.fileImport.addEventListener("change", async (event) => {
    await importFiles(event.target.files || []);
    ui.fileImport.value = "";
  });

  ui.exportProjectBtn.addEventListener("click", exportProjectZip);
  ui.newProjectBtn.addEventListener("click", resetProject);

  ui.extensionImport.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    await importExtensionFromFile(file);
    ui.extensionImport.value = "";
  });

  ui.bgAInput.addEventListener("input", () => {
    applyFxSettings({
      bgA: ui.bgAInput.value,
      bgB: ui.bgBInput.value,
      glass: ui.glassInput.value,
      glow: ui.glowInput.value
    });
  });

  ui.bgBInput.addEventListener("input", () => {
    applyFxSettings({
      bgA: ui.bgAInput.value,
      bgB: ui.bgBInput.value,
      glass: ui.glassInput.value,
      glow: ui.glowInput.value
    });
  });

  ui.glassInput.addEventListener("input", () => {
    applyFxSettings({
      bgA: ui.bgAInput.value,
      bgB: ui.bgBInput.value,
      glass: ui.glassInput.value,
      glow: ui.glowInput.value
    });
  });

  ui.glowInput.addEventListener("input", () => {
    applyFxSettings({
      bgA: ui.bgAInput.value,
      bgB: ui.bgBInput.value,
      glass: ui.glassInput.value,
      glow: ui.glowInput.value
    });
  });

  ui.applyCssBtn.addEventListener("click", applyCustomCss);
  ui.resetCssBtn.addEventListener("click", resetCustomCss);
}

function startRenderer() {
  const canvas = ui.renderCanvas;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  let angle = 0;
  const size = 85;
  const vertices = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1]
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7]
  ];

  function rotate([x, y, z], a) {
    const sinA = Math.sin(a);
    const cosA = Math.cos(a);

    const x1 = x * cosA - z * sinA;
    const z1 = x * sinA + z * cosA;

    const y1 = y * cosA - z1 * sinA;
    const z2 = y * sinA + z1 * cosA;

    return [x1, y1, z2];
  }

  function project([x, y, z]) {
    const depth = 4;
    const factor = depth / (depth + z + 3.5);
    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.52;
    return [cx + x * size * factor, cy + y * size * factor];
  }

  function frame() {
    if (!state.renderActive) {
      requestAnimationFrame(frame);
      return;
    }

    angle += 0.012;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(10, 12, 16, 0.42)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const points = vertices.map((vertex) => project(rotate(vertex, angle)));

    ctx.strokeStyle = "rgba(228, 237, 252, 0.86)";
    ctx.lineWidth = 1.2;

    for (const [a, b] of edges) {
      const [x1, y1] = points[a];
      const [x2, y2] = points[b];
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(219, 226, 241, 0.9)";
    for (const [x, y] of points) {
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

function initMonaco() {
  return new Promise((resolve) => {
    window.MonacoEnvironment = {
      getWorkerUrl() {
        return ensureMonacoWorkerProxyUrl();
      }
    };

    require.config({
      paths: {
        vs: `${MONACO_BASE_URL}/vs`
      }
    });

    require(["vs/editor/editor.main"], () => {
      monaco.editor.defineTheme("nebula-cpp", {
        base: "vs-dark",
        inherit: true,
        rules: [
          { token: "keyword", foreground: "d2dbeb", fontStyle: "bold" },
          { token: "string", foreground: "b2bfd7" },
          { token: "comment", foreground: "7f889b" },
          { token: "number", foreground: "d8dde9" }
        ],
        colors: {
          "editor.background": "#0a0c11",
          "editorLineNumber.foreground": "#697287",
          "editorLineNumber.activeForeground": "#d5dfef",
          "editor.selectionBackground": "#d2d8e744"
        }
      });

      ui.editor = monaco.editor.create(document.getElementById("editor"), {
        value: "",
        language: "cpp",
        theme: "nebula-cpp",
        automaticLayout: true,
        minimap: { enabled: true },
        smoothScrolling: true,
        fontFamily: "IBM Plex Mono, monospace",
        fontLigatures: true,
        fontSize: 14,
        tabSize: 4,
        renderWhitespace: "selection",
        scrollBeyondLastLine: false,
        cursorSmoothCaretAnimation: "on"
      });

      ui.editor.onDidChangeModel(() => {
        persistState();
      });

      resolve();
    });
  });
}

async function bootstrap() {
  refreshCompilerSelect();
  refreshPresetSelect();
  renderExplorer();
  renderTabs();
  renderExtensionList();

  bindEvents();
  initSceneEditor();
  renderAssetBrowser();
  loadFxSettings();
  loadCustomCss();
  startRenderer();

  ui.gamePreview.srcdoc = "<html><body style='margin:0;background:#0a0d12;color:#d7e2fb;font-family:Space Grotesk,sans-serif;display:grid;place-items:center;'>Create a starter and click Run Game.</body></html>";
  ui.gameConsole.textContent = "Game console ready.";

  ui.toggleRenderBtn.addEventListener("click", () => {
    state.renderActive = !state.renderActive;
    ui.toggleRenderBtn.textContent = state.renderActive ? "Pause Render" : "Resume Render";
  });

  await initMonaco();
  restoreState();
  setStatus("Idle", "idle");
}

bootstrap();
