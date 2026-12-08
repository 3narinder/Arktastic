import { useEffect, useState, useRef } from "react";
// import { FcClock } from "react-icons/fc";
// import { RiTimerFlashLine } from "react-icons/ri";
// import { MdTimer } from "react-icons/md";

function TimerBar() {
  const [timerDays, setTimerDays] = useState(10);
  const [timerHours, setTimerHours] = useState(10);
  const [timerMinutes, setTimerMinutes] = useState(10);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [saleStatus, setSaleStatus] = useState();
  const [ended, setEnded] = useState(false);

  let interval = useRef();
  let days, hours, minutes, seconds, countDownStart, countDownDate;

  const setupTimer = (distance) => {
    days = Math.floor(distance / (24 * 60 * 60 * 1000));
    hours = Math.floor((distance % (24 * 60 * 60 * 1000)) / (1000 * 60 * 60));
    minutes = Math.floor((distance % (60 * 60 * 1000)) / (1000 * 60));
    seconds = Math.floor((distance % (60 * 1000)) / 1000);
    setTimerDays(days);
    setTimerHours(hours);
    setTimerMinutes(minutes);
    setTimerSeconds(seconds);
  };

  const startTimer = () => {
    countDownStart = new Date("Dec 19,2023 00:00:00").getTime();
    countDownDate = new Date("Apr 10,2024 23:59:59").getTime();

    interval = setInterval(() => {
      const now = new Date().getTime();
      let distance;

      //distance according to live till end time
      distance = countDownDate - now;

      if (now < countDownStart) {
        // countDownStart - now give time distance for current till live
        setSaleStatus("BEFORE");
        setupTimer(countDownStart - now);
      } else if (distance < 0) {
        // Stop Timer
        clearInterval(interval.current);
        setEnded(true);
      } else {
        // Update Timer
        setupTimer(distance);
        setSaleStatus("LIVE");
      }
    });
  };

  useEffect(() => {
    !ended && startTimer();
    return () => clearInterval(interval.current);
    // setTimerHours(timerHours+1)
  });

  return (
    <>
      {!ended ? (
        <div className="fixed z-20 top-14 left-0 right-0 flex items-center justify-center h-8 md:h-10 text-xxs md:text-base bg-zinc-900 text-white font-light md:font-medium  uppercase">
          <div className="flex items-center justify-center">
            {/* <RiTimerFlashLine size={20} className="text-red-500 mr-1" /> */}
            <div className="md:text-base text-xs text-center flex items-center justify-center">
              &nbsp;
              {saleStatus == "LIVE" && (
                <div className="flex items-center">
                  <span className="uppercase md:font-light mr-1">
                    SUPERSAVER FLASH SALE ENDS IN
                  </span>
                  <br />
                  <div
                    className="my-1 font-medium"
                    style={{ color: "#fcefe6" }}
                  >
                    <span>{timerDays}d : </span>
                    <span>{timerHours}hr : </span>
                    <span>{timerMinutes}min : </span>
                    <span>{timerSeconds}sec</span>
                  </div>
                </div>
              )}
              {/* {saleStatus == "BEFORE" && (
                <div className="text-center flex items-center justify-center">
                  <span className="uppercase  md:font-light mr-1 text-zinc-200">
                    Christmas in July SALE STARTS IN
                  </span>
                  <br />
                  <div className="my-1 font-medium" style={{ color: "#fcefe6" }}>
                    <span>{timerDays} d : </span>
                    <span>{timerHours} hr : </span>
                    <span>{timerMinutes} min: </span>
                    <span>{timerSeconds} sec</span>
                  </div>
                </div>
              )} */}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export default TimerBar;
