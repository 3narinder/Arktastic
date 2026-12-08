import React, { useState } from "react";
import { SimpleInputField } from "../../../reusable/InputField/InputField";
import MyTabs from "../../../reusable/reuseableComponents/MyTabs";
import SelectOption from "../../../reuseablefields/SelectOption";

const General = () => {
  return (
    <>
      <div className="py-4 flex items-center">
        <div className="w-1/2">
          <h4>General Settings</h4>
          <p className="text-zinc-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos obcaecati sapiente
            vitae minima quisquam eaque qui, esse quod dolore provident omnis.
          </p>
        </div>
        <div className="w-1/2">
          <SimpleInputField label="setting name" name="abc" placeholder="new" />
        </div>
      </div>
      <div className="py-4 flex items-center border-t border-gray-100 border-solid">
        <div className="w-1/2">
          <h4>Notification Settings</h4>
          <p className="text-zinc-500">Customise your own notifications related to </p>
        </div>
        <div className="w-1/2">
          {/* <SimpleInputField label="setting name" name="xyz" placeholder="xyz" /> */}
        </div>
      </div>
    </>
  );
};
const Security = ({ selected, setSelected }) => {
  let data = ["Email", "Number", "Email and Number"];
  return (
    <>
      <div className="py-8 border-t border-gray-100 border-solid">
        <div className="flex items-center justify-between">
          <div>
            <h4>Login Using</h4>
            <p className="text-zinc-500">Select option how you want to login to your account</p>
          </div>
          <div>
            <SelectOption
              //   label="Login type"
              data={data}
              defaultValue={selected}
              options={{ type: "array" }}
              selected={selected}
              setSelected={setSelected}
            />
          </div>
        </div>
      </div>
      <div className="py-8 border-t border-gray-100 border-solid">
        <h4>Change Your Password</h4>
        <p className="text-zinc-500">
          You can change your password from here, just fill out your current password in first field
          and new password in next 2 fields and click save
        </p>
        <div className="mt-6">
          <SimpleInputField
            label="Current password"
            name="currentPassword"
            placeholder="Your Current Password"
          />
        </div>
        <div className="flex items-center">
          <div className="w-1/2 mr-2">
            <SimpleInputField
              label="New Password"
              name="newPassword"
              placeholder="Add new password"
            />
          </div>
          <div className="w-1/2 ml-2">
            <SimpleInputField
              label="Confirm password"
              name="confirmPassword"
              placeholder="Confirm new password"
            />
          </div>
        </div>
        <button className="btn--simple">Save</button>
      </div>
      <div className="py-8 border-t border-gray-100 border-solid">
        <h4>Devices &amp; IP Address</h4>
        <p className="text-zinc-500 w-2/3">
          Make sure to check Devices and IP address regularly to make sure no one has access to your
          account, if you found any suspicious device or ip you can block it from here.
        </p>
        <div className="mt-3 mb-2 flex items-center">
          <div className="bg-zinc-100 rounded-md p-4 mr-2 w-1/3 flex justify-between">
            <div>
              <h4 className="text-zinc-700 uppercase text-xs">Apple Safari:macosx</h4>
              <p className="text-zinc-900 text-xs">168.101.122.14</p>
            </div>
            <p className="underline text-blue-500">block</p>
          </div>
          <div className="bg-zinc-100 rounded-md p-4 mr-2 w-1/3 flex justify-between">
            <div>
              <h4 className="text-zinc-700 uppercase text-xs">Apple Safari:macosx</h4>
              <p className="text-zinc-900 text-xs">168.101.122.14</p>
            </div>
            <p className="underline text-blue-500">block</p>
          </div>
          <div className="bg-zinc-100 rounded-md p-4 mr-2 w-1/3 flex justify-between">
            <div>
              <h4 className="text-zinc-700 uppercase text-xs">Apple Safari:macosx</h4>
              <p className="text-zinc-900 text-xs">168.101.122.14</p>
            </div>
            <p className="underline text-blue-500">block</p>
          </div>
        </div>
      </div>
    </>
  );
};
const Help = () => {
  return <h1>Help</h1>;
};
const Accounts = () => {
  let [selected, setSelected] = useState("Email");

  return (
    <div className="mt-2">
      <MyTabs
        headings={["General", "Security & Privacy", "Help"]}
        data={{
          General,
          Security: <Security selected={selected} setSelected={setSelected} />,
          Help,
        }}
      />
    </div>
  );
};

export default Accounts;
