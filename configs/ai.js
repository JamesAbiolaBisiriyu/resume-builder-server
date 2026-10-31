// File Purpose: OpenAI client configuration used by resume enhancement endpoints.
// import OpenAI from "openai";

// const ai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
//     baseURL: process.env.OPENAI_BASE_URL,
// });

// export default ai;

// File Purpose: OpenAI client configuration used by resume enhancement endpoints.
import OpenAI from "openai";

const ai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: process.env.GROQ_BASE_URL,
});

export default ai;