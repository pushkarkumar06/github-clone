import express from "express";
import * as userController from "../controllers/userController.js";
const UserRouter = express.Router();

UserRouter.get("/allUsers", userController.getAllUsers);
UserRouter.post("/signup", userController.signup);
UserRouter.post("/login", userController.login);
UserRouter.get("/singleProfile/:id", userController.getUserProfile);
UserRouter.put("/updateProfile/:id", userController.updateUserProfile);
UserRouter.delete("/deleteProfile/:id", userController.deleteUserProfile);

export default UserRouter;


