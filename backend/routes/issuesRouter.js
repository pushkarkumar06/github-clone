import express from "express";
import * as issueController from "../controllers/issueController.js";
const IssuesRouter = express.Router();

IssuesRouter.post("/createIssue", issueController.createIssue);
IssuesRouter.put("/updateIssueById/:id", issueController.updateIssueById);
IssuesRouter.delete("/deleteIssueById/:id", issueController.deleteIssueById);
IssuesRouter.get("/allIssues", issueController.getAllIssues);
IssuesRouter.get("/issueById/:id", issueController.getIssueById);

export default IssuesRouter;
