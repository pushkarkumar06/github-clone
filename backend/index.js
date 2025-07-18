import yargs from 'yargs';  // The motive of the yargs package is to help developers easily build interactive command-line tools by parsing arguments and generating user-friendly command-line interfaces in Node.js.
import { hideBin } from 'yargs/helpers';  // hideBin is a function that returns an array of strings, which are the arguments passed to the process (excluding the first two, which are the path to the Node.js executable and the path to the script being run).

import { initRepo } from './controllers/init.js';
import { addRepo } from './controllers/add.js';
import { commitRepo } from './controllers/commit.js';
import { pushRepo } from './controllers/push.js';
import { pullRepo } from './controllers/pull.js';
import { revertRepo } from './controllers/revert.js';

yargs(hideBin(process.argv))
    .command('init', 'Initialize a new repository', {}, initRepo)
    .command("add <file>" , 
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
        revertRepo
    )
    .demandCommand(1, 'Please provide a command')
    .help().argv;



