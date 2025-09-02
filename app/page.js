'use client'

import AppointmentBooking from "@/components/appointment-booking";
import Contact from "@/components/contact";
import Doctors from "@/components/doctors";
import DonationPortal from "@/components/donation-portal";
import EmergencyLocator from "@/components/emergency-locator";
import Footer from "@/components/footer";
import HealthEducation from "@/components/health-education";
import HealthRiskAssessment from "@/components/health-risk-assesment";
import HealthScreening from "@/components/health-screening";
import HeroHeader from "@/components/hero-header";
import MedicalRecordsManager from "@/components/medical-record-manage";
import MedicationReminder from "@/components/medication-reminder";
import Navbar from "@/components/navbar";
import PatientFeedback from "@/components/patient-feedback";
import PatientPortal from "@/components/patient-portal";
import Patients from "@/components/patients";
import Speciality from "@/components/speciality";
import StaffDirectory from "@/components/staff-directory";
import WaitTimeDisplay from "@/components/wait-time-display";


export default function Home() {
  return (
   <div className="cointainer">
   <Navbar/>
   <HeroHeader/>
   <EmergencyLocator/>
   <Doctors/>
   <AppointmentBooking/>
   <WaitTimeDisplay/>
   <MedicationReminder/>
   <Speciality/>
   <StaffDirectory/>
   <PatientPortal/>
   <Patients/>
   <HealthRiskAssessment/>
   <MedicalRecordsManager/>
   <HealthEducation/>
   <HealthScreening/>
   <PatientFeedback/>
   <DonationPortal/>
   <Contact/>
   <Footer/>
   </div>
  );
}
