import { Parallel } from "parallel-web/client.js";
import dotenv from "dotenv"
dotenv.config();



export async function analyze(req,res) {
    const client=new Parallel({
        apiKey:process.env.apiKey

    })
    const taskRun = await client.taskRun.create({
  input:"Analyze the  profile "+req.body.profile+" "+req.body.tone+" \nWrite exactly 3 paragraphs, each with 8–10 short lines.\nParagraph 1: Overall impression of the profile (humorous).\nParagraph 2: Strengths, skills, and activity (humorous).\nParagraph 3: Areas for improvement and suggestions (constructive + funny).\nDo not include the profile score or hire status inside the paragraphs.\nAfter the paragraphs, clearly write the Profile Score (out of 10) and Hire Status (Hire / Maybe / No) as plain text (no table).\nEnd with one short motivational quote."
    ,
  processor: "ultra-fast",
  
});

console.log(`Run ID: ${taskRun.run_id}`);
console.log(taskRun);

let runResult;
for (let i = 0; i < 144; i++) {
  try {
    runResult = await client.taskRun.result(taskRun.run_id, { timeout: 25 });
    break;
  } catch (error) {
    if (i === 143) throw error; // Last attempt failed
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

console.log(runResult.output);    
}

