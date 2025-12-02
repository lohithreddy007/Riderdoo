# Riderdo - Commute Connections

A static web application for finding bike commute matches.

## Project Structure

*   `index.html`: Main entry point.
*   `css/`: Stylesheets.
*   `js/`: Application logic and components.
*   `netlify.toml`: Netlify deployment configuration.

## How to Deploy to Netlify

### Option 1: Drag and Drop (Simplest)
1.  Go to [app.netlify.com](https://app.netlify.com).
2.  Log in or Sign up.
3.  Go to the "Sites" tab.
4.  Drag the entire `Riderdo` folder onto the "Drag and drop your site output folder here" area.
5.  Netlify will deploy your site instantly.

### Option 2: Git Integration
1.  Push this repository to GitHub/GitLab/Bitbucket.
2.  Log in to Netlify and click "Add new site" -> "Import from existing project".
3.  Select your repository.
4.  **Build Settings**:
    *   **Build command**: (Leave empty)
    *   **Publish directory**: `.` (or leave empty, it defaults to root)
5.  Click "Deploy".

## Local Development
Simply open `index.html` in your browser to test locally.
