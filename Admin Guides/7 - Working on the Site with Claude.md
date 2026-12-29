# 7 - Working on the Site with Claude (setup for a second maintainer)

This guide gets a second maintainer (first: Mike Bradley) working on sepalibrary.org and the SEPA Tools
launcher with their own Claude, the same way Sean does. Claude learns the project from the file
**CLAUDE.md** in the SEPALibrary folder, so once this is set up you can describe a change in plain words
and Claude does the rest. You review a mockup, approve it, and push.

## Part A: what Sean does (once)

1. **GitHub access.** On github.com, open jssst21/SEPALibrary > Settings > Collaborators > Add people,
   and invite Mike's GitHub account. (Mike makes a free GitHub account first if he has none.)
2. **The private document.** Give Mike "PRIVATE - Whats Connected to What" privately (not by GitHub,
   not in a group chat). It holds the passwords and how the accounts connect.
3. **Google.** Mike signs in to the SEPA admin Gmail account (from the private document) for the Sheet
   and the script. Using that one account keeps the script deploying exactly as it does now.

## Part B: what Mike does (once)

1. **Accept the GitHub invite** (it comes by email).
2. **Install GitHub Desktop** (desktop.github.com), sign in with your GitHub account, then
   File > Clone repository > jssst21/SEPALibrary. Put it on your Desktop, so the folder is Desktop/SEPALibrary.
3. **Chrome:** add the SEPA admin Google account as a second account (profile picture > Add account).
   With two accounts, open the script at script.google.com/u/1/home (1 = the second account).
4. **Claude:** use the Claude desktop app with the SEPALibrary folder connected, or Claude Code opened
   in that folder. Claude Code reads CLAUDE.md by itself. In the Claude app, start each new chat with:
   > Read CLAUDE.md in my SEPALibrary folder and follow it. Then: (what you want)
5. **First test:** ask Claude:
   > Read CLAUDE.md, then tell me the current version, what is live, and what is waiting.
   If it answers from section 9 of CLAUDE.md and CHANGELOG.md, you are set up.

## Part C: every time

1. **Get the latest first.** In GitHub Desktop press **Fetch origin**, then **Pull** if it offers.
   This matters now that two people make changes.
2. **Ask Claude for the change.** For anything visual it shows a mockup first; say "build it" when happy.
3. **Push.** Claude gives a one-line summary in a box. In GitHub Desktop paste it into Summary,
   press **Commit to main**, then **Push origin**.
4. **If the Google script changed,** Claude deploys it before you push (or walks you through
   Deploy > Manage deployments > edit > New version). Never "New deployment".
5. **Tell the other maintainer** what you pushed, so you don't work on the same thing at once.

## If something goes wrong

- **The website:** every version is in GitHub. Ask Claude to "go back to v0.27.N" and push again.
- **The script:** Deploy > Manage deployments > edit > pick the previous version > Deploy.
  CHANGELOG.md records which script version went with each website version.
- **Not sure:** ask Claude to explain before it changes anything. Nothing reaches the live site until you push.
