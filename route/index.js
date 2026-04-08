/**
 * 在 Express 中，路由指的是客户端的请求与服务器处理函数之间的映射关系。
 * Express 中的路由分 3 部分组成，分别是请求的类型、请求的 URL 地址、处理函数，格式如下：
 * app.MATHOD(PATH,HANDLER)

 */
/**
 * 路由匹配的注意点：
 * 按照定义的先后顺序进行匹配
 * 请求类型和请求的URL同时匹配成功，才会调用对应的处理函数
 */


const express=require('express')
const app=express()
const userRouter=require('./router')
// 中间件
const mw=function (req,res,next){
    console.log('中间件')
    next()
}
// 中间件需要在路由之前定义
app.use(mw)
// 注册路由模块
app.use(userRouter)
app.listen(3000)
/**
 * 中间件分类
 * 应用级别的中间件
 * 路由级别的中间件：
 *      定到 express.Router() 实例上的中间件，叫做路由级别的中间件。它的用法和应用级别中间件没有任何区别。只不过，应用级别中间件是绑定到 app 实例上，路由级别中间件绑定到 router 实例上，代码示例如下：

 * 错误级别的中间件
 * Express 内置的中间件
 * 第三方的中间件
 */