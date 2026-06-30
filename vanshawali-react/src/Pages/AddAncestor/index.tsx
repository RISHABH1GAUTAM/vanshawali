import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getCountries,
  getStates,
  getDistricts,
  getTehsils,
  getVillages,
} from "../../api/location.api";

import {
  getMyTree,
  createAncestor,
  getMyAncestors,
} from "../../api/familyTree.api";

import type {
  Country,
  State,
  District,
  Tehsil,
  Village,
} from "../../types/location.types";

import { RELATIONSHIP_OPTIONS } from "../../constants/relationship.constants";

const AddAncestor = () => {
  const navigate = useNavigate();

  const [treeId, setTreeId] = useState<number | null>(null);

  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [tehsils, setTehsils] = useState<Tehsil[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);

  const [countryId, setCountryId] = useState("");
  const [stateId, setStateId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [tehsilId, setTehsilId] = useState("");
  const [villageId, setVillageId] = useState("");

  const [fullName, setFullName] = useState("");
  const [generationLevel, setGenerationLevel] = useState("");
  const [gender, setGender] = useState("");
  const [relationshipType, setRelationshipType] = useState("");

  const [birthYear, setBirthYear] = useState("");
  const [gotra, setGotra] = useState("");
  const [occupation, setOccupation] = useState("");
  const [spouseNames, setSpouseNames] = useState("");
  const [sourceOfInformation, setSourceOfInformation] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  const [isLiving, setIsLiving] = useState(true);

  const [loading, setLoading] = useState(false);

  const [existingAncestors, setExistingAncestors] = useState<any[]>([]);

  const [fatherId, setFatherId] = useState("");

  const [motherId, setMotherId] = useState("");

  const [spouseId, setSpouseId] = useState("");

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
        setExistingAncestors(ancestorResponse.data.data);
      }

      const countriesData = await getCountries();

      setCountries(countriesData);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCountryChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setCountryId(value);

    setStateId("");
    setDistrictId("");
    setTehsilId("");
    setVillageId("");

    const data = await getStates(Number(value));

    setStates(data);
  };

  const handleStateChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setStateId(value);

    const data = await getDistricts(Number(value));

    setDistricts(data);
  };

  const handleDistrictChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setDistrictId(value);

    const data = await getTehsils(Number(value));

    setTehsils(data);
  };

  const handleTehsilChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setTehsilId(value);

    const data = await getVillages(Number(value));

    setVillages(data);
  };

  const handleSubmit = async () => {
    try {
      if (!treeId) {
        alert("Family Tree not found");
        return;
      }

      setLoading(true);

      const response = await createAncestor({
        family_tree_id: treeId,
        full_name: fullName,
        generation_level:
          RELATIONSHIP_OPTIONS.find((item) => item.value === relationshipType)
            ?.generation ?? 0,
        gender,
        relationship_type: relationshipType,
        father_id: fatherId ? Number(fatherId) : undefined,

        mother_id: motherId ? Number(motherId) : undefined,

        spouse_id: spouseId ? Number(spouseId) : undefined,

        
        birth_year_approx: birthYear ? Number(birthYear) : undefined,
        village_id: villageId,
        district_id: districtId,
        state_id: stateId,
        gotra,
        occupation,
        spouse_names: spouseNames,
        source_of_information: sourceOfInformation,
        additional_notes: additionalNotes,
        is_living: isLiving,
      });

      if (response.data.status) {
        navigate("/family-tree");
      } else {
        alert(response.data.message);
      }
    } catch (error: any) {
      alert(error?.response?.data?.message || "Failed to create ancestor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-4xl font-bold">Add Ancestor</h1>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="rounded-xl border p-3"
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="rounded-xl border p-3"
          >
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select
            value={relationshipType}
            onChange={(e) => setRelationshipType(e.target.value)}
            className="rounded-xl border p-3"
          >
            <option value="">Select Relationship</option>

            {RELATIONSHIP_OPTIONS.map((relationship) => (
              <option key={relationship.value} value={relationship.value}>
                {relationship.label}
              </option>
            ))}
          </select>

          <input
            value={birthYear}
            onChange={(e) => setBirthYear(e.target.value)}
            placeholder="Birth Year Approx"
            className="rounded-xl border p-3"
          />

          <input
            value={gotra}
            onChange={(e) => setGotra(e.target.value)}
            placeholder="Gotra"
            className="rounded-xl border p-3"
          />

          <input
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
            placeholder="Occupation"
            className="rounded-xl border p-3"
          />

          <input
            value={spouseNames}
            onChange={(e) => setSpouseNames(e.target.value)}
            placeholder="Spouse Names"
            className="rounded-xl border p-3"
          />

          <select
            value={fatherId}
            onChange={(e) => setFatherId(e.target.value)}
            className="rounded-xl border p-3"
          >
            <option value="">Select Father</option>

            {existingAncestors.map((person) => (
              <option key={person.ancestor_id} value={person.ancestor_id}>
                {person.full_name}
              </option>
            ))}
          </select>

          <select
            value={motherId}
            onChange={(e) => setMotherId(e.target.value)}
            className="rounded-xl border p-3"
          >
            <option value="">Select Mother</option>

            {existingAncestors.map((person) => (
              <option key={person.ancestor_id} value={person.ancestor_id}>
                {person.full_name}
              </option>
            ))}
          </select>

          <select
            value={spouseId}
            onChange={(e) => setSpouseId(e.target.value)}
            className="rounded-xl border p-3"
          >
            <option value="">Select Spouse</option>

            {existingAncestors.map((person) => (
              <option key={person.ancestor_id} value={person.ancestor_id}>
                {person.full_name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <select
            value={countryId}
            onChange={handleCountryChange}
            className="rounded-xl border p-3"
          >
            <option value="">Country</option>

            {countries.map((country) => (
              <option key={country.id} value={country.id}>
                {country.name}
              </option>
            ))}
          </select>

          <select
            value={stateId}
            onChange={handleStateChange}
            className="rounded-xl border p-3"
          >
            <option value="">State</option>

            {states.map((state) => (
              <option key={state.id} value={state.id}>
                {state.name}
              </option>
            ))}
          </select>

          <select
            value={districtId}
            onChange={handleDistrictChange}
            className="rounded-xl border p-3"
          >
            <option value="">District</option>

            {districts.map((district) => (
              <option key={district.id} value={district.id}>
                {district.name}
              </option>
            ))}
          </select>

          <select
            value={tehsilId}
            onChange={handleTehsilChange}
            className="rounded-xl border p-3"
          >
            <option value="">Tehsil</option>

            {tehsils.map((tehsil) => (
              <option key={tehsil.id} value={tehsil.id}>
                {tehsil.name}
              </option>
            ))}
          </select>

          <select
            value={villageId}
            onChange={(e) => setVillageId(e.target.value)}
            className="rounded-xl border p-3 md:col-span-2"
          >
            <option value="">Village</option>

            {villages.map((village) => (
              <option key={village.id} value={village.id}>
                {village.name}
              </option>
            ))}
          </select>
        </div>

        <textarea
          value={sourceOfInformation}
          onChange={(e) => setSourceOfInformation(e.target.value)}
          placeholder="Source Of Information"
          className="mt-6 h-24 w-full rounded-xl border p-3"
        />

        <textarea
          value={additionalNotes}
          onChange={(e) => setAdditionalNotes(e.target.value)}
          placeholder="Additional Notes"
          className="mt-4 h-24 w-full rounded-xl border p-3"
        />

        <div className="mt-6 flex items-center gap-2">
          <input
            type="checkbox"
            checked={isLiving}
            onChange={(e) => setIsLiving(e.target.checked)}
          />

          <span>Is Living</span>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="mt-8 w-full rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 py-3 font-semibold text-white"
        >
          {loading ? "Saving..." : "Create Ancestor"}
        </button>
      </div>
    </div>
  );
};

export default AddAncestor;
