// import express from "express"
// import dotenv from "dotenv"
// dotenv.config()
// import proxy from "express-http-proxy"
// import cors from "cors"
// import morgan from "morgan"
// import cookieParser from "cookie-parser"
// import { getCurrentUser } from "./controllers/user.controller.js"
// import { isAuth } from "./middleware/isAuth.js"
// import { proxyWithHeaders } from "./utils/proxyWithHeaders.js"
// const app = express()
// app.use(express.json())

// app.use(cors({
//     origin: ["http://localhost:5173",
//         "http://localhost:5174",
//         "http://localhost:5175"],
//     credentials:true
// }))

// app.use(morgan("dev"))
// app.use(cookieParser())

// const PORT = process.env.PORT || 6000

// app.get("/" , (req,res)=>{
//     res.send("Hello from Gateway")
// })


// app.use("/api/auth" , proxy(process.env.AUTH_SERVICE_URL))
// app.use("/api/resume" ,isAuth, proxyWithHeaders(process.env.RESUME_SERVICE_URL))
// app.use("/api/interview",isAuth ,proxyWithHeaders(process.env.INTERVIEW_SERVICE_URL))
// app.use("/api/roadmap",isAuth ,proxyWithHeaders(process.env.ROADMAP_SERVICE_URL))
// app.use("/api/billing",isAuth ,proxyWithHeaders(process.env.BILLING_SERVICE_URL))
// app.get("/api/me",isAuth,getCurrentUser)





// app.listen(PORT , ()=>{
//     console.log(`Gateway Started on ${PORT}`)
// })



import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import { getCurrentUser } from "./controllers/user.controller.js";
import { isAuth } from "./middleware/isAuth.js";
import { proxyWithHeaders } from "./utils/proxyWithHeaders.js";

dotenv.config();

const app = express();

app.use(express.json());

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "https://aiinterviewplatfrom.netlify.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use(morgan("dev"));
app.use(cookieParser());

const PORT = process.env.PORT || 8000;

app.get("/", (req, res) => {
    res.send("Hello from Gateway");
});

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL));
app.use("/api/resume", isAuth, proxyWithHeaders(process.env.RESUME_SERVICE_URL));
app.use("/api/interview", isAuth, proxyWithHeaders(process.env.INTERVIEW_SERVICE_URL));
app.use("/api/roadmap", isAuth, proxyWithHeaders(process.env.ROADMAP_SERVICE_URL));
app.use("/api/billing", isAuth, proxyWithHeaders(process.env.BILLING_SERVICE_URL));

app.get("/api/me", isAuth, getCurrentUser);

app.listen(PORT, () => {
    console.log(`Gateway Started on ${PORT}`);
});
