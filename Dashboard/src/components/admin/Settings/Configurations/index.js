import MyTabs from "../../../reusable/reuseableComponents/MyTabs";
import EmailSystemConfig from "./components/EmailSystemConfig";

const Configurations = () => {
  return (
    <div className="mt-2">
      <MyTabs
        headings={["Email System"]}
        data={{
          "Email System": <EmailSystemConfig />,
        }}
      />
    </div>
  );
};

export default Configurations;
