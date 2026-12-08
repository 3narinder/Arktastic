import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ecSendAddToCart, ga4EcSendAddToCart } from "../../helpers/ec";
import { isEmpty, isEqual, uniqWith } from "../../helpers/lodash";
import { stockCheck } from "../../redux/apis/apis.actions";
import { getBrand } from "../../redux/brands/brands.actions";
import { addItem, addItemTemp, getCartItems } from "../../redux/cart/cart.actions";
import { addItemWishlist } from "../../redux/profile/profile.actions";
import { setQuickCart } from "../../redux/extras/extras.actions";

const QuickCart = dynamic(() => import("../../components/Layout/QuickCart/QuickCart"), {
  ssr: false,
});
const DetailsImages = dynamic(() => import("./Details-Images/DetailsImages"));
const DetailsDescription = dynamic(() => import("./Details-description/DetailsDescription"), {
  ssr: false,
});
const DetailsGeneral = dynamic(() => import("./Details-general/DetailsGeneral.component"));
const DetailsRelated = dynamic(() => import("./Details-related/DetailsRelated.component"), {
  ssr: false,
});

const index = ({ singleProduct }) => {
  // Hooks
  const dispatch = useDispatch();

  // STATES
  const [images, setimages] = useState([]);
  const [totalQuantity, settotalQuantity] = useState();

  // SIZE GUIDE
  const [openSizeChart, setopenSizeChart] = useState(false);

  // VARIATIONS
  const [sizeSelected, setsizeSelected] = useState({});
  const [error, seterror] = useState("");

  // REDUX SELECTORS
  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  const profileState = useSelector((state) => state.profileState);
  const { profile, error: getError, loading: profileLoading } = profileState;

  const cartState = useSelector((state) => state.cart);
  const { cartItems } = cartState;

  const apisState = useSelector((state) => state.apisState);
  const { stocks, loading: stocksLoading } = apisState;

  const supportState = useSelector((state) => state.supportState);
  const { chat } = supportState;

  const brandsState = useSelector((state) => state.brandsState);
  const { singleBrand } = brandsState;

  Array.prototype.sum = function (prop) {
    var total = 0;
    for (var i = 0, _len = this.length; i < _len; i++) {
      total += this[i][prop];
    }
    return total;
  };
  // const fixCart = ()=>{
  //   if (localStorage.getItem("cart")) {
  //     let isNeeded =false;
  //     let cartFix = JSON.parse(localStorage.getItem("cart"));

  //     cartFix.products?.forEach((element) => {
  //       let less = element.product.sizes.findIndex((el) => el.quantity < 0);
  //       if (less != -1) {
  //         element?.product?.sizes[less]?.quantity = 5;
  //         isNeeded=true
  //       }
  //     });

  //    if(isNeeded){
  //     localStorage.setItem("cart",JSON.stringify(cartFix))
  //    }
  //   }
  // }
  // ====== STOCKS DEPENDENCY =======
  useEffect(() => {
    // fixCart()
    // Setting Total Quantity
    if (stocks && !totalQuantity) {
      settotalQuantity(stocks[singleProduct._id]?.sum("quantity"));
    }

    // Setting Pre-Selected Size
    if (totalQuantity > 0 && stocks) {
      for (let i = 0; i < stocks[singleProduct._id].length; i++) {
        if (stocks && stocks[singleProduct._id][i]?.quantity > 0) {
          setsizeSelected({
            size: stocks[singleProduct._id][i].name,
            sku: stocks[singleProduct._id][i].sku,
            sizeTotalQuantity: stocks[singleProduct._id][i].quantity,
            quantity: 1,
          });
          break;
        }
      }
    }
  }, [stocks, totalQuantity]);

  // ====== EMPTY FIRST LOAD DEPENDENCY =======
  useEffect(() => {
    // ----------------- Dispatch cart
    dispatch(getCartItems());

    setTimeout(() => {
      dispatch(getBrand(singleProduct.brandSlug));
    }, 500);

    // ----------------- Mapping product images with Lightbox
    setimages([...singleProduct?.images?.map((data) => data.url)]);

    // ----------------- Dispatching Live Stocks
    let productIds = [];
    productIds.push(singleProduct._id);
    dispatch(stockCheck(productIds));
  }, []);

  const getQuantityInCart = () => {
    return cartItems?.products
      ?.filter((s) => s.product._id === singleProduct._id)
      .find((ss) => ss.size === sizeSelected.size)?.quantity;
  };

  const getQuantityLive = () => {
    return stocks[singleProduct._id].find((st) => st.name == sizeSelected.size)?.quantity > 5
      ? 10
      : stocks[singleProduct._id].find((st) => st.name == sizeSelected.size)?.quantity;
  };

  const selectSizeHandler = (e) => {
    seterror("");
    setsizeSelected({
      ...sizeSelected,
      quantity: Number(e.target.value),
    });
  };
  const addSizeHandler = (name, sku, quantity) => {
    seterror("");
    setsizeSelected({
      size: name,
      sku,
      quantity: 1,
      sizeTotalQuantity: quantity,
    });
  };

  //** sizeCHART */
  const openChart = () => {
    setopenSizeChart(true);
    var x = window.scrollX;
    var y = window.scrollY;
    window.onscroll = function () {
      window.scrollTo(x, y);
    };
  };
  const closeChart = () => {
    setopenSizeChart(false);
    window.onscroll = function () {};
  };

  const handleWishlist = (id) => {
    if (isEmpty(customerInfo)) {
      window.location.assign(`/login?redirecturl=/details/${singleProduct?.slug}`);
    } else {
      dispatch(addItemWishlist(id));
    }
  };

  const handleAddToCart = () => {
    // create cart array
    let cart = {
      cartSubTotal: 0,
      cartTotal: 0,
      deliveryCharges: 0,
      products: [],
    };

    if (
      (getQuantityInCart() ? getQuantityInCart() + 1 : 0 + sizeSelected?.quantity) >
      getQuantityLive()
    ) {
      seterror("Maximum Quantity Already Added");
      return;
    }
    seterror("");
    if (typeof window !== "undefined") {
      // if cart is in local storage GET it
      if (localStorage.getItem("cart")) {
        cart = JSON.parse(localStorage.getItem("cart"));
      }

      if (singleProduct.subcategory === "K-BEAUTY") {
        let sizeObjIndex = singleProduct.sizes.findIndex((ss) => ss.name == sizeSelected.size);
        singleProduct.sizes[sizeObjIndex].quantity = 10;
      }

      // push new product to cart
      let products = [];
      products.unshift(...cart.products.filter((pp) => pp.sku !== sizeSelected.sku), {
        color: singleProduct?.color,
        sku: singleProduct.sizes.find((ss) => ss.name == sizeSelected.size)?.sku
          ? singleProduct.sizes.find((ss) => ss.name == sizeSelected.size).sku
          : singleProduct.productSku,
        quantity: getQuantityInCart()
          ? Number(getQuantityInCart() + sizeSelected?.quantity)
          : Number(sizeSelected.quantity),
        actQty: singleProduct.actQty,
        size: sizeSelected.size,
        price: singleProduct.price,
        product: { ...singleProduct, sizes: stocks[singleProduct._id] },
        rawPrice: singleProduct.rawPrice,
        merchant: singleProduct.merchant?._id,
        _id: singleProduct._id,
      });

      cart.products = products;

      // remove duplicates
      let unique = uniqWith(cart.products, isEqual);
      cart.products = unique;

      // console.log(products);
      if (isEmpty(customerInfo)) {
        dispatch(addItemTemp(cart));
      } else {
        dispatch(addItem(cart, false));
      }

      dispatch(setQuickCart(true, 4000));

      ecSendAddToCart(singleProduct, sizeSelected);
      ga4EcSendAddToCart(singleProduct, sizeSelected);
      setsizeSelected({
        ...sizeSelected,
        quantity: 1,
      });
    }
  };

  const breadCrumGenerator = () => {
    return (
      <div>
        {singleProduct?.category && (
          <a href={`/${singleProduct?.category.toLowerCase()}`}>
            <span className="uppercase md:text-sm text-xs font-regular cursor-pointer text-zinc-800 mr-1">
              {singleProduct?.category}
            </span>
          </a>
        )}
        {singleProduct?.brandSlug && (
          <a href={`/${singleProduct?.brandSlug}`}>
            <span className="uppercase md:text-sm text-xs font-regular cursor-pointer text-zinc-800 mr-1">
              / {singleProduct?.brandSlug.split("-").join(" ")}
            </span>
          </a>
        )}
        <span className="uppercase md:text-sm text-xs font-regular text-zinc-600">
          / {singleProduct?.name}
        </span>
      </div>
    );
  };

  return (
    <>
      <QuickCart />
      <div className="mb-2">
        <div>{breadCrumGenerator()}</div>
      </div>
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-6/12 md:pr-10 pr-1">
          <DetailsImages images={images} singleProduct={singleProduct} useState={useState} />
        </div>
        <div className="md:w-6/12 w-full">
          <DetailsGeneral
            customerInfo={customerInfo}
            singleProduct={singleProduct}
            singleBrand={singleBrand}
            // functions
            handleAddToCart={handleAddToCart}
            handleWishlist={handleWishlist}
            addSizeHandler={addSizeHandler}
            getQuantityInCart={getQuantityInCart}
            getQuantityLive={getQuantityLive}
            // error
            error={error}
            // sizes
            selectSizeHandler={selectSizeHandler}
            sizeSelected={sizeSelected}
            totalQuantity={totalQuantity}
            //size Guide
            openChart={openChart}
            closeChart={closeChart}
            openSizeChart={openSizeChart}
            // live stock
            stocks={stocks}
            stocksLoading={stocksLoading}
          />
        </div>
      </div>
      <div>
        <DetailsDescription profile={profile} singleProduct={singleProduct} />
      </div>

      <div>
        <DetailsRelated
          category={singleProduct.category}
          brand={singleProduct.brand}
          id={singleProduct._id}
        />
      </div>
    </>
  );
};

export default index;
