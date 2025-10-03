import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Patient = sequelize.define("Patient", {
  age: { type: DataTypes.INTEGER },
  gender: { type: DataTypes.ENUM("MALE","FEMALE","OTHER") },
  phone: { type: DataTypes.STRING },
  address: { type: DataTypes.STRING }
}, { timestamps: true });

export default Patient;
