import express from "express";
import createProfile from "../controller/profileController.js";

const profileRouter = express.Router();

profileRouter.post("/profile", createProfile);

export default profileRouter;