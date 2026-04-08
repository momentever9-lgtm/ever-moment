const Appointment = require("../models/Appointment");
const nodemailer = require("nodemailer");

const bookAppointment = async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    const bookingId = "EVR" + Date.now();

    // Save to DB
    const newAppointment = new Appointment({
      name,
      phone,
      email,
      bookingId,
    });

    await newAppointment.save();

    // Email setup
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ ADMIN EMAIL
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Appointment Booking",
      text: `Name: ${name}, Phone: ${phone}, Email: ${email}, ID: ${bookingId}`,
    });

    // ✅ CUSTOMER EMAIL (HTML)
    await transporter.sendMail({
      from: `"Ever Moment" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Appointment is Confirmed ✨",
      html: `
      <div style="background:#000; padding:20px; color:#fff; font-family:Arial;">
        <h2 style="color:#C8A96A;">Ever Moment</h2>
        <p>Hello ${name},</p>
        <p>Your appointment is confirmed.</p>
        <p><strong>Booking ID:</strong> ${bookingId}</p>
        <p>We will contact you soon.</p>
      </div>
      `
    });

    console.log("📧 Emails sent");

    res.status(200).json({
      message: "Booking successful",
      bookingId,
    });

  } catch (error) {
    console.log("❌ ERROR:", error);
    res.status(500).json({ message: "Error booking appointment" });
  }
};

module.exports = { bookAppointment };