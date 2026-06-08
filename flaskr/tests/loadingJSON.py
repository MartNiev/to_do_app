import os

def loadLists():
    rootDir = os.getcwd()

    listFile = os.path.join(rootDir, "lists", "list.JSON")

    with open(listFile, "r") as f:
        return f.read()


if __name__ == "__main__":
    loadLists()