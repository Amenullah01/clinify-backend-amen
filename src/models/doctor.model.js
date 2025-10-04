import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./user.model.js";

const Doctor = sequelize.define("Doctor", {
  specialization: { type: DataTypes.STRING },
  licenseNumber: { type: DataTypes.STRING },
  officeNumber: { type: DataTypes.STRING },
  salary: { type: DataTypes.FLOAT }
}, { timestamps: true });

export default Doctor;
