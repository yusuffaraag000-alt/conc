CONCRETE BUILDING PROJECT — WEBSITE PACKAGE

PAGES
- index.html: project home and homepage 3D preview
- model.html: full-screen capable interactive OBJ/MTL viewer
- gallery.html: project images
- videos.html: project videos
- articles.html + article-concrete.html + article-structure.html
- about.html and contact.html

BEFORE PUBLISHING — ADD YOUR REAL CONTENT
1) 3D model:
   Put model.obj, model.mtl, and every texture referenced by the MTL file in /assets/.
   Keep exact filenames and relative texture paths.
2) Images:
   Replace the sample assets referenced by the pages (building-hero.jpg,
   gallery-1.jpg, gallery-2.jpg, gallery-3.jpg, video-cover.jpg and article images)
   with your real project images. Keep filenames or update the HTML src values.
3) Video:
   In videos.html, replace the sample video link/embed with your own public or
   unlisted YouTube/Vimeo embed URL as appropriate.
4) Project facts:
   Replace all sample values, dimensions, dates, names, and article text with
   verified project information. Do not publish sample values as engineering facts.
5) Contact:
   Replace sample contact details with the official project/team details.

LOCAL PREVIEW
- Extract the ZIP.
- Open the folder in VS Code.
- Run index.html with the Live Server extension.
- Internet is required for Google Fonts and Three.js CDN modules.

PUBLISH
- Upload the contents of this folder (not the ZIP itself) to your static hosting
  provider's public web root, e.g. the public_html folder or a static-site host.
- Keep the folder structure and filenames unchanged.
- Test every page and the 3D viewer on desktop and mobile after upload.

NOTES
- This package contains the website code, not your actual OBJ/MTL model or project media.
- The 3D viewer requires assets/model.obj and assets/model.mtl plus referenced textures.
- Engineering data and project media must be supplied by you; placeholders are not
  presented as verified project information.
