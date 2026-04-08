const express = require("express");
const app = express();

app.listen(3000,()=>{
    console.log('-----')
})


// 监听客户端的get和post请求
app.get("/user", (req, res) => {
    console.log(req.query)
  res.send({
    name: "99",
    gender: "nn",
  });
});
app.get("/user/:id", (req, res) => {
    console.log(req.params)
    console.log(req.query)

//   res.send({
//     name: "99",
//     gender: "nn",
//   });
});
app.post("/user", (req, res) => {
    console.log(req.query)
  res.send("nihaps");
});
// 托管多个静态资源时，多次调用；访问时：根据托管的顺序，查找需要的文件
app.use(express.static('./clock'))

// 挂载路径前缀
app.use('/clock',express.static('./clock'))
