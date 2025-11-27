import { connect } from "http2";
import sequelize from "../config/db.js";
import { DataTypes } from "sequelize";

const Profile = sequelize.define("Profile", {
    name: DataTypes.STRING,
    url: DataTypes.STRING,
    about: DataTypes.TEXT,
    bio: DataTypes.STRING,
    location: DataTypes.STRING,
    follower_count: DataTypes.INTEGER,
    connection_count: DataTypes.INTEGER,
    headline: DataTypes.STRING
})

export default Profile;