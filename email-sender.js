const nodemailer = require('nodemailer');

// Set up your email credentials here
// WARNING: Do not push this file with real credentials to GitHub.
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this to your email service provider
  auth: {
    user: 'YOUR_EMAIL@gmail.com', // Replace with your email
    pass: 'YOUR_PASSWORD_OR_APP_PASSWORD' // Replace with your password
  }
});

const mailOptions = {
  from: 'YOUR_EMAIL@gmail.com', // Replace with your email
  to: 'YOUR_EMAIL@gmail.com', // Replace with the destination email (can be the same as 'from')
  subject: 'Hello from Node.js!',
  text: 'This is a test email sent from Node.js using nodemailer.'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error occurred:', error);
  } else {
    console.log('Email sent successfully:', info.response);
  }
});
