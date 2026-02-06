const { oauth2Client } = require("../utils/googleConfig");
const axios = require("axios");
const dotenv = require('dotenv');
dotenv.config();

const googleLogin = async (req, res) => {
  try {
    const { code } = req.query;
    if (!code) {
      return res.status(400).json({ message: "Code missing" });
    }

    const { tokens } = await oauth2Client.getToken({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
    });

    const userRes = await axios.get(
      "https://openidconnect.googleapis.com/v1/userinfo",
      {
        headers: {
          Authorization: `Bearer ${tokens.access_token}`,
        },
      }
    );

    res.status(200).json({
      success: true,
      user: userRes.data,
    });

  } catch (error) {
    console.error(
      "GOOGLE LOGIN ERROR:",
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
};

module.exports = { googleLogin };
