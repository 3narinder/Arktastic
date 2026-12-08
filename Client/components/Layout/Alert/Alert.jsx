import { useSelector } from "react-redux";

const Alert = () => {
  const alertShow = useSelector((state) => state.alertShow);
  const { alertState } = alertShow;

  return (
    <div>
      {Object.keys(alertState).length === 0 && alertState.constructor === Object ? null : (
        <div className="fixed top-20 right-0 w-auto px-4 py-1 flex items-center bg-white transition-all shadow-lg z-[100] rounded-l">
          {alertState.alertType === "success" ? (
            <div class="small -mt-1.5">
              <div class="success-checkmark">
                <div class="check-icon">
                  <span class="icon-line line-tip"></span>
                  <span class="icon-line line-long"></span>
                  <div class="icon-circle"></div>
                  <div class="icon-fix"></div>
                </div>
              </div>
            </div>
          ) : (
            <div class="loading-anim">
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
          )}
          <div className="font-serif text-zinc-600">{alertState.message}</div>
        </div>
      )}
    </div>
  );
};
export default Alert;
