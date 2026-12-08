const CookiesBar = ({ setcookieAccepted }) => {
  const handleAccept = () => {
    localStorage.setItem("accepted", true);
    setcookieAccepted(true);
    // console.log("cookie accepted");
    // location.reload();
  };

  return (
    <div className={`mx-auto cookie-bar flex items-center justify-around flex-wrap `}>
      <div className="cookie-bar-title flex items-center">
        <h1 className=" font-default text-capitalize">
          we use cookies on this website, see our&nbsp;
          <a href="/legal/privacy-policy" className="text-underline">
            Cookies policy
          </a>
        </h1>
      </div>
      <button className="btn btn--font btn--simple my-auto" onClick={handleAccept}>
        Accept Cookies
      </button>
    </div>
  );
};

export default CookiesBar;
