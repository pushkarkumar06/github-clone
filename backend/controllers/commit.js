// Import the fs module for working with the file system (using promises API)
import fs from "fs/promises";
// Import the path module for handling and transforming file paths
import path from "path";
// Import the uuid library to generate unique commit IDs
import { v4 as uuid } from "uuid";

// Export an async function to handle committing staged files with a message
export async function commitRepo(message) {
    // Define the repository's root directory
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    // Define the path to the staging area
    const stagingPath = path.join(repoPath, "staging");
    // Define the path to the commits directory
    const commitsPath = path.join(repoPath, "commits");

    try {
        // Generate a unique ID for the new commit
        const commitID = uuid();
        // Create a directory for this commit using the unique ID
        const commitDir = path.join(commitsPath, commitID);
        await fs.mkdir(commitDir, { recursive: true });

        // Read all files from the staging directory
        const files = await fs.readdir(stagingPath);
        // Copy each file from staging to the new commit directory
        for (const file of files) {
            await fs.copyFile(path.join(stagingPath, file), path.join(commitDir, file));
        }
        // Write commit metadata (message and date) to a commit.json file
        await fs.writeFile(path.join(commitDir, "commit.json"), JSON.stringify({
            message, Date: new Date().toISOString()
        }));

        // Log a success message to the console
        console.log(`Commit created successfully with ID: ${commitID}`);
    } catch (err) {
        // Log any errors encountered during the commit process
        console.error("Error creating commit:", err);
    }
}



/*
Key Points:
- fs/promises: Used for asynchronous file system operations (mkdir, readdir, copyFile, writeFile)
- path: Used for path resolution and joining directories/files
- uuid: Used to generate unique IDs for each commit
- Staging Area: Temporary location where files are prepared before committing
- Commits Directory: Stores each commit in a uniquely named subdirectory
- commit.json: Stores metadata for each commit (message and timestamp)
- All operations are asynchronous and use modern JavaScript (ES module syntax)
*/



