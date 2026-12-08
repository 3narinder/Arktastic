import { useEffect, useState } from "react";
import { BiPencil } from "react-icons/bi";
import PermissionWrapper from "../../../config/PermissionWrapper";
import NaviationBarForm from "./NavigationBarForm";

const NavigationBar = ({ page, saveToState, saveHandler, versionActions, versions, loading }) => {
  const [editMode, seteditMode] = useState(false);
  const [localState, setlocalState] = useState({});

  useEffect(() => {
    setlocalState({
      ...localState,
      name: page?.name,
      url: page?.url,
      metaTitle: page?.metaTitle,
      metaDescription: page?.metaDescription,
      redirection: page?.redirection,
      isActive: page?.isActive,
    });
  }, [page]);

  const submitHandler = () => {
    page.name = localState.name;
    page.url = localState.url;
    page.metaTitle = localState.metaTitle;
    page.metaDescription = localState.metaDescription;
    page.redirection = localState.redirection;
    page.isActive = localState.isActive;
    saveToState();
  };

  return (
    <div className="bg-black w-full py-2 px-6">
      <div className="flex text-white h-12 items-center justify-between pt-1">
        <PermissionWrapper loading={loading} allowance={"W_PAGES"}>
          {page?.metaTitle ? (
            <div className="flex items-center">
              <div className="font-semibold tracking-wider">
                {page?.name}
                <span className="ml-1 font-semibold text-xs uppercase text-primary">
                  - {page?.version?.name}
                </span>
              </div>
              <div className="ml-2 mt-1">
                {page?.isActive ? (
                  <>
                    <div
                      onClick={() => {
                        page.isActive = false;
                        saveToState();
                      }}
                      className="text-xxs text-teal-200 cursor-pointer"
                    >
                      Enabled
                    </div>
                  </>
                ) : (
                  <div>
                    <div className="font-semibold tracking-wider">
                      {page?.pageId?.name} - {page?.name}
                    </div>
                    <div className="flex items-center">
                      <div
                        onClick={() => {
                          page.isActive = true;
                          saveToState();
                        }}
                        className="text-xxs text-teal-200 cursor-pointer"
                      >
                        Disabled
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center">
              <div className="font-semibold tracking-wider">
                {page?.pageId?.name}
                <span className="ml-1 font-semibold text-xs uppercase text-primary">
                  - {page?.name}
                </span>
              </div>
              {page._id !== page.pageId?.version && (
                <div
                  onClick={versionActions?.changeVersionHandler}
                  className="bg-white rounded text-xs text-zinc-600 px-4 py-0.5 cursor-pointer ml-2"
                >
                  Set Active
                </div>
              )}
            </div>
          )}
        </PermissionWrapper>
        <div className="flex items-center">
          <p className="text-white font-semibold text-xxs mr-2">1.0</p>

          <BiPencil
            size={10}
            className="cursor-pointer w-8 h-6"
            onClick={() => seteditMode((prev) => !prev)}
          />
        </div>
      </div>
      <div
        className={`${
          editMode ? "h-full opacity-100 visible" : "h-0 opacity-0 invisible"
        } transition-all`}
      >
        <NaviationBarForm
          page={page}
          PermissionWrapper={PermissionWrapper}
          loading={loading}
          versions={versions}
          versionActions={versionActions}
          localState={localState}
          setlocalState={setlocalState}
          submitHandler={submitHandler}
          saveHandler={saveHandler}
          seteditMode={seteditMode}
        />
      </div>
    </div>
  );
};

export default NavigationBar;
