import { useParams } from "react-router-dom";
import ReviewUpdate from "../../components/admin/Listing/Reviews/ReviewUpdate";
import Back from "../../components/reusable/Back/Back";

const ReviewUpdateScreen = () => {
  const params = useParams();
  const { rid } = params;
  return (
    <main>
      <Back to="/reviews" />
      <ReviewUpdate rid={rid} />
    </main>
  );
};

export default ReviewUpdateScreen;
