import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const Blog = sequelize.define("Blog", {
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  author: { type: DataTypes.STRING, allowNull: true },
  image: { type: DataTypes.STRING } // optional blog image
}, { timestamps: true });

export default Blog;
