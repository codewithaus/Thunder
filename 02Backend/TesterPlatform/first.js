import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
import User from "../Day 20/model/userSchema.js";
import "dotenv/config";

const ai = new GoogleGenAI({});


while(true){
  const question = readlineSync.question("Ask me anything:--> ");
  const interaction = await ai.interactions.create({
    model: "gemini-3.8-flash",
    input: question,
  });
  console.log(interaction.output_text);

  const user = User.findOne()
  User.conversation.previousInteractionId = interaction.id;
  await User
}