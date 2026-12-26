import { Router } from "express";
import { getHome, getLinks,shortenLink,redirectLink } from "../controller/urlShortener.js";
export const router=Router();
router.get("/",getHome)
router.get("/links",getLinks)
router.post("/shorten",shortenLink)
router.get("/:short",redirectLink)