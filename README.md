# xyflow-relationship-map

A node-based relationship mapper built with [@xyflow/react](https://reactflow.dev/). Demonstrates custom node types, interactive edge connections, and localStorage persistence.

![preview](./preview.png)

## Features

- Two custom node types — contacts (with initials avatar) and organisations
- Drag nodes to reposition, drag handles to draw connections between them
- Add new contacts or organisations via the sidebar form
- Press `Delete` to remove selected nodes or edges
- State persisted to localStorage — survives page refresh
- Reset button to restore the default graph

## Stack

- React 18 + TypeScript
- [@xyflow/react](https://www.npmjs.com/package/@xyflow/react)
- Vite

## Getting started

```bash
npm install
npm run dev
```
