import Link from "next/link";
import { useEffect, useState } from "react";
import { SimpleInputField } from "../../ReusableComponents/InputField/InputField";

const ProfileAddress = ({ settings, profile }) => {
  const [phoneNumber, setPhoneNumber] = useState();
  const [country, setCountry] = useState("Australia");
  const [state, setState] = useState("");
  const [suburb, setSuburb] = useState("");
  const [street, setStreet] = useState("");
  const [zipcode, setZipcode] = useState("");
  useEffect(() => {
    if (settings === "address") {
      if (profile.address) {
        setPhoneNumber(profile && profile.address && profile.address.phoneNumber);
        setCountry(profile && profile.address && profile.address.country);
        setState(profile && profile.address && profile.address.state);
        setSuburb(profile && profile.address && profile.address.suburb);
        setStreet(profile && profile.address && profile.address.street);
        setZipcode(profile && profile.address && profile.address.zipcode);
      }
    }
  }, [settings]);
  return (
    <>
      {settings === "address" && (
        <div className="profile-address">
          <div className="mt-3">
            <div className="capitalize text-lg my-4 tracking-wider">Your address</div>
            <hr className="my-4" />
          </div>

          {!profile.address ? (
            <p className="mt-4">You dont have any addresses please add one to continue</p>
          ) : (
            <>
              <SimpleInputField
                label="Contact number"
                defaultValue={phoneNumber?.number}
                name="phoneNumber"
                absolute={phoneNumber?.countryCode}
                readOnly
              />

              <div className="form-group mb-4">
                <label className="form-label" htmlFor="locality">
                  Country
                </label>
                <input type="text" className="form-input" defaultValue={country} readOnly />
              </div>

              <div className="form-group mb-4">
                <label className="form-label" htmlFor="state">
                  State
                </label>
                <input
                  type="text"
                  className="form-input"
                  value={state}
                  readOnly
                  placeholder="New South Wales"
                />
              </div>

              <div className="form-group mb-4">
                <label className="form-label" htmlFor="state">
                  Suburb
                </label>
                <input
                  type="text"
                  className="form-input"
                  value={suburb}
                  readOnly
                  placeholder="FOREST GLEN"
                />
              </div>

              <div className="form-group mb-4">
                <label className="form-label" htmlFor="street">
                  Street
                </label>
                <input
                  type="text"
                  className="form-input"
                  value={street}
                  readOnly
                  placeholder="36 Woodlands Avenue"
                />
              </div>

              <div className="form-group mb-4">
                <label className="form-label" htmlFor="address">
                  Zip Code
                </label>

                <input
                  type="text"
                  className="form-input"
                  value={zipcode}
                  placeholder="2157"
                  readOnly
                />
              </div>
            </>
          )}

          {!profile.address ? (
            <div className="mt-2">
              <Link
                href={{
                  pathname: "/address/new",
                  query: {
                    firsttime: true,
                  },
                }}
              >
                <button className="btn btn--primary mr-2 btn--underline">
                  <span>Add address</span>
                </button>
              </Link>
            </div>
          ) : (
            <div className="mt-2">
              <Link href="/address/list">
                <button className="btn btn--primary mr-2 btn--simple">
                  Add / Manage Addresses
                </button>
              </Link>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ProfileAddress;
