import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getMyTree, getMyAncestors } from "../../api/familyTree.api";

export default function FamilyTree() {
  const [loading, setLoading] = useState(true);

  const [tree, setTree] = useState<any>(null);

  const [ancestors, setAncestors] = useState<any[]>([]);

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
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-6">Loading Family Tree...</div>;
  }

  if (!tree) {
    return <div className="p-6">No Family Tree Found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-white p-8 shadow-xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold">{tree.tree_name}</h1>

              <p className="mt-2 text-slate-600">
                Visibility: {tree.visibility_level}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/add-ancestor"
                className="
    rounded-xl
    bg-gradient-to-r
    from-indigo-600
    via-purple-600
    to-amber-500
    px-6
    py-3
    font-semibold
    text-white
    "
              >
                Add Ancestor
              </Link>

              <Link
                to="/create-relationship"
                className="
    rounded-xl
    border
    border-slate-300
    bg-white
    px-6
    py-3
    font-semibold
    text-slate-700
    "
              >
                Add Relationship
              </Link>

              <Link
                to="/tree-workspace"
                className="
  rounded-xl
  border
  border-emerald-300
  bg-emerald-50
  px-6
  py-3
  font-semibold
  text-emerald-700
  "
              >
                Open Tree Workspace
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border p-5">
              <p className="text-sm text-slate-500">Family Tree ID</p>

              <p className="mt-2 text-2xl font-bold">{tree.family_tree_id}</p>
            </div>

            <div className="rounded-2xl border p-5">
              <p className="text-sm text-slate-500">Total Ancestors</p>

              <p className="mt-2 text-2xl font-bold">{ancestors.length}</p>
            </div>

            <div className="rounded-2xl border p-5">
              <p className="text-sm text-slate-500">Visibility</p>

              <p className="mt-2 text-2xl font-bold">{tree.visibility_level}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-xl">
          <h2 className="text-2xl font-bold">Ancestors</h2>

          {ancestors.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed p-8 text-center">
              No ancestors added yet.
            </div>
          ) : (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="p-3 text-left">Name</th>

                    <th className="p-3 text-left">Generation</th>

                    <th className="p-3 text-left">Gender</th>

                    <th className="p-3 text-left">Relationship</th>

                    <th className="p-3 text-left">Gotra</th>
                  </tr>
                </thead>

                <tbody>
                  {ancestors.map((ancestor) => (
                    <tr key={ancestor.ancestor_id} className="border-b">
                      <td className="p-3">{ancestor.full_name}</td>

                      <td className="p-3">{ancestor.generation_level}</td>

                      <td className="p-3">{ancestor.gender}</td>

                      <td className="p-3">{ancestor.relationship_type}</td>

                      <td className="p-3">{ancestor.gotra || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
