import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BACK_URI } from "../../../../../../config/keys";
import { listAllCategories } from "../../../../../../redux/category/categoryActions";

import { ElInput, ElSelect } from "../../../inputs";
import Accordion from "../resuables/Accordion";

const ContentProduct = ({ setcontent, content, settings, setsettings }) => {
  const dispatch = useDispatch();
  const [panel, setpanel] = useState("");
  const [fields, setfields] = useState({});

  const categoryState = useSelector((state) => state.categoryState);
  const { categories, category } = categoryState;

  useEffect(() => {
    dispatch(listAllCategories());
  }, []);

  useEffect(() => {
    loadFirstTime();
  }, []);

  const loadFirstTime = async () => {
    let slug = content.query["category"]?.value;
    if (!slug) return;

    // updateField(slug, "category");
    const { data } = await axios.get(`${BACK_URI}/category/${slug}`);

    let primaryFields = data?.primaryFields || {};
    let localFields = content.query;
    let obj = {};

    Object.keys(primaryFields).forEach((key) => {
      if (!obj[key]) {
        obj[key] = { values: primaryFields[key].values, value: "" };
      }
    });

    Object.keys(localFields).forEach((key) => {
      if (localFields[key]?.value?.length > primaryFields[key]?.value?.length) {
        obj[key] = { values: primaryFields[key].values, value: localFields[key].value };
      } else {
        obj[key] = localFields[key];
      }
    });
    if (obj["category"]) {
      delete obj["category"];
    }
    setfields((prevState) => ({
      ...obj,
      // ...localFields,
    }));
  };

  const catSelectorHandler = async (slug) => {
    updateField(slug, "category");
    const { data } = await axios.get(`${BACK_URI}/category/${slug}`);
    let primaryFields = data?.primaryFields || {};
    let obj = {
      category: {
        value: slug,
      },
      subcategory: {
        value: "",
      },
      brandSlug: {
        value: "",
      },
      ...primaryFields,
    };
    setfields((prevState) => ({
      subcategory: {
        value: "",
      },
      brandSlug: {
        value: "",
      },
      ...primaryFields,
    }));
    setcontent((prevState) => ({
      query: obj,
    }));
  };

  const resetHandler = (primaryFields) => {
    setcontent((prevState) => ({
      query: {
        category: {
          value: "",
        },
        subcategory: {
          value: "",
        },
        brandSlug: {
          value: "",
        },
      },
    }));
  };
  const updateField = (val, name) => {
    setcontent((prevState) => ({
      query: {
        ...prevState.query,
        [name]: { ...prevState.query[name], value: val },
      },
    }));
  };

  return (
    <div>
      <Accordion panel="Content" active={panel} setpanel={setpanel}>
        <div className="relative h-28">
          <div className="flex justify-end">
            <button onClick={resetHandler} className="bg-zinc-200 rounded-md py-1.5 px-6 text-xxs">
              Reset
            </button>
          </div>
          <ElSelect
            label="Category"
            name="category"
            value={content.query["category"].value}
            placeholder="Search category to get filters"
            // onChange={(e) => setsearch(e.target.value)}
            onChange={(e) => catSelectorHandler(e.target.value)}
          >
            <option value="">Select</option>
            {categories?.map((cat) => (
              <option value={cat.slug}>{cat.name}</option>
            ))}
          </ElSelect>
        </div>
        {Object.keys(fields)?.map((key) =>
          fields[key].values ? (
            <ElSelect
              key={key}
              label={key}
              name={key}
              value={content?.query[key]?.value || ""}
              onChange={(e) => updateField(e.target.value, key)}
            >
              <option value="">Select Value</option>

              {fields[key]?.values?.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </ElSelect>
          ) : (
            <ElInput
              key={key}
              label={key}
              placeholder={key === "brandSlug" ? "Seperate multiple brands with (,)" : ""}
              name={key}
              value={content?.query[key]?.value || ""}
              onChange={(e) => updateField(e.target.value, key)}
            />
          )
        )}
      </Accordion>
      <Accordion panel="Settings" active={panel} setpanel={setpanel}>
        <ElSelect
          onChange={(e) => setsettings({ ...settings, type: e.target.value })}
          name="type"
          label="Type"
          value={settings.type}
        >
          <option value="normal">Normal</option>
          <option value="slider">Slider</option>
        </ElSelect>
        <ElSelect
          onChange={(e) => setsettings({ ...settings, rows: e.target.value })}
          name="rows"
          label="Rows"
          value={settings.rows}
        >
          <option value="1">1 Row</option>
          <option value="2">2 Rows</option>
          <option value="3">3 Rows</option>
          <option value="4">4 Rows</option>
        </ElSelect>
        <ElSelect
          onChange={(e) => setsettings({ ...settings, columns: e.target.value })}
          name="columns"
          label="Columns"
          value={settings.columns}
        >
          <option value="4">4 Columns</option>
          <option value="3">3 Columns</option>
          <option value="2">2 Columns</option>
          <option value="6">6 Columns</option>
        </ElSelect>

        <ElInput
          label="Admin Label"
          name="label"
          value={settings.label}
          onChange={(e) => setsettings({ ...settings, label: e.target.value })}
        />
      </Accordion>
    </div>
  );
};

export default ContentProduct;
