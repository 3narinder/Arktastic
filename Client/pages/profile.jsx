import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import Spinner from "../components/Layout/Spinner/Spinner";
import MetaComponent from "../components/ReusableComponents/metacomponent/MetaComponent";
const Profile = dynamic(() => import("../components/ProfilePage/profile/Profile"), {
  ssr: false,
  loading: () => <Spinner />,
});
const profile = () => {
  const router = useRouter();
  var { newaccount } = router.query;

  return (
    <main className="mt">
      <MetaComponent title="Profile" canonical="/profile">
        {" "}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>
      <Profile newaccount={newaccount ? newaccount : null} />
    </main>
  );
};

export default profile;
