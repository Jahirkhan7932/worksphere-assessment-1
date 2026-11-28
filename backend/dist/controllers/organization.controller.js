"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationController = void 0;
const organizations = [];
exports.OrganizationController = {
    // GET /api/v1/organizations
    getAll: (req, res) => {
        res.status(200).json({
            status: 'success',
            data: organizations
        });
    },
    // POST /api/v1/organizations
    create: (req, res) => {
        const { name } = req.body;
        // Validate input
        if (!name || typeof name !== 'string') {
            return res.status(400).json({
                status: 'error',
                message: 'Organization name is required and must be a string.'
            });
        }
        const newOrg = {
            id: Date.now().toString(),
            name: name,
            createdAt: new Date().toISOString()
        };
        organizations.push(newOrg);
        res.status(201).json({
            status: 'success',
            data: newOrg
        });
    }
};
