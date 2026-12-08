const { validationResult, query } = require("express-validator");

// Loading models
const Page = require("../models/pageModel.js");
const Product = require("../models/productModel");
const Category = require("../models/categoryModel");
const PageStructure = require("../models/pageStructureModel");
const PagePreset = require("../models/pagePresetModel.js");
const { copyImagesPageVersion } = require("./s3Controller.js");

exports.generateSitemap = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    res
      .status(200)
      .json(
        await Page.find({ isActive: true, pageType: { $ne: "ignore" } }).select(["_id", "url"])
      );
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.getPages = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    // res.status(200).json(await Page.find({ redirection: { $exists: false } }));
    res
      .status(200)
      .json(await Page.find({ redirection: { $eq: "" }, pageType: { $ne: "ignore" } }));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.getBuildPage = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    let page = await Page.findOne({ slug: req.body.slug, isActive: true });
    res.status(200).json(page);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.getISR = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    let page = await Page.findOne({ slug: req.body.slug });
    res.status(200).json(page);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.createPages = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    let { type, creation, removal } = req.body;
    if (type === "store") {
      let page = await Page.find({ url: creation[0].url });
      if (!page || page.length == 0) {
        let newPage = new Page({
          slug: [creation[0].url.split("/").join("")],
          name: creation[0].url.split("-").join(" ").split("/").join(" ").trim(),
          metaTitle: "Title",
          url: creation[0].url,
          metaDescription:
            "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products.",
          department: type,
          isActive: true,
          pageType: "normal",
          redirection: "",
          structure: [
            {
              id: "100",
              settings: {
                type: "fluid",
                label: "",
              },
              styling: {
                main: {
                  background: "#ffffff",
                  paddingTop: "35px",
                  paddingBottom: "35px",
                  paddingLeft: "0px",
                  paddingRight: "0px",
                },
              },
              rows: [
                {
                  id: "1111",
                  containerId: "100",
                  classes: {},
                  styling: {
                    main: {
                      paddingTop: "5px",
                      paddingBottom: "5px",
                      paddingLeft: "0px",
                      paddingRight: "0px",
                      marginTop: "5px",
                      marginBottom: "5px",
                      marginLeft: "0px",
                      marginRight: "0px",
                    },
                  },
                  settings: {
                    cols: {},
                    type: "regular",
                  },
                  columns: [],
                },
              ],
            },
          ],
        });
        await newPage.save();
      }
    } else {
      for (let newCreation of creation) {
        let str = "";

        if (newCreation?.query?.brandSlug && newCreation?.query?.brandSlug != "") {
          query.brandSlug = newCreation?.query?.brandSlug?.toLowerCase();
          str += newCreation?.query?.brandSlug + " ";
        }
        if (newCreation?.query?.subcategory && newCreation?.query?.subcategory != "") {
          query.subcategory = newCreation?.query?.subcategory?.toLowerCase();
          str += newCreation?.query?.subcategory + " ";
        }
        if (newCreation?.query?.gender && newCreation?.query?.gender != "") {
          query.gender = newCreation?.query?.gender?.toLowerCase();
          str += newCreation?.query?.gender + " ";
        }

        str += newCreation?.query?.category + " ";

        let title =
          newCreation?.department == "beauty"
            ? `Buy ${str}Products Online | Arktastic`
            : `Buy ${str}Online | Arktastic`;

        let slugRaw = newCreation.url.split("/");
        let slug = [];
        for (let j = 0; j < slugRaw.length; j++) {
          if (slugRaw[j].length > 0) {
            slug.push(slugRaw[j]);
          }
        }

        let newPage = new Page({
          url: newCreation.url,
          slug: slug,
          name: newCreation.url.split("-").join(" ").split("/").join(" ").trim(),
          metaTitle: title
            .toLowerCase()
            .split(" ")
            .map((word) => {
              return word[0].toUpperCase() + word.substring(1);
            })
            .join(" "),
          metaDescription:
            "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products.",
          department: newCreation.department,
          isActive: true,
          pageType: "normal",
          redirection: "",
          structure: [
            {
              id: "100",
              settings: {
                type: "fluid",
                label: "",
              },
              styling: {
                main: {
                  background: "#ffffff",
                  paddingTop: "0px",
                  paddingBottom: "0px",
                  paddingLeft: "0px",
                  paddingRight: "0px",
                },
              },
              rows: [
                {
                  id: "1111",
                  containerId: "100",
                  classes: {},
                  styling: {
                    main: {
                      paddingTop: "5px",
                      paddingBottom: "5px",
                      paddingLeft: "0px",
                      paddingRight: "0px",
                      marginTop: "5px",
                      marginBottom: "5px",
                      marginLeft: "0px",
                      marginRight: "0px",
                    },
                  },
                  settings: {
                    cols: {},
                    type: "regular",
                  },
                  columns: [
                    {
                      id: "2222222",
                      containerId: "100",
                      rowId: "1111",
                      settings: {
                        type: "",
                      },
                      elements: [
                        {
                          id: "252525252525",
                          columnId: "2222222",
                          rowId: "1111",
                          containerId: "100",
                          element: "Catalogue",
                          styling: {
                            div: {
                              paddingTop: "0px",
                              paddingBottom: "0px",
                              paddingLeft: "0px",
                              paddingRight: "0px",
                            },
                          },
                          content: { query: newCreation.query },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        });
        // console.log(newPage);
        await newPage.save();
      }
      if (removal.length > 0) {
        for (let newRemoval of removal) {
          await Page.findOneAndRemove({ _id: newRemoval._id });
        }
      }
    }
    res.json("done");
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

const copyVersion = async (page, version) => {
  let _copy = [...page.structure];
  let ver = version
    .toLowerCase()
    .replace(/[^\w ]+/g, "")
    .replace(/ +/g, "-");
  let pageName = page.url.split("/").join("");

  for (let container of _copy) {
    for (let row of container.rows) {
      for (let col of row.columns) {
        for (let element of col.elements) {
          if (element.element === "Image") {
            element.content.image = await copyImagesPageVersion(
              element.content.image.url,
              pageName,
              ver
            );
          }
          if (element.element === "Slider") {
            for (let image of element.content.images) {
              let newImage = await copyImagesPageVersion(image.url, pageName, ver);
              image.url = newImage.url;
              image.public_id = newImage.public_id;
            }
          }
        }
      }
    }
  }
  return _copy;
};

exports.createVersion = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    let page = await Page.findOne({ _id: req.body.id });

    console.log(page);

    if (!page) return res.status(404).json({ msg: "404 -This page doesnt exist" });
    let copyStructure = [];

    let n = Math.random(Math.random() * 100000);
    let version = req.body.name || `version ${n}`;

    // First time creating version of main structure.
    if (!page.versions || page.versions.length === 0) {
      let newVer = new PageStructure({
        name: "Initial",
        structure: await copyVersion(page, "Intial"),
        pageId: page._id,
      });
      await newVer.save();
      page.versions.push(newVer._id);
    }

    // Boolean which will trigger copying structure to vew version
    if (req.body?.toClone) {
      copyStructure = await copyVersion(page, version);
    }

    let newVer = new PageStructure({
      name: version,
      structure: copyStructure?.length > 0 ? copyStructure : [],
      pageId: page._id,
    });
    await newVer.save();

    page.versions.push(newVer._id);
    page.version = newVer._id;
    res.status(200).json(await page.save());
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.getVersions = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    let versions = await PageStructure.find({ pageId: req.params.id });

    if (!versions) return res.status(404).json({ msg: "404 -This page versions doesnt exist" });

    res.status(200).json(versions);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting versions." });
  }
};

exports.getVersion = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    // slug req.query.page
    let version = await PageStructure.findOne({
      _id: req.params.id,
      pageId: req.body.pageId,
    }).populate("pageId", ["version", "name", "isActive"]);

    console.log(version._id);
    if (!version) return res.status(404).json({ msg: "404 -This page version doesnt exist" });

    res.status(200).json(version);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.changeVersion = async (req, res) => {
  try {
    // BODY = versionId, pageId

    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    let page = await Page.findOne({ _id: req.body.pageId });
    let version = await PageStructure.findOne({
      _id: req.body.id,
      pageId: req.body.pageId,
    }).populate("pageId", ["name", "metaTitle", "metaDescription", "version"]);

    if (!page) return res.status(404).json({ msg: "404 -This page doesnt exist" });
    if (!page) return res.status(404).json({ msg: "404 -This version doesnt exist" });

    page.version = version._id;
    page.structure = [...version.structure];
    let saved = await page.save();
    return res.json(saved);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.updateVersion = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let ver = await PageStructure.findOneAndUpdate(
      { _id: req.body.id },
      {
        $set: req.body.data,
      },
      { new: true }
    ).populate("pageId", ["version", "name", "isActive"]);

    let page = await Page.findOne({ _id: ver.pageId }).populate("version", ["_id"]);

    if (String(ver._id) == String(page.version._id)) {
      await Page.findOneAndUpdate(
        { _id: ver.pageId },
        {
          $set: { structure: req.body.data.structure },
        },
        { new: true }
      );
    }

    res.json(ver);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while updating collection." });
  }
};

exports.getSinglePage = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    let page = await Page.findOne({ slug: req.body.slug }).populate("version", ["_id", "name"]);
    res.status(200).json(page);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.updatePage = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let page = await Page.findOneAndUpdate(
      { slug: req.body.slug.split(",") },
      {
        $set: req.body.data,
      },
      { new: true }
    ).populate("version", ["_id", "name"]);

    if (page.version) {
      console.log(page.version);
      await PageStructure.findOneAndUpdate(
        { _id: page.version._id },
        {
          $set: { structure: req.body.data.structure },
        }
      );
    }

    res.json(page);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while updating collection." });
  }
};

exports.pagesListDashboard = async (req, res) => {
  try {
    let { search, department, pagenumber = 1, pagesize = 150 } = req.query;
    let query = {};

    department && (query["department"] = department);
    search && (query["$text"] = { $search: search });

    let pagesAggregate = [
      {
        $match: query,
      },
      { $skip: pagesize * (Number(pagenumber) - 1) },
      { $limit: pagesize },
      {
        $project: {
          _id: 1,
          name: 1,
          url: 1,
          slug: 1,
          department: 1,
          score: { $meta: "textScore" },
        },
      },
    ];
    search
      ? pagesAggregate.splice(1, 0, { $sort: { score: { $meta: "textScore" } } })
      : pagesAggregate.splice(1, 0, { $sort: { url: -1 } });

    !search && delete pagesAggregate[pagesAggregate.length - 1]["$project"].score;

    let pages = await Page.aggregate(pagesAggregate);
    let total = await Page.countDocuments(query);

    res.json({ pages, total });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while finding pages." });
  }
};

const __category = async (slug) => {
  let out = [];
  let category = await Category.findOne({ slug });
  if (!category) return "404-category";
  if (category?.urlAllowance.length > 0) {
    for (let i = 0; i < category.urlAllowance.length; i++) {
      out.push({
        url: `/${category.urlAllowance[i]}-${category.name}`,
        query: {
          category: category.slug,
          gender: category.urlAllowance[i],
        },
        department: category?.parent,
      });
    }
  }
  out.push({
    url: `/${category.name}`,
    query: {
      category: category.slug,
    },
    department: category?.parent,
  });
  return out;
};

const __subcategory = async (slug) => {
  let out = [];

  let arg = [
    {
      $match: { subcategory: slug, isActive: true, isDraft: false },
    },
    {
      $group: {
        _id: { brandSlug: "$brandSlug", category: "$category", gender: "$gender" },
      },
    },
  ];
  let aggregateOutput = await Product.aggregate(arg);
  for (let i = 0; i < aggregateOutput.length; i++) {
    if (aggregateOutput[i]._id.category.length > 0) {
      let category = await Category.findOne({
        slug: aggregateOutput[i]._id.category.toLowerCase(),
      });
      if (!category?.urlAllowance || category?.urlAllowance?.length === 0) {
        out.push({
          url: `/${aggregateOutput[i]._id.category.toLowerCase()}/${slug}`,
          query: {
            category: aggregateOutput[i]._id.category.toLowerCase(),
            subcategory: slug,
          },
          department: category?.parent,
        });

        if (aggregateOutput[i]._id.brandSlug) {
          out.push({
            url: `/${aggregateOutput[i]._id.category.toLowerCase()}/${slug}/${aggregateOutput[
              i
            ]._id.brandSlug.toLowerCase()}`,
            query: {
              category: aggregateOutput[i]._id.category.toLowerCase(),
              brandSlug: aggregateOutput[i]._id.brandSlug.toLowerCase(),
              subcategory: slug,
            },
            department: category?.parent,
          });
        }
      } else {
        if (category.urlAllowance.includes(aggregateOutput[i]._id.gender.toLowerCase())) {
          out.push({
            url: `/${aggregateOutput[i]._id.gender.toLowerCase()}-${aggregateOutput[
              i
            ]._id.category.toLowerCase()}/${slug}`,
            query: {
              category: aggregateOutput[i]._id.category.toLowerCase(),
              gender: aggregateOutput[i]._id.gender.toLowerCase(),
              subcategory: slug,
            },
            department: category?.parent,
          });
          if (aggregateOutput[i]._id.brandSlug) {
            out.push({
              url: `/${aggregateOutput[i]._id.gender.toLowerCase()}-${aggregateOutput[
                i
              ]._id.category.toLowerCase()}/${slug}/${aggregateOutput[
                i
              ]._id.brandSlug.toLowerCase()}`,
              query: {
                category: aggregateOutput[i]._id.category.toLowerCase(),
                subcategory: slug,
                gender: aggregateOutput[i]._id.gender.toLowerCase(),
                brandSlug: aggregateOutput[i]._id.brandSlug.toLowerCase(),
              },
              department: category?.parent,
            });
          }
        }
      }
    }
  }
  out = [...new Map(out.map((item) => [item["url"], item])).values()];
  // out = [...new Set(out.map((item) => item.url))];
  return out;
};

const __brand = async (slug) => {
  let out = [];

  let arg = [
    {
      $match: { brandSlug: slug, isActive: true, isDraft: false },
    },
    {
      $group: {
        _id: { subcategory: "$subcategory", category: "$category", gender: "$gender" },
      },
    },
  ];
  let aggregateOutput = await Product.aggregate(arg);

  for (let i = 0; i < aggregateOutput.length; i++) {
    out.push({
      url: `/${slug}`,
      query: {
        brandSlug: slug,
      },
      department: "brand",
    });
    if (aggregateOutput[i]._id.category && aggregateOutput[i]._id.category.length > 0) {
      let category = await Category.findOne({
        slug: aggregateOutput[i]._id.category.toLowerCase(),
      });
      if (!category) return [...new Map(out.map((item) => [item["url"], item])).values()];
      // if (!category) return "404-category";
      if (!category?.urlAllowance || category?.urlAllowance?.length === 0) {
        out.push({
          url: `/${aggregateOutput[i]._id.category.toLowerCase()}/${slug}`,
          query: {
            category: aggregateOutput[i]._id.category.toLowerCase(),
            brandSlug: slug,
          },
          department: category.parent,
        });

        if (aggregateOutput[i]._id.subcategory) {
          out.push({
            url: `/${aggregateOutput[i]._id.category.toLowerCase()}/${aggregateOutput[
              i
            ]._id.subcategory.toLowerCase()}/${slug}`,
            query: {
              category: aggregateOutput[i]._id.category.toLowerCase(),
              subcategory: aggregateOutput[i]._id.subcategory.toLowerCase(),
              brandSlug: slug,
            },
            department: category.parent,
          });
        }
      } else {
        if (category.urlAllowance.includes(aggregateOutput[i]._id.gender.toLowerCase())) {
          out.push({
            url: `/${aggregateOutput[i]._id.gender.toLowerCase()}-${aggregateOutput[
              i
            ]._id.category.toLowerCase()}/${slug}`,
            query: {
              category: aggregateOutput[i]._id.category.toLowerCase(),
              gender: aggregateOutput[i]._id.gender.toLowerCase(),
              brandSlug: slug,
            },
            department: category.parent,
          });
          if (aggregateOutput[i]._id.subcategory) {
            out.push({
              url: `/${aggregateOutput[i]._id.gender.toLowerCase()}-${aggregateOutput[
                i
              ]._id.category.toLowerCase()}/${aggregateOutput[
                i
              ]._id.subcategory.toLowerCase()}/${slug}`,
              query: {
                category: aggregateOutput[i]._id.category.toLowerCase(),
                subcategory: aggregateOutput[i]._id.subcategory.toLowerCase(),
                gender: aggregateOutput[i]._id.gender.toLowerCase(),
                brandSlug: slug,
              },
              department: category.parent,
            });
          }
        }
      }
    }
  }
  out = [...new Map(out.map((item) => [item["url"], item])).values()];
  return out;
};

const __store = async (slug) => {
  let out = [];
  let page = await Page.findOne({ slug });
  if (page) return "Page already exists";
  out.push({
    url: `/${slug}`,
    department: "store",
  });
  return out;
};

exports.generatePageCombinations = async (req, res) => {
  try {
    let { pageType, category, subcategory, brand, store } = req.body;

    // /gender?-category/
    // /gender?-category/subcategory
    // /gender?-category/brand
    // /gender?-category/subcategory/brand
    // /brand

    //  -------------- Category Adding ---------------
    // Input --- (department,category)
    let all = [];
    let toCreate = [];
    let toRemove = [];
    let alreadyExists = [];
    if (pageType === "category") {
      all = await __category(category);
    } else if (pageType == "subcategory") {
      all = await __subcategory(subcategory);
    } else if (pageType === "brand") {
      all = await __brand(brand);
    } else if (pageType === "store") {
      all = await __store(store);
      if (typeof all == "string") {
        return res.status(500).json({ msg: all });
      }
    } else {
      return res.status(400).json({ msg: "pageType is not supported." });
    }
    let slug = "";
    subcategory && (slug = subcategory);
    category && (slug = category);
    brand && (slug = brand);

    let pages = await Page.find({ slug }).select(["url"]);

    for (let i = 0; i < all.length; i++) {
      let item = pages.find((el) => el.url == all[i].url);
      if (!item) {
        toCreate.push(all[i]);
      } else {
        alreadyExists.push(all[i]);
      }
    }

    let item = pages.filter((item) => all.findIndex((el) => el.url == item.url) == -1);
    if (!category && item) {
      toRemove = item;
    }

    await res.json({ toCreate, toRemove, alreadyExists });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while finding pages." });
  }
};

// PAGE PRESETS

exports.getPreset = async (req, res) => {
  try {
    let { type } = req.params;
    res.status(200).json(await PagePreset.find({ elementType: type }));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.addPreset = async (req, res) => {
  try {
    let { name, state, elementType } = req.body;

    res.status(201).json(await new PagePreset({ name, state, elementType }).save());
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.removePreset = async (req, res) => {
  try {
    await PagePreset.deleteOne({ _id: req.query.id });
    res.status(200).json("Deleted Successfully");
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};
