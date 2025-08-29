import express from "express";
import rateLimit from "express-rate-limit"
const app = express();


const limiter=rateLimit({
    windowMs:0.3*60*1000,
    max:10,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
    headers:true
})

const loginLimit=rateLimit({
    windowMs:0.3*60*1000,
    max:5,
    message:"Customer overwhelemed the server while logging the server",
    headers:true
})

app.use(limiter)

app.get("/", (req, res) => {
  return res.status(200).json({
    message:"Hi Akshay ",
    success:true
  })
});


app.get("/login",loginLimit,(req,res)=>{
    return res.status(200).json({
        message:"User Logged in successfully ",
        success:true
      })
})

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Server running at PORT :", PORT);
});


// generalLimiter: Applied to all routes, limiting the user to 100 requests every 15 minutes.
// authLimiter: Applied only to the /login route, limiting the user to 10 requests every 5 minutes (for scenarios like login attempts).