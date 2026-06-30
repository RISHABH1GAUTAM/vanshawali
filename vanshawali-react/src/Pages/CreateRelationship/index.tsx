import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMyTree,
  getMyAncestors,
  createRelationship,
} from "../../api/familyTree.api";

const CreateRelationship = () => {
  const navigate = useNavigate();

  const [treeId, setTreeId] = useState<number>();

  const [ancestors, setAncestors] = useState<any[]>([]);

  const [ancestor1, setAncestor1] = useState("");
  const [ancestor2, setAncestor2] = useState("");

  const [relationshipType, setRelationshipType] = useState("PARENT_OF");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const treeResponse = await getMyTree();

      if (treeResponse.data.status) {
        setTreeId(treeResponse.data.data.family_tree_id);
      }

      const ancestorResponse = await getMyAncestors();

      if (ancestorResponse.data.status) {
        setAncestors(ancestorResponse.data.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const response = await createRelationship({
        family_tree_id: treeId,
        ancestor_id_1: Number(ancestor1),
        ancestor_id_2: Number(ancestor2),
        relationship_type: relationshipType,
      });

      if (response.data.status) {
        alert("Relationship created successfully");
        navigate("/family-tree");
      } else {
        alert(response.data.message);
      }
    } catch (error: any) {
      alert(error?.response?.data?.message || "Relationship creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-4xl font-bold">Create Relationship</h1>

        <div className="mt-8 space-y-4">
          <select
            value={ancestor1}
            onChange={(e) => setAncestor1(e.target.value)}
            className="w-full rounded-xl border p-3"
          >
            <option value="">Select First Person</option>

            {ancestors.map((ancestor) => (
              <option key={ancestor.ancestor_id} value={ancestor.ancestor_id}>
                {ancestor.full_name}
              </option>
            ))}
          </select>

          <select
            value={ancestor2}
            onChange={(e) => setAncestor2(e.target.value)}
            className="w-full rounded-xl border p-3"
          >
            <option value="">Select Second Person</option>

            {ancestors.map((ancestor) => (
              <option key={ancestor.ancestor_id} value={ancestor.ancestor_id}>
                {ancestor.full_name}
              </option>
            ))}
          </select>

          <select
            value={relationshipType}
            onChange={(e) => setRelationshipType(e.target.value)}
            className="w-full rounded-xl border p-3"
          >
            <option value="PARENT_OF">Parent Of</option>

            <option value="CHILD_OF">Child Of</option>

            <option value="SPOUSE_OF">Spouse Of</option>

            <option value="SIBLING_OF">Sibling Of</option>
          </select>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="
            w-full
            rounded-xl
            bg-gradient-to-r
            from-indigo-600
            via-purple-600
            to-amber-500
            py-3
            font-semibold
            text-white
            "
          >
            {loading ? "Saving..." : "Create Relationship"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateRelationship;
