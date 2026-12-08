import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getEnquiries } from "../../../../redux/Enquiry/enquiryActions";
// import * as Icon from "react-feather";
import moment from "moment";
import Loader from "../../../../components/Layout/Loader";
import { IoIosCall, IoMdBriefcase } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaUserAlt, FaMoneyCheck } from "react-icons/fa";
import { RiMessage3Fill } from "react-icons/ri";
import { CiLocationOn } from "react-icons/ci";
const EnquiryList = () => {
  const enquiry = useSelector((state) => state.enquiries);
  const { loading, enquiries, error } = enquiry;
  const dispatch = useDispatch();

  const [type, setType] = useState("CONTACTFORM");

  {
    type === "JOINUSFORM" && console.log(enquiries);
  }

  useEffect(() => {
    dispatch(getEnquiries(type));
  }, [dispatch, type]);

  return (
    <>
      {loading ? (
        <div className="w-full h-full relative">
          <Loader />
        </div>
      ) : (
        <div>
          <div className="col-12">
            <header className="row p-1">
              <ul className="flex items-center flex-wrap gap-y-2">
                <li
                  className={`${
                    type === "CONTACTFORM"
                      ? "bg-blue-100 text-blue-500"
                      : "bg-zinc-50 border-1 "
                  } ml-2 p-3 rounded-md btn`}
                  onClick={() => setType("CONTACTFORM")}
                >
                  Contact Enquiry
                </li>
                <li
                  className={`${
                    type === "REQUESTFORM"
                      ? "bg-blue-100 text-blue-500"
                      : "bg-zinc-50 border-1 "
                  } ml-2 p-3 rounded-md btn`}
                  onClick={() => setType("REQUESTFORM")}
                >
                  Product Requests
                </li>
                <li
                  className={`${
                    type === "JOINUSFORM"
                      ? "bg-blue-100 text-blue-500"
                      : "bg-zinc-50 border-1 "
                  } ml-2 p-3 rounded-md btn`}
                  onClick={() => setType("JOINUSFORM")}
                >
                  Join us Requests
                </li>
              </ul>
            </header>
            <div className="enquiry__body pt-4 row">
              {enquiries?.map((enquiry) => (
                <>
                  <div className="p-2 mb-2">
                    <div className="max-w-full  bg-white flex flex-col rounded overflow-hidden shadow-md ">
                      <div className="flex flex-row items-baseline flex-nowrap bg-zinc-50 p-2">
                        <h1 className="ml-2 uppercase font-bold text-zinc-500 text-sm">
                          {enquiry.raisedBy}
                        </h1>
                        <p className="ml-2 font-normal text-zinc-500">
                          {moment(enquiry.createdAt).format("ll")}
                        </p>
                      </div>

                      {/* email */}
                      <div className="mt-2 flex justify-start bg-white p-2">
                        <div className="flex mx-2 ml-6 h8 px-2 flex-row items-center rounded-full bg-zinc-100 p-1">
                          <p className="font-normal text-sm ml-1 text-zinc-500">
                            {enquiry.email}
                          </p>
                        </div>

                        {type === "JOINUSFORM" && (
                          <div className="flex mx-2 ml-6 h8 px-2 flex-row items-center rounded-full bg-zinc-100 p-1">
                            <p className="font-normal text-sm ml-1 text-zinc-500">
                              {enquiry.website}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Information */}
                      {type === "JOINUSFORM" ? (
                        <div className="my-4">
                          <div className="grid grid-cols-3 gap-4 mt-4 mx-6">
                            <div className="flex flex-row place-items-center p-2">
                              <IoMdBriefcase className="text-zinc-400" />
                              <div className="flex flex-col ml-2">
                                <p className="text-xs text-zinc-500 font-bold uppercase">
                                  {enquiry?.businessName}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-row place-items-center p-2">
                              <p className="text-xs text-zinc-500 font-bold uppercase">
                                Type:
                              </p>
                              <div className="flex flex-col">
                                <p className="text-xs ml-2 text-zinc-500 font-bold uppercase">
                                  {enquiry?.business}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-row place-items-center p-2">
                              <p className="text-xs text-zinc-500 font-bold uppercase">
                                Category:
                              </p>
                              {enquiry?.category ? (
                                <p className="text-xs ml-2 text-zinc-500 font-bold uppercase">
                                  {enquiry?.category}{" "}
                                </p>
                              ) : (
                                <p className="text-xs ml-2 text-zinc-500 font-bold uppercase">
                                  {enquiry?.otherCategory}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-3 gap-4 mt-4 mx-6">
                            <div className="flex flex-row place-items-center p-2">
                              <CiLocationOn className="text-zinc-400" />
                              <div className="flex flex-col ml-2">
                                <p className="text-xs text-zinc-500 font-bold uppercase">
                                  {enquiry?.businessAddress}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-row place-items-center p-2">
                              <FaMoneyCheck className="text-zinc-400" />
                              <div className="flex flex-col ml-2">
                                <p className="text-xs text-zinc-500 font-bold uppercase">
                                  {enquiry?.tax}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-row items-center mx-6 mt-4 md:w-96">
                            <RiMessage3Fill
                              className="text-zinc-400 mx-2"
                              size={20}
                            />
                            <p className="capitalize text-zinc-500 break-words">
                              {enquiry.message}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="my-2 flex flex-col md:flex-row mx-6 sm:justify-between flex-wrap ">
                          <div className="flex flex-row place-items-center p-2">
                            <FaUserAlt className="text-zinc-400" />
                            <div className="flex flex-col ml-2">
                              <p className="text-xs text-zinc-500 font-bold uppercase">
                                {enquiry.firstName}
                              </p>
                              <p className="text-xs text-zinc-500">
                                {enquiry.lastName}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-row items-center p-2 -ml-2 md:-ml-0 md:w-96">
                            <RiMessage3Fill
                              className="text-zinc-400 mx-2"
                              size={20}
                            />
                            <p className="capitalize text-zinc-500 break-words">
                              {enquiry.message}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="bg-zinc-50 flex flex-row items-center justify-between ">
                        <div className="flex  flex-row ">
                          <button className="w-32 h-11 rounded flex border-solid border bg-white mx-2 justify-center place-items-center">
                            <IoIosCall className="text-zinc-400 mr-1" />
                            <a
                              href={`tel:${enquiry.phoneNumber?.number}`}
                              className="text-zinc-500 text-sm"
                            >
                              {enquiry.phoneNumber?.number}
                            </a>
                          </button>
                        </div>
                        <div className="mt-1 mx-6 flex items-center flex-row py-2 mr-1 md:mr-6 flex-wrap">
                          <a
                            href={`mailto:${enquiry.email}`}
                            className="w-24 h-10 rounded flex border-solid border text-white bg-green-400 mx-2 justify-center place-items-center"
                          >
                            <MdEmail size={20} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EnquiryList;
