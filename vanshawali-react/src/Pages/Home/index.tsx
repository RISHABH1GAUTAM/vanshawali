const Home = () => {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
              India's Modern Family Heritage Platform
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight text-slate-900 lg:text-7xl">
              Preserve Your
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
                {" "}
                Family Legacy
              </span>
            </h1>

            <p className="mt-8 text-xl leading-9 text-slate-600">
              Create digital family trees, preserve generations, discover
              ancestral connections, and keep your family history alive forever.
            </p>

            <button
              className="
  mt-10
  cursor-pointer
  rounded-xl
  border
  border-slate-300
  bg-white
  px-8
  py-4
  font-semibold
  text-slate-700
  transition-all
  duration-200
  hover:border-slate-400
  hover:shadow-md
  hover:-translate-y-0.5
  active:scale-[0.98]
  "
            >
              Learn More
            </button>
          </div>

          <div>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
              <h2 className="text-2xl font-bold text-slate-900">
                Why Vanshawali?
              </h2>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="h-3 w-3 rounded-full bg-emerald-500 mt-2"></div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Family Tree Creation
                    </h3>

                    <p className="text-slate-500">
                      Build complete family structures digitally.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-3 w-3 rounded-full bg-indigo-500 mt-2"></div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Family Matching
                    </h3>

                    <p className="text-slate-500">
                      Discover hidden family connections.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-3 w-3 rounded-full bg-amber-500 mt-2"></div>

                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Heritage Preservation
                    </h3>

                    <p className="text-slate-500">
                      Preserve your ancestry for future generations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;