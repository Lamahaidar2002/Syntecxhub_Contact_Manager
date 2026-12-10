const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

// CREATE CONTACT
router.post("/", async (req, res) => {
    try {
        const { name, phone, email } = req.body || {};

        if (
            typeof name !== "string" ||
            typeof phone !== "string" ||
            !name.trim() ||
            !phone.trim()
        ) {
            return res.status(400).json({
                message: "Name and phone are required"
            });
        }

        if (!/^\+?[0-9]{7,15}$/.test(phone.trim())) {
            return res.status(400).json({
                message: "Invalid phone number"
            });
        }

        if (
            email !== undefined &&
            (
                typeof email !== "string" ||
                (email.trim() !== "" &&
                 !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
            )
        ) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        const newContact = await Contact.create({
            name: name.trim(),
            phone: phone.trim(),
            email: email?.trim()
        });

        res.status(201).json(newContact);

    } catch (error) {
        res.status(500).json({
            message: "Failed to create contact"
        });
    }
});

// GET ALL CONTACTS
router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find();

        res.status(200).json(contacts);

    } catch (error) {
        console.error("GET contacts error:", error.message);

        res.status(500).json({
            message: "Failed to retrieve contacts"
        });
    }
});

// UPDATE CONTACT
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { name, phone, email } = req.body || {};

        if (
            typeof name !== "string" ||
            typeof phone !== "string" ||
            !name.trim() ||
            !phone.trim()
        ) {
            return res.status(400).json({
                message: "Name and phone are required"
            });
        }

        if (!/^\+?[0-9]{7,15}$/.test(phone.trim())) {
            return res.status(400).json({
                message: "Invalid phone number"
            });
        }

        if (
            email !== undefined &&
            (
                typeof email !== "string" ||
                (email.trim() !== "" &&
                 !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
            )
        ) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        const updatedContact = await Contact.findByIdAndUpdate(
            id,
            {
                name: name.trim(),
                phone: phone.trim(),
                email: email?.trim()
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!updatedContact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json(updatedContact);

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid contact ID"
            });
        }

        res.status(500).json({
            message: "Failed to update contact"
        });
    }
});

// DELETE CONTACT
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const deletedContact = await Contact.findByIdAndDelete(id);

        if (!deletedContact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json({
            message: "Contact deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid contact ID"
            });
        }

        res.status(500).json({
            message: "Failed to delete contact"
        });
    }
});

module.exports = router;