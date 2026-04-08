// Node.js中不能使用Bom，dom的api，可以使用console和定时器api
// node.js中的顶级对象为global，也可以用globalThis访问
console.log(globalThis === global) // true
// console.log(globalThis === window) // false
// buffer中文翻译为缓冲区，是node.js中用来处理二进制数据的类，类似于浏览器中的ArrayBuffer和Uint8Array
// buffer就是固定长度的内存空间
// 大小固定
// 创建buffer
let buf=Buffer.alloc(10) // 创建一个长度为10的buffer，默认填充0
console.log(buf) // <Buffer 00 00 00 00 00 00 00 00 00 00>
let buf2=Buffer.allocUnsafe(1000000) // 创建一个长度为10的buffer，内容不确定，可能包含敏感数据,没有buffer归0这个动作
console.log(buf2) // <Buffer 00 00 00 00 00 00 00 00 00 00>，实际内容可能不一样
let buf3=Buffer.from('hello') // 创建一个包含字符串'hello'的buffer，默认使用utf-8编码
console.log(buf3) // <Buffer 68 65 6c 6c 6f>
// buffer与字符串的转换
let buffer4=Buffer.from([105,108,111])
buffer4.toString() // 'ilo'，默认使用utf-8编码
let buffer5=Buffer.from('helloworld') // utf-8编码，每个汉字占3个字节       
console.log(buffer5[0].toString(2)) // <Buffer 68 65 6c 6c 6f 77 6f 72 6c 64>

/** 
 * 溢出：舍弃高位的数字
 * 
 * 中文
 * 
 */
/** 
 * 计算机的基本组成
 * 
 * 计算机的基本组成包括以下几个部分：
 * cpu
 * 内存
 * 硬盘
 */