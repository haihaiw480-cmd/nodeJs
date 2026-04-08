// 读取文件路径问题
// 路径动态拼接问题
const fs = require("fs");
const path = require("path");
// 在使用 fs 模块操作文件时，如果提供的操作路径是以 ./ 或 ../ 开头的相对路径时，很容易出现路径动态拼接错误的问题。
// 原因：代码在运行的时候，会以执行 node 命令时所处的目录，动态拼接出被操作文件的完整路径。

// 解决方案：在使用 fs 模块操作文件时，直接提供完整的路径，不要提供 ./ 或 ../ 开头的相对路径，从而防止路径动态拼接的问题。
// __dirname 是 node.js 中的一个全局变量，表示当前模块文件所在目录的绝对路径。它是一个字符串，可以用来拼接出被操作文件的完整路径。
// console.log(__dirname); // /Users/haihai/Desktop/haihai/nodeJs/0407
// fs.readFile(__dirname+'/files/1.txt','utf8',(err,data)=>{
//     if(err) return console.error(err);
//     console.log(data.toString());
// });
/** 
 * path.join() 方法，用来将多个路径片段拼接成一个完整的路径字符串
 * path.basename() 方法，用来从路径字符串中，将文件名解析出来
 */
const path1=path.join(__dirname,'files/1.txt')
console.log(path1,'0000');
// basename(path, ext) 方法，用来从路径字符串中，将文件名解析出来
// path <string> 必选参数，表示一个路径的字符串
// ext <string> 可选参数，表示文件扩展名
// 返回: <string> 表示路径中的最后一部分
console.log(path.basename(path1,'.txt')); // '1'，从路径字符串中，将文件名解析出来
/**
 * 获取文件的扩展名
 * 1. path.extname() 的语法格式
 * path <string>必选参数，表示一个路径的字符串
 * 返回: <string> 返回得到的扩展名字符串
 */
console.log(path.extname(path1)); // '.txt'，从路径字符串中，将扩展名解析出来