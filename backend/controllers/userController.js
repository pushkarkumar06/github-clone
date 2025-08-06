import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import { ObjectId } from "mongodb";

dotenv.config();
const URI = process.env.MONGODB_URI;
let client;

const connectClient = async () => {
    if (!client) {
        client = new MongoClient(URI);
        await client.connect();
    }
};



const signup = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        await connectClient();
        const db = client.db("githubclone");
        const collection = db.collection("users");
        // Check for existing user by username OR email
        const user = await collection.findOne({ $or: [{ username }, { email }] });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = {
            username,
            email,
            password: hashedPassword,
            repositories: [],
            followedUsers: [],
            starRepos: []
        };
        const result = await collection.insertOne(newUser);
        const token = jwt.sign({ id: result.insertedId }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ token });
    } catch (error) {
        console.error("Error signing up:", error);
        res.status(500).json({ message: "Error signing up" });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;

    try{
        await connectClient();
        const db = client.db("githubclone");
        const collection = db.collection("users");
        const user = await collection.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid password" });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.json({ token , userId : user._id});
    }
    catch (error) {
        console.error("Error logging in:", error);
        res.status(500).json({ message: "Error logging in" });
    }
};


async function getAllUsers(req , res) {
    try {
        await connectClient();
        const db = client.db("githubclone");
        const collection = db.collection("users");
        // Exclude password from result
        const users = await collection.find({}, { projection: { password: 0 } }).toArray();
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Error fetching users" });
    }
}



async function getUserProfile(req, res) {
    const currentId = req.params.id;
    try {
        await connectClient();
        const db = client.db("githubclone");
        const collection = db.collection("users");

        const user = await collection.findOne({ _id: new ObjectId(currentId) }, { projection: { password: 0 } });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);
    } catch (error) {
        console.error("Error fetching user profile:", error);
        res.status(500).json({ message: "Error fetching user profile" });
    }
};


async function updateUserProfile(req, res) {
    const currentId = req.params.id;
    const { email , password } = req.body;
    try {
        await connectClient();
        const db = client.db("githubclone");
        const collection = db.collection("users");
        let updatedUser = {email};
        if(password){
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            updatedUser.password = hashedPassword;
        }
        const result = await collection.findOneAndUpdate({ _id: new ObjectId(currentId) }, { $set: updatedUser } , {returnDocument : "after"});
        if(!result.value){
            return res.status(404).json({ message: "User not found" });
        }
        res.json(result.value);
    } catch (error) {
        console.error("Error updating user profile:", error);
        res.status(500).json({ message: "Error updating user profile" });
    }
};


async function deleteUserProfile(req, res) {
    const currentId = req.params.id;
    try {
        await connectClient();
        const db = client.db("githubclone");
        const collection = db.collection("users");
        
        const result = await collection.deleteOne({ _id: new ObjectId(currentId) });
        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user profile:", error);
        res.status(500).json({ message: "Error deleting user profile" });
    }
};


export {
    getAllUsers,
    signup,
    login,
    getUserProfile,
    updateUserProfile,
    deleteUserProfile
};