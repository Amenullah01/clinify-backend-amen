import { Doctor, User } from "../models/index.js";

// Create a doctor
export const createDoctor = async (req, res) => {
  const { userId, specialization, phone } = req.body;
  try {
    const doctor = await Doctor.create({ userId, specialization, phone });
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll({ include: [{ model: User, as: "user" }] });
    res.status(200).json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get doctor by ID
export const getDoctorById = async (req, res) => {
  const { id } = req.params;
  try {
    const doctor = await Doctor.findByPk(id, { include: [{ model: User, as: "user" }] });
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    res.status(200).json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
