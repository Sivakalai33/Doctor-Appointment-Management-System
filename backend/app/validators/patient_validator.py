import re

def validate_patient(data):
    if not data:
        return "Request body missing"
    
    if not data.get("u_name"):
        return "Name required"
    
    if not data.get("u_gender"):
        return "Gender required"
    
    phone=data.get("u_phone")
    if not phone:
        return "Phone number required"
    if not phone.isdigit():
        return "Phone must contain only digits"
    if len(phone)!=10:
        return "Check digits count"
    
    
    if not data.get("u_dob"):
        return "Date of birth required"
    

    email=data.get("u_email")
    if not email:
        return "Email required"
    
    if not re.match(r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$",email): 
        return "Invalid Email format"
    
    if not data.get("u_passwd"):
        return "Password required"
    
    return None
    

