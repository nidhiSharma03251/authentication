const express = require("express");
const app = express();
const userRoute = require("./routes/user");
const staticRoute = require("./routes/staticRoute.js");

app.use("/user", userRoute);
app.use("/", staticRoute);

app.get("/", (req, res) => {
  res.send("HII, it's working!");
});

app.listen(3030, ()=>{
    console.log("server running at port 3030");
})