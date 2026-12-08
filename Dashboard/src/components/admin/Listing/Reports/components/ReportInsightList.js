import ReportInsightCard from "./ReportInsightCard/ReportInsightCard";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { BACK_URI } from "../../../../../config/keys";
import Loader from "../../../../Layout/Loader";

const ReportInsightList = ({ title, sort, startDate, endDate }) => {
  const dispatch = useDispatch();

  const userState = useSelector((state) => state.userState);
  const { userInfo } = userState;

  const [advance, setAdvance] = useState([]);

  const [isLoading, setisLoading] = useState(false);

  const [showMore, setshowMore] = useState(false);

  useEffect(() => {
    fetchData();
  }, [dispatch, startDate, endDate]);

  const fetchData = async () => {
    const config = {
      headers: {
        Authorization: userInfo.token,
      },
    };
    const { data } = await axios.get(
      `${BACK_URI}/report/advanced?sort=${sort}&datestart=${startDate}&dateend=${endDate}`,
      config
    );
    {
      !setAdvance([...data]) ? setisLoading(true) : setisLoading(false);
    }
  };

  return (
    <>
      {isLoading == false ? (
        <Loader />
      ) : (
        <div className="px-6 pb-6">
          <div className="flex items-center justify-between pb-4">
            <div className=" font-semibold tracking-wider">{title}</div>

            <div
              onClick={() => setshowMore(!showMore)}
              className="text-sm cursor-pointer text-blue-600 tracking-wide mr-4"
            >
              {showMore ? "view less" : "view more"}
            </div>
          </div>

          <div className="">
            {!showMore ? (
              <div className=" flex flex-wrap ">
                {advance?.slice(0, 4).map((a) => (
                  <div className="pr-2.5 md:w-1/4 sm:w-1/3 gap-2 w-full">
                    <ReportInsightCard advance={a} />
                  </div>
                ))}
              </div>
            ) : (
              <div className=" flex flex-wrap">
                {advance?.map((a) => (
                  <div className="pr-2.5 md:w-1/4 sm:w-1/3 gap-2 w-full">
                    <ReportInsightCard advance={a} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ReportInsightList;
