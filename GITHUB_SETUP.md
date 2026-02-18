# How to Push Your Portfolio to GitHub 🚀

It looks like **Git** isn't installed (or configured) on your computer yet. Follow these steps to get your project online!

## 1. Install Git
1. Download Git from [git-scm.com](https://git-scm.com/downloads) (Choose Windows).
2. Run the installer. **Just click "Next"** through all the options (the defaults are fine).
3. **Important:** When the installation finishes, **restart VS Code** (close and reopen it) so it detects the new command.

## 🪄 Magic Fix (Try this first!)
If you installed Git but it's not working, run this command in your VS Code terminal:

```powershell
$env:Path += ";C:\Program Files\Git\cmd"
```

Then try `git --version` again. If it works, you can proceed!

## 2. Initialize Your Repository
Once VS Code is back open, open a **New Terminal** (`Ctrl + ~`) and run these commands one by one:

```bash
# 1. Initialize the project
git init

# 2. Add all your files
git add .

# 3. Configure your identity (Required once)
git config user.name "Your Name"
git config user.email "your.email@example.com"

# 4. Commit your changes
git commit -m "Initial portfolio release - with glassmorphism logo"
```

## 3. Create a Repo on GitHub
1. Go to [github.com/new](https://github.com/new).
2. Name your repository (e.g., `my-portfolio`).
3. Make it **Public**.
4. Click **Create repository**.

## 4. Connect & Push
GitHub will show you a page with commands. Look for the section **"…or push an existing repository from the command line"**.
Copy those 3 lines and paste them into your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

*(Replace `YOUR_USERNAME` with your actual GitHub username)*

---

### 🎉 Pro Tip: Deploy to Vercel
Once your code is on GitHub:
1. Go to [vercel.com](https://vercel.com).
2. "Add New..." -> "Project".
3. Import your `my-portfolio` repo.
4. Click **Deploy**.

Your site will be live at `https://my-portfolio.vercel.app` in seconds!
