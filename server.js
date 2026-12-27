
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const BASE_URL = "https://api.meledata.ng/api/v1/developer";

app.use(express.json());

app.get("/", (req, res) => {
  res.send("SHAREHU SMART DATA server is running");
});

app.get("/data/plans", async (req, res) => {
  try {
    const apiKey = process.env.MELE_DATA_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "MELE DATA API key is missing"
      });
    }

    const response = await fetch(`${BASE_URL}/data/plans`, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json"
      }
    });

    const data = await response.json();
    res.status(response.status).json(data);

  } catch (error) {
    res.status(500).json({
      error: "Unable to connect to MELE DATA",
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
