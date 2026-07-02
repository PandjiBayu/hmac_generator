const moment = require("moment");
const crypto = require("crypto-js");
const axios = require("axios");

const epoch = moment().unix();

const url = "your-url";
const credential = {
  hmac: "your-hmac-key",
  username: "your-username",
  password: "your-password"
}

const hmac = crypto
  .HmacSHA256(epoch.toString(), credential.hmac)
  .toString(crypto.enc.Hex);

const headers = {
  accept: "application/json",
  Authorization: `Bearer &${hmac}`,
  "x-datetimes": `${epoch}`,
  "Content-Type": "application/json",
};

const data = {
  username: credential.username,
  password: credential.password,
};

axios
  .post(url, data, { headers })
  .then((response) => {
    const accessToken = response.data.data.token.access_token;
    
    console.log(`token: Bearer ${accessToken}&${hmac}`);
    console.log(`epoch: ${epoch}`);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
