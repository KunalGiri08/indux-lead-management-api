import mongoose from "mongoose";
import Lead from "../models/Lead.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const allowedStatuses = ["new", "contacted", "qualified", "converted", "lost"];

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const createLead = asyncHandler(async (req, res) => {
  const { name, email, phone, company, requirement, source, status, notes, assignedTo } = req.body;

  if (!name || !email || !requirement) {
    return res.status(400).json({
      success: false,
      message: "name, email and requirement are required"
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, message: "Invalid email address" });
  }

  if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid status" });
  }

  if (assignedTo && !mongoose.isValidObjectId(assignedTo)) {
    return res.status(400).json({ success: false, message: "Invalid assignedTo user ID" });
  }

  if (assignedTo) {
    const userExists = await User.exists({ _id: assignedTo });
    if (!userExists) {
      return res.status(404).json({ success: false, message: "Assigned user not found" });
    }
  }

  const lead = await Lead.create({
    name,
    email,
    phone,
    company,
    requirement,
    source,
    status,
    notes,
    assignedTo
  });

  const populated = await lead.populate("assignedTo", "name email");

  res.status(201).json({
    success: true,
    message: "Lead created successfully",
    data: populated
  });
});

export const getLeads = asyncHandler(async (req, res) => {
  const {
    status,
    source,
    search,
    assignedTo,
    page = 1,
    limit = 10
  } = req.query;

  const currentPage = Math.max(Number(page) || 1, 1);
  const perPage = Math.min(Math.max(Number(limit) || 10, 1), 100);

  const filter = {};

  if (status) {
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status filter" });
    }
    filter.status = status;
  }

  if (source) filter.source = source;
  if (assignedTo) {
    if (!mongoose.isValidObjectId(assignedTo)) {
      return res.status(400).json({ success: false, message: "Invalid assignedTo ID" });
    }
    filter.assignedTo = assignedTo;
  }

  if (search) {
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [
      { name: regex },
      { email: regex },
      { company: regex },
      { requirement: regex }
    ];
  }

  const [leads, total] = await Promise.all([
    Lead.find(filter)
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * perPage)
      .limit(perPage),
    Lead.countDocuments(filter)
  ]);

  res.json({
    success: true,
    data: leads,
    pagination: {
      page: currentPage,
      limit: perPage,
      total,
      pages: Math.ceil(total / perPage)
    }
  });
});

export const getLeadById = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id).populate("assignedTo", "name email");

  if (!lead) {
    return res.status(404).json({ success: false, message: "Lead not found" });
  }

  res.json({ success: true, data: lead });
});

export const updateLead = asyncHandler(async (req, res) => {
  const updates = { ...req.body };

  if (updates.email && !isValidEmail(updates.email)) {
    return res.status(400).json({ success: false, message: "Invalid email address" });
  }

  if (updates.status && !allowedStatuses.includes(updates.status)) {
    return res.status(400).json({ success: false, message: "Invalid status" });
  }

  if (updates.assignedTo) {
    if (!mongoose.isValidObjectId(updates.assignedTo)) {
      return res.status(400).json({ success: false, message: "Invalid assignedTo user ID" });
    }
    const userExists = await User.exists({ _id: updates.assignedTo });
    if (!userExists) {
      return res.status(404).json({ success: false, message: "Assigned user not found" });
    }
  }

  const lead = await Lead.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  }).populate("assignedTo", "name email");

  if (!lead) {
    return res.status(404).json({ success: false, message: "Lead not found" });
  }

  res.json({
    success: true,
    message: "Lead updated successfully",
    data: lead
  });
});

export const updateLeadStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `status must be one of: ${allowedStatuses.join(", ")}`
    });
  }

  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  ).populate("assignedTo", "name email");

  if (!lead) {
    return res.status(404).json({ success: false, message: "Lead not found" });
  }

  res.json({
    success: true,
    message: "Lead status updated successfully",
    data: lead
  });
});

export const assignLead = asyncHandler(async (req, res) => {
  const { assignedTo } = req.body;

  if (!mongoose.isValidObjectId(assignedTo)) {
    return res.status(400).json({ success: false, message: "Valid assignedTo user ID is required" });
  }

  const user = await User.findById(assignedTo).select("name email");
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  const lead = await Lead.findByIdAndUpdate(
    req.params.id,
    { assignedTo },
    { new: true, runValidators: true }
  ).populate("assignedTo", "name email");

  if (!lead) {
    return res.status(404).json({ success: false, message: "Lead not found" });
  }

  res.json({
    success: true,
    message: "Lead assigned successfully",
    data: lead
  });
});

export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);

  if (!lead) {
    return res.status(404).json({ success: false, message: "Lead not found" });
  }

  res.json({ success: true, message: "Lead deleted successfully" });
});

export const getLeadStats = asyncHandler(async (req, res) => {
  const [total, byStatus, bySource] = await Promise.all([
    Lead.countDocuments(),
    Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]),
    Lead.aggregate([
      { $group: { _id: "$source", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ])
  ]);

  const statusStats = Object.fromEntries(allowedStatuses.map((status) => [status, 0]));
  byStatus.forEach((item) => {
    statusStats[item._id] = item.count;
  });

  const conversionRate = total
    ? Number(((statusStats.converted / total) * 100).toFixed(2))
    : 0;

  res.json({
    success: true,
    data: {
      totalLeads: total,
      byStatus: statusStats,
      bySource: bySource.map((item) => ({ source: item._id, count: item.count })),
      conversionRate
    }
  });
});