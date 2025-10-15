// src/models/index.js
import User from "./user.model.js";
import Patient from "./patient.model.js";
import Doctor from "./doctor.model.js";
import Appointment from "./appointment.model.js";
import HealthRecord from "./healthrecord.model.js";
import Blog from "./blog.model.js";
import Testimonial from "./testimonial.model.js";
import ContactUs from "./contactus.model.js";

// ----------------- Associations -----------------

// User ↔ Patient
User.hasOne(Patient, { foreignKey: "userId", as: "patient", onDelete: "CASCADE", hooks: true });
Patient.belongsTo(User, { foreignKey: "userId", as: "user" });

// User ↔ Doctor
User.hasOne(Doctor, { foreignKey: "userId", as: "doctor", onDelete: "CASCADE", hooks: true });
Doctor.belongsTo(User, { foreignKey: "userId", as: "user" });

// Patient ↔ Appointment
Patient.hasMany(Appointment, { foreignKey: "patientId", onDelete: "CASCADE", hooks: true });
Appointment.belongsTo(Patient, { foreignKey: "patientId", onDelete: "CASCADE", hooks: true });

// Doctor ↔ Appointment
Doctor.hasMany(Appointment, { foreignKey: "doctorId", onDelete: "CASCADE", hooks: true });
Appointment.belongsTo(Doctor, { foreignKey: "doctorId", onDelete: "CASCADE", hooks: true });

// Patient ↔ HealthRecord
Patient.hasMany(HealthRecord, { foreignKey: "patientId", onDelete: "CASCADE", hooks: true });
HealthRecord.belongsTo(Patient, { foreignKey: "patientId", onDelete: "CASCADE", hooks: true });

// Doctor ↔ HealthRecord
Doctor.hasMany(HealthRecord, { foreignKey: "doctorId", onDelete: "CASCADE", hooks: true });
HealthRecord.belongsTo(Doctor, { foreignKey: "doctorId", onDelete: "CASCADE", hooks: true });

// Appointment ↔ HealthRecord
Appointment.hasOne(HealthRecord, { foreignKey: "appointmentId", onDelete: "CASCADE", hooks: true });
HealthRecord.belongsTo(Appointment, { foreignKey: "appointmentId", onDelete: "CASCADE", hooks: true });

// ----------------- Export all models -----------------
export {
  User,
  Patient,
  Doctor,
  Appointment,
  HealthRecord,
  Blog,
  Testimonial,
  ContactUs
};
