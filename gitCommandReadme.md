>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
Steps to Push Code to an Empty Repo
>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
>Initialize Git in your project folder
git init  //This creates a new local Git repository.

>Add your files to staging
git add .  //The . adds all files in the current directory.

>Commit your changes
git commit -m "Initial commit"

>Connect your local repo to the remote empty repo
//Replace <URL> with the HTTPS or SSH link of your GitHub repository.
git remote add origin <URL>

>Push your code to the remote repo
git branch -M main   # rename default branch to 'main'
git push -u origin main

Notes
If your repo uses master instead of main, push to master:
git push -u origin master
If authentication is required, GitHub will prompt you for your username/password or personal access token.
Make sure the remote repo is empty (no README, license, or .gitignore). If it has files, you may need to pull first before pushing.
Notes
If your repo uses master instead of main, push to master:

git push -u origin master
If authentication is required, GitHub will prompt you for your username/password or personal access token.
Make sure the remote repo is empty (no README, license, or .gitignore). If it has files, you may need to pull first before pushing.
🔎 Verify it’s gone
After running the command, check your remotes:

git remote -v
If origin was deleted successfully, it won’t show up in the list.
📝 Notes
You can add a new remote afterward with:

git remote add origin <URL>
If you just want to change the URL instead of deleting, you can use:

git remote set-url origin <new-URL>
