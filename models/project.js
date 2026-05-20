'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Project extends Model {
    
    static associate(models) {
     
    }
  }
  Project.init({
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    image: DataTypes.STRING,
    category: DataTypes.STRING,
    githubLink: DataTypes.STRING,
    demoLink: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Project',
  });
  return Project;
};