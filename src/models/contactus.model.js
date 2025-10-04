import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const ContactUs = sequelize.define("ContactUs", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  subject: { type: DataTypes.STRING, allowNull: true },
  message: { type: DataTypes.TEXT, allowNull: false }
}, { timestamps: true });

export default ContactUs;
