# iPhone Deployment Guide

Since this game is built as a highly responsive HTML, CSS, and JS application, there are multiple easy ways to play it directly on your iPhone.

## Method 1: Play via Local Network (Quickest for Testing)
Since you already have Python installed on your Mac, you can run the game and access it over your local home Wi-Fi network.

1.  Make sure your iPhone and your Mac are connected to the **same Wi-Fi network**.
2.  On your Mac, open your terminal and find out your local IP address by running:
    ```bash
    ipconfig getifaddr en0
    ```
    *(This usually outputs something like `192.168.1.15`)*
3.  Navigate to your game directory in your terminal:
    ```bash
    cd "AI Playground/pokemon-game"
    ```
4.  Start a local server:
    ```bash
    python3 -m http.server 8000
    ```
5.  On your iPhone, open Safari and type your IP address followed by `:8000`. For example:
    `http://192.168.1.15:8000`

> [!TIP]
> **Pro Tip:** To make it feel like a real native app, tap the **Share** icon at the bottom of Safari, scroll down, and tap **"Add to Home Screen"**. The game will launch in full screen without the Safari URL bar!

## Method 2: Permanent Free Hosting (Vercel)
If you want the game permanently available to share with friends, you can use a free service like Vercel.

1.  Create a free account at [vercel.com](https://vercel.com/)
2.  Install the Vercel CLI on your Mac by running:
    ```bash
    npm i -g vercel
    ```
    *(Note: You will need to install Node.js first if you haven't!)*
3.  In your terminal, navigate to the `pokemon-game` folder and run:
    ```bash
    vercel
    ```
4.  Follow the interactive prompts. Vercel will upload your folder and give you a live `.vercel.app` link.
5.  Open that link on your iPhone and add it to your Home Screen!

## Method 3: GitHub Pages (Alternative Free Host)
If you prefer not to use Vercel, you can just push your `pokemon-game` folder to a new GitHub repository to host it!

1. Upload the files to a repository on GitHub.
2. Go to the repository **Settings** -> **Pages**.
3. Under **Source**, select the `main` branch.
4. After a minute or two, GitHub will give you a live URL you can open anywhere!
