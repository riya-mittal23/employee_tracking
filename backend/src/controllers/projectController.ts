import { Request, Response } from 'express';
import Project from '../models/Project';
import { AuthRequest } from '../middleware/authMiddleware';

export const getProjects = async (req: AuthRequest, res: Response) => {
  try {
    const projects = await Project.find()
      .populate('assignedLeads', 'name email')
      .populate('assignedEmployees', 'name email');
    res.json({ success: true, projects });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const project = new Project({
      ...req.body,
      createdBy: req.user?.id,
    });
    await project.save();
    res.status(201).json({ success: true, project });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Add update/delete as needed
