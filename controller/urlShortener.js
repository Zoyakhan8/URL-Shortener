import path from "path";
import { fileURLToPath } from "url";
import { readFile,writeFile } from "fs/promises";
import crypto from "crypto"

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//DATA_FILE to store url with there shortname in links.json file
const DATA_FILE = path.join(__dirname, "../model/links.json");

//read stored urls
const loadLinks = async () => {
    try {
        const data = await readFile(DATA_FILE, 'utf-8');//read JSON file as text
        return JSON.parse(data) //converts text into JS object
    } catch (error) {
        if (error.code === "ENOENT") {// if file not found
            await writeFile(DATA_FILE, JSON.stringify({}));// create an empty JSON file
            return {};//return empty object
        }
        throw error;//if other error
    }
}
//save updated links: converts object-> JSON->saves to file
const saveLinks = async (links) => {
    await writeFile(DATA_FILE, JSON.stringify(links), "utf-8")
}
//render home page
export const getHome = async (req, res) => {
    res.render("urlForm")
}
//load all links
export const getLinks = async (req, res) => {
    const links = await loadLinks();
    res.json(links);
};

//shorten links
export const shortenLink = async (req, res) => {
    const links = await loadLinks();
    const { url, short } = req.body;
    if (!url) {//if url missing
        return res.status(400).send("URL required");
    }
    //if user didnt give shortcode:- generate random 
    const finalShortCode = short || crypto.randomBytes(4).toString("hex");
    if (links[finalShortCode]) {// prevent duplicate
        return res.status(400).send("Shortcode already exists");
    }
    links[finalShortCode] = url;//store mapping
    await saveLinks(links);//save to file "links.json"
    res.json({ success: true, short: finalShortCode });
}
export const redirectLink = async (req, res) => {
    const links = await loadLinks();//load all stored links
    const {short} = req.params;//remove "/" to get shortcode
    console.log("links redirect", req.url)
    if (links[short]) {//if shortcode exist
        return res.redirect(links[short])//redirect user to original URL
    }
    //if not found :-> Error
    return res.status(404).render("404")
}