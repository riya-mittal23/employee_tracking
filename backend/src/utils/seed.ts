import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User, { UserRole } from '../models/User';
import Project, { ProjectStatus } from '../models/Project';
import Task, { TaskPriority, TaskStatus } from '../models/Task';

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/employee_tracking');
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash('password123', salt);

    // Create Admin
    const admin = new User({
      name: 'System Admin',
      email: 'admin@tracker.com',
      passwordHash,
      role: UserRole.ADMIN,
    });
    await admin.save();

    // Create Team Leads
    const lead1 = new User({
      name: 'John Lead',
      email: 'lead1@tracker.com',
      passwordHash,
      role: UserRole.LEAD,
    });
    const lead2 = new User({
      name: 'Jane Lead',
      email: 'lead2@tracker.com',
      passwordHash,
      role: UserRole.LEAD,
    });
    await lead1.save();
    await lead2.save();

    // Create Employees
    const employees = [];
    for (let i = 1; i <= 5; i++) {
      const emp = new User({
        name: `Employee ${i}`,
        email: `emp${i}@tracker.com`,
        passwordHash,
        role: UserRole.EMPLOYEE,
        teamLeadId: i <= 3 ? lead1._id : lead2._id,
      });
      await emp.save();
      employees.push(emp);
    }

    // Create Projects
    const project1 = new Project({
      name: 'Website Redesign',
      description: 'Revamp the corporate website with modern aesthetics.',
      colorTag: '#3b82f6',
      assignedLeads: [lead1._id],
      assignedEmployees: [employees[0]._id, employees[1]._id],
      createdBy: admin._id,
    });
    await project1.save();

    // Create Tasks
    const task1 = new Task({
      projectId: project1._id,
      title: 'Design Mockups',
      description: 'Create high-fidelity mockups for the homepage.',
      priority: TaskPriority.HIGH,
      status: TaskStatus.IN_PROGRESS,
      assignedTo: employees[0]._id,
      assignedBy: lead1._id,
    });
    await task1.save();

    console.log('Seeding completed successfully!');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
