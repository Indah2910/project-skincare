import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";
import spkRoutes from "./routes/spkRoutes";
import historyRoutes from "./routes/historyRoutes";
import kriteriaRoutes from "./routes/kriteriaRoutes";
import brandRoutes from "./routes/brandRoutes"
import userRoutes from "./routes/userRoutes"
import ratingRoutes from "./routes/ratingRoutes";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/spk", spkRoutes);
app.use("/history", historyRoutes);
app.use("/kriteria", kriteriaRoutes);
app.use("/brands", brandRoutes);
app.use("/users",userRoutes);
app.use("/ratings", ratingRoutes);

app.get("/", (req, res) => {
  res.send("Skincare SPK API is running!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});