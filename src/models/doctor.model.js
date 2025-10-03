import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Doctor = sequelize.define("Doctor", {
  specialization: { type: DataTypes.STRING },
  phone: { type: DataTypes.STRING }
}, { timestamps: true });

export default Doctor;
