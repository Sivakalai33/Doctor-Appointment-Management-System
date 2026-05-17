from app.database import Database

class DoctorModel:
   def __init__(self):
      self.db=Database()

   def create_doctor(self,doctor):
      conn=self.db.get_connection()
      cursor=conn.cursor()

      try:
         cursor.execute("INSERT INTO user_auth (email, passwd, l_role) VALUES (%s, %s, %s)",
                         (doctor['u_email'],doctor['u_passwd'],doctor['l_role']))

         user_id = cursor.lastrowid

         cursor.execute("INSERT INTO doctors(user_id,d_name,d_gender,d_phone,d_field,d_qual,d_exp) Values(%s,%s,%s,%s,%s,%s,%s)",
                       (user_id,doctor['u_name'],doctor['u_gender'],doctor['u_phone'],doctor['d_field'],doctor['d_qual'],doctor['d_exp']))
         conn.commit()
         return user_id
         
      except Exception as e:
         conn.rollback()
         print("ERROR:", str(e))   # ADD THIS
         raise e

      finally:
        conn.close()
       









      cursor.execute("INSERT INTO doctors(d_name,d_gender,d_phone,d_field,d_qual,d_exp,d_email,d_passwd) Values(%s,%s,%s,%s,%s,%s,%s,%s)",
                       (doctor['d_name'],doctor['d_gender'],doctor['d_phone'],doctor['d_field'],doctor['d_qual'],doctor['d_exp'],doctor['d_email'],doctor['d_passwd']))
      conn.commit()
      conn.close()

   def doctor_list(self):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM doctors")
      doctors=cursor.fetchall()
      conn.close()
      return doctors

   def get_doctor(self,d_id):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM doctors WHERE d_id=%s",(d_id,))
      doctor=cursor.fetchone()
      conn.close()
      return doctor
   
   def remove_one_doctor(self,d_id):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("DELETE FROM doctors WHERE d_id=%s",(d_id,))
      conn.commit()
      rows=cursor.rowcount 
      cursor.close()
      conn.close()
      return rows
      
   def update_one_doctor(self,d_id,doctor):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("UPDATE doctors SET d_name=%s, d_gender=%s, d_phone=%s, d_email=%s, d_field=%s, d_qual=%s, d_exp=%s WHERE d_id=%s",
                       (doctor['d_name'], doctor['d_gender'], doctor['d_phone'], doctor['d_email'], doctor['d_field'], doctor['d_qual'], doctor['d_exp'], d_id))
      conn.commit()
      rows=cursor.rowcount 
      cursor.close()
      conn.close()
      return rows

   def get_doctor_by_email(self,d_email): 
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM doctors WHERE d_email=%s",(d_email,))
      doctor=cursor.fetchone()
      conn.close()
      return doctor
   
   def get_all_doctor_card(self):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      query="""SELECT d.d_id,d.d_name,d.d_gender,d.d_field,d.d_qual,d.d_exp,
            da.d_avail_days,da.d_consult_fee,da.d_start_time,da.d_end_time FROM doctors d 
            JOIN doc_available da on d.d_id = da.d_id WHERE da.d_status = 'Available';"""
      cursor.execute(query)
      doctors=cursor.fetchall()

      result={}
      #timedelta issue
      for row in doctors:
         if row.get("d_start_time"):
            row["d_start_time"] = str(row["d_start_time"])[:-3]
         if row.get("d_end_time"):
            row["d_end_time"] = str(row["d_end_time"])[:-3]
      
         d_id = row["d_id"]
         day = row["d_avail_days"]

         # KEY CHANGE → group by doctor + day
         key = f"{d_id}_{day}"

         if key not in result:
            result[key] = {
                "d_id": d_id,
                "d_name": row["d_name"],
                "d_gender": row["d_gender"],
                "d_field": row["d_field"],
                "d_qual": row["d_qual"],
                "d_exp": row["d_exp"],
                "d_consult_fee": row["d_consult_fee"],
                "d_avail_days": day,
                "slots": []
            }
         # add slot
         result[key]["slots"].append({
            "start_time": row["d_start_time"],
            "end_time": row["d_end_time"]
         })
      
      conn.close()
      #print(list(result.values()))
      return list(result.values())


   #search doctor by name or field
   def search_doctors(self,data):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      searchfield=data['searchfield']
      searchname=data['searchname']
      query="""SELECT d.d_id,d.d_name,d.d_gender,d.d_field,d.d_qual,d.d_exp,
            da.d_avail_days,da.d_consult_fee,da.d_start_time,da.d_end_time FROM doctors d 
            JOIN doc_available da on d.d_id = da.d_id 
            WHERE (%s = '' OR d.d_name LIKE %s)
            AND (%s = '' OR d.d_field LIKE %s)
            AND da.d_status = %s;
            """
      
      cursor.execute(query, (
            searchname, "%" + searchname + "%",
            searchfield, "%" + searchfield + "%",'Available'));
      doctors=cursor.fetchall()
      
      result={}
      #timedelta issue
      for row in doctors:
         if row.get("d_start_time"):
            row["d_start_time"] = str(row["d_start_time"])[:-3]
         if row.get("d_end_time"):
            row["d_end_time"] = str(row["d_end_time"])[:-3]
      
         d_id = row["d_id"]
         day = row["d_avail_days"]

         # KEY CHANGE → group by doctor + day
         key = f"{d_id}_{day}"

         if key not in result:
            result[key] = {
                "d_id": d_id,
                "d_name": row["d_name"],
                "d_gender": row["d_gender"],
                "d_field": row["d_field"],
                "d_qual": row["d_qual"],
                "d_exp": row["d_exp"],
                "d_consult_fee": row["d_consult_fee"],
                "d_avail_days": day,
                "slots": []
            }
         # add slot
         result[key]["slots"].append({
            "start_time": row["d_start_time"],
            "end_time": row["d_end_time"]
         })
      
      conn.close()
      print(list(result.values()))
      return list(result.values())
      

    #######################################################
   #------------------doctor Login Form-------------------#
   #######################################################
   def check_doclogin_details(self,data):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT d_id,d_email,d_passwd,role FROM doctors WHERE d_email=%s AND d_passwd=%s AND role=%s",
                        (data['d_email'],data['d_passwd'],data['role']))
      result=cursor.fetchone()
   
      print(result)
      conn.close()
      return result
   

   ###############################################
   #-------------Patient Models-------------------#      
   ###############################################

   #list of patients
   def patient_list(self):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM patients")
      patients=cursor.fetchall()
      conn.close()
      return patients

   #Add patient
   def create_patient(self,patient):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      try:
         cursor.execute("INSERT INTO user_auth (email, passwd, l_role) VALUES (%s, %s, %s)",
                         (patient['u_email'],patient['u_passwd'],'patient'))

         user_id = cursor.lastrowid

         cursor.execute("INSERT INTO patients(user_id,p_name,p_gender,p_phone,p_dob) Values(%s,%s,%s,%s,%s)",
                       (user_id,patient['u_name'],patient['u_gender'],patient['u_phone'],patient['u_dob']))
         conn.commit()
         
      
      except Exception as e:
         conn.rollback()
         print("ERROR:", str(e))   # ADD THIS
         raise e

      finally:
        conn.close()
       
    
    
   #fetch one patient by email
   def get_patient_by_email(self,p_email):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM patients WHERE p_email=%s",(p_email,))
      patient=cursor.fetchone()
      conn.close()
      return patient
   
   #delete one patient
   def remove_one_patient(self,p_id):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("DELETE FROM patients WHERE p_id=%s",(p_id,))
      conn.commit()
      rows=cursor.rowcount 
      cursor.close()
      conn.close()
      return rows

   #get one patient by id
   def get_one_patient(self,p_id):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM patients WHERE p_id=%s",(p_id,))
      patient=cursor.fetchone()
      conn.close()
      return patient
   
   #update patient 
   def update_one_patient(self,p_id,patient):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("UPDATE patients SET p_name=%s, p_gender=%s, p_phone=%s, p_dob=%s  WHERE p_id=%s",
                       (patient['p_name'], patient['p_gender'], patient['p_phone'], patient['p_dob'],p_id))
      conn.commit()
      rows=cursor.rowcount 
      cursor.close()
      conn.close()
      return rows
   

   ########################################################
   #--------------One Patient Appointment list-------------#
   ########################################################

   #get one patient by id
   def get_one_patient_appointment_list(self,p_id):
      print(p_id)
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)

      query="""
         SELECT dr.d_name,ap.symptoms,ap.ap_date,ap.ap_time,ap.status,pr.pres_id,pr.diag,pr.medicines,pr.advice
         FROM appointment ap 
         JOIN prescription pr 
         JOIN doctors dr ON ap.ap_id = pr.ap_id AND ap.d_id = dr.d_id ;
      """
      cursor.execute(query,)
      app_list=cursor.fetchall()
      conn.close()
      print(app_list)
      return app_list


   ############################
   #add doctor availablity ---#
   ############################
   def create_doctor_availablilty(self,data):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("INSERT INTO doc_available(d_id,d_avail_days,d_start_time,d_end_time,d_consult_fee,d_status) VALUES(%s,%s,%s,%s,%s,%s)",
                        (data['d_id'],data['d_avail_days'],data['d_start_time'],data['d_end_time'],data['d_consult_fee'],data['d_status']))
      
      conn.commit()
      conn.close()

   def list_of_doctor_availablity(self,doc_id):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)

      cursor.execute("SELECT a_id,d_avail_days,d_start_time,d_end_time,d_consult_fee,d_status FROM doc_available where d_id=%s  ",(doc_id,))
      doc_avail_list=cursor.fetchall()

      cursor.close()
      conn.close()
      return doc_avail_list
   
   def get_doctor_availablity(self,a_id):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM doc_available WHERE a_id=%s",(a_id,))
      doctor=cursor.fetchone()
      conn.close()
      return doctor
   
   
   def remove_one_doctor_availablity(self,a_id):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("DELETE FROM doc_available WHERE a_id=%s",(a_id,))
      conn.commit()
      rows=cursor.rowcount 
      cursor.close()
      conn.close()
      return rows
      
   def update_one_doctor_availablity(self,a_id,doctor):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("UPDATE doc_available SET d_id=%s,d_avail_days=%s, d_start_time=%s, d_end_time=%s, d_consult_fee=%s, d_status=%s WHERE a_id=%s",
                       (doctor['d_id'],doctor['d_avail_days'], doctor['d_start_time'], doctor['d_end_time'], doctor['d_consult_fee'], doctor['d_status'], a_id))
      
      conn.commit()
      rows=cursor.rowcount 
      cursor.close()
      conn.close()
      return rows


    ######################################################
   #------------------Book Appointment-------------------#
   #######################################################
   def create_appointment(self,appointment,p_id):
      conn=self.db.get_connection()
      cursor=conn.cursor()

      cursor.execute("INSERT INTO appointment(d_id,p_id,symptoms,ap_date,ap_time) Values(%s,%s,%s,%s,%s)",
                       (appointment['d_id'],p_id,appointment['symptoms'],appointment['ap_date'],appointment['ap_time']))
      conn.commit()
      rows=cursor.rowcount
      cursor.close()
      conn.close() 
      return rows


   
   def one_doc_appointment_list(self,doc_id):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)

      query="""
               SELECT ap.ap_id,ap.d_id,dr.d_name,p.p_id,p.p_name,p.p_phone,ap.symptoms,ap.ap_date,ap.ap_time,ap.status from appointment ap
               JOIN patients p ON p.p_id = ap.p_id
               JOIN doctors dr ON dr.d_id = ap.d_id
               WHERE ap.d_id = %s """
      cursor.execute(query,(doc_id,))
      data=cursor.fetchall()
      conn.close()
      return data
   

   def confirm_one_patient_appointment(self,ap_id):
      
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("UPDATE appointment SET status = %s  Where ap_id = %s AND status = 'Booked'",("Confirmed",ap_id))
      conn.commit()
      conn.close()
      return {"app_id": ap_id, "status": "Confirmed"}
      

   def cancel_one_patient_appointment(self,ap_id):  
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("UPDATE appointment SET status = %s  Where ap_id = %s AND status = 'Booked'",("Cancelled",ap_id))
      conn.commit()
      conn.close()
    
   def complete_one_patient_appointment(self,ap_id):
      conn=self.db.get_connection()
      cursor=conn.cursor()
      cursor.execute("UPDATE appointment SET status = %s  Where ap_id = %s AND status = 'Prescription Added'",("Completed",ap_id))
      conn.commit()
      conn.close()
    
   

   #######################################################
   #------------------ADD PRESCRIPTION-------------------#
   #######################################################
   def add_prescription(self,prescription):
      conn=self.db.get_connection()
      cursor=conn.cursor()

      cursor.execute("INSERT INTO prescription(ap_id,p_id,d_id,diag,medicines,advice) VALUES(%s,%s,%s,%s,%s,%s)",
                     (prescription['ap_id'],prescription['p_id'],prescription['d_id'],prescription['diag'],prescription['medicines'],prescription['advice']))
      
      cursor.execute("UPDATE appointment SET Status = %s  Where ap_id = %s AND Status = 'Confirmed'",("Prescription Added",prescription['ap_id']))
      conn.commit()
      rows=cursor.rowcount
      cursor.close()
      conn.close()
      return rows


   #######################################################
   #------------------Login Form-------------------#
   #######################################################
   def check_login_details(self,data):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      print("logindata:",data)
      """
      cursor.execute("SELECT p_id,p_email,p_passwd,role FROM patients WHERE p_email=%s AND p_passwd=%s AND role=%s",
                        (data['p_email'],data['p_passwd'],data['l_role']))
      result=cursor.fetchone()
      print("result:",result)
      conn.close()
      return result"""
      s_role=data['l_role']

      if s_role == "patient":
         query="""
            SELECT ua.user_id,ua.email,passwd,ua.l_role,p.p_id
            FROM user_auth ua 
            JOIN patients p ON ua.user_id=p.user_id
            WHERE email=%s AND passwd=%s AND l_role=%s
         """
      elif s_role == "doctor":
         query="""
            SELECT ua.user_id,ua.email,passwd,ua.l_role,d.d_id
            FROM user_auth ua 
            JOIN doctors d ON ua.user_id=d.user_id
            WHERE email=%s AND passwd=%s AND l_role=%s
         """
      cursor.execute(query,(data['email'],data['passwd'],s_role))
      
      result=cursor.fetchone()
      print("result-------------------:",result)
      conn.close()
      return result
   


   #############################################################
   ################Admin Usage##################################
   ####################### doctor details#######################

   def list_alldoctors_availablity(self):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)
      cursor.execute("SELECT * FROM doc_available")
      doc_avail_list=cursor.fetchall()

      conn.close()
      return doc_avail_list


   def doc_appointment_list(self):
      conn=self.db.get_connection()
      cursor=conn.cursor(dictionary=True)

      cursor.execute("SELECT * FROM appointment")
      data=cursor.fetchall()
      conn.close()
      return data
