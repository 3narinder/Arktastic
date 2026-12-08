import { useSelector } from "react-redux";
import "./Alert.css";
import Lottie from "react-lottie";
import successData from "./success.json";
import loadingData from "./loading.json";
import errorData from "./error.json";

const Alert = () => {
  const alertShow = useSelector((state) => state.alertShow);
  const { alertState } = alertShow;
  const defaultOptions = {
    loop: alertState.alertType === "loading" ? true : false,
    autoplay: true,
    animationData:
      alertState.alertType === "success"
        ? successData
        : alertState.alertType === "error"
        ? errorData
        : loadingData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return (
    <div>
      {Object.keys(alertState).length === 0 && alertState.constructor === Object ? null : (
        <div className="alert">
          <div className="alertbody">
            <Lottie options={defaultOptions} height={100} width={100} />
            <div className="alerttitle">{alertState.message}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Alert;
