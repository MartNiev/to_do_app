from flask import Flask, render_template
from tests import loadingJSON

app = Flask(__name__)

@app.route("/")
def home():
    return render_template('index.html')

@app.route("/api/loadLists")
def loadList():
    file = loadingJSON.loadLists()
    return file
    
    
if __name__ == "__main__":
    app.run(debug=True)
