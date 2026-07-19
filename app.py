from dotenv import load_dotenv
from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
from PIL import Image
import os

load_dotenv()

app = Flask(__name__)

# -------------------------------
# Gemini API Key
# -------------------------------
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-flash-latest")

# -------------------------------
# Home
# -------------------------------
@app.route("/")
def home():
    return render_template("index.html")


# -------------------------------
# Existing Alarm Search
# -------------------------------
@app.route("/search", methods=["POST"])
def search():

    data = request.get_json()

    question = data.get("question", "")

    prompt = f"""

You are an Industrial Factory AI Assistant.

Answer professionally.

User Alarm:

{question}

Return:

1. Alarm Name

2. Cause

3. Troubleshooting Steps

4. Safety Precautions

5. Spare Parts Required

6. Prevention Tips

"""

    response = model.generate_content(prompt)

    return jsonify({

        "answer": response.text

    })


# -------------------------------
# Image Upload
# -------------------------------
@app.route("/analyze-image", methods=["POST"])
def analyze_image():

    try:

        if "image" not in request.files:
            return jsonify({"result":"No Image Uploaded"})

        image=request.files["image"]

        img=Image.open(image)

        prompt="""
You are an Industrial Factory AI Assistant.

Analyze this machine image.

Return:

Machine Name
Purpose
Possible Faults
Safety Precautions
Troubleshooting
Recommended Spare Partsvenv/bin/python app.py
"""

        response=model.generate_content([prompt,img])

        return jsonify({
            "result":response.text
        })

    except Exception as e:

        print(e)

        return jsonify({
            "result":str(e)
        })

if __name__=="__main__":

    app.run(debug=True,port=5001)