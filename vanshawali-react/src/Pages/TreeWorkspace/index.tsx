import { useEffect, useState } from "react";

import {
  getMyAncestors,
  getMyTree,
  getMyRelationships,
} from "../../api/familyTree.api";

import TreeCanvas from "../../Components/tree/TreeCanvas";

const TreeWorkspace = () => {
  const [loading, setLoading] = useState(true);

  const [tree, setTree] = useState<any>(null);

const [ancestors, setAncestors] = useState<any[]>([]);
const [relationships, setRelationships] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const treeResponse = await getMyTree();

      if (treeResponse.data.status) {
        setTree(treeResponse.data.data);
      }

      const ancestorResponse = await getMyAncestors();

      if (ancestorResponse.data.status) {
        setAncestors(ancestorResponse.data.data);
      }

      const relationshipResponse = await getMyRelationships();

      if (relationshipResponse.data.status) {
        setRelationships(relationshipResponse.data.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  console.log("Relationships", relationships);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mb-6 rounded-3xl bg-white p-6 shadow-xl">
        <h1 className="text-4xl font-bold">{tree?.tree_name}</h1>

        <p className="mt-2 text-slate-500">Visual Family Tree Workspace</p>
      </div>

      <div className="rounded-3xl bg-white p-4 shadow-xl">
        <TreeCanvas ancestors={ancestors} relationships={relationships} />
      </div>
    </div>
  );
};

export default TreeWorkspace;
