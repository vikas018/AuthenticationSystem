// This file defines the authentication routes. It exports functions for handling user registration and login.
import express from "express";
import { register, login, verify } from "../controllers/authController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Auth route is working");
});

router.post("/register", register);
router.post("/login", login);
router.get("/verify", verify);

export default router;
