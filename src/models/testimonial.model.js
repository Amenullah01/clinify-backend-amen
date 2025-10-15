import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const Testimonial = sequelize.define("Testimonial", {
  name: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, allowNull: true },
  feedback: { type: DataTypes.TEXT, allowNull: false },
  image: { type: DataTypes.STRING } // optional profile image
}, { timestamps: true });

export default Testimonial;
