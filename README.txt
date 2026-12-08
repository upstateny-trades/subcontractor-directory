HEIMISH CONSTRUCTION - subcontractor directory website on GitHub Pages

Files
- index.html    Directory home. Loads the live list from the server.
- add.html      "Add your company" form. Submissions wait for approval.
- admin.html    Admin panel. Real server-side login. Approve, edit, delete.
- config.js     Public server address and a public (publishable) key.
- data.js       Trade list and a built-in backup copy of the companies.
- styles.css    Styling.

Admin
- Sign in on admin.html with the admin email and password.
- There is no password in this repo or in the page code. Logins are checked on the server.
- Database rules let the public read approved companies and submit pending ones. Only the admin can change anything.
