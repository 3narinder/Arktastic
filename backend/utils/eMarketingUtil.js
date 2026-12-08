// Loading models
const axios = require("axios");
const { emailMarketing } = require("../config/keys");

exports.eMContactSync = async (contacts) => {
  try {
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${emailMarketing.apiKey}`,
      },
    };
    let { data } = await axios.post(`${emailMarketing.url}/api/contacts`, { contacts }, config);

    console.log(data);

    if (data) {
      return true;
    }
  } catch (error) {
    return true;
  }
};
