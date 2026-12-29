# The living system in the home page hero

Six automations run their own loops at the same time. Each finished loop sends what it learned to the core, and the core answers. The core is the visitor's data, rearranging itself as it connects, thinks, creates and learns. No prices, results or client names.

`scene.js` is the picture and motion, drawn on a plain canvas with no library. `page.js` handles the page: size, scrolling, dragging, text color, and stopping when it is off screen. The automations, their steps and their words (English and Spanish) are the `AUTOMATIONS` list at the top of `scene.js`.

After a change, run this from here and raise the `?v=` number on `system.min.js` in both `index.html` files:

    npx esbuild page.js --bundle --minify --loader:.svg=text --target=es2020 --outfile=system.min.js

Visitors who ask for less motion get one finished picture. The logos are unchanged copies from `ivanAdiaz-site/experience/projects/motion/source/icons/`.
