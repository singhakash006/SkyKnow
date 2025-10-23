import os
import eel

eel.init('www')

# os.system('start chrome.exe --app="http://localhost:5500/index.html"') error of Cannot GET /index.html
eel.start('index.html', mode='chrome', host='localhost', block=True)