# 3D Sketchbook

A canvas drawing app with brush, line, and stamp tools. Stamps are made to look 3D and you also have the ability to add custom emoji/image stamps.

**Play it:** [https://parzxval.github.io/CMPM121-D2/](https://parzxval.github.io/CMPM121-D2/)

## How to use

- Tabs: Brush, Line, Stamp, Settings
- Color picker and size sliders
- Built-in stamps
- Floor Angle is in Settings
- "+ Custom Stamp" button: type an emoji or paste an image URL
- Rotation slider applies to custom stamps only
- Undo, Redo, Clear, Export buttons on the left of the Canvas

## Run and build

```bash
# start the dev server
[deno task dev]

# production build
[deno task build]
```

## Network use and offline operation

- Needs the network: first-time install of dependencies/tooling, and
  image-URL custom stamps
- Works with no network after setup: drawing, built-in stamps, emoji
  stamps, undo/redo, export

## For developers

### Where things live

| What                                | Where                                                      |
| ----------------------------------- | ---------------------------------------------------------- |
| Tool definitions (`tools` array)    | [src/main.ts](src/main.ts)                                 |
| Mark classes (brush, line, stamp)   | [src/drawing/strokes.ts](src/drawing/strokes.ts)           |
| Shared types (`ToolDef`, `DragCmd`) | [src/drawing/types.ts](src/drawing/types.ts)               |
| Custom stamp creation               | [src/drawing/customStamps.ts](src/drawing/customStamps.ts) |
| Undo/redo history                   | [src/history.ts](src/history.ts)                           |
| Export                              | [src/export.ts](src/export.ts)                             |

### Change map: adding a new tool kind

1. Add the kind to `ToolDef` ([types.ts](src/drawing/types.ts))
2. Write a command class ([strokes.ts](src/drawing/strokes.ts))
3. Add a tool entry to the `tools` array ([main.ts](src/main.ts))
4. Add a branch in `createStroke` ([main.ts](src/main.ts))
5. Add its button and options group ([main.ts](src/main.ts))

## Credits

- Starter Code: <https://github.com/ucsc-cmpm-121-f26/d2-starter>
