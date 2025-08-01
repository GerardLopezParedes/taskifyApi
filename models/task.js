import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Task = sequelize.define('Task', {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: DataTypes.TEXT,
  status: {
    type: DataTypes.ENUM('pending', 'in_progress', 'done'),
    defaultValue: 'pending'
  }
});

export default Task;