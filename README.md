# 🏙️ Chi Teen Guide

A web app that lists free and cheap things for teens to do in Chicago.

**Your mission:** This app is *almost* working. You'll do three things:
1. **Understand it.** Find out how it's built.
2. **Fix it.** Hunt down the bugs.
3. **Add to it.** Build a feature of your own.

Codex, your AI coding agent, will help you along the way.

## 📁 What's in this folder

You'll fill in the "What it does" column in Part 1.

| File | What it does |
|---|---|
| `index.html` | Sets up the page, contains the title, dropdowns, and where the cards will go |
| `styles.css` | Makes the design of the page |
| `app.js` | Turns the list of places into cards and uses the dropdown to choose which cards to show. |
| `data.js` | Holds the list of places and the details for each one, like its neighborhood and cost. |
| `README.md` | This file! Your mission instructions |
| `AGENTS.md` | Instructions for Codex on how to work with you |

## ▶️ How to run the app

You can do this project in **Codex cloud** (in your browser) or in **VS Code** (on your computer). Follow the steps for the one you're using.

### Using Codex cloud

Codex cloud can't show you the app, so you'll see it on your own live website with **GitHub Pages**.

1. In your repo on GitHub, click **Settings**, then **Pages** (in the menu on the left).
2. Under **Branch**, choose **main**, then click **Save**.
3. Wait 1–2 minutes, then refresh the page. Your site's link appears at the top of the Pages settings. **Bookmark it!**
4. Every time you **merge** a change from Codex, wait about a minute, then refresh your site to see it.

> **Site not updating?** Try a hard refresh: **Cmd+Shift+R** (Mac) or **Ctrl+Shift+R** (Windows/Chromebook). Still stuck? Click the **Actions** tab in your repo to see if GitHub is still publishing your changes.

> **Keep your repo Public.** Free GitHub Pages only works on public repos.

### Using VS Code

1. In VS Code, right-click `index.html` in the file list on the left.
2. Click **Open in Integrated Browser**.
3. The app opens in a browser tab inside VS Code. Every time you save a file, refresh the browser tab to see the changes.

> **Doesn't work?** Find `index.html` on the computer and double-click it to open it in your regular browser. You'll still need to refresh the page yourself after each change.

## 🧭 Part 1: Get to Know the App

Before you fix anything, find out how the app is built. When real developers join a new project, this is the first thing they do.

**Ask Codex.** Try these, one at a time:
- *"Explain what each file in this project does."*
- *"How do these files connect to each other?"*
- *"What is this app supposed to do when it's working?"*

Ask follow-up questions about anything that doesn't make sense. There are no dumb questions here.

✏️ **Checkpoint:** Fill in the "What it does" column in the table above, **in your own words**.
- **Codex cloud:** Open `README.md` on GitHub, click the ✏️ pencil icon, fill in the table, then click **Commit changes**.
- **VS Code:** Click the `README.md` tab, type in the table, then save.

🗣️ **Compare with a neighbor:** Did Codex explain the app the same way to both of you? What's different?

## 🔍 Part 2: Bug Hunt

The app is broken. There are **4 bugs** hiding in the files. Your job is to find and fix all of them.

**Where to look for clues**
- **Look at the page.** Does it look the way you'd expect? (Codex cloud: use your GitHub Pages site.)
- **Look at the Console.** In the browser, right-click anywhere → **Inspect** → click the **Console** tab. Red text = an error message.

**How to use Codex**
1. Copy the error message, **including the filename** shown on the right side of the line.
2. Paste it into Codex and ask what it means. For example:
   - *"What does this error mean, and which file is it coming from?"*
3. Before you **merge** Codex's change (Codex cloud) or **let it edit** (VS Code), make sure you can say in your own words **what's broken and why**.
4. Fix **one bug at a time**, then check the page again.
   - **Codex cloud:** Ask for one fix per task. Merge it, wait a minute, and refresh your site **before** you start the next task, so Codex always works from your latest version.

💡 Fixing one bug might reveal the next one. That's progress! And some bugs only show up when you **use** a feature, so test everything.

✅ **You're done when** the cards appear, the dropdown filters them, and the Console has no red errors.

## 🚀 Part 3: Add a Feature

Now the app works, so make it better. **Pick ONE feature** from the menu below, or come up with your own.

**Before you change anything,** ask Codex to help you plan:
- *"Which file(s) would I need to change to add [your feature], and why?"*

### Feature menu

🌶️ **Mild**
- Add 3 new places you love in Chicago
- Add a "FREE" badge to cards that cost nothing
- Change the color theme

🌶️🌶️ **Medium**
- Add a search bar to find places by name
- Add a filter for neighborhood
- Add a ❤️ button to favorite a place (bonus: favorites stay after you refresh)

🌶️🌶️🌶️ **Spicy**
- Add a "Surprise me!" button that picks a random place
- Add a way to sort places (A–Z, or free first)
- Add a dark mode toggle

## 🧠 Review before you approve

Every time Codex wants to change something, ask yourself:

1. **Does it run?**
   - **Codex cloud:** Merge the pull request, wait a minute, then check your live site and the Console.
   - **VS Code:** Save, check the page, check the Console.
2. **Did it change only what I asked?** Look at which files and lines changed. (In Codex cloud, these are shown in the pull request.)
3. **Can I explain it?** If not, ask Codex: *"Explain this change line by line."*
4. **Could it break or expose anything?** Look for anything that seems unsafe or doesn't belong.

> 💡 **Remember:** Codex is powerful, but it can be wrong. You're the developer, so it's your call what goes into the app. In Codex cloud, **nothing changes in your app until you merge.**
