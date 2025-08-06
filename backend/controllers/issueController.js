import mongoose from "mongoose";
import Issue from "../models/issueModel.js";
// import User from "../models/userModel.js";
// import Repository from "../models/repoModel.js";

async function createIssue(req, res) {
    // res.send("Issue Created :)");
    const {title , description} = req.body;
    const {id} = req.params;

    try{
        const issue = new Issue({
            title,
            description,
            repository : id,
        });

        await issue.save();

        res.status(201).json({
            message : "Issue created successfully!",
            response : issue
        });
    }
    catch(error){
        console.error("Error during creating issue:", error);
        res.status(500).json({ message: "Error creating issue" , error});
    }
}

async function updateIssueById(req, res) {
    const {id} = req.params;
    const {title , description , status} = req.body;
    try{
        const issue = await Issue.findById(id);
        if(!issue){
            return res.status(404).json({error: "Issue not found"});
        }
        issue.title = title;
        issue.description = description;
        issue.status = status;
        const updatedIssue = await issue.save();
        res.status(200).json({
            message: "Issue updated successfully!",
            response: updatedIssue,
        });
    }
    catch(error){
        console.error("Error during updating issue by ID:", error);
        res.status(500).json({ message: "Error updating issue by ID" , error});
    }
} 

async function deleteIssueById(req, res) {
    const {id} = req.params;
    try{
        const issue = await Issue.findByIdAndDelete(id);
        if(!issue){
            return res.status(404).json({error: "Issue not found"});
        }
        res.json({
            message: "Issue deleted successfully!",
            response: issue,
        });
    }
    catch(error){
        console.error("Error during deleting issue by ID:", error);
        res.status(500).json({ message: "Error deleting issue by ID" , error});
    }
}
 

async function getAllIssues(req, res) {
    const {id} = req.params;
    try{
        const issues = await Issue.find({repository : id});
        if(!issues){
            return res.status(404).json({error: "Issues not found"});
        }
        res.status(200).json(issues);
    }
    catch(error){
        console.error("Error during fetching all issues:", error);
        res.status(500).json({ message: "Error fetching all issues" , error});
    }
}

async function getIssueById(req, res) {
    const {id} = req.params;
    try{
        const issue = await Issue.findById(id);
        if(!issue){
            return res.status(404).json({error: "Issue not found"});
        }
        res.status(200).json(issue);
    }
    catch(error){
        console.error("Error during fetching issue by ID:", error);
        res.status(500).json({ message: "Error fetching issue by ID" , error});
    }
}


export {
    createIssue,
    updateIssueById,
    deleteIssueById,
    getAllIssues,
    getIssueById
};


