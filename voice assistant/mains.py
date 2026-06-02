from email.mime import text

import speech_recognition as sr
import os
import webbrowser
from datetime import datetime

def speak(text):
   print("Assistant:", text)

def listen():
   r = sr.Recognizer()
   with sr.Microphone() as source:
       print("Listening...")
       audio = r.listen(source)
   try:
       command = r.recognize_google(audio)
       print("You:", command)
       return command.lower()
   except sr.UnknownValueError:
       speak("Sorry, I did not understand that.")
       return ""
   except sr.RequestError:
       speak("Sorry, my speech service is down.")
       return ""        