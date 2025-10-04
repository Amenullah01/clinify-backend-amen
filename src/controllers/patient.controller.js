import { Patient, User } from "../models/index.js";
import sequelize from "../../config/db.js";

// Helper function to hash password (replace with actual hash logic if needed)
const hashPassword = (password) => {
  // TODO: replace with bcrypt or other hashing method
  return password;
};

// 🟢 CREATE patient + linked user (transactional)
export const createPatient = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { name, email, password, age, gender, phone, address, medicalHistory, allergies } = req.body;

    // 1️⃣ Create user first
    const user = await User.create(
      {
        name,
        email,
        password: hashPassword(password),
        role: "PATIENT",
        age,
        gender,
        phone,
        address,
      },
      { transaction: t }
    );

    // 2️⃣ Create patient linked to that user
    const patient = await Patient.create(
      {
        userId: user.id,
        medicalHistory,
        allergies,
      },
      { transaction: t }
    );

    await t.commit();

    const result = await Patient.findByPk(patient.id, {
      include: [{ model: User, as: "user" }],
    });
    res.status(201).json(result);
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};

// 🔵 GET all patients
export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({
      include: [{ model: User, as: "user" }],
    });
    res.status(200).json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟣 GET patient by ID
export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findByPk(req.params.id, {
      include: [{ model: User, as: "user" }],
    });
    if (!patient) return res.status(404).json({ error: "Patient not found" });
    res.status(200).json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🟡 PATCH patient (partial update)
export const patchPatient = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const patient = await Patient.findByPk(req.params.id, {
      include: [{ model: User, as: "user" }],
    });
    if (!patient) {
      await t.rollback();
      return res.status(404).json({ error: "Patient not found" });
    }

    // Update only provided patient fields
    await patient.update(req.body, { transaction: t });

    // If user-related data provided → update linked user too
    if (
      patient.user &&
      (req.body.name ||
        req.body.email ||
        req.body.password ||
        req.body.phone ||
        req.body.age ||
        req.body.gender ||
        req.body.address)
    ) {
      const updatedData = { ...req.body };
      if (updatedData.password) updatedData.password = hashPassword(updatedData.password);
      await patient.user.update(updatedData, { transaction: t });
    }

    await t.commit();

    const updatedPatient = await Patient.findByPk(patient.id, {
      include: [{ model: User, as: "user" }],
    });
    res.status(200).json(updatedPatient);
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};

// 🟠 PUT patient (full update)
export const putPatient = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const patient = await Patient.findByPk(req.params.id, {
      include: [{ model: User, as: "user" }],
    });
    if (!patient) {
      await t.rollback();
      return res.status(404).json({ error: "Patient not found" });
    }

    const { name, email, password, age, gender, phone, address, medicalHistory, allergies } = req.body;

    // Update patient fields
    await patient.update({ medicalHistory, allergies }, { transaction: t });

    // Update linked user fields
    const userData = { name, email, age, gender, phone, address };
    if (password) userData.password = hashPassword(password);
    await patient.user.update(userData, { transaction: t });

    await t.commit();

    const updatedPatient = await Patient.findByPk(patient.id, {
      include: [{ model: User, as: "user" }],
    });
    res.status(200).json(updatedPatient);
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};

// 🔴 DELETE patient + linked user (safe bidirectional style)
export const deletePatient = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const patient = await Patient.findByPk(req.params.id, {
      include: [{ model: User, as: "user" }],
    });
    if (!patient) {
      await t.rollback();
      return res.status(404).json({ error: "Patient not found" });
    }

    // Delete both manually (safe, no infinite loop)
    if (patient.user) await patient.user.destroy({ transaction: t });
    await patient.destroy({ transaction: t });

    await t.commit();
    res.status(200).json({ message: "Patient and linked user deleted successfully" });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};
