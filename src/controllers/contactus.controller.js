import { ContactUs } from "../models/index.js";

// GET all messages
export const getMessages = async (req, res) => {
  try {
    const messages = await ContactUs.findAll();
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE a message
export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const contact = await ContactUs.create({ name, email, subject, message });
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET message by ID
export const getMessageById = async (req, res) => {
  try {
    const contact = await ContactUs.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: "Message not found" });
    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH message
export const patchMessage = async (req, res) => {
  try {
    const contact = await ContactUs.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: "Message not found" });

    await contact.update(req.body);
    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT message
export const putMessage = async (req, res) => {
  try {
    const contact = await ContactUs.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: "Message not found" });

    const { name, email, subject, message } = req.body;
    await contact.update({ name, email, subject, message });
    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE message
export const deleteMessage = async (req, res) => {
  try {
    const contact = await ContactUs.findByPk(req.params.id);
    if (!contact) return res.status(404).json({ error: "Message not found" });

    await contact.destroy();
    res.status(200).json({ message: "Message deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
