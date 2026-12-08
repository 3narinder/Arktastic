import { environment } from "../config/keys";

const reset = async () => {
  window.dataLayer = window.dataLayer || [];
  await dataLayer.push({ ecommerce: null }); // Clear the previous ecommerce object.
};
const isBrave = async () => {
  return (navigator.brave && (await navigator.brave.isBrave())) || false;
};

export const ecSendImpressions = async (catalogue, products) => {
  await reset();
  if (environment === "live") {
    let impressions = [];
    products.map((product, i) => {
      impressions.push({
        name: product?.name,
        price: product?.price,
        brand: product?.brand,
        subcategory: product?.subcategory,
        list: catalogue,
        position: i,
      });
    });
    await dataLayer.push({
      event: "ecommerce",
      ecommerce: {
        currencyCode: "AUD",
        impressions: impressions,
      },
    });
  }
};

export const ecSendClick = async (productObj) => {
  await reset();
  if (environment === "live") {
    await dataLayer.push({
      event: "productClick",
      ecommerce: {
        click: {
          actionField: { list: "Catalog List" }, // Optional list property.
          products: [
            {
              name: productObj.name, // Name or ID is required.
              id: productObj._id,
              price: productObj.price,
              brand: productObj.brand,
              subcategory: productObj.subcategory,
            },
          ],
        },
      },
    });
  }
};

export const ecSendAddToCart = async (productObj, size) => {
  await reset();
  if (environment === "live") {
    await dataLayer.push({
      event: "addToCart",
      ecommerce: {
        currencyCode: "AUD",
        add: {
          // 'add' actionFieldObject measures.
          products: [
            {
              name: productObj?.name, // Name or ID is required.
              id: productObj?._id,
              price: productObj?.price,
              brand: productObj?.brand,
              category: productObj?.category,
              url: productObj?.slug,
              variant: size,
              quantity: 1,
            },
          ],
        },
      },
    });
  }
};

export const ecSendRemoveFromCart = async (productObj) => {
  await reset();
  if (environment === "live") {
    await dataLayer.push({
      event: "removeFromCart",
      ecommerce: {
        remove: {
          products: [
            {
              name: productObj?.name, // Name or ID is required.
              id: productObj?._id,
              price: productObj?.price,
              brand: productObj?.brand,
              category: productObj?.category,
              url: productObj?.slug,
              quantity: 1,
            },
          ],
        },
      },
    });
  }
};

const checkoutHandler = (router, toPass, guest) => {
  router.push({
    pathname: `/checkout/${guest ? "guest" : "address"}`,
    query: {
      cartsuccess: toPass,
    },
  });
};

export const ecSendCheckoutData = async (cart, router, toPass, guest = false) => {
  await reset();
  if (environment === "live") {
    let products = [];
    cart.products.map((product, i) => {
      products.push({
        name: product?.product?.name,
        price: product?.price,
        brand: product?.product?.brand,
        category: product?.product?.category,
        variant: product.size,
        quantity: product.quantity,
      });
    });
    await dataLayer.push({
      event: "checkout",
      ecommerce: {
        checkout: {
          actionField: { step: 1, option: "CartPage" },
          products: products,
        },
      },
    });
  }
};
export const ecSendCheckoutPaymentOptions = async (step, data) => {
  await reset();
  await dataLayer.push({
    event: "checkoutOption",
    ecommerce: {
      checkout_option: {
        actionField: { step, option: data },
      },
    },
  });
};

export const ecPurchaseComplete = async (cart) => {
  await reset();
  if (environment === "live") {
    let products = [];
    cart.products.map((product, i) => {
      products.push({
        name: product?.product?.name,
        price: product?.price,
        brand: product?.product?.brand,
        category: product?.product?.category,
        variant: product.size,
        quantity: product.quantity,
      });
    });
    await dataLayer.push({
      event: "purchase",
      ecommerce: {
        purchase: {
          actionField: {
            id: cart._id ? cart._id : String(Math.floor(Math.random() * 10000000000)),
            affiliation: "Online Store",
            revenue: cart?.cartTotal, // Total transaction value (incl. tax and shipping)
            tax: (cart?.cartSubTotal * 0.1).toFixed(2),
            shipping: cart.deliveryCharges.toFixed(2),
            coupon: cart?.coupon,
          },
          products: products,
        },
      },
    });
  }
};

export const ga4EcSendImpressions = async (catalogue, products) => {
  await reset();
  if (environment === "live") {
    let items = [];
    products.map((product, i) => {
      items.push({
        item_id: product?.productSku,
        item_name: product?.name,
        currency: "AUD",
        discount: Number(product?.mrp) - Number(product?.price),
        price: product?.price,
        item_brand: product?.brand,
        item_category: product?.department,
        item_category_2: product?.gender,
        item_category_3: product?.category,
        item_category_4: product?.subcategory,
        index: i,
      });
    });
    await dataLayer.push({
      event: "view_item_list",
      ecommerce: {
        currency: "AUD",
        items: items,
      },
    });
  }
};

