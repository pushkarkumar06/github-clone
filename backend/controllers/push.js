// controllers/push.js
import fs from "fs/promises";
import path from "path";

import { s3 , s3_BUCKET } from "../config/aws-config.js";


export async function pushRepo() {
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const commitsPath = path.join(repoPath, "commits");

    try{
        const commitDirs = await fs.readdir(commitsPath);
        for(const commitDir of commitDirs){
            const commitPath = path.join(commitsPath, commitDir);
            const commitFiles = await fs.readdir(commitPath);
            
            for(const file of commitFiles){
                const filePath = path.join(commitPath, file);
                const fileContent = await fs.readFile(filePath);
                const params = {
                    Bucket : s3_BUCKET,
                    Key : `commits/${commitDir}/${file}`,
                    Body : fileContent,
                };
                await s3.upload(params).promise();
            }
        }
        console.log("Repository commits pushed successfully");
    }
    catch(err){
        console.error("Error pushing repository:", err);
    }
}