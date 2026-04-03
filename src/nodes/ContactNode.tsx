import { Handle, Position, type NodeProps } from '@xyflow/react'

export type ContactNodeData = {
  name: string
  role: string
}

function initials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export default function ContactNode({ data }: NodeProps) {
  const { name, role } = data as ContactNodeData

  return (
    <div className="contact-node">
      <Handle type="target" position={Position.Top} />
      <div className="avatar">{initials(name)}</div>
      <p className="node-name">{name}</p>
      <p className="node-role">{role}</p>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}
