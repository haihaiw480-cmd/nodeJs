const fs = require("fs");
// // []部分内容为可选项，callback为回调函数
// // fs.readFile(path[, options], callback)
// // 判断读取文件成功根据err判断
// fs.readFile('./files/9.txt',(err,data)=>{
//     console.log(err,'读取文件成功！'));
//     if(err) return console.error(err);
//     console.log(data.toString());
// });

// // 写入文件
// fs.writeFile('./files/9.txt','hello world',(err)=>{
//     if(err) return console.error(err);
//     console.log('写入文件成功！');
// });
// // 追加文件内容
// fs.appendFile('./files/9.txt','hello world',(err)=>{
//     if(err) return console.error(err);
//     console.log('追加文件成功！');
// });
// // 获取文件信息
// fs.stat('./files/9.txt',(err,stats)=>{
//     if(err) return console.error(err);
//     console.log(stats);
//     console.log(stats.isFile()); // true
//     console.log(stats.isDirectory()); // false
//     console.log(stats.size); // 11
// });
var filesList = null;
let filesList2 = null;
 fs.readFile("./files/成绩-ok.txt", (err, files) => {
  if (err) return console.error(err);
  filesList = files.toString();
  let arr = filesList.split(" ");
  const newArr = [];
  arr.forEach((element) => {
    newArr.push(element.replace("=", ": "));
  });
  filesList2 = newArr.toString().replace(",", "\n");
  console.log( filesList2); // true
  fs.writeFile("./files/成绩-ok.txt", filesList2, (err) => {
    if (err) return console.error(err);
    console.log("写入文件成功！");
    console.log(filesList); // null
    console.log(filesList2); // null
  });
});

console.log(filesList2); // null
