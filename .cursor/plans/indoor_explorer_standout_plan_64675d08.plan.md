---
name: Indoor Explorer Standout Plan
overview: Source and integrate 3D indoor assets to transform the empty room into a rich, explorable indoor environment that stands out compared to the leader's outdoor scene.
todos:
  - id: download-assets
    content: Download Kenney Furniture Kit (or equivalent pack) and place GLB files in public/3D/
    status: completed
  - id: generate-components
    content: Run gltfjsx on each model to generate typed React components
    status: completed
  - id: furnish-room
    content: "Place furniture in Scene.tsx: sofa, table, bookshelf, lamp, rug, plants, wall art"
    status: completed
  - id: lighting
    content: Add point lights at lamp positions for realistic indoor lighting
    status: completed
  - id: textures
    content: Add wood floor texture and wall textures using useTexture from drei
    status: completed
  - id: multi-room
    content: Extend the scene to have 2-3 connected rooms with doorways
    status: completed
  - id: camera-upgrade
    content: Adjust camera for indoor feel (lower, closer, wall collision)
    status: completed
  - id: ui-polish
    content: Add controls overlay, room name display, and minimap
    status: completed
isProject: false
---

# Indoor Explorer - Standout Plan

## Concept: What Makes Indoor Stand Out vs Outdoor

Your leader went wide (open world, nature). You should go **deep** -- a detailed, atmospheric indoor space that feels lived-in and explorable. Think: a cozy apartment, a museum gallery, or a stylish loft. The wow factor comes from **density of detail, lighting, and interactivity** rather than vast terrain.

---

## 3D Assets to Search For

### Theme Option A: Cozy Apartment / Loft (Recommended)

Search terms:

- "low poly furniture pack" / "low poly apartment"
- "low poly sofa" / "low poly couch"
- "low poly bookshelf" / "low poly table"
- "low poly lamp" / "low poly desk"
- "low poly kitchen" / "low poly bed"
- "low poly rug" / "low poly plant indoor"
- "low poly picture frame" / "low poly TV"
- "low poly door" / "low poly window"

### Theme Option B: Museum / Art Gallery

Search terms:

- "low poly museum" / "low poly gallery"
- "low poly painting" / "low poly sculpture"
- "low poly display case" / "low poly pedestal"
- "low poly bench" / "low poly spotlight"

### Theme Option C: Office / Workspace

Search terms:

- "low poly office" / "low poly desk setup"
- "low poly computer" / "low poly chair office"
- "low poly whiteboard" / "low poly filing cabinet"

---

## Where to Get Free GLB/GLTF Assets

### 1. Poly Pizza (poly.pizza) -- BEST for your stack

- Free, CC0 licensed low-poly models
- Direct `.glb` download, ready for React Three Fiber
- Search: `furniture`, `chair`, `table`, `sofa`, `lamp`, `bookshelf`, `plant`
- Has full packs like "Furniture Kit" by Kenney

### 2. Kenney Assets (kenney.nl/assets)

- Search: **"Furniture Kit"** -- this is a complete free pack with 180+ furniture models
- Also has **"Interior Kit"** with walls, floors, decorations
- All free, CC0, `.glb` format available
- This single pack could furnish your entire apartment

### 3. Sketchfab (sketchfab.com)

- Filter by: License = CC, Format = glTF
- Search: "low poly room interior", "low poly living room", "isometric room"
- Some models are entire pre-built rooms you can drop in
- Look for complete scene packs like "low poly apartment" or "low poly interior scene"

### 4. Quaternius (quaternius.com)

- Free low-poly game asset packs
- Has a **"Furniture Pack"** and **"Ultimate Modular Houses"** pack
- `.fbx` format (convert to `.glb` using Blender or `gltf-pipeline`)

### 5. market.pmnd.rs (React Three Fiber community)

- Models specifically formatted for R3F with `gltfjsx`
- Smaller collection but guaranteed compatible

### 6. Turbosquid / CGTrader (turbosquid.com / cgtrader.com)

- Filter by free + glTF format
- Higher quality models, good for hero pieces (a fancy sofa, a chandelier)

---

## Recommended Asset Priority List

Get these in order to build up the room fast:

1. **Furniture Kit pack** (Kenney or Quaternius) -- covers 80% of needs in one download
2. **A detailed sofa/couch** -- centerpiece of the living room
3. **Bookshelf with books** -- adds visual density
4. **Table lamp / floor lamp** -- pairs with point lights for atmosphere
5. **Rug / carpet** -- breaks up the floor visually
6. **Indoor plants** -- adds life and color
7. **Picture frames / art on walls** -- makes walls interesting
8. **Door model** -- enables multi-room feel

---

## Code Enhancements to Stand Out

Beyond just placing assets, these code changes will differentiate your project:

### Lighting (biggest visual impact)

- Multiple point lights positioned at each lamp model
- Warm vs cool zones (living room warm, bathroom cool)
- Optional: toggle lights on/off when walking near a lamp

### Multiple Rooms

- Extend `Scene.tsx` to have connected rooms (living room, kitchen, bedroom)
- Add doorways between rooms using wall gaps
- Each room has its own lighting and furniture

### Better Camera

- Indoor camera should be lower angle, closer to character
- Collision-aware so it doesn't clip through walls
- Optional: first-person mode toggle

### UI Polish

- Minimap showing the floor plan
- Room name display when entering a new room
- Better control overlay (like the leader's but themed for indoor)

### Textures

- Wood texture on floor (instead of flat color)
- Wallpaper or paint texture on walls
- Use `useTexture` from drei for PBR materials

---

## Asset Pipeline (How to Add Models)

1. Download `.glb` file from any source above
2. Optimize: `npx gltf-transform optimize model.glb model-optimized.glb`
3. Generate component: `npx gltfjsx model-optimized.glb --transform --types`
4. Place in `public/3D/` and import the generated component
5. Position in scene with `<ModelComponent position={[x, y, z]} />`

---

## Quick Start Recommendation

**Start with Kenney's Furniture Kit** (kenney.nl/assets/furniture-kit). It gives you 180+ pieces for free in one download. Place 10-15 key pieces in your room and you'll immediately have a furnished, explorable indoor space that looks dramatically different from the leader's outdoor scene.