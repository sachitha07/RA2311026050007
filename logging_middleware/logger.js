require("dotenv").config();
const axios = require("axios");

const AUTH_API = "http://20.207.122.201/evaluation-service/auth";
const LOG_API = "http://20.207.122.201/evaluation-service/logs";

let token = null;

// 🔐 Get token (runs once)
async function getToken() {
  try {
    const res = await axios.post(AUTH_API, {
      email: process.env.EMAIL,
      name: process.env.NAME,
      rollNo: process.env.ROLL,
      accessCode: process.env.ACCESS_CODE,
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET
    });

    token = res.data.access_token;
  } catch (err) {
    console.log("Auth failed");
  }
}

// 🧠 Main Log function
async function Log(stack, level, pkg, message) {
  try {
    // get token if not already fetched
    if (!token) {
      await getToken();
    }

    await axios.post(
      LOG_API,
      {
        stack: stack,
        level: level,
        package: pkg,
        message: message
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  } catch (err) {
    // don't crash app
    return null;
  }
}

module.exports = Log;