const axios = require("axios");

const LOG_API = "http://20.207.122.201/evaluation-service/logs";

async function Log(stack, level, pkg, message) {
  try {
    const res = await axios.post(LOG_API, {
      stack,
      level,
      package: pkg,
      message
    });
    return res.data;
  } catch (err) {
    return null;
  }
}

module.exports = Log;