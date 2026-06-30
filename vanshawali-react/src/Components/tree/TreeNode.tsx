import { Handle, Position } from "@xyflow/react";

interface TreeNodeProps {
  data: {
    label: string;
    relationship?: string;
  };
}

const TreeNode = ({ data }: TreeNodeProps) => {
  return (
    <>
      <Handle type="target" position={Position.Top} />

      <div
        className="
          min-w-[180px]
          rounded-2xl
          border
          border-slate-200
          bg-white
          p-4
          shadow-lg
        "
      >
        <h3 className="font-bold text-slate-900">{data.label}</h3>

        {data.relationship && (
          <p className="mt-1 text-sm text-slate-500">{data.relationship}</p>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} />
    </>
  );
};

export default TreeNode;
