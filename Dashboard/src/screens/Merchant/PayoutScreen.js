import PayoutTable from "../../components/merchant/Listing/Payouts/MPayoutTable";
import Back from "../../components/reusable/Back/Back";

const ProductsScreen = () => {
  return (
    <main>
      <Back to="/" />
      <PayoutTable />
    </main>
  );
};

export default ProductsScreen;
