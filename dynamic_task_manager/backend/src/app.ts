import express  from "express";
import cors from "cors";
import "dotenv/config";
const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL,

}
))

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from the backend!");
});
export default app;