export const ga4EcSendClick = async (productObj) => {
  await reset();
  if (environment === "live") {
    await dataLayer.push({
      event: "view_item",
      ecommerce: {
        currency: "AUD",
        items: [
          {
            item_name: productObj.name, // Name or ID is required.
            item_id: productObj._id,
            currency: "AUD",
            item_brand: productObj?.brand,
            item_category: productObj?.department,
            item_category_2: productObj?.gender,
            item_category_3: productObj?.category,
            item_category_4: productObj?.subcategory,
            price: productObj.price,
            discount: Number(productObj?.mrp) - Number(productObj?.price),
          },
        ],
      },
    });
  }
};

export const ga4EcSendAddToCart = async (productObj, size) => {
  await reset();
  if (environment === "live") {
    await dataLayer.push({
      event: "add_to_cart",
      ecommerce: {
        currency: "AUD",
        items: [
          {
            item_name: productObj?.name, // Name or ID is required.
            item_id: productObj?._id,
            price: productObj?.price,
            currency: "AUD",
            item_brand: productObj?.brand,
            item_category: productObj?.department,
            item_category_2: productObj?.gender,
            item_category_3: productObj?.category,
            item_category_4: productObj?.subcategory,
            price: productObj.price,
            url: productObj?.slug,
            item_variant: size,
            quantity: 1,
          },
        ],
      },
    });
  }
};

export const ga4EcSendRemoveFromCart = async (productObj) => {
  await reset();
  if (environment === "live") {
    await dataLayer.push({
      event: "remove_from_cart",
      ecommerce: {
        currency: "AUD",
        items: [
          {
            item_name: productObj?.name, // Name or ID is required.
            item_id: productObj?._id,
            price: productObj?.price,
            currency: "AUD",
            item_brand: productObj?.brand,
            item_category: productObj?.department,
            item_category_2: productObj?.gender,
            item_category_3: productObj?.category,
            item_category_4: productObj?.subcategory,
            price: productObj.price,
            url: productObj?.slug,
            item_variant: size,
            quantity: 1,
          },
        ],
      },
    });
  }
};

export const ga4EcSendBeginCheckout = async (cart, router, toPass, guest = false) => {
  await reset();
  try {
    if (environment === "live") {
      let items = [];
      cart.products.map((product, i) => {
        items.push({
          item_name: product?.product?.name,
          price: product?.price,
          item_brand: product?.product?.brand,
          item_category_2: product?.product?.category,
          item_variant: product.size,
          quantity: product.quantity,
        });
      });

      if (isBrave) {
        console.log("B/P G-Analytics");
        return checkoutHandler(router, toPass, guest);
      }

      await dataLayer.push({
        event: "begin_checkout",
        coupon: cart?.coupon,
        value: cart?.cartTotal,
        ecommerce: {
          currency: "AUD",
          items: items,
        },

        eventCallback: function () {
          checkoutHandler(router, toPass, guest);
        },
      });
    } else {
      checkoutHandler(router, toPass, guest);
    }
  } catch (error) {
    checkoutHandler(router, toPass, guest);
  }
};

export const ga4EcSendCheckoutPaymentOptions = async (step, data) => {
  await reset();
  await dataLayer.push({
    event: "checkoutOption",
    ecommerce: {
      checkout_option: {
        actionField: { step, option: data },
      },
    },
  });
};

export const ga4EcPurchaseComplete = async (cart) => {
  await reset();
  if (environment === "live") {
    let items = [];
    cart.products.map((product, i) => {
      items.push({
        item_name: product?.product?.name,
        price: product?.price,
        item_brand: product?.product?.brand,
        item_category_2: product?.product?.category,
        item_variant: product.size,
        quantity: product.quantity,
        index: i,
      });
    });
    if (isBrave) {
      console.log("B/P G-Analytics");
      window && typeof window !== "undefined" && window.localStorage.removeItem("finalCart");
    }
    await dataLayer.push({
      event: "purchase",
      ecommerce: {
        transaction_id: cart._id ? cart._id : String(Math.floor(Math.random() * 10000000000)),
        affiliation: "Online Store",
        value: cart?.cartTotal, // Total transaction value (incl. tax and shipping)
        tax: (cart?.cartSubTotal * 0.1).toFixed(2),
        shipping: cart.deliveryCharges.toFixed(2),
        coupon: cart?.coupon,
        items: items,
      },
      eventCallback: function () {
        window.localStorage.removeItem("finalCart");
      },
    });
  }
};
