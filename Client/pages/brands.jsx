import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { listBrands } from "../redux/sidebar/sidebar.actions";

import Spinner from "../components/Layout/Spinner/Spinner";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
import Breadcrum from "../components/ReusableComponents/breadcrum/Breadcrum.component";
const brands = () => {
  const dispatch = useDispatch();

  const sidebarList = useSelector((state) => state.sidebarList);
  const { brands, brandsloading } = sidebarList;
  const [breadcrumObj] = useState([]);
  const storeSelectState = useSelector((state) => state.storeSelectState);
  const { storeType } = storeSelectState;
  let previousChar = "";
  useEffect(() => {
    dispatch(listBrands(storeType));
  }, [dispatch]);

  return (
    <main className="mt">
      <MetaComponent title="Brands" canonical="/brands">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>
      <div className="container-large">
        {brandsloading ? (
          <Spinner />
        ) : (
          <div className="brandspage-list">
            <Breadcrum breadcrumObj={breadcrumObj} current="Brands" />

            {brands.map((elm) => {
              if (elm.name.charAt(0) != previousChar) {
                previousChar = elm.name.charAt(0);
                return (
                  <div key={elm._id}>
                    <div className="mt-3">
                      <div className="title" key={"c" + elm._id}>
                        {elm.name.charAt(0)}
                      </div>
                    </div>
                    <Link
                      href={{
                        pathname: "/products",
                        query: {
                          brand: elm.name.toLowerCase(),
                          brandview: elm.slug,
                          type: elm.brandType.toLowerCase(),
                          page: 1,
                        },
                      }}
                    >
                      <div className="para __400 text-font-vl cursor hover-active">{elm.name}</div>
                    </Link>
                  </div>
                );
              } else {
                return (
                  <Link
                    href={{
                      pathname: "/products",
                      query: {
                        brand: elm.name.toLowerCase(),
                        brandview: elm.slug,
                        type: elm.brandType.toLowerCase(),
                        page: 1,
                      },
                    }}
                  >
                    <div className="para __400 text-font-vl cursor hover-active">{elm.name}</div>
                  </Link>
                );
              }
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default brands;
