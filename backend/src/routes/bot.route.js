import "dotenv/config"
import { GoogleGenAI } from "@google/genai";
import express from "express";

const router = express.Router();

const api_key = process.env.Gemini_API_KEY;
const ai = new GoogleGenAI({ apiKey: api_key });

router.route("/").post(async(req,res)=>{
    try{if(!req.body.text){
        return res.status(400).json({
            message:"please enter a message"
        })
    }
    const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: req.body.text,
  });
  return res.json({
    status: "success",
    text: response.text,
  })}
  catch(err){
    return res.status(500).json({
        "message": "Internal server error",
        "error": err.message
    })
  }
})
export default router;