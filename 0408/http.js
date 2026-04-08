/**
 * http 模块是 Node.js 官方提供的、用来创建 web 服务器的模块。通过 http 模块提供的 http.createServer() 方法，就能方便的把一台普通的电脑，变成一台 Web 服务器，从而对外提供 Web 资源服务。
 */
// const http = require("http");
/**
 * 服务器
 *
 * 1、端口号
 * 2、域名
 * 3、ip
 */
/**
 * 创建 web 服务器的基本步骤
 *
 * 1、导入 http 模块
 * 2、创建 web 服务器实例
 * 3、为服务器实例绑定 request 事件，监听客户端的请求
 * 4、启动服务器
 */
// const server = http.createServer();
// server.on("request", (req, res) => {
//   // req是请求对象，包含了客户端相关的数据和属性
//   console.log(req);
//   const str=`你好，${req.url}`
//   //   告诉浏览器用怎样的格式解析返回的内容
//   res.setHeader("Content-Type", "text/html; charset=utf-8");
//   //  调用res.end()方法，向客户端响应一些内容
//   res.end(str);
// });
// server.listen(80, () => {
//   console.log("listen");
// });
/**
 * 获取请求的 url 地址
设置默认的响应内容为 404 Not found
判断用户请求的是否为 / 或 /index.html 首页
判断用户请求的是否为 /about.html 关于页面
设置 Content-Type 响应头，防止中文乱码
使用 res.end() 把内容响应给客户端

 */
const http = require("http");
const path = require("path");
const fs = require("fs");
const server = http.createServer();
server.on("request", (req, res) => {
  const url = req.url;
  let content = "404";
  let fpath = "";
  if (url == "/" || url == "/index") {
    fpath = path.join(__dirname, "/day2/素材/clock", '/index.html');
    content = `<h1>index</h1>`;
  }else{
    fpath = path.join(__dirname, "/day2/素材/clock", url);
  }
//   res.setHeader("Content-Type", "text/html,charset=utf-8");
  fs.readFile(fpath, "utf-8", (err, dataStr) => {
    if (!err) {
      res.end(dataStr);
    }else{
     res.end('404x');

    }
  });
});
server.listen(80, () => {
  console.log("0000");
});
