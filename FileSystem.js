const f= require("fs")
 // console.log(f)

 // In async function readFile(path) they read first 
//  f.readFile(__dirname+"/Student.txt","utf8",(err,data)=>{
//     if(err) throw err
//     console.log(data)
//  })
//  console.log("hello gwalior")

//it is synchronous
// const data=f.readFileSync(__dirname+"/Student.txt","utf8")
// console.log(data)
// console.log("hello gwalior1")
// console.log("hello gwalior2")
// console.log("hello gwalior3")
// console.log("hello gwalior4")


try{
    const data=f.readFileSyn(__dirname+"/Student.txt","utf8")
    console.log(data)
}catch(err){
    console.log(err)
}
console.log("hello gwalior1")
console.log("hello gwalior2")
console.log("hello gwalior3")
console.log("hello gwalior4")