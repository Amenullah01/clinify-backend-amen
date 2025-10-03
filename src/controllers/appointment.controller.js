import { Appointment, Patient, Doctor } from "../models/index.js";

// Create appointment
export const createAppointment = async (req, res) => {
  const { patientId, doctorId, date, status, notes } = req.body;
  try {
    const appointment = await Appointment.create({ patientId, doctorId, date, status, notes });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all appointments
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      include: [
        { model: Patient, as: "Patient" },
        { model: Doctor, as: "Doctor" }
      ]
    });
    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get appointment by ID
export const getAppointmentById = async (req, res) => {
  const { id } = req.params;
  try {
    const appointment = await Appointment.findByPk(id, {
      include: [
        { model: Patient, as: "Patient" },
        { model: Doctor, as: "Doctor" }
      ]
    });
    if (!appointment) return res.status(404).json({ error: "Appointment not found" });
    res.status(200).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
