from dotenv import load_dotenv
from google import genai
import os

load_dotenv()

client = genai.Client(
    api_key=os.getenv("AIzaSyCeIiy4vETakedG5L_gQ2eIDVCqZOKfdo")
)
response = client.models.generate_content(
    model="gemini-2.0-flash",
    contents=[
        {
            "role": "user",
            "input": [
                {
                    "type": "input_text",
                    "text": "What is the capital of France?",
                }
            ],
        }
    ],
)
print(response.text)

