// Puts src/page.html, src/fonts.js, src/lib.js and src/app.js together into one index.html. Run: node build.js
const fs = require("fs"), read = f => fs.readFileSync(__dirname + "/src/" + f, "utf8");
const fonts = read("fonts.js"), lib = read("lib.js"), app = read("app.js");
new Function(fonts + lib + app); // stops here if there's a typo
fs.writeFileSync(__dirname + "/index.html", read("page.html").replace("__FONTS__", () => fonts).replace("__LIB__", () => lib).replace("__APP__", () => app));
console.log("Built index.html");
