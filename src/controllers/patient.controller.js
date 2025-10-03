import { Patient, User } from "../models/index.js";

// Create a new patient (linked to existing user)
export const createPatient = async (req, res) => {
  const { userId, age, gender, phone, address } = req.body;
  try {
    const patient = await Patient.create({ userId, age, gender, phone, address });
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all patients
export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({ include: [{ model: User, as: "user" }] });
    res.status(200).json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get patient by ID
export const getPatientById = async (req, res) => {
  const { id } = req.params;
  try {
    const patient = await Patient.findByPk(id, { include: [{ model: User, as: "user" }] });
    if (!patient) return res.status(404).json({ error: "Patient not found" });
    res.status(200).json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
