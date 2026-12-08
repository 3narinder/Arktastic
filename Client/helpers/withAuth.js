import Login from "../pages/login";
import { useSelector } from "react-redux";
import { isEmpty } from "./lodash";
const withAuth = (Component) => {
  const Auth = (props) => {
    const auth = useSelector((state) => state.auth);
    const { customerInfo } = auth;

    // If user is not logged in, return login component
    if (customerInfo && isEmpty(customerInfo)) {
      return <Login noMain={true} />;
    }
    // If user is logged in, return original component
    return <Component {...props} />;
  };

  // Copy getInitial props so it will run as well
  if (Component.getInitialProps) {
    Auth.getInitialProps = Component.getInitialProps;
  }

  return Auth;
};

export default withAuth;
