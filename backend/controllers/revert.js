import fs from "fs/promises";
import path from "path";

import { promisify } from "util";
 
const readdir = promisify(fs.readdir);
const copyFile = promisify(fs.copyFile);

export async function revertRepo(commitID) {
    const repoPath = path.resolve(process.cwd(), ".apnaGit");
    const commitsPath = path.join(repoPath, "commits");
    
    try{
        const commitDir = path.join(commitsPath, commitID);
        const Files = await readdir(commitDir);
        const parentDir = path.resolve(repoPath , "..");

        for(const file of Files){
            await copyFile(path.join(commitDir , file) , path.join(parentDir , file));
        }

        console.log(`commit ${commitID} reverted successfully`);
    }
    catch(err){
        console.log("Unable to revert : " , err);
    }
}
    