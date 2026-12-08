import Back from "../../components/reusable/Back/Back";
import MproductList from "../../components/sadmin/Listing/Products/MProductsList/MProductList";
const MProductsScreen = () => {
  return (
    <main>
      <Back to="/" />
      <MproductList />
    </main>
  );
};

export default MProductsScreen;
