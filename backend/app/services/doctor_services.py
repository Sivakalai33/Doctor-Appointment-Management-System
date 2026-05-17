from app.models.doctor_models import DoctorModel

class DoctorService:
    def __init__(self):
        self.model=DoctorModel()
    
    def create_doctors(self,doctor):
        return self.model.create_doctor(doctor)
    
    def list_all_doctors(self):
        return self.model.doctor_list()
    
    def get_one_doctor(self,d_id):
        return self.model.get_doctor(d_id)
    
    def delete_one_doctor(self,d_id):
        return self.model.remove_one_doctor(d_id)
    
    def update_doctor(self,d_id,data):
        return self.model.update_one_doctor(d_id,data)

    def get_one_doctor_by_email(self,d_email):
        return self.model.get_doctor_by_email(d_email)
    
    def list_all_doctor_card(self):
        return self.model.get_all_doctor_card()
    
    
    def search_doctor(self,data):
        return self.model.search_doctors(data)
    

        
    ################check login details#######################
    ####################### doctor login form ################

    def check_drlogin_details(self,data):
        return self.model.check_doclogin_details(data)

    ###############################################
    #-------------Patient Services-----------------#
    ###############################################
    def list_all_patients(self):
        return self.model.patient_list()
    
    def create_patients(self,patient):
        return self.model.create_patient(patient)
    
    def get_one_patient_by_email(self,p_email):
        return self.model.get_patient_by_email(p_email)
    
    def delete_one_patient(self,p_id):
        return self.model.remove_one_patient(p_id)
    
    def take_one_patient(self,p_id):
        return self.model.get_one_patient(p_id)
    
    def update_patient(self,d_id,data):
        return self.model.update_one_patient(d_id,data)
    
    ########################################################
    #--------------One Patient Appointment list-------------#
    ########################################################

    def take_one_patient_allappointment(self,p_id):
        return self.model.get_one_patient_appointment_list(p_id)

    
    ###############################################
    #------------Doctor Availabilty Services-------#
    ###############################################
    def create_doctor_available(self,doctor):
        return self.model.create_doctor_availablilty(doctor)
    
    def doctor_availablity_list(self,doc_id):
        return self.model.list_of_doctor_availablity(doc_id)
    
    def get_one_doctor_available(self,a_id):
        return self.model.get_doctor_availablity(a_id)
    
    def delete_one_doctor_available(self,a_id):
        return self.model.remove_one_doctor_availablity(a_id)
    
    def update_doctor_available(self,a_id,data):
        return self.model.update_one_doctor_availablity(a_id,data)
    

    ###############################################
    #-------------Appointment Booking-------------#
    ###############################################
    def add_appointment(self,data,p_id):
        return self.model.create_appointment(data,p_id)
    
    def one_dr_appointment_list(self,doc_id):
        return self.model.one_doc_appointment_list(doc_id)

    ##############view appointment page############

    def confirm_patient_appointment(self,ap_id):
        return self.model.confirm_one_patient_appointment(ap_id)
    
    def cancel_patient_appointment(self,ap_id):
        return self.model.cancel_one_patient_appointment(ap_id)
    
    def complete_patient_appointment(self,ap_id):
        return self.model.complete_one_patient_appointment(ap_id)
    
   
    
    ######################prescription table##################
    def create_prescription(self,prescription):
        return self.model.add_prescription(prescription)
    


    #############################################################
    ################check login details#######################
    ####################### login form ###########################

    def check_login_details(self,data):
        return self.model.check_login_details(data)




    #############################################################
    ################Admin Usage#######################
    ####################### doctor details###########################

    def list_alldoctors_availablity(self):
        return self.model.list_alldoctors_availablity()
    
    def dr_appointment_list(self):
        return self.model.doc_appointment_list()