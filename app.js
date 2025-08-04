//require express package
const express=require('express');
const router = require('./routes/pages');
//initialize a new instance of express
const app=express();
//assign a port
const PORT=8080;

/*route handler
app.get('/',(req,res)=>{
    res.send("Hello World!");
});*/
app.use(router);

//create our server
app.listen(PORT,()=>{
    console.log(`connected on port ${PORT}`);
});