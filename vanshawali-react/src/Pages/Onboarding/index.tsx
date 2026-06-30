import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../../api/user.api";

import { User, MapPin, Users, GitBranch } from "lucide-react";

import {
  getCountries,
  getStates,
  getDistricts,
  getTehsils,
  getVillages,
} from "../../api/location.api";

import type {
  Country,
  State,
  District,
  Tehsil,
  Village,
} from "../../types/location.types";

const Onboarding = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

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

  const [localAddress, setLocalAddress] = useState("");

  const [fullName, setFullName] = useState("");

  const [mobileNumber, setMobileNumber] = useState("");

  const [gender, setGender] = useState("");

  const [dateOfBirth, setDateOfBirth] = useState("");

  const [gotra, setGotra] = useState("");

  const [isSaving, setIsSaving] = useState(false);

  const [fullNameError, setFullNameError] = useState("");

  const [mobileError, setMobileError] = useState("");

  const [genderError, setGenderError] = useState("");

  const [dobError, setDobError] = useState("");

  const [locationError, setLocationError] = useState("");

  const [gotraError, setGotraError] = useState("");

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    try {
      const data = await getCountries();

      setCountries(data);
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

    setStates([]);
    setDistricts([]);
    setTehsils([]);
    setVillages([]);

    const data = await getStates(Number(value));

    setStates(data);
  };

  const handleStateChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setStateId(value);

    setDistrictId("");
    setTehsilId("");
    setVillageId("");

    setDistricts([]);
    setTehsils([]);
    setVillages([]);

    const data = await getDistricts(Number(value));

    setDistricts(data);
  };

  const handleDistrictChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setDistrictId(value);

    setTehsilId("");
    setVillageId("");

    setTehsils([]);
    setVillages([]);

    const data = await getTehsils(Number(value));

    setTehsils(data);
  };

  const handleTehsilChange = async (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const value = event.target.value;

    setTehsilId(value);

    setVillageId("");

    setVillages([]);

    const data = await getVillages(Number(value));

    setVillages(data);
  };

  const nextStep = () => {
    setFullNameError("");
    setMobileError("");
    setGenderError("");
    setDobError("");
    setLocationError("");
    setGotraError("");

    if (step === 1) {
      if (!fullName.trim()) {
        setFullNameError("Please enter your full name");
        return;
      }

      if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
        setMobileError("Enter a valid 10-digit mobile number");
        return;
      }

      if (!gender) {
        setGenderError("Please select gender");
        return;
      }

      if (!dateOfBirth) {
        setDobError("Please select date of birth");
        return;
      }

      const dob = new Date(dateOfBirth);
      const today = new Date();

      let age = today.getFullYear() - dob.getFullYear();

      const monthDifference = today.getMonth() - dob.getMonth();

      if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < dob.getDate())
      ) {
        age--;
      }

      if (age < 13) {
        setDobError("Minimum age is 13 years");
        return;
      }

      if (age > 120) {
        setDobError("Please enter a valid date of birth");
        return;
      }
    }

    if (step === 2) {
      if (!countryId || !stateId || !districtId || !tehsilId || !villageId) {
        setLocationError("Please complete all location fields");

        return;
      }

      if (localAddress.trim().length < 3) {
        setLocationError("Local address must be at least 3 characters");

        return;
      }
    }

    if (step === 3) {
      if (!gotra.trim()) {
        setGotraError("Please enter gotra");
        return;
      }
    }

    setStep((currentStep) => currentStep + 1);
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const saveProfile = async () => {
    try {
      setIsSaving(true);

      const response = await updateProfile({
        full_name: fullName,
        mobile_number: mobileNumber,
        gender,
        date_of_birth: dateOfBirth,
        village_id: villageId,
        gotra,
        local_address: localAddress,
      });

      if (response.status) {
        alert("Profile completed successfully");

        navigate("/dashboard");
      }
    } catch (error: any) {
      console.error("PROFILE SAVE ERROR:", error);

      alert(error?.response?.data?.message || "Profile save failed");
    } finally {
      setIsSaving(false);
    }
  };

  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-5xl font-extrabold text-transparent">
            Complete Your Vanshawali
          </h1>

          <p className="mt-3 text-slate-600">
            Build your family heritage profile
          </p>
        </div>

        <div className="mb-8 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 transition-all duration-300"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-[0_20px_80px_rgba(79,70,229,0.15)] backdrop-blur-lg">
          {step === 1 && (
            <div>
              <div className="mb-6 flex items-center gap-3">
                <User className="text-indigo-600" />

                <h2 className="text-2xl font-bold">Profile Information</h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setFullNameError("");
                    }}
                    className="w-full rounded-xl border border-slate-300 p-3"
                  />

                  {fullNameError && (
                    <p className="mt-1 text-xs text-red-500">{fullNameError}</p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Mobile Number"
                    value={mobileNumber}
                    onChange={(e) => {
                      setMobileNumber(
                        e.target.value.replace(/\D/g, "").slice(0, 10),
                      );

                      setMobileError("");
                    }}
                    className="w-full rounded-xl border border-slate-300 p-3"
                  />

                  {mobileError && (
                    <p className="mt-1 text-xs text-red-500">{mobileError}</p>
                  )}
                </div>

                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="rounded-xl border border-slate-300 p-3"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>

                {genderError && (
                  <p className="mt-1 text-xs text-red-500">{genderError}</p>
                )}

                <input
                  type="date"
                  value={dateOfBirth}
                  max={
                    new Date(
                      new Date().getFullYear() - 13,
                      new Date().getMonth(),
                      new Date().getDate(),
                    )
                      .toISOString()
                      .split("T")[0]
                  }
                  min={
                    new Date(
                      new Date().getFullYear() - 120,
                      new Date().getMonth(),
                      new Date().getDate(),
                    )
                      .toISOString()
                      .split("T")[0]
                  }
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="rounded-xl border border-slate-300 p-3"
                />

                {dobError && (
                  <p className="mt-1 text-xs text-red-500">{dobError}</p>
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="mb-6 flex items-center gap-3">
                <MapPin className="text-purple-600" />

                <h2 className="text-2xl font-bold">Location Information</h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <select
                  value={countryId}
                  onChange={handleCountryChange}
                  className="rounded-xl border border-slate-300 p-3"
                >
                  <option value="">Select Country</option>

                  {countries.map((country) => (
                    <option key={country.id} value={country.id}>
                      {country.name}
                    </option>
                  ))}
                </select>

                <select
                  value={stateId}
                  onChange={handleStateChange}
                  className="rounded-xl border border-slate-300 p-3"
                >
                  <option value="">Select State</option>

                  {states.map((state) => (
                    <option key={state.id} value={state.id}>
                      {state.name}
                    </option>
                  ))}
                </select>

                <select
                  value={districtId}
                  onChange={handleDistrictChange}
                  className="rounded-xl border border-slate-300 p-3"
                >
                  <option value="">Select District</option>

                  {districts.map((district) => (
                    <option key={district.id} value={district.id}>
                      {district.name}
                    </option>
                  ))}
                </select>

                <select
                  value={tehsilId}
                  onChange={handleTehsilChange}
                  className="rounded-xl border border-slate-300 p-3"
                >
                  <option value="">Select Tehsil</option>

                  {tehsils.map((tehsil) => (
                    <option key={tehsil.id} value={tehsil.id}>
                      {tehsil.name}
                    </option>
                  ))}
                </select>

                <select
                  value={villageId}
                  onChange={(e) => setVillageId(e.target.value)}
                  className="rounded-xl border border-slate-300 p-3 md:col-span-2"
                >
                  <option value="">Select Village</option>

                  {villages.map((village) => (
                    <option key={village.id} value={village.id}>
                      {village.name}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={localAddress}
                  onChange={(e) => setLocalAddress(e.target.value)}
                  placeholder="e.g. Ward 5, Shiv Colony, Near Temple"
                  className="rounded-xl border border-slate-300 p-3 md:col-span-2"
                />

                {locationError && (
                  <p className="mt-1 text-xs text-red-500 md:col-span-2">
                    {locationError}
                  </p>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div className="mb-6 flex items-center gap-3">
                <Users className="text-amber-600" />

                <h2 className="text-2xl font-bold">Gotra Information</h2>
              </div>

              <div>
                <input
                  value={gotra}
                  onChange={(e) => {
                    setGotra(e.target.value);
                    setGotraError("");
                  }}
                  placeholder="Enter Gotra"
                  className="w-full rounded-xl border border-slate-300 p-3"
                />

                {gotraError && (
                  <p className="mt-1 text-xs text-red-500">{gotraError}</p>
                )}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div className="mb-6 flex items-center gap-3">
                <GitBranch className="text-indigo-600" />

                <h2 className="text-2xl font-bold">Review Information</h2>
              </div>

              <div className="space-y-4">
                <p>
                  <strong>Name:</strong> {fullName}
                </p>

                <p>
                  <strong>Mobile:</strong> {mobileNumber}
                </p>

                <p>
                  <strong>Gender:</strong> {gender}
                </p>

                <p>
                  <strong>DOB:</strong> {dateOfBirth}
                </p>

                <p>
                  <strong>Village:</strong>{" "}
                  {villages.find((village) => String(village.id) === villageId)
                    ?.name || "Not Selected"}
                </p>

                <p>
                  <strong>Local Address:</strong> {localAddress}
                </p>

                <p>
                  <strong>Gotra:</strong> {gotra}
                </p>
              </div>
            </div>
          )}

          <div className="mt-10 flex justify-between">
            <button
              onClick={previousStep}
              disabled={step === 1}
              className="
cursor-pointer
rounded-xl
border
border-slate-300
bg-white
px-6
py-3
font-semibold
text-slate-700
transition-all
duration-200
hover:border-slate-400
hover:shadow-md
hover:-translate-y-0.5
active:scale-[0.98]
disabled:opacity-40
disabled:cursor-not-allowed
"
            >
              Back
            </button>

            <button
              disabled={isSaving}
              onClick={() => {
                if (step === 4) {
                  saveProfile();
                  return;
                }

                nextStep();
              }}
              className="
cursor-pointer
rounded-xl
bg-gradient-to-r
from-indigo-600
via-purple-600
to-amber-500
px-6
py-3
font-semibold
text-white
shadow-md
transition-all
duration-200
hover:shadow-xl
hover:-translate-y-0.5
active:scale-[0.98]
disabled:opacity-70
disabled:cursor-not-allowed
"
            >
              {step === 4
                ? isSaving
                  ? "Saving..."
                  : "Save Profile"
                : "Continue"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
