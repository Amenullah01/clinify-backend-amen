import { Testimonial } from "../models/index.js";

// GET all testimonials
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.findAll();
    res.status(200).json(testimonials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE a testimonial
export const createTestimonial = async (req, res) => {
  try {
    const { name, role, feedback, image } = req.body;
    const testimonial = await Testimonial.create({ name, role, feedback, image });
    res.status(201).json(testimonial);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET testimonial by ID
export const getTestimonialById = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByPk(req.params.id);
    if (!testimonial) return res.status(404).json({ error: "Testimonial not found" });
    res.status(200).json(testimonial);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH testimonial
export const patchTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByPk(req.params.id);
    if (!testimonial) return res.status(404).json({ error: "Testimonial not found" });

    await testimonial.update(req.body);
    res.status(200).json(testimonial);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT testimonial
export const putTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByPk(req.params.id);
    if (!testimonial) return res.status(404).json({ error: "Testimonial not found" });

    const { name, role, feedback, image } = req.body;
    await testimonial.update({ name, role, feedback, image });
    res.status(200).json(testimonial);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE testimonial
export const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByPk(req.params.id);
    if (!testimonial) return res.status(404).json({ error: "Testimonial not found" });

    await testimonial.destroy();
    res.status(200).json({ message: "Testimonial deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
