import express from "express";
import * as repoController from "../controllers/repoController.js";
const RepoRouter = express.Router();

RepoRouter.post("/createRepository", repoController.createRepository);
RepoRouter.get("/allRepositories", repoController.getAllRepositories);
RepoRouter.get("/repositoryById/:id", repoController.getRepositorybyId);
RepoRouter.get("/repositoryByName/:name", repoController.getRepositorybyName);
RepoRouter.get("/repositoryForCurrentUser/:userID", repoController.getRepositoryForCurrentUser);
RepoRouter.put("/repositoryById/:id", repoController.updateRepositoryById);
RepoRouter.delete("/deleteRepoById/:id", repoController.deleteRepositoryById);
RepoRouter.patch("/toggleVisibilityById/:id", repoController.toggleVisibilityById);

export default RepoRouter;
