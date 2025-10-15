import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const HealthRecord = sequelize.define("HealthRecord", {
  diagnosis: { type: DataTypes.TEXT },
  prescriptions: { type: DataTypes.TEXT }
}, { timestamps: true });

export default HealthRecord;
