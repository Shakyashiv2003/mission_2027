# Shiv Kumar Shakya | Horizon 2027

Extract the entire ZIP, then open index.html in a modern browser. Keep all files in the same directory. No installation, API key or account is required.

## Pages
- index.html opens the home page.
- about.html, experience.html and portfolio.html describe professional interests, skills and work.
- vision.html opens the interactive goal tracker. Select any card to check milestones, edit the goal, change the image or move the card. Use Export for PNG or the browser print dialog for PDF.
- social.html and contact.html read the public details in profile.js.

## Personalize
Edit profile.js in a text editor. Leave any unknown details empty. Example structure with illustrative values only:

```js
const profile = {
  email: "name@example.com",
  phone: "",
  social: [{title:"GitHub", description:"My repositories", url:"https://github.com/USERNAME"}],
  history: [{title:"Role at company", description:"Dates and responsibilities"}],
  projects: [{title:"Project name", description:"Your contribution", url:"https://example.com"}]
}
```

All configured details are visible to visitors. Use only information intended for publication. Without email, the contact page offers message copying. With email, it opens the visitor's mail client. There is no backend email delivery.

## Development
Edit the HTML directly or change build.cjs and board-template.txt and run node build.cjs from this folder. Regenerating overwrites all seven HTML files. Node is only needed for regeneration and checks. Run node check.cjs for a static integrity check.

site.css and site.js are shared. app.js controls the board. hero.png and gallery.png contain AI-generated illustrative imagery. photos.js embeds the gallery for offline canvas exports. To replace it, use a 1254 by 1254 PNG containing a three-by-three image grid and regenerate photos.js with the PNG data URL.

Progress and uploads stay in browser local storage and do not sync. Clearing site data or changing browser, file location or hosting origin can reset the visible board. Some browsers restrict storage for local files. For consistent local testing, serve this directory on localhost. No deployment is required.
