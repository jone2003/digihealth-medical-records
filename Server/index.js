const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
const userRoutes = require("./routes/user.routes");

app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("DigiHealth Medical Reports System API running...");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
