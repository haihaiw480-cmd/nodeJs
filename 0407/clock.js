const path = require("path");
const fs = require("fs");
fs.readFile(
  path.join(__dirname, "/素材/index.html"),
  "utf8",
  (err, dataStr) => {
    if (err) return console.error(err);
    const stringlist = dataStr.toString();
    const style = getBody(dataStr);
    const js = getDiv(dataStr, stringlist, style);
  },
);
function getBody(val) {
  const match = /<style[^>]*>([\s\S]*?)<\/style>/i;
  const style = val.match(match)[1];
  fs.writeFile(path.join(__dirname, "clock/index.css"), style, (err) => {
    console.log(err);
  });
  return style;
}
function getJs(val) {
  const match = /<script[^>]*>([\s\S]*?)<\/script>/i;
  console.log(val.match(match)[0], val.match(match)[1]);
  const script = val.match(match)[1];
  fs.writeFile(path.join(__dirname, "clock/index.js"), script, (err) => {
    console.log(err);
  });
  return script;
}
function getDiv(val) {
  const style = val.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  const match = /<script[^>]*>([\s\S]*?)<\/script>/i;
  const script = val.match(match)[0];
 const newHTML= val.replace(script, '<script src="./index.js"></script>');
 const html= newHTML.replace(style[0], '<link rel="stylesheet" href="./index.css" />');
  console.log(html)
//   return script;
  fs.writeFile(path.join(__dirname,'/clock/index.html'),html,(err)=>{
    console.log(err)

  })
}
