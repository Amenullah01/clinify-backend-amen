import { HealthRecord, Patient, Doctor, Appointment } from "../models/index.js";

// Create health record
export const createHealthRecord = async (req, res) => {
  const { patientId, doctorId, appointmentId, diagnosis, prescriptions } = req.body;
  try {
    const record = await HealthRecord.create({ patientId, doctorId, appointmentId, diagnosis, prescriptions });
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all health records
export const getHealthRecords = async (req, res) => {
  try {
    const records = await HealthRecord.findAll({
      include: [
        { model: Patient, as: "Patient" },
        { model: Doctor, as: "Doctor" },
        { model: Appointment, as: "Appointment" }
      ]
    });
    res.status(200).json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get health record by ID
export const getHealthRecordById = async (req, res) => {
  const { id } = req.params;
  try {
    const record = await HealthRecord.findByPk(id, {
      include: [
        { model: Patient, as: "Patient" },
        { model: Doctor, as: "Doctor" },
        { model: Appointment, as: "Appointment" }
      ]
    });
    if (!record) return res.status(404).json({ error: "Health record not found" });
    res.status(200).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
