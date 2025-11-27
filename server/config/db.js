import { Sequelize } from "sequelize";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(process.env.DB, process.env.USER, process.env.PASS, {
    host: process.env.HOST,
    port: process.env.PORT,
    dialect: "mysql",

    dialectOptions: {
        ssl: {
            ca: process.env.AIVEN_CA,
            rejectUnauthorized: true
        }
    }
})

export default sequelize;