import mongoose from "mongoose";
import Repository from "../models/repoModel.js";
import UserModel from "../models/userModel.js";
import IssueModel from "../models/issueModel.js";
import { response } from "express";

async function createRepository(req, res) {
    const { owner, name, issues, content, description, visibility } = req.body;

    try {
        // Check for missing required fields
        if (!owner || !name || !description) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Validate owner ID format
        if (!mongoose.Types.ObjectId.isValid(owner)) {
            return res.status(400).json({ message: "Invalid owner ID" });
        }

        // Check if owner exists in DB
        const user = await UserModel.findById(owner);
        if (!user) {
            return res.status(404).json({ message: "Owner user not found" });
        }

        // Validate visibility
        const validVisibilities = ["public", "private"];
        if (visibility && !validVisibilities.includes(visibility)) {
            return res.status(400).json({ message: "Invalid visibility value. Must be 'public' or 'private'." });
        }

        // Check for duplicate repository name
        const existingRepo = await Repository.findOne({ name });
        if (existingRepo) {
            return res.status(400).json({ message: "Repository name already exists. Please choose a different name." });
        }

        // Create new repository
        const newRepository = new Repository({
            name,
            description,
            visibility: visibility || "private", // fallback to default
            owner,
            issues,
            content
        });

        const savedRepository = await newRepository.save();

        res.status(201).json({
            message: "Repository created successfully",
            repositoryID: savedRepository._id
        });
    } catch (error) {
        console.error("Error during creating repository:", error);
        res.status(500).json({ message: "Error creating repository" });
    }
}


// Placeholder implementations
async function getAllRepositories(req, res) {
    try {
        const repositories = await Repository.find({}).populate("owner").populate("issues");
        res.json(repositories);
    }
    catch (error) {
        console.error("Error during fetching all repositories:", error);
        res.status(500).json({ message: "Error fetching all repositories" });
    }
}


async function getRepositorybyId(req, res) {
    const currentId = req.params.id;

    // Optional: validate ID format
    if (!mongoose.Types.ObjectId.isValid(currentId)) {
        return res.status(400).json({ message: "Invalid repository ID" });
    }

    try {
        const repository = await Repository.findById(currentId)
            .populate("owner")
            .populate("issues");

        if (!repository) {
            return res.status(404).json({ message: "Repository not found" });
        }

        res.json(repository);
    } catch (error) {
        console.error("Error during fetching repository by ID:", error);
        res.status(500).json({ message: "Error fetching repository by ID" });
    }
}



async function getRepositorybyName(req, res) {
    const currentName = req.params.name;

    try {
        const repository = await Repository.findOne({ name: currentName })
            .populate("owner")
            .populate("issues");

        if (!repository) {
            return res.status(404).json({ message: "Repository not found" });
        }

        res.json(repository);
    } catch (error) {
        console.error("Error during fetching repository by name:", error);
        res.status(500).json({ message: "Error fetching repository by name" });
    }
}




async function getRepositoryForCurrentUser(req, res) {
    const currentId = req.userID;
    try{
        const repository = await Repository.find({ owner: currentId });

        if(!repository || repository.length == 0){
            return res.status(404).json({ message: "Repository not found" });
        }

        res.json({message: "Repositories found!" , repository});
    }
    catch(error){
        console.error("Error during fetching repository for current user:", error);
        res.status(500).json({ message: "Error fetching repository for current user" });
    }
}

async function updateRepositoryById(req, res) {
    const {id} = req.params;
    const {content , description} = req.body;

    try{
        const repository = await Repository.findById(id);
        if(!repository){
            return res.status(404).json({error: "Repository not found"});
        }

        repository.content.push(content);
        repository.description = description;

        const updatedRepository = await repository.save();

        res.json({
            message: "Respositroy updated successfully!",
            response: updatedRepository,
        });
    }
    catch(error){
        console.error("Error during updating repository by ID:", error);
        res.status(500).json({ message: "Error updating repository by ID" , error});
    }
}


async function toggleVisibilityById(req, res) {
    const {id} = req.params;
    try{
        const repository = await Repository.findById(id);
        if(!repository){
            return res.status(404).json({error: "Repository not found"});
        }

        repository.visibility = repository.visibility == "public" ? "private" : "public";

        const updatedRepository = await repository.save();

        res.json({
            message: "Respositroy visibility toggled successfully!",
            response: updatedRepository,
        });
    }
    catch(error){
        console.error("Error during toggling visibility by ID:", error);
        res.status(500).json({ message: "Error toggling visibility by ID" , error});
    }
}

async function deleteRepositoryById(req, res) {
    const {id} = req.params;
    try{
        const repository = await Repository.findByIdAndDelete(id);
        if(!repository){
            return res.status(404).json({error: "Repository not found"});
        }

        res.json({
            message: "Respositroy deleted successfully!",
            response: repository,
        });
    }
    catch(error){
        console.error("Error during deleting repository by ID:", error);
        res.status(500).json({ message: "Error deleting repository by ID" , error});
    }
}



export {
    createRepository,
    getAllRepositories,
    getRepositorybyId,
    getRepositorybyName,
    getRepositoryForCurrentUser,
    updateRepositoryById,
    toggleVisibilityById,
    deleteRepositoryById
};

