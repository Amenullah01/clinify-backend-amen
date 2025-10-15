import { User, Patient, Doctor } from "../models/index.js";
import sequelize from "../../config/db.js";
import bcrypt from "bcrypt";

// GET all users with their specific data
export const getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      include: [
        { model: Patient, as: "patient" },
        { model: Doctor, as: "doctor" }
      ]
    });
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET user by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [
        { model: Patient, as: "patient" },
        { model: Doctor, as: "doctor" }
      ]
    });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE user + linked type (patient or doctor)
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role, age, gender, phone, address, medicalHistory, allergies, specialization, salary } = req.body;

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword, 
      role, 
      age, 
      gender, 
      phone, 
      address 
    });

    let extraData = null;
    if (role === "PATIENT") {
      extraData = await Patient.create({ userId: user.id, medicalHistory, allergies });
    } else if (role === "DOCTOR") {
      extraData = await Doctor.create({ userId: user.id, specialization, salary });
    }

    res.status(201).json({ user, extraData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH (partial update)
export const patchUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [{ model: Patient, as: "patient" }, { model: Doctor, as: "doctor" }]
    });
    if (!user) return res.status(404).json({ error: "User not found" });

    // Hash password if being updated
    if (req.body.password) {
      req.body.password = await bcrypt.hash(req.body.password, 10);
    }

    await user.update(req.body);

    if (user.role === "PATIENT" && user.patient) await user.patient.update(req.body);
    if (user.role === "DOCTOR" && user.doctor) await user.doctor.update(req.body);

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT (full update)
export const putUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      include: [{ model: Patient, as: "patient" }, { model: Doctor, as: "doctor" }]
    });
    if (!user) return res.status(404).json({ error: "User not found" });

    const { name, email, password, role, age, gender, phone, address, medicalHistory, allergies, specialization, salary } = req.body;

    const hashedPassword = password ? await bcrypt.hash(password, 10) : user.password;

    await user.update({ name, email, password: hashedPassword, role, age, gender, phone, address });

    if (role === "PATIENT" && user.patient) {
      await user.patient.update({ medicalHistory, allergies });
    } else if (role === "DOCTOR" && user.doctor) {
      await user.doctor.update({ specialization, salary });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE user + linked record (doctor or patient)
export const deleteUser = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const user = await User.findByPk(req.params.id, {
      include: [
        { model: Doctor, as: "doctor" },
        { model: Patient, as: "patient" }
      ]
    });
    if (!user) return res.status(404).json({ error: "User not found" });

    // Delete linked record based on role
    if (user.role === "DOCTOR" && user.doctor) {
      await user.doctor.destroy({ transaction: t });
    } else if (user.role === "PATIENT" && user.patient) {
      await user.patient.destroy({ transaction: t });
    }

    // Delete the user itself
    await user.destroy({ transaction: t });

    await t.commit();
    res.status(200).json({ message: "User and linked record deleted successfully" });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};
