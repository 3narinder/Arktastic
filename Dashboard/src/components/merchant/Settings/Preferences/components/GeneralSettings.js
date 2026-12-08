import SelectOption from "../../../../reuseablefields/SelectOption";
import MyCheckbox from "../../../../reusable/reuseableComponents/MyCheckbox";

const GeneralSettings = ({ language, setlanguage }) => {
  return (
    <>
      <div className="pt-4 pb-6 flex items-center">
        <div className="w-1/2">
          <h4>Language</h4>
          <p className="text-zinc-500">
            This settings will only affect your UI of dashboard, content should be in english.
            <br />
            <span className="text-red-400">(Italian coming soon)</span>
          </p>
        </div>
        <div className="w-1/2">
          <SelectOption
            options={{ type: "array" }}
            selected={language}
            setSelected={setlanguage}
            defaultValue={language}
            data={["english"]}
          />
        </div>
      </div>
      <div className="py-4 flex items-center border-t border-gray-100 border-solid">
        <div className="w-1/2">
          <h4>Notification Settings</h4>
          <p className="text-zinc-500">
            Customise your own bell notifications related to these settings
          </p>
        </div>
        <div className="w-1/2">
          <MyCheckbox label="Order placement" name="notification" checked />
          <MyCheckbox label="Order Acceptance" name="notification" checked />
          <MyCheckbox label="Product out of stock" name="notification" checked />
          <MyCheckbox label="Customer comments" name="notification" checked />
          <MyCheckbox label="Special requests" name="notification" />
          <MyCheckbox label="Chat request" name="notification" />
        </div>
      </div>
      <div className="py-4 flex items-center border-t border-gray-100 border-solid">
        <div className="w-1/2">
          <h4>SMS / Email Settings</h4>
          <p className="text-zinc-500">
            Customise your own bell notifications related to these settings
          </p>
        </div>
        <div className="w-1/2 flex">
          <div className="w-1/2">
            <h5 className="mb-2 text-zinc-600">Emails</h5>
            <MyCheckbox label="Order placement (required)" name="notification" checked disabled />
            <MyCheckbox label="Order Acceptance" name="notification" checked />
            <MyCheckbox label="Product out of stock" name="notification" checked />
            <MyCheckbox label="Customer added review" name="notification" checked />
            <MyCheckbox label="Subscription based" name="notification" />
            <MyCheckbox label="Return requested" name="notification" />
            <MyCheckbox label="Dashboard Maintanance" name="notification" />
          </div>
          <div className="w-1/2">
            <h5 className="mb-2 text-zinc-600">SMS</h5>
            <MyCheckbox label="Order placement" name="notification" checked />
            <MyCheckbox label="Order Acceptance" name="notification" />
            <MyCheckbox label="Product out of stock" name="notification" />
            <MyCheckbox label="Customer added review" name="notification" checked />
            <MyCheckbox label="Subscription based" name="notification" />
            <MyCheckbox label="Return requested" name="notification" />
          </div>
          {/* todo: add maintanance mode in admin settings */}
        </div>
      </div>
      <div className="py-4 flex items-center border-t border-gray-100 border-solid">
        <p className="text-zinc-500">Ver. 0.98(beta)</p>
      </div>
    </>
  );
};

export default GeneralSettings;
