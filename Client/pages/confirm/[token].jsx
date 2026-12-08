import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { confirmUser } from "../../redux/auth/auth.actions";
import { useRouter } from "next/router";
import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

export default function Confirm(props) {
  const router = useRouter();

  const dispatch = useDispatch();
  const { token } = router.query;

  const auth = useSelector((state) => state.auth);
  const { error, success } = auth;

  useEffect(() => {
    if (success) {
      router.push({
        pathname: "/profile",
        query: {
          firsttime: true,
        },
      });
    }
    if (token && !success) {
      dispatch(confirmUser(token));
    }
  }, [success, token]);

  return (
    <main>
      <MetaComponent noIndex title="confirm account" />
      <div className="container">
        <div className="mt">
          {!error && <div className="para text-center">Redirecting you to profile page</div>}
          {error && (
            <div className="text-center">
              <div className="para text-center">{error && error}</div>
              <div className="mt-3">
                <a className="btn btn--font btn--underline" href="/">
                  <span>home</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
