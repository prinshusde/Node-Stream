const http = require("node:http")
const fs = require("fs")

const server = http.createServer((req,res)=>{
   console.log("request coming",req.url)

   // downloading big file bad way

//    const file = fs.readFileSync('sample.txt')

//    return res.end(file)



   // downloading big file best way


  //const readableStream = fs.createReadStream('sample.txt')

  // readablestream -> writablestream

  //readableStream.pipe(res)

  //coping big file bad way

//   const file = fs.readFileSync('sample.txt')

//   fs.writeFileSync("output.txt",file)


// coping big file good way

const readStream = fs.createReadStream('sample.txt')

const writeStream = fs.createWriteStream('output.txt')

readStream.on('data',(chunk)=>{
    console.log("chunk: ",chunk)

    writeStream.write(chunk)
})

  res.end()

})




server.listen(4242,()=>{
    console.log("Server is running on 4242")
})