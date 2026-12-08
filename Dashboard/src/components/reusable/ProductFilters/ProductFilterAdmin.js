// import $ from "jquery";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  listCategories,
  listDepartments,
  listCategories,
} from "../../../redux/category/categoryActions";
import PerfectScrollbar from "react-perfect-scrollbar";
import { useNavigate } from "react-router-dom";
import { withRouter } from "../../../middleware/withRouter";

const ProductFilter = ({ isOpenTrigger, setisOpenTrigger, pathname, location }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [category, setCategory] = useState("");

  let querym = new URLSearchParams(location.search);
  const mid = querym.get("mid");
  const subcategory = querym.get("subcategory");
  const draft = querym.get("draft");
  const type = querym.get("type");

  const params = new URLSearchParams();

  const userState = useSelector((state) => state.userState);
  const { userInfo, userData } = userState;

  const departmentState = useSelector((state) => state.departmentState);
  const { departments } = departmentState;

  // console.log(categories);
  const categoryState = useSelector((state) => state.categoryState);
  const { subcategories } = categoryState;

  useEffect(() => {
    // $(".accordion__title").on("click", function (e) {
    //   if ($(this).parent().siblings().hasClass("active")) {
    //     $(this).parent().siblings().removeClass("active");
    //     $(this).siblings(".accordion__content").slideToggle("fast", "linear");
    //   } else {
    //     $(this).siblings(".accordion__content").slideToggle("fast", "linear");
    //     $(this).parent().siblings().children(".accordion__content").slideUp("fast", "linear");
    //     $(this).parent().siblings().removeClass("active");
    //     $(this).addClass("active");
    //   }
    // });
    dispatch(listDepartments());
  }, []);

  const categoriesSelector = (e) => {
    setCategory(e);
    dispatch(listCategories(e));
    params.append("category", e);
    navigate({
      pathname: pathname,
      search: "mid=" + mid + "&" + params.toString(),
    });
  };

  const subcategorySelector = (e) => {
    params.append("subcategory", e);
    draft && params.append("draft", draft);
    type && params.append("type", type);
    navigate({
      pathname: pathname,
      search: "mid=" + mid + "&" + params.toString(),
    });
    closeFilters();
  };
  const draftSelector = (e) => {
    params.append("draft", e);
    subcategory && params.append("subcategory", subcategory);
    type && params.append("type", type);
    navigate({
      pathname: pathname,
      search: `mid=${mid}&${params.toString()}`,
    });
    closeFilters();
  };
  const typeSelector = (e) => {
    params.append("type", e);
    subcategory && params.append("subcategory", subcategory);
    draft && params.append("draft", draft);
    navigate({
      pathname: pathname,
      search: "mid=" + mid + "&" + params.toString(),
    });
    closeFilters();
  };
  const closeFilters = () => {
    setisOpenTrigger(false);
  };
  return (
    <div className={`product-filter ${isOpenTrigger ? "active" : ""}`}>
      <PerfectScrollbar component="div">
        <div className="product-filter--group">
          <div className="flex justify-between">
            <div className="product-filter--title mb-2">Filters</div>
            <div onClick={closeFilters} className="product-filter--x">
              close
            </div>
          </div>
          <div className="accordion active">
            <h2 className="accordion__title">Category</h2>
            <div className="accordion__content">
              <ul>
                {categories &&
                  categories.map((cat) => (
                    <li onClick={() => categoriesSelector(cat.slug)} key={cat._id}>
                      {cat.name}
                    </li>
                  ))}
              </ul>
              <p className="mt-2 mb-2" style={{ fontSize: "16px", textTransform: "uppercase" }}>
                subcategories
              </p>
              <ul>
                {subcategories &&
                  categories.map((sub) => (
                    <li onClick={() => subcategorySelector(sub.slug)} key={sub._id}>
                      {sub.name}
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="accordion">
            <h2 className="accordion__title">Brands</h2>
            <div className="accordion__content">
              {merchant.brands.map((brand) => (
                <span className="brand-item">{brand.name}</span>
              ))}
            </div>
          </div>

          <div className="accordion">
            <h2 className="accordion__title">draft Type</h2>
            <div className="accordion__content">
              <ul>
                <li onClick={() => typeSelector("lifestyle")}>Lifestyle</li>
                <li onClick={() => typeSelector("luxury")}>Luxury</li>
              </ul>
            </div>
          </div>
          <div className="accordion">
            <h2 className="accordion__title">Type</h2>
            <div className="accordion__content">
              <ul>
                <li onClick={() => draftSelector("all")}>All</li>
                <li onClick={() => draftSelector("approved")}>Active</li>
                <li onClick={() => draftSelector("unapproved")}>Unapproved</li>
              </ul>
            </div>
          </div>
        </div>
      </PerfectScrollbar>
    </div>
  );
};

export default withRouter(ProductFilter);
