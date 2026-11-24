from flask import Flask

app= Flask(__name__)

@app.route('/')
def inicio():
    return "Hola dulce"

if __name__ ==  '__main__':
   app.run(debug=True)

@app.route('/soyotraruta')
def otra():
    return "Hola TIID otra ruta "

if __name__ ==  '__main__':
   app.run(debug=True)