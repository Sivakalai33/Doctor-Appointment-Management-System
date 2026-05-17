import re

def validate_doctor(data):

    """
    if not data:
        return "Request body missing"
    
    if not data.get("d_name"):
        return "Doctor name required"
    
    if not data.get("d_gender"):
        return "Gender required"
    

    phone=data.get("d_phone")
    if not phone:
        return "Phone number required"
    if not phone.isdigit():
        return "Phone must contain only digits"
    if len(phone)!=10:
        return "Check digits count"
    """
    
    if not data.get("d_field"):
        return "Doctor Specialization required"
    
    if not data.get("d_qual"):
        return "Qualification required"
    
    exp=data.get("d_exp")
    if not exp:
        return "Experience required"
    try:
        exp=int(exp)
    except (ValueError,TypeError):
        return "Experience must be a number"
    

    """
    email=data.get("d_email")
    if not email:
        return "Email required"
    
    if not re.match(r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$",email): 
        return "Invalid Email format"
    
    if not data.get("d_passwd"):
        return "Password required"
    """
    
    return None
    

