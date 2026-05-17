import re
from datetime import datetime

def validate_doctor_availability(data):
    if not data:
        return "Request body missing"
    
    day=data.get("d_avail_days")
    if not day:
        return "Available day required"
     
    
    start_time = data.get("d_start_time")
    end_time = data.get("d_end_time")

    if not start_time:
        return "Starting time required"

    if not end_time:
        return "End time required"

     
    # convert to real time
    try:
        start = datetime.strptime(start_time, "%H:%M")
        end = datetime.strptime(end_time, "%H:%M")
    except ValueError:
        return "Invalid time format (HH:MM required)"

    # proper comparison
    if start >= end:
        return "Start time must be before end time"
     


    fee=data.get("d_consult_fee")
    if fee is None or fee == "":
        return "Consultation fee required"
     
    try:
        fee=float(fee)
        if fee < 0:
            return "Consultation fee cannot be negative"
        if fee == 0:
            return "Consultation fee cannot be zero"
    except (ValueError, TypeError):
        return "Consultation fee must be a number"
    
    return None

     