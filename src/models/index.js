import User from "./user.model.js";
import Patient from "./patient.model.js";
import Doctor from "./doctor.model.js";
import Appointment from "./appointment.model.js";
import HealthRecord from "./healthrecord.model.js";

// Patient ↔ Appointment
Patient.hasMany(Appointment, { foreignKey: "patientId" });
Appointment.belongsTo(Patient, { foreignKey: "patientId" });

// Doctor ↔ Appointment
Doctor.hasMany(Appointment, { foreignKey: "doctorId" });
Appointment.belongsTo(Doctor, { foreignKey: "doctorId" });

// Patient ↔ HealthRecord
Patient.hasMany(HealthRecord, { foreignKey: "patientId" });
HealthRecord.belongsTo(Patient, { foreignKey: "patientId" });

// Doctor ↔ HealthRecord
Doctor.hasMany(HealthRecord, { foreignKey: "doctorId" });
HealthRecord.belongsTo(Doctor, { foreignKey: "doctorId" });

// Appointment ↔ HealthRecord (optional)
Appointment.hasOne(HealthRecord, { foreignKey: "appointmentId" });
HealthRecord.belongsTo(Appointment, { foreignKey: "appointmentId" });

export { User, Patient, Doctor, Appointment, HealthRecord };
