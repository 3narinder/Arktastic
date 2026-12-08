import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { getAddress, getProfile } from "../../redux/profile/profile.actions";
import Spinner from "../../components/Layout/Spinner/Spinner";
// import "animate.css";
import { ADDRESS_CREATE_RESET, SET_ADDRESS_RESET } from "../../redux/profile/profile.types";
import GoBack from "../../components/ReusableComponents/go-back/GoBack";
import axios from "axios";
import { BACK_URI } from "../../config/keys";
import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";
const address = () => {
  const [data, setdata] = useState("");

  const dispatch = useDispatch();
  const router = useRouter();

  let { manage, returnurl, cartsuccess } = router.query;

  const profileState = useSelector((state) => state.profileState);
  const { addresses } = profileState;

  const auth = useSelector((state) => state.auth);
  const { customerInfo } = auth;

  useEffect(() => {
    dispatch(getAddress());
    dispatch(getProfile());
    dispatch({ type: SET_ADDRESS_RESET });
    dispatch({ type: ADDRESS_CREATE_RESET });
  }, [dispatch, data]);

  const handleChangeToDefault = async (id) => {
    if (window.confirm("Are you sure ?")) {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: customerInfo.token,
        },
      };
      const { data } = await axios.get(`${BACK_URI}/api/address/default/${id}`, config);
      setdata(data);
    }
  };

  return (
    <main>
      <MetaComponent noIndex title="Address list" canonical="/address/list" />
      <div className="md:m-28 my-8">
        <div className="container">
          <GoBack />
          <hr />
          <div className="my-3">Manage addresses</div>
          <div>
            <div className="child-mb-4 list-none grid md:grid-cols-2 gap-x-5 mx-auto w-full">
              {!addresses ? (
                <Spinner absolute={true} />
              ) : (
                addresses?.map((address) => (
                  <>
                    <div className="flex justify-between w-full p-5 border-2 border-gray-50  md:text-base text-sm shadow-sm hover:shadow-md">
                      <div>
                        <h4 className="mb-4">{address.addressUser}</h4>
                        <h3 className="md:text-sm text-xs opacity-50">
                          {address.street + " , " + address.zipcode + " , " + address.suburb}
                        </h3>
                      </div>
                      <div className="flex   justify-end flex-col">
                        {address.isActive && (
                          <h4 className="bg-green-400 mb-4 capitalize text-white font-medium   w-16 text-center flex justify-center">
                            active
                          </h4>
                        )}
                        <div className="flex flex-col items-start justify-end">
                          {!address.isActive && (
                            <span
                              onClick={() => handleChangeToDefault(address._id)}
                              className="md:text-sm text-xs capitalize mb-4 whitespace-nowrap underline cursor-pointer"
                            >
                              {manage === "checkout" ? "Deliver Here" : "Change to Default"}
                            </span>
                          )}
                          <Link
                            key={address._id}
                            href={{
                              pathname: `/address/edit/${address._id}`,
                              query: {
                                manage,
                                returnurl,
                                cartsuccess,
                              },
                            }}
                          >
                            <span className="ml-auto underline uppercase  cursor-pointer">
                              Edit
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </>
                ))
              )}
            </div>

            <div className="flex items-center">
              <Link
                href={{
                  pathname: "/address/new",
                  query: {
                    manage,
                    returnurl,
                    cartsuccess,
                  },
                }}
              >
                <button className=" btn--outline mr-6">Add Address</button>
              </Link>
              {manage === "checkout" && (
                <Link
                  href={{
                    pathname: returnurl,
                    query: {
                      cartsuccess,
                    },
                  }}
                >
                  <button className="btn--primary mr-3">Continue Checkout</button>
                </Link>
              )}
              {/* <Link href="/">
                <button className="btn--outline">Go home</button>
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default address;
