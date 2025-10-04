import { Doctor, User} from "../models/index.js";
import sequelize from "../../config/db.js";

// Helper function to hash password (replace with actual hash logic if needed)
const hashPassword = (password) => {
  // TODO: replace with bcrypt or other hashing
  return password;
};

// CREATE doctor + user (transactional)
export const createDoctor = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { name, email, password, age, gender, phone, address, specialization, licenseNumber, officeNumber, salary } = req.body;

    const user = await User.create({
      name,
      email,
      password: hashPassword(password),
      role: "DOCTOR",
      age,
      gender,
      phone,
      address
    }, { transaction: t });

    const doctor = await Doctor.create({
      userId: user.id,
      specialization,
      licenseNumber,
      officeNumber,
      salary
    }, { transaction: t });

    await t.commit();
    const result = await Doctor.findByPk(doctor.id, { include: [{ model: User, as: "user" }] });
    res.status(201).json(result);
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};

// GET all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll({ include: [{ model: User, as: "user" }] });
    res.status(200).json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET doctor by ID
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id, { include: [{ model: User, as: "user" }] });
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    res.status(200).json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH doctor (partial update)
export const patchDoctor = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const doctor = await Doctor.findByPk(req.params.id, { include: [{ model: User, as: "user" }] });
    if (!doctor) {
      await t.rollback();
      return res.status(404).json({ error: "Doctor not found" });
    }

    await doctor.update(req.body, { transaction: t });

    if (doctor.user && (req.body.name || req.body.email || req.body.phone || req.body.age || req.body.gender || req.body.address || req.body.password)) {
      const updatedData = { ...req.body };
      if (updatedData.password) updatedData.password = hashPassword(updatedData.password);
      await doctor.user.update(updatedData, { transaction: t });
    }

    await t.commit();
    const updatedDoctor = await Doctor.findByPk(doctor.id, { include: [{ model: User, as: "user" }] });
    res.status(200).json(updatedDoctor);
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};

// PUT doctor (full update)
export const putDoctor = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const doctor = await Doctor.findByPk(req.params.id, { include: [{ model: User, as: "user" }] });
    if (!doctor) {
      await t.rollback();
      return res.status(404).json({ error: "Doctor not found" });
    }

    const { name, email, password, age, gender, phone, address, specialization, licenseNumber, officeNumber, salary } = req.body;

    // Update doctor fields
    await doctor.update({ specialization, licenseNumber, officeNumber, salary }, { transaction: t });

    // Update user fields
    const userData = { name, email, age, gender, phone, address };
    if (password) userData.password = hashPassword(password);
    await doctor.user.update(userData, { transaction: t });

    await t.commit();
    const updatedDoctor = await Doctor.findByPk(doctor.id, { include: [{ model: User, as: "user" }] });
    res.status(200).json(updatedDoctor);
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};

// DELETE doctor + linked user
export const deleteDoctor = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const doctor = await Doctor.findByPk(req.params.id, { include: [{ model: User, as: "user" }] });
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });

    // Delete both manually (safe, no infinite loop)
    if (doctor.user) await doctor.user.destroy({ transaction: t });
    await doctor.destroy({ transaction: t });

    await t.commit();
    res.status(200).json({ message: "Doctor and linked user deleted successfully" });
  } catch (err) {
    await t.rollback();
    res.status(500).json({ error: err.message });
  }
};
