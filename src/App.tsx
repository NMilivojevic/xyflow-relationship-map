import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Node,
  type Edge,
  type Connection,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

import ContactNode from './nodes/ContactNode.tsx'
import OrgNode from './nodes/OrgNode.tsx'

const nodeTypes = { contact: ContactNode, org: OrgNode }

const defaultNodes: Node[] = [
  { id: '1', type: 'contact', position: { x: 250, y: 80 },  data: { name: 'Alice Chen',   role: 'CEO' } },
  { id: '2', type: 'contact', position: { x: 500, y: 40 },  data: { name: 'Bob Müller',   role: 'Lead Dev' } },
  { id: '3', type: 'contact', position: { x: 500, y: 200 }, data: { name: 'Carol Smith',  role: 'Designer' } },
  { id: '4', type: 'org',     position: { x: 250, y: 300 }, data: { name: 'Acme Corp' } },
  { id: '5', type: 'org',     position: { x: 500, y: 360 }, data: { name: 'Pixel Studio' } },
]

const defaultEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', label: 'manages',  animated: true },
  { id: 'e1-4', source: '1', target: '4', label: 'works at' },
  { id: 'e2-4', source: '2', target: '4', label: 'works at' },
  { id: 'e3-5', source: '3', target: '5', label: 'works at' },
]

const STORAGE_KEY = 'xyflow-relationship-map'

function loadFromStorage(): { nodes: Node[]; edges: Edge[] } | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export default function App() {
  const saved = loadFromStorage()
  const [nodes, setNodes, onNodesChange] = useNodesState(saved?.nodes ?? defaultNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(saved?.edges ?? defaultEdges)
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const idRef = useRef(Date.now())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ nodes, edges }))
  }, [nodes, edges])

  const onConnect = useCallback(
    (connection: Connection) =>
      setEdges((eds) => addEdge({ ...connection, label: 'connected' }, eds)),
    [setEdges]
  )

  const addContact = () => {
    if (!name.trim()) return
    const id = String(++idRef.current)
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: 'contact',
        position: { x: 280 + Math.random() * 80, y: 150 + Math.random() * 80 },
        data: { name: name.trim(), role: role.trim() || 'Contact' },
      },
    ])
    setName('')
    setRole('')
  }

  const addOrg = () => {
    if (!name.trim()) return
    const id = String(++idRef.current)
    setNodes((nds) => [
      ...nds,
      {
        id,
        type: 'org',
        position: { x: 280 + Math.random() * 80, y: 300 + Math.random() * 80 },
        data: { name: name.trim() },
      },
    ])
    setName('')
    setRole('')
  }

  const reset = () => {
    localStorage.removeItem(STORAGE_KEY)
    setNodes(defaultNodes)
    setEdges(defaultEdges)
  }

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex' }}>
      <aside className="sidebar">
        <h2 className="sidebar-title">Relationship Map</h2>
        <p className="sidebar-hint">
          Drag handles to connect nodes. Press <kbd>Delete</kbd> to remove selected elements.
        </p>
        <div className="form-group">
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Jane Doe"
            onKeyDown={(e) => e.key === 'Enter' && addContact()}
          />
        </div>
        <div className="form-group">
          <label>
            Role <span className="optional">(contacts only)</span>
          </label>
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Designer"
            onKeyDown={(e) => e.key === 'Enter' && addContact()}
          />
        </div>
        <button className="btn btn-contact" onClick={addContact}>
          + Add Contact
        </button>
        <button className="btn btn-org" onClick={addOrg}>
          + Add Organisation
        </button>
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
      </aside>

      <div style={{ flex: 1 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          deleteKeyCode="Delete"
        >
          <Background />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </div>
  )
}
