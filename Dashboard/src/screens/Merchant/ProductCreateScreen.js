import ProductAdd from "../../components/merchant/Listing/Products/ProductAdd/ProductAdd";
import { useSelector } from "react-redux";
import Back from "../../components/reusable/Back/Back";

const ProductCreateScreen = () => {
  const userState = useSelector((state) => state.userState);
  const { userData } = userState;
  return (
    <main>
      <Back to={`products?mid=${userData._id}`} />
      <ProductAdd />
    </main>
  );
};

export default ProductCreateScreen;
