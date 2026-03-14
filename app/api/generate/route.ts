import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import fs from 'fs'
import path from 'path'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
})

const dataFilePath = path.join(process.cwd(), 'data.json')

// Helper to read data
function readData() {
  if (!fs.existsSync(dataFilePath)) {
    return { profile: {}, jobDescription: '', resume: '' }
  }
  const data = fs.readFileSync(dataFilePath, 'utf8')
  return JSON.parse(data)
}

// Helper to write data
function writeData(data: any) {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2))
}

export async function POST(request: NextRequest) {
  const data = readData()
  const { profile, jobDescription } = data

  if (!profile || !jobDescription) {
    return NextResponse.json({ error: 'Profile and job description required' }, { status: 400 })
  }

  const prompt = `You are an expert resume writer. Create a professional, well-formatted resume based on the candidate's profile and the job description provided. The resume should be tailored to highlight skills and experiences that match the job requirements.

**Candidate Profile:**
- Name: ${profile.name || 'N/A'}
- Email: ${profile.email || 'N/A'}
- Skills: ${profile.skills || 'N/A'}
- Projects: ${profile.projects || 'N/A'}

**Job Description:**
${jobDescription}

**Instructions:**
1. Analyze the job description to identify key requirements, skills, and qualifications needed.
2. Structure the resume professionally with clear sections: Contact Information, Professional Summary, Skills, Experience/Projects, Education (if applicable).
3. Tailor the content to emphasize how the candidate's skills and experience align with the job requirements.
4. Use bullet points for skills and experience.
5. Keep the resume concise but comprehensive (aim for 1 page worth of content).
6. Use professional language and quantify achievements where possible.
7. Format the resume with proper spacing and clear section headers.
8. Highlight transferable skills and relevant experience that match the job.

**Output Format:**
Generate the resume in a clean, readable text format with proper alignment and structure.`

  try {
    const completion = await openai.chat.completions.create({
      model: 'openai/gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    })

    const resume = completion.choices[0].message.content
    data.resume = resume
    writeData(data)

    return NextResponse.json({ resume })
  } catch (error) {
    console.error('OpenAI API Error:', error)
    return NextResponse.json({ error: 'Failed to generate resume' }, { status: 500 })
  }
}