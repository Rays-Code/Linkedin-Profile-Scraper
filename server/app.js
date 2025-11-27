import express from "express";
import profileRouter from "./routes/profileRoutes.js";
import sequelize from "./config/db.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

sequelize.authenticate()
.then(() => {
    console.log("DB connected successfully");
    return sequelize.sync()
})
.catch(console.error);

app.use("/api/v1", profileRouter);

app.listen(4000, () => console.log("Server listening at PORT 4000"))