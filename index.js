const PORT = 5000;
const express = require("express");
const path = require("path");
//defining the server
const server = express();
//middleware
//  const logger = (req,res,next) =>{
//   console.log("middleware is working")
//   next()
//  }

 server.use(express.urlencoded({extended:true}))



 const loginPage = (req,res) =>{
  const {username,password} = req.body
  console.log("Data recieved:" ,username ,password)
  res.send(`<h1>Welcome ${username}</h1>`)
 
}

// const chef = (req,res) =>{
//   const finder = path.join(__dirname,"public","index.html")
//   res.sendFile(finder)
// }
server.use (express.static(path.join(__dirname,"/public")));



server.get("/")
server.use("/login",loginPage);



//starting the server
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
