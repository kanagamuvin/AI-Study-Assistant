AI CHATBOT FOR STUDENTS - MINI PROJECT
======================================

தேவையானவை:
1. Python 3.10 அல்லது அதற்கு மேல்
2. VS Code (அல்லது வேறு code editor)
3. Internet connection (AI mode பயன்படுத்த)
4. Gemini API key (AI mode-க்கு மட்டும்)

PROJECT RUN செய்வது:
1. ZIP file-ஐ Extract செய்யவும்.
2. அந்த folder-ஐ VS Code-ல் Open செய்யவும்.
3. Terminal திறந்து கீழே உள்ள command-களை ஒவ்வொன்றாக இயக்கவும்:

   python -m venv venv

Windows:
   venv\Scripts\activate

4. Packages install செய்யவும்:
   pip install -r requirements.txt

5. .env.example என்ற file-ஐ copy செய்து .env என்று rename செய்யவும்.
6. .env file-ல் GEMINI_API_KEY= என்பதற்குப் பிறகு உங்கள் Gemini API key-ஐ paste செய்யவும்.
   API key இல்லையென்றாலும் project Demo mode-ல் இயங்கும்.
   API key-ஐ யாரிடமும் பகிர வேண்டாம்; GitHub-ல் upload செய்ய வேண்டாம்.

7. Server start செய்யவும்:
   python app.py

8. Browser-ல் இந்த முகவரியை திறக்கவும்:
   http://127.0.0.1:5000

Gemini API key பெற:
https://aistudio.google.com/app/apikey
Google account மூலம் key உருவாக்கி .env file-ல் சேர்க்கவும்.
API usage மற்றும் availability Google-ன் தற்போதைய விதிமுறைகளுக்கு உட்பட்டது.

PROJECT FEATURES:
- Student-friendly chatbot UI
- Gemini AI integration
- Tamil / English response support
- Recent conversation context
- Quick question prompts
- New Chat button
- Demo mode without API key

முக்கியம்:
- இது கல்வி நோக்கத்திற்கான mini project.
- API key இல்லாமல் உண்மையான generative AI பதில்கள் கிடைக்காது; demo replies மட்டும் கிடைக்கும்.
- AI பதில்களை முக்கியமான விஷயங்களுக்கு textbook / teacher மூலம் சரிபார்க்கவும்.

FOLDER STRUCTURE:
AI_Chatbot_for_Students/
  app.py
  requirements.txt
  .env.example
  README_TAMIL.txt
  templates/
    index.html
  static/
    style.css
    script.js
