const express = require("express")

const app = express();

const PORT = process.env.PORT || 5000

//! create route 
app.get("/", (req,res) =>{
    res.send("Hi, I am live !");
});


// ! fate arrow function ...
const start = async () =>{
    try {
        app.listen(PORT , ()=>{
            console.log(`${PORT} , YES server is connected !!`);
        })
    } catch (error) {
        console.log(error);
    }
}

start();