const logger = require('../config/logger');
const nodemailer = require('nodemailer');

// Fetching multiple environment variables
const SMTPHost = process.env.SMTP_HOST;
const SMTPPort = process.env.SMTP_PORT;
const SMTPUser = process.env.SMTP_USER;
const SMTPPass = process.env.SMTP_PASS;

const sendEmail = async (params) => {
  // Create a nodemailer transporter
  let transporter = nodemailer.createTransport({
    host: SMTPHost,
    port: SMTPPort,
    //TODO: for maildev 
    // secure: SMTPPort == 465, // true for 465, false for other ports
    secure: false,
    tls: {
      rejectUnauthorized: false
    },
    auth: {
      user: SMTPUser,
      pass: SMTPPass,
    },
  });

  // Email options
  let mailOptions = {
    from: params.Source, // sender address
    to: params.Destination.ToAddresses.join(', '), // list of receivers
    subject: params.Message.Subject.Data, // Subject line
    text: params.Message.Body.Text ? params.Message.Body.Text.Data : '', // plain text body
    html: params.Message.Body.Html ? params.Message.Body.Html.Data : '', // html body
  };

  try {
    // Send email
    let info = await transporter.sendMail(mailOptions);
    logger.info('Message sent: %s', info.messageId);
    return info;
  } catch (err) {
    ProcessingInstruction
    logger.error('Failed to send email.');
    logger.error(err);
    return err;
  }
};

module.exports = { sendEmail };