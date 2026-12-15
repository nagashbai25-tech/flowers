from flask import Flask, render_template, jsonify
app = Flask(__name__)
@app.get("/")
def index():
    return render_template("index.html")

@app.get("/api/hello")
def hello():
    return jsonify(message="hi from Flask")