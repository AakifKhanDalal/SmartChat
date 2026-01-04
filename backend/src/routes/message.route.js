import express from 'express';

const router = express.Router();

router.get("/send", (req,res) => {
    res.send("Send Message endpoint");
})
router.get("/recieve", (req,res) => {
    res.send("Recieve Message endpoint");
})
export default router;