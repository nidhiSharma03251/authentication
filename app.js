import express from 'express';
const app = express();
import userRoute from './routes/user.js';
import staticRoute from './routes/staticRoute.js';

app.use(express.urlencoded({ extended: true }));

app.use("/user", userRoute);
app.use("/", staticRoute);

app.get("/", (req, res) => {
  res.send("HII, it's working!");
});

app.listen(3030, ()=>{
    console.log("server running at port 3030");
})