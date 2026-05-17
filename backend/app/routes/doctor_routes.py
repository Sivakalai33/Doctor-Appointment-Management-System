from flask import Blueprint,render_template,request,jsonify,session
from app.services.doctor_services import DoctorService
from datetime import datetime
from app.utils.response import success_response,error_response
from app.validators.doctor_validator import validate_doctor
from app.validators.doctor_availability_validator import validate_doctor_availability
from app.validators.patient_validator import validate_patient
import mysql.connector

doctor_bp=Blueprint('Doctor',__name__)
service=DoctorService()



@doctor_bp.route("/api/add_doctor",methods=["POST"])
def add_doctors():
      try:
            data=request.get_json()

            error = validate_doctor(data)
            if error:
                  return error_response(error,400)
            
            #check if doctor is there or not
            existing_doc=service.get_one_doctor_by_email(data.get('d_email','').strip().lower())
            if existing_doc:
                  return error_response("Doctor already exists",409) 
      
        
            res=service.create_doctors(data)
            return success_response(res,"Doctor Record Added Successfully",201)
        
      except Exception as e:
            if "Duplicate entry" in str(e):
                  if "d_phone" in str(e):
                        return error_response(
                              "Doctor already exists with this phone number",409 )

            return error_response(str(e),500)


@doctor_bp.route("/api/doctors",methods=['GET'])     
def list_of_doctors():
      doctors=service.list_all_doctors()
      #return jsonify(doctors)
      return success_response(doctors, "Doctors fetched successfully", 200)

@doctor_bp.route("/api/doctorcard",methods=['GET']) 
def listofall_doctor_card():
      doctors=service.list_all_doctor_card()
      return jsonify(doctors)

@doctor_bp.route("/api/doctors/<int:d_id>",methods=["DELETE"])
def delete_doctor(d_id):
      try:
            if service.one_dr_appointment_list(d_id):
                  return error_response("Doctor has booked appointments. Cannot delete.",400)
            
            if service.get_one_doctor_available(d_id):
                  return error_response("Doctor availability exists. Remove it before deleting.",400)
    
            result=service.delete_one_doctor(d_id)
            if result == 0:
                  return error_response("No record found to delete", 404)

            return success_response(None, "Doctor record deleted successfully", 200)
      except Exception as e:
           return error_response(str(e), 500)


@doctor_bp.route("/api/doctors/<int:d_id>",methods=["GET"])
def get_one_doctor(d_id):
      onedoctor=service.get_one_doctor(d_id)
      return jsonify(onedoctor) 


@doctor_bp.route("/api/doctors/<int:d_id>",methods=["PUT"])
def update_doctor(d_id):
      data=request.get_json()
      result=service.update_doctor(d_id,data)
      if not result:
        return error_response("Update failed", 400)
      return success_response(result,"Doctor record updated successfully",200) 



@doctor_bp.route("/api/doctors/search",methods=['POST'])
def search_doctor():
      data=request.get_json()
      print(data)
      res = service.search_doctor(data)
      return jsonify(res)


#######################doctor login page################
#####################################################


@doctor_bp.route("/api/doctorloginpage",methods=['POST'])
def check_drlogin_data():
      data=request.get_json()
      user=service.check_drlogin_details(data)
      if user:
            session.clear()
            session['doc_id']=user['d_id']
            session['doc_email']=user['d_email']
            session['d_role']='doctor'
            return jsonify({"message":"Loggined Successfully","user":user}),200
      else:
            return jsonify({"message": "Invalid credentials"}), 401



##########################################################
#-------------Paient Routes--------------------------------#
############################################################
@doctor_bp.route("/api/patients",methods=['GET'])
def list_of_patients():
      """
      All Patients
      ---
      tags:
        - Patient List
      summary: Get all patient
      decription: Retrieve all patient record from database
      produces: 
        - application/json
      responses:
        200:
          description: Successfull response
          schema: 
            type: object
            properties: 
              patients:
                type: array
                items: 
                  type: object
                  properties:
                    p_name:
                      type: string
                    p_gender:
                      type: string
                    p_phone:
                      type: string
                    p_dob:
                      type: string
                      format: date
                    p_email:
                      type: string
                      format: email
                    l_role:
                      type: string
                 
        500:
          description: Server error            
      """
      patients=service.list_all_patients()
      return jsonify(patients)

@doctor_bp.route("/api/add_patient",methods=["POST"])
def add_patient():
      """
      Add patient
      ---
      tags:
         - Patient
      parameters:
            - in: body
              name: body
              required: true
              schema:
                type: object
                required:
                  - p_name
                  - p_gender
                  - p_phone
                  - p_dob
                  - p_email
                  - p_passwd        
                  - l_role          

                properties:
                  u_name:
                     type: string
                  u_gender:
                     type: string
                  u_phone:
                     type: string
                  u_dob:
                     type: string
                     format: date
                  u_email:
                     type: string
                     format: email
                  u_passwd:
                     type: string
                     format: password
                  l_role:
                      type: string
            
      responses:
        200:
          description: Patient added successfully     
          schema:
            type: object
            properties:
               message:
                  type: string
                  example: Patient added successfully
              

        400:
          description: Invalid input

        500:
          description: Server error           

      """
      
      data=request.get_json()

      role = data.get("l_role")

      if role == "patient":
            try:
                  error = validate_patient(data)
                  if error:
                        return error_response(error,400)
                  res=service.create_patients(data)
                  return success_response(res,"Patient Record Added Successfully",201)
            except Exception as e:
                  if "Duplicate entry" in str(e):
                        if "p_phone" in str(e):
                              return error_response(
                                    "Patient already exists with this phone number",409 )

                  return error_response(str(e),500)
      elif role == "doctor":
            try:
                  error = validate_doctor(data)
                  if error:
                        return error_response(error,400)
        
                  res=service.create_doctors(data)
                  print("res--------------------------",res)
                  return success_response(res,"Doctor Record Added Successfully",201)
        
            except Exception as e:
                  if "Duplicate entry" in str(e):
                        if "d_phone" in str(e):
                              return error_response(
                                    "Doctor already exists with this phone number",409 )

                  return error_response(str(e),500)
            
      else:
            return error_response("Invalid role", 400)

            
            """
            existing_patient=service.get_one_patient_by_email(data['p_email'].strip().lower())
            if existing_patient:
                  return error_response("User already exists! ", 400)"""

            
      
      
      

@doctor_bp.route("/api/patients/<int:p_id>",methods=["DELETE"])
def delete_patient(p_id):
      """
        Delete Patient
        ---
        tags:
          - Patient
        summary: Delete patient details
        description: Delete patient record using patiend id
        produces:
          - application/json
        
        parameters:
          - name: p_id
            in: path
            type: integer
            required: true
            description: Id of the patient to delete
      
        responses:
          200:
            description: Patient deleted successfully
            schema:
              type: object
              properties:
                message: 
                  type: string

          404:
            description: Patient not found
          500:
            description: Server error
           
      """
      try:
           result=service.delete_one_patient(p_id)
           if result == 0:
                return error_response("No record found to delete", 404)
           return success_response(None, "Patient record deleted successfully", 200)
      
      except mysql.connector.IntegrityError as e:
           return error_response(
                "Cannot delete this record. Patient has appointments.",400)

@doctor_bp.route("/api/patients/<int:p_id>",methods=['GET'])
def get_one_patient(p_id):
      """
      Get Patient by Id
      ---
      tags:
        - Patient
      summary: Get patient details
      description: retrieve patient details from database using Patient Id

      parameters:
         - name: p_id
           in: path
           type: integer
           required: true
           description: Patient Id
      
      responses:
        200:
          description: Success
        404:
          description: Patient not found

      """
      one_patient=service.take_one_patient(p_id)
      return jsonify(one_patient)

@doctor_bp.route("/api/patients/<int:p_id>",methods=["PUT"])
def update_patient(p_id):
      """
        Edit Patient
        ---
        tags: 
          - Update patient
        summary: Edit patient record
        description: Update an existing patient record using patient ID
        consumes:
          - application/json
        produces: 
          - application/json

        parameters:
          - name: p_id
            in: path
            type: integer
            required: true
            description: Id of the patient to update

          - in: body
            name: body
            required:
              - p_name
              - p_gender
              - p_phone 
              

            schema: 
              type: object
              properties: 
                p_name:
                  type: string
                p_gender:
                  type: string
                p_phone:
                  type: string
                p_dob:
                  type: string
                  format: date
                
               
                
        responses:
          200:
            description: Patient updated successfully
            schema:
              type: object
              properties:
                message:
                  type: string

          400:
            description: Invalid input
      
          404:
            description: Patient not found

          500:
            description: Server error
         
      """
      data=request.get_json()
      result=service.update_patient(p_id,data)
      if not result:
        return error_response("Update failed", 400)
      return success_response(result,"Patient record updated successfully",200) 


########################################################
#--------------One Patient Appointment list-------------#
########################################################
@doctor_bp.route("/api/patient/viewappointment",methods=['GET'])
def get_one_patient_appointmentlist():
      if 'user_id' not in session and 'user_email' not in session:
           return jsonify({"message":"Please login again"}), 401
      
      if session['u_role'] != 'patient':
            return jsonify({"message": "Only patients can view appointments"}), 403

      p_id=session['user_id']
      all_app=service.take_one_patient_allappointment(p_id)
      return jsonify(all_app)



########################################################
#------------------Doctor Availbility------------------#
########################################################
@doctor_bp.route("/api/add_doc_availability",methods=['POST'])
def add_doctor_availabilty():
     try:
      data=request.get_json()
      error= validate_doctor_availability(data)
      if error:
            return error_response(error,400)

      #Check if doctor exists
      doctor = service.get_one_doctor(data.get('d_id'))
      if not doctor:
            return error_response("Doctor not found",400)
      
      result=service.create_doctor_available(data)
      return success_response(result,"Doctor Availablity Added Successfull!",201)
     except Exception as e:
      if "Duplicate entry" in str(e):
        return error_response(
            "Doctor availability already exists for selected day and time",409
        )
      return error_response(str(e),409)

@doctor_bp.route("/api/doctor_availability")
def list_of_doctor_availablity():
      
      if 'user_id' not in session:
         return jsonify({"message": "Please login again"}), 401

      if session['u_role'] != 'doctor':
        return jsonify({"message": "Only doctors can access this"}), 403
      
      doc_id=session['user_id']

      doc_avail_list=service.doctor_availablity_list(doc_id)
      for doc in doc_avail_list:
        if doc.get("d_start_time"):
            doc["d_start_time"] =  str(doc["d_start_time"])[:-3]

        if doc.get("d_end_time"):
            doc["d_end_time"] = str(doc["d_end_time"])[:-3]

      return jsonify(doc_avail_list), 200

@doctor_bp.route("/api/doctor_availability/<int:a_id>",methods=["GET"])
def get_one_doctor_availablity(a_id):
      onedoctor=service.get_one_doctor_available(a_id)
      onedoctor['d_start_time']=str(onedoctor['d_start_time'])[:-3]
      onedoctor['d_end_time'] = str(onedoctor['d_end_time'])[:-3]
      print(onedoctor)
      return jsonify(onedoctor)

@doctor_bp.route("/api/doctor_availability/<int:a_id>",methods=["PUT"])
def update_doctor_availablity(a_id):
      data=request.get_json()
      result=service.update_doctor_available(a_id,data)
      if not result:
        return error_response("Update failed", 400)
      return success_response(result,"Doctor availability updated successfully",200) 

@doctor_bp.route("/api/doctor_availability/<int:a_id>",methods=["DELETE"])
def delete_doctor_availablity(a_id):
      result=service.delete_one_doctor_available(a_id)
      if result == 0:
        return error_response("No record found to delete", 404)

      return success_response(None, "Doctor availability record deleted successfully", 200)




########################################################
#------------------Appointment Booking------------------#
########################################################


