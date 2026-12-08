const Spinner = ({ absolute, fullscreen, width }) => {
  return (
    <div className="animate__animated animate__fadeIn">
      {absolute ? (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            zIndex: "10002",
            textAlign: "center",
          }}
        >
          <div class="loading-anim">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      ) : fullscreen === true ? (
        <div className="spinner-full">
          <div className="flex justify-center items-center h-100vh">
            <div class="loading-anim">
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            zIndex: "10002",
            textAlign: "center",
          }}
        >
          <div class="loading-anim">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Spinner;
