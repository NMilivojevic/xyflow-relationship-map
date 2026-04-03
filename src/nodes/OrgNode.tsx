import { Handle, Position, type NodeProps } from '@xyflow/react'

export type OrgNodeData = {
  name: string
}

export default function OrgNode({ data }: NodeProps) {
  const { name } = data as OrgNodeData

  return (
    <div className="org-node">
      <Handle type="target" position={Position.Top} />
      <p className="org-name">{name}</p>
      <p className="org-type">Organisation</p>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}
