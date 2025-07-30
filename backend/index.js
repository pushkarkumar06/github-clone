import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import { Server } from "socket.io";
import http from "http";

import yargs from 'yargs';  // The motive of the yargs package is to help developers easily build interactive command-line tools by parsing arguments and generating user-friendly command-line interfaces in Node.js.
import { hideBin } from 'yargs/helpers';  // hideBin is a function that returns an array of strings, which are the arguments passed to the process (excluding the first two, which are the path to the Node.js executable and the path to the script being run).

import { initRepo } from './controllers/init.js';
import { addRepo } from './controllers/add.js';
import { commitRepo } from './controllers/commit.js';
import { pushRepo } from './controllers/push.js';
import { pullRepo } from './controllers/pull.js';
import { revertRepo } from './controllers/revert.js';

dotenv.config();

yargs(hideBin(process.argv))
    .command("start", "start a new server", {}, startServer)
    .command('init', 'Initialize a new repository', {}, initRepo)
    .command("add <file>",
        "Add a file to the respository",
        (yargs) => {
            yargs.positional("file", {
                describe: "File to add to the staging area",
                type: "string",
            });
        },
        (argv) => {
            addRepo(argv.file);
        }
    )
    .command(
        "commit <message>",
        "Commit the staged files",
        (yargs) => {
            yargs.positional("message", {
                describe: "Commit message",
                type: "string",
            });
        },
        (argv) => {
            commitRepo(argv.message);
        }
    )
    .command("push", "Push the committed files to the remote repository", {}, pushRepo)
    .command("pull", "Pull the latest changes from the remote repository", {}, pullRepo)
    .command(
        "revert <commitID>",
        "Revert the specified commit",
        (yargs) => {
            yargs.positional("commitID", {
                describe: "Commit ID to revert to",
                type: "string",
            });
        },
        (argv) => {
            revertRepo(argv.commitID);
        }
    )
    .demandCommand(1, 'Please provide a command')
    .help().argv;



async function startServer() {
    const app = express();
    const port = process.env.PORT || 3000;

    app.use(bodyParser.json());
    app.use(express.json());

    const mongoURI = process.env.MONGODB_URI;

    try {
        await mongoose.connect(mongoURI);
        console.log("Connected to MongoDB");
    }
    catch (err) {
        console.error("Error connecting to MongoDB:", err);
    }
    app.use(cors({ origin: "*" }));

    app.get("/", (req, res) => {
        res.send("Welcome Guys!");
    });

    let user = "test";
    const httpServer = http.createServer(app);
    const io = new Server(httpServer, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
        },
    });

    io.on("connection", (socket) => {
        socket.on("joinRoom" , (userID) => {
            user = userID;
            console.log("=====");
            console.log(user);
            console.log("=====");
            socket.join(userID);
        });
    });

    const db = mongoose.connection;

    db.once("open" , async() => {
        console.log("CRUD operation called");
        //CRUD operations 
    });

    httpServer.listen(port , () => {
        console.log(`Server is running on port ${port}`);
    });
}