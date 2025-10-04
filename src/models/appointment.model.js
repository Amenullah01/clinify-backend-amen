import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const Appointment = sequelize.define("Appointment", {
  date: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.ENUM("PENDING","CONFIRMED","COMPLETED","CANCELLED"), defaultValue: "PENDING" },
  notes: { type: DataTypes.TEXT }
}, { timestamps: true });

export default Appointment;
