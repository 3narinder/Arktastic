const c_users = [];

// joins the user to the specific chatroom
function join_User(id, email, room) {
  const p_user = { id, email, room };
  let i = c_users.findIndex((el) => el.email === email);
  if (i > -1) {
    c_users.splice(i, 1);
  }
  c_users.push(p_user);

  return p_user;
}

console.log("user out", c_users);

// Gets a particular user id to return the current user
function get_Current_User(val, type) {
  return c_users.find((p_user) => p_user[type] === val);
}

function get_Users_By_Room(val) {
  let users = c_users.filter((p_user) => p_user.room === val);
  return users;
}

// called when the user leaves the chat and its user object deleted from array
function user_Disconnect(id) {
  const index = c_users.findIndex((p_user) => p_user.id === id);

  if (index !== -1) {
    return c_users.splice(index, 1)[0];
  }
}

module.exports = {
  join_User,
  get_Current_User,
  get_Users_By_Room,
  user_Disconnect,
  c_users,
};
