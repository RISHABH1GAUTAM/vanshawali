import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { ArrowRight, Users, Search, UserCircle, MapPin } from "lucide-react";

import { getMyProfile } from "../../api/user.api";

const Dashboard = () => {
  const [profileCompleted, setProfileCompleted] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const [profile, setProfile] = useState<any>(null);

  const loadProfile = async () => {
    try {
      const response = await getMyProfile();

      if (response.status) {
        setProfile(response.data);

        setProfileCompleted(response.data.is_profile_completed);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-5xl font-extrabold text-transparent">
            Welcome to Vanshawali
          </h1>

          <p className="mt-3 text-lg text-slate-600">
            Preserve your family heritage and discover your roots.
          </p>
        </div>

        {!profileCompleted && (
          <div className="mb-8 rounded-3xl border border-indigo-100 bg-white p-8 shadow-xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  Complete Your Vanshawali Setup
                </h2>

                <p className="mt-2 text-slate-600">
                  Start building your family tree.
                </p>
              </div>

              <Link
                to="/onboarding"
                className="
                  inline-flex
                  items-center
                  gap-2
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
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                Start Setup
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        )}

        {profileCompleted && (
          <div className="mb-8 rounded-3xl border border-emerald-200 bg-emerald-50 p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-emerald-700">
              Profile Completed ✅
            </h2>

            <p className="mt-2 text-emerald-600">
              Your Vanshawali profile is fully set up.
            </p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
            <UserCircle className="mb-4 text-indigo-600" size={36} />

            <h3 className="text-xl font-bold">My Profile</h3>

            <p className="mt-2 text-slate-600">Manage profile information.</p>
          </div>

          <Link
            to="/family-tree"
            className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
          >
            <Users className="mb-4 text-purple-600" size={36} />

            <h3 className="text-xl font-bold text-slate-900">Family Tree</h3>

            <p className="mt-2 text-slate-600">
              Build and manage your Vanshawali.
            </p>
          </Link>

          <div className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
            <Search className="mb-4 text-amber-500" size={36} />

            <h3 className="text-xl font-bold">Search Ancestors</h3>

            <p className="mt-2 text-slate-600">Discover family connections.</p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
            <MapPin className="mb-4 text-indigo-600" size={36} />

            <h3 className="text-xl font-bold">Location Directory</h3>

            <p className="mt-2 text-slate-600">
              Explore villages and localities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