@doctor_bp.route("/api/addappointment",methods=['POST'])
def add_appointment():
      if 'user_id' not in session and 'user_email' not in session:
            return jsonify({"message": "Please login first"}), 401
      
      if session['u_role'] != 'patient':
            return jsonify({"message": "Only patients can book appointments"}), 403
      
      data=request.get_json()

      p_id = session['user_id'] 


      d_avail_days=data.get('d_avail_days')
      ap_date=data.get('ap_date')

      #check date and day match
      if not ap_date:
            return jsonify({"message":"Please select date"}),400
      else:
            chkdate=datetime.strptime(data['ap_date'], '%Y-%m-%d').strftime("%A")
            if chkdate not in d_avail_days:
                  return jsonify({"message":f"Doctor not available on {chkdate}..Check Doctor availablity "}),400 
            
      try:
            res=service.add_appointment(data,p_id)
            return success_response(res,"Appointment Booked Successfully",200)
      except mysql.connector.IntegrityError as e:
            
            return {"message": "This appointment already exists for the selected date and time"}, 409


#doctor appointment list
@doctor_bp.route("/api/doctor/viewappointment",methods=['GET'])
def onedr_view_appointment():

      if 'user_id' not in session:
         return jsonify({"message": "Please login again"}), 401

      if session['u_role'] != 'doctor':
        return jsonify({"message": "Only doctors can access this"}), 403
      
      doc_id=session['user_id']
      data=service.one_dr_appointment_list(doc_id)
      return jsonify(data)


#Condirm doctor appointment 
@doctor_bp.route("/api/doctor/confirmappointment/<int:ap_id>",methods=['PUT'])
def confirm_one_patient_appointment(ap_id):
      result=service.confirm_patient_appointment(ap_id)
      return success_response(result, "Appointment Confirmed Successfully", 200)

#Cancel doctor appointment 
@doctor_bp.route("/api/doctor/cancelappointment/<int:ap_id>",methods=['PUT'])
def cancel_one_patient_appointment(ap_id):
      result=service.cancel_patient_appointment(ap_id)
      return success_response(result, "Appointment Cancelled Successfully", 200)

#Completed doctor appointment 
@doctor_bp.route("/api/doctor/completeappointment/<int:ap_id>",methods=['PUT'])
def complete_one_patient_appointment(ap_id):
      result=service.complete_patient_appointment(ap_id)
      return success_response(result, "Appointment Completed Successfully", 200)




########################################################
#------------------Add Prescription------------------#
########################################################
#add prescription 
@doctor_bp.route("/api/doctor/addprescription",methods=['POST'])
def add_prescription():
      data=request.get_json()
      print(data)
      res=service.create_prescription(data)
      return success_response(res, "Prescription Added Successfully", 200)



########################################################
#--------------------------Login Page------------------#
########################################################

@doctor_bp.route("/api/loginpage",methods=['POST'])
def check_login_data():
      data=request.get_json()
      user=service.check_login_details(data)
      role=user['l_role']
      session.clear()
      session['user_email'] = user['email']
      session['u_role'] = role

      if role == "patient":
            session['user_id'] = user['p_id']

            return jsonify({
                   "message": "Login successful",
                   "data": {
                  "l_role": "patient",
                  "p_id": user['p_id']
            }}), 200

      elif role == "doctor":
            session['user_id'] = user['d_id']

            return jsonify({
            "message": "Login successful",
            "data": {
                "l_role": "doctor",
                "d_id": user['d_id']
            }
        }), 200
           
      else:
            return jsonify({"message": "Invalid credentials"}), 401


########################################################
#----------------------Admin Use------------------#
########################################################


@doctor_bp.route("/api/doctors/doctor_availability")
def list_all_doctor_availablity():
      doc_avail_list=service.list_alldoctors_availablity()
      for doc in doc_avail_list:
        if doc.get("d_start_time"):
            doc["d_start_time"] = str(doc["d_start_time"])[:-3]

        if doc.get("d_end_time"):
            doc["d_end_time"] = str(doc["d_end_time"])[:-3]

      return jsonify(doc_avail_list)

#doctor appointment list
@doctor_bp.route("/api/doctors/viewappointment",methods=['GET'])
def view_appointment():
      data=service.dr_appointment_list()
      return jsonify(data)







@doctor_bp.route("/doctors/doctorappointment")
def test():
      return render_template("test.html")

@doctor_bp.route("/api/check-session")
def check_session():

    return jsonify(dict(session))