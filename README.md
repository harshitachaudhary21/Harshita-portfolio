# Harshita Chaudhary: portfolio guide

Netlify settings stay as they are: no build command, publish directory `./`.
Every time you **Commit changes** on GitHub, Netlify publishes the site again.

## Change a hero wheel photo
1. Name your photo exactly like the one it replaces: `carousel-01.jpg` to `carousel-06.jpg` (small letters, `.jpg`).
2. In GitHub open `assets/images`, press **Add file > Upload files**, drop the photo in, **Commit changes**.

Square photos (about 900 x 900, under 500 KB) with the subject in the middle work best.

## Add your About portrait
Upload a photo to `assets/images/profile`, then in `projects.json` add `"portrait": "assets/images/profile/me.jpg",` on a new line after the first `{`.

## Change your projects (`projects.json`)
In GitHub open `projects.json`, press the **pencil** icon, edit, then **Commit changes**.
One project looks like this:

```json
{
  "title": "Food Promotional Reel",
  "category": "Promotional video",
  "description": "Short description here.",
  "thumbnail": "assets/images/projects/food.jpg",
  "video": "",
  "format": "9:16",
  "published": true
}
```

- **Name, description, label:** change the words between the quotes after `title`, `description` or `category`.
- **Image:** upload a 9:16 picture to `assets/images/projects`, then put its path in `thumbnail`. To replace it later, upload a picture with the same name.
- **Video:** paste a YouTube Unlisted or `.mp4` link into `video`.
- **Add:** copy a whole project from `{` to `}`, paste it before the closing `]`, and put a comma between projects.
- **Remove:** delete from its `{` to its `}`, plus one neighbouring comma.
- **Order:** cut a whole project and paste it higher or lower. The top one shows first.
- **Hide:** set `published` to `false`.
- **Section wording:** edit the lines under `workText`.

A project needs a `title` to appear. While there are fewer than five, "Coming soon" cards fill the spaces.
No comma goes after the last item. If the Work section says projects.json could not be read, check commas and quote marks, or restore the earlier version from the file's **History**.

You can also use the form at `your-site-address/admin/project-editor.html`, export, and upload the new `projects.json`.

## Check that Netlify published
In Netlify open your site, then **Deploys**. The newest entry should show your commit message and **Published**.
Then refresh the site with **Ctrl + F5**.
