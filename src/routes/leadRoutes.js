import { Router } from "express";
import {
  assignLead,
  createLead,
  deleteLead,
  getLeadById,
  getLeadStats,
  getLeads,
  updateLead,
  updateLeadStatus
} from "../controllers/leadController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);

router.get("/stats", getLeadStats);
router.get("/", getLeads);
router.post("/", createLead);
router.get("/:id", getLeadById);
router.put("/:id", updateLead);
router.patch("/:id/status", updateLeadStatus);
router.patch("/:id/assign", assignLead);
router.delete("/:id", deleteLead);

export default router;