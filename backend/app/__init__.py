from flask import Flask
from app.routes.doctor_routes import doctor_bp
from  flask_cors import CORS
from app.config import Config
from flasgger import Swagger
from app.utils.error_handler import register_error_handlers

config=Config()
def create_app():
    app=Flask(__name__)
    swagger=Swagger(app)

    app.config['SECRET_KEY'] = config.app['secret_key'] # secret_key connecting to flask for session usage
    CORS(app,supports_credentials=True,origins=[
        "http://localhost:3000",
        ]) 

    app.register_blueprint(doctor_bp)
    register_error_handlers(app)
    return app

""" 
resources={r"/*": {"origins": "*"}}
origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://192.168.1.29:3001",
        "http://192.168.1.29:3000",
        "http://192.168.1.29:5000",
        "http://192.168.1.40:3000",
        "http://192.168.1.40:3001",
        "http://192.168.1.40:5000"  ]"""