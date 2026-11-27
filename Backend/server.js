import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectingDB from "./db/db.js";
import userRoute from "./routes/user.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Auth API is running" });
});

app.use("/api/auth", userRoute);

connectingDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
