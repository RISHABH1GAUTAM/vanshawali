import {
  Background,
  Controls,
  ReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import TreeNode from "./TreeNode";

import type { Edge } from "@xyflow/react";

const nodeTypes = {
  familyNode: TreeNode,
};

interface TreeCanvasProps {
  ancestors: any[];
  relationships: any[];
}

const TreeCanvas = ({ ancestors, relationships }: TreeCanvasProps) => {
  const nodes = ancestors.map((ancestor, index) => ({
    id: String(ancestor.ancestor_id),

    type: "familyNode",

    position: {
      x: 250,
      y: index * 150,
    },

    data: {
      label: ancestor.full_name,

      relationship: ancestor.relationship_type,
    },
  }));

  const edges: Edge[] = relationships
    .filter(
      (relationship) =>
        relationship.ancestor_id_1 !== relationship.ancestor_id_2,
    )
    .map((relationship: any) => ({
      id: String(relationship.relationship_id),
      source: String(relationship.ancestor_id_1),
      target: String(relationship.ancestor_id_2),
      label: relationship.relationship_type,
      type: "smoothstep",
      animated: true,
    }));

  console.log("Relationships:", relationships);
  console.log("Nodes:", nodes);
  console.log("Edges:", edges);

  return (
    <div className="h-[700px] w-full">
      <ReactFlowProvider>
        <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView>
          <Background />
          <Controls />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
};

export default TreeCanvas;
