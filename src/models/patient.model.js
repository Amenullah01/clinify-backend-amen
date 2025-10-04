import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const Patient = sequelize.define("Patient", {
  userId: { type: DataTypes.INTEGER, allowNull: false },
  medicalHistory: { type: DataTypes.TEXT }, // Patient-specific
  allergies: { type: DataTypes.STRING } // Patient-specific
}, { timestamps: true });

export default Patient;
