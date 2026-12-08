SUBCONTRACTOR DIRECTORY - static website
========================================

Files
- index.html    Directory home: search bar, trade filter chips, company cards.
- add.html      "Add your company" form with logo upload.
- admin.html    Admin panel to approve or reject submissions.
- data.js       The 97 built-in companies and trade descriptions.
- styles.css    Styling (construction look: charcoal, safety orange, hazard stripes).

Deploy
1. Go to https://app.netlify.com/drop and drag this whole folder (or the zip).
2. Done. No build step needed.

Admin
- Open admin.html on your live site. Default password: monsey2026
- CHANGE IT before sharing the site: edit admin.html, the line
    var ADMIN_PASSWORD='monsey2026';
- This is a basic browser-side lock, not real security. Anyone who reads the
  page source can see it. It is fine for keeping casual visitors out.

How submissions work
- A visitor fills in add.html. The submission waits for approval.
- You open admin.html, log in, and Approve or Reject it.
- Approved companies show up in the directory on that browser.
- On Netlify, submissions also arrive in your Netlify dashboard under
  Forms > company-submissions.
- Approvals are stored in the browser (localStorage). To move them between
  devices use Export data (JSON) in the admin panel, then Import data on the
  other device. To bake approved companies in for everyone, send the export
  back and they can be added to data.js in a new deploy.
