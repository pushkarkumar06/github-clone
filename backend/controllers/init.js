import fs from "fs/promises"; // Import the fs module for file operations (Promise-based)
import path from "path"; // Import the path module for handling file paths

export async function initRepo() {
    // Define the path for the repository folder (.apnaGit in current directory)
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    // Define the path for the commits subfolder inside .apnaGit
    const commitsPath = path.join(repoPath , "commits");

    try {
        // Create the .apnaGit folder if it doesn't exist
        await fs.mkdir(repoPath , {recursive : true});
        // Create the commits folder inside .apnaGit
        await fs.mkdir(commitsPath , {recursive : true});
        // Write a config.json file with the S3 bucket name from environment variables
        await fs.writeFile(
            path.join(repoPath , "config.json"),
            JSON.stringify({ bucket : process.env.s3_BUCKET })
        );
        // Notify the user that initialization was successful
        console.log("Repository initialized successfully");
    }catch(err){
        // Print any errors that occur during initialization
        console.error("Error initializing repository:", err);
    }
}
 
