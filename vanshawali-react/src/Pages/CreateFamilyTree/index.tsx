import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createFamilyTree } from "../../api/familyTree.api";

const CreateFamilyTree = () => {
  const navigate = useNavigate();

  const [treeName, setTreeName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState("PRIVATE");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCreateTree = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await createFamilyTree({
        tree_name: treeName,
        description,
        visibility_level: visibility,
      });

      if (response.data.status) {
        navigate("/family-tree");
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to create family tree",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-4xl font-bold text-slate-900">
          Create Family Tree
        </h1>

        <p className="mt-2 text-slate-600">
          Start your Vanshawali journey by creating a family tree.
        </p>

        <div className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block font-medium">Family Tree Name</label>

            <input
              type="text"
              value={treeName}
              onChange={(e) => setTreeName(e.target.value)}
              placeholder="Gautam Family Tree"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Description</label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your family tree..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Visibility</label>

            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
            >
              <option value="PRIVATE">Private</option>
              <option value="COMMUNITY">Community</option>
              <option value="PUBLIC">Public</option>
            </select>
          </div>

          {errorMessage && (
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              {errorMessage}
            </div>
          )}

          <button
            onClick={handleCreateTree}
            disabled={!treeName || loading}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 py-3 font-semibold text-white"
          >
            {loading ? "Creating..." : "Create Family Tree"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateFamilyTree;
