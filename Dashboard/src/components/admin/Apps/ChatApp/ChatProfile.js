// import { X } from "react-feather";
const ChatProfile = ({ userInfo }) => {
  return (
    <div className="chat-profile">
      <div className="chat-profile--x">{/* <X size={16} /> */}</div>
      <div className="chat-profile--input">
        <div className="chat-profile--title">About</div>
        <textarea
          type="text"
          rows={4}
          value="Dessert chocolate cake lemon drops jujubes. Biscuit cupcake ice cream bear claw brownie brownie marshmallow."
        />
      </div>
      <div className="chat--group">
        <div className="chat-profile--property">
          {userInfo?.firstName} {userInfo?.lastName}
        </div>
      </div>
      <div className="chat--group">
        <div className="chat-profile--title">Settings</div>
      </div>
    </div>
  );
};

export default ChatProfile;
