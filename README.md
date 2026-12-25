# Your portfolio: simple guide

All projects, contact links and the showreel link live in **projects.json**.

## Open the editor
Easiest: visit `https://your-site-address/admin/project-editor.html`. It loads your current projects.
On your computer: double-click `admin/project-editor.html`, then press **Open projects.json**. Always open your newest copy.

## Add, replace, remove
- **Add:** press **Add Project**, type a title (required), description and category.
- **Edit:** click a project in the list and change the fields.
- **Replace thumbnail:** press **Replace Thumbnail** and pick an image (vertical 9:16 looks best). It is stored inside projects.json, so there is nothing else to upload.
- **Replace video:** press **Replace Video**, paste the new link, choose its **Video format**.
- **Hide:** untick **Published**. The details are kept in the file.
- **Remove:** press **Remove Project**. The site fills spare places with "Coming soon".

**Save Changes** keeps a draft in this browser only. **Export Updated Projects** downloads the file you publish. If it is named `projects (1).json`, rename it to `projects.json`.

## Videos
- **YouTube:** upload, set visibility to **Unlisted** (not Private), allow embedding, copy the link.
- **MP4:** use a direct link ending in `.mp4`. For a small file, upload it to `assets/videos` in GitHub and enter `assets/videos/name.mp4` (GitHub's website upload limit is 25 MB).

## Publish
1. Open your repository on github.com, at the folder that contains `index.html`.
2. **Add file > Upload files**, drag in your new `projects.json`, then **Commit changes**. It replaces the old one.
3. If Netlify is connected to the repository, it redeploys by itself. Check **Deploys** in Netlify, then refresh your site.

Not connected? In Netlify: **Add new project > Import an existing project > GitHub**, pick the repository, leave the build command empty, publish directory `/`.
If you use drag-and-drop deploys instead, put the new projects.json in your folder and drag the whole folder onto your site's **Deploys** page.

## Good to know
- Export alone does not change the live site. Automatic publishing would need a sign-in service or access token, which this site does not use.
- The editor page is public, but it cannot change your website. Unpublished entries are hidden on the page, yet anyone can read them in projects.json and in a public repository, so keep private work out of it.
- Double-clicking `index.html` cannot read projects.json by itself: use the file chooser shown in the Work section.
