import os, json

def loadLists():
    rootDir = os.getcwd()

    listFile = os.path.join(rootDir, "lists", "list.json")

    isPathExists = os.path.exists(listFile)

    if isPathExists == False:
        os.mkdir(os.path.join(rootDir, "lists"))
        
        with open(listFile, "w") as f:
            json.dump({	"lists": []}, f, indent=2)

    
    
    with open(listFile, "r") as f:
        return f.read()

def overwriteList(data):
    rootDir = os.getcwd()
    
    listFile = os.path.join(rootDir, "lists", "list.json")

    with open(listFile, "w") as f:
        json.dump(data, f, indent=2)

if __name__ == "__main__":
    loadLists()