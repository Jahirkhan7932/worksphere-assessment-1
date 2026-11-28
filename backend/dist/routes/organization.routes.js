"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const organization_controller_1 = require("../controllers/organization.controller");
const router = (0, express_1.Router)();
router.get('/', organization_controller_1.OrganizationController.getAll);
router.post('/', organization_controller_1.OrganizationController.create);
exports.default = router;
