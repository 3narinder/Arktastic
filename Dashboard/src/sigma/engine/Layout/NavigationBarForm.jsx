const NavigationBarForm = ({
  localState,
  setlocalState,
  submitHandler,
  saveHandler,
  seteditMode,
  versions,
  page,
  versionActions,
  loading,
  PermissionWrapper,
}) => {
  const { getVersionHandler } = versionActions;
  return (
    <div className="w-10/12 mx-auto my-2">
      <PermissionWrapper loading={loading} allowance={"W_PAGES"}>
        <div className="flex items-center justify-between">
          {page?.metaTitle ? (
            <div className="flex rounded">
              {versions?.map((v) => (
                <div
                  key={v._id}
                  onClick={() => {
                    getVersionHandler(v._id);
                    seteditMode(false);
                  }}
                  className={`text-xxs px-4 py-1 cursor-pointer mr-2 ${
                    v._id === page?.version._id ? "text-white bg-sky-500" : "text-zinc-500 bg-white"
                  }`}
                >
                  {v.name} {v._id === page?.version._id && "- Active"}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex rounded">
              {versions?.map((v) => (
                <div
                  key={v._id}
                  onClick={() => {
                    getVersionHandler(v._id);
                    seteditMode(false);
                  }}
                  className={`text-xxs px-4 py-1 cursor-pointer mr-2 ${
                    v._id === page?._id ? "text-white bg-sky-500" : "text-zinc-500 bg-white"
                  }`}
                >
                  {v.name} {v._id === page?.pageId?.version && "- Active"}
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center">
            <button
              disabled={loading}
              onClick={versionActions.createVersionHandler}
              className="btn--simple  text-xxs mr-1"
            >
              + Version
            </button>
            <button
              disabled={loading}
              onClick={versionActions.createEmptyVersionHandler}
              className="btn--simple text-xxs"
            >
              + Empty Version
            </button>
          </div>
        </div>
        <div className="my-2 border-b border-solid border-zinc-400 pb-2">
          <div className="w-full">
            <label className="text-zinc-200 text-xs mb-0.5" htmlFor="vname">
              Version Name
            </label>
            <input
              type="text"
              placeholder="Version Name"
              name="vname"
              className="bg-zinc-900 w-full text-zinc-100 focus:bg-zinc-800 text-sm hover:outline-none focus:outline-none focus:ring-0 px-4 py-3 rounded"
              onChange={(e) => versionActions.setversionName(e.target.value)}
              value={versionActions.versionName}
            />
          </div>
        </div>
      </PermissionWrapper>

      {page?.metaTitle && (
        <>
          <div className="flex items-center justify-between">
            <div className="w-1/3 mx-1">
              <label className="text-zinc-200 text-xs mb-0.5" htmlFor="name">
                Page Name
              </label>
              <input
                type="text"
                placeholder="Page Name"
                name="name"
                className="bg-zinc-900 w-full text-zinc-100 focus:bg-zinc-800 text-sm hover:outline-none focus:outline-none focus:ring-0 px-4 py-3 rounded"
                onChange={(e) => setlocalState({ ...localState, name: e.target.value })}
                value={localState.name}
              />
            </div>
            <div className="w-1/3 mx-1">
              <label className="text-zinc-200 text-xs mb-0.5" htmlFor="url">
                Permalink
              </label>
              <input
                type="text"
                name="url"
                placeholder="Page url"
                className="bg-zinc-900 w-full text-zinc-100 focus:bg-zinc-800 text-sm hover:outline-none focus:outline-none focus:ring-0 px-4 py-3 rounded"
                // onChange={(e) => setlocalState({ ...localState, url: e.target.value })}
                defaultValue={localState.url}
                disabled
              />
            </div>
            <div className="w-1/3 mx-1">
              <label className="text-zinc-200 text-xs mb-0.5" htmlFor="redirection">
                Redirection
              </label>
              <input
                type="text"
                placeholder="Redirection Url"
                name="redirection"
                className="bg-zinc-900 w-full text-zinc-100 focus:bg-zinc-800 text-sm hover:outline-none focus:outline-none focus:ring-0 px-4 py-3 rounded"
                onChange={(e) => setlocalState({ ...localState, redirection: e.target.value })}
                value={localState.redirection}
              />
            </div>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="w-1/2 mx-1">
              <label className="text-zinc-200 text-xs mb-0.5" htmlFor="metatitle">
                Meta Title
              </label>
              <input
                type="text"
                placeholder="Meta Title"
                name="metatitle"
                className="bg-zinc-900 w-full text-zinc-100 focus:bg-zinc-800 text-sm hover:outline-none focus:outline-none focus:ring-0 px-4 py-3 rounded"
                onChange={(e) => setlocalState({ ...localState, metaTitle: e.target.value })}
                value={localState.metaTitle}
              />
            </div>
            <div className="w-1/2 mx-1">
              <label className="text-zinc-200 text-xs mb-0.5" htmlFor="metadescription">
                Meta Description
              </label>
              <input
                type="text"
                name="metadescription"
                placeholder="Meta Description"
                className="bg-zinc-900 w-full text-zinc-100 focus:bg-zinc-800 text-sm hover:outline-none focus:outline-none focus:ring-0 px-4 py-3 rounded"
                onChange={(e) => setlocalState({ ...localState, metaDescription: e.target.value })}
                value={localState.metaDescription}
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-4"></div>
          <div className="mt-4 mx-1 flex items-center">
            <div>
              <button
                disabled={loading}
                onClick={submitHandler}
                className="py-2 px-12 rounded bg-emerald-800 text-white mr-2"
              >
                Save Details
              </button>
            </div>
            <div>
              <button
                disabled={loading}
                onClick={() => {
                  saveHandler();
                  seteditMode(false);
                }}
                className="py-2 px-12 rounded bg-blue-800 text-white"
              >
                Update Page
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NavigationBarForm;
