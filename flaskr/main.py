from flask import Flask, render_template, jsonify, request
from modules.handleJSON import loadLists, overwriteList

app = Flask(__name__)

@app.route("/")
def home():
    return render_template('index.html')

@app.route("/api/loadLists")
def loadList():
    try:
        file = loadLists()

        return file
    except:
        return jsonify({"success": "false"})

@app.route("/api/updateList", methods=["PUT"])
def updateList():
    try:

        file = request.json
        overwriteList(file)

        return jsonify({"success" : "true"})
    except:
        return jsonify({"success": "false"})
    

if __name__ == "__main__":
    app.run(debug=True)
