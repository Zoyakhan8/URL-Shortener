import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { router } from "./routes/urlRoutes.js";
import { PORT } from "./env.js";
const app=express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine","ejs");
app.set("views", "./views");
app.use("/", router);
app.use((req,res)=>{
    return res.status(404).render("404")
})
app.listen(PORT,()=>{
    console.log(`Server is running at PORT : http://localhost:${PORT}`)
})
