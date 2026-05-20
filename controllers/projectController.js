const { Project } = require('../models');

const projectController = {
  
  getAllProjects: async (req, res) => {
    try {
      const projects = await Project.findAll();
      res.status(200).json({
        status: 'Success',
        message: 'Data project berhasil diambil',
        data: projects
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
};

module.exports = projectController;
