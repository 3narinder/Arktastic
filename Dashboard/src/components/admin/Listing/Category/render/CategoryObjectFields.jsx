import { BiChevronDown, BiPlus } from "react-icons/bi";

const CategoryObjectFields = ({ heading, setStates, field, category = { category } }) => {
  let { setisNewFieldOpen, setfieldType, setisNewFieldValuesOpen, setselectedField, setvalues } =
    setStates;
  return (
    <div className="mt-8">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold mb-2">{heading}</div>

        <div
          onClick={() => {
            setisNewFieldOpen(true);
            setfieldType(field);
          }}
          className="bg-cyan-500 shadow shadow-cyan-500 rounded-full w-6 h-6 text-white flex items-center cursor-pointer justify-center overflow-hidden"
        >
          <BiPlus />
        </div>
      </div>
      <div>
        {category[field] &&
          Object.keys(category).length > 0 &&
          Object.keys(category[field]).length > 0 &&
          Object.keys(category[field])?.map((key) => (
            <div key={key} className="flex items-center md:flex-row flex-col mb-1">
              <div
                className={`text-sm cursor-pointer py-2 px-4 md:mr-4 mr-0 rounded md:w-1/3 w-full border border-solid bg-zinc-50 text-zinc-800`}
              >
                {key}
              </div>
              <div className="relative w-full">
                <div className="absolute top-3 right-2">
                  <BiChevronDown />
                </div>
                <select className="bg-white appearance-none w-full rounded capitalize text-zinc-600 text-xs font-semibold py-2 px-4">
                  {category[field][key].values?.map((v) => (
                    <option value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div
                onClick={() => {
                  setvalues([...category[field][key].values]);
                  setselectedField(key);
                  setisNewFieldValuesOpen(true);
                  setfieldType(field);
                }}
                className="bg-zinc-600 ml-4 shadow-slate-500 rounded-full w-9 h-6 text-white flex items-center cursor-pointer justify-center overflow-hidden"
              >
                <BiPlus />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default CategoryObjectFields;
