const express = require("express");
const router = express.Router();
// 挂载具体的路由
router.get("/user/list", (req, res) => {
  res.send([{
    id: 1,
  }]);
});
router.post("/user/add",(req,res)=>{
    console.log(req.query)
    res.send(req.query)
})
module.exports=router