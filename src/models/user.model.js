import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("ADMIN", "DOCTOR", "PATIENT"), allowNull: false },
  age: { type: DataTypes.INTEGER },
  gender: { type: DataTypes.ENUM("MALE", "FEMALE", "OTHER") },
  phone: { type: DataTypes.STRING },
  address: { type: DataTypes.STRING }
}, { timestamps: true });

export default User;
