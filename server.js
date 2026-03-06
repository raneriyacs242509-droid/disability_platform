const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const User = require("./models/User");

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "disability-secret",
    resave: false,
    saveUninitialized: false
  })
);

/* ================= DATABASE ================= */
mongoose
  .connect("mongodb://127.0.0.1:27017/disability_platform")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB error:", err));

/* ================= BASIC PAGES ================= */

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "signup.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

/* ================= DASHBOARD ================= */

app.get("/dashboard", (req, res) => {

  if (!req.session.userId) {
    return res.redirect("/login");
  }

  res.sendFile(path.join(__dirname, "views", "dashboard.html"));

});

/* =================================================
   VISUAL DISABILITY
================================================= */

app.get("/visual", (req,res)=>{
  res.sendFile(path.join(__dirname,"views","visual.html"));
});

app.get("/visual/treatment",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","visual-treatment.html"));
});

app.get("/visual/benefits",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","visual-benefits.html"));
});

app.get("/visual/scholarships",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","visual-scholarships.html"));
});

app.get("/visual/concessions",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","visual-concessions.html"));
});

app.get("/visual/aids",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","visual-aids.html"));
});

/* =================================================
   PHYSICAL (LOCOMOTOR) DISABILITY
================================================= */

app.get("/physical",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","physical.html"));
});

app.get("/physical/treatment",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","physical-treatment.html"));
});

app.get("/physical/benefits",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","physical-benefits.html"));
});

app.get("/physical/scholarships",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","physical-scholarships.html"));
});

app.get("/physical/concessions",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","physical-concessions.html"));
});

app.get("/physical/aids",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","physical-aids.html"));
});

/* =================================================
   HEARING DISABILITY
================================================= */

app.get("/hearing",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","hearing.html"));
});

app.get("/hearing/treatment",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","hearing-treatment.html"));
});

app.get("/hearing/benefits",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","hearing-benefits.html"));
});

app.get("/hearing/scholarships",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","hearing-scholarships.html"));
});

app.get("/hearing/concessions",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","hearing-concessions.html"));
});

app.get("/hearing/aids",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","hearing-aids.html"));
});

/* =================================================
   INTELLECTUAL DISABILITY
================================================= */

app.get("/intellectual",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","intellectual.html"));
});

app.get("/intellectual/treatment",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","intellectual-treatment.html"));
});

app.get("/intellectual/benefits",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","intellectua-benefits.html"));
});

app.get("/intellectual/scholarships",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","intellectual-scholarships.html"));
});

app.get("/intellectual/concessions",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","intellectual-concessions.html"));
});

app.get("/intellectual/aids",(req,res)=>{
  res.sendFile(path.join(__dirname,"views","intellectual-aids.html"));
});

/* ================= SIGNUP ================= */

app.post("/signup", async (req, res) => {

  try {

    const { name, email, password, disability } = req.body;

    const user = await User.create({
      name,
      email,
      password,
      disability,
      percentage: 0
    });

    req.session.userId = user._id;

    res.redirect("/login");

  } catch (err) {

    res.send("❌ Email already exists");

  }

});

/* ================= LOGIN ================= */

app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.send("❌ Email not found");
  }

  if (user.password !== password) {
    return res.send("❌ Wrong password");
  }

  req.session.userId = user._id;

  res.redirect("/dashboard");

});

/* ================= LOGOUT ================= */

app.get("/logout", (req, res) => {

  req.session.destroy((err) => {

    if (err) {
      console.log(err);
      return res.send("Error logging out");
    }

    res.redirect("/login");

  });

});

/* ================= SERVER ================= */

app.listen(4000, () => {
  console.log("✅ Server running at http://localhost:4000");
});