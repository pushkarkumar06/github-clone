import express from "express";
import userRouter from "./userRouter.js";
import repoRouter from "./repoRouter.js";
import issuesRouter from "./issuesRouter.js";
const mainRouter = express.Router();

mainRouter.use("/user", userRouter);
mainRouter.use("/repo", repoRouter);
mainRouter.use("/issues", issuesRouter);

mainRouter.get("/", (req, res) => {
    res.send("Welcome Guys!");
});

export default mainRouter;
