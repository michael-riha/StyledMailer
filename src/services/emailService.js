const logger = require('../config/logger');
const Mustache = require('mustache');
const mjml2html = require('mjml');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

//TODO: load the appropriate email repository based on the environment variable
const emailProvider = process.env.EMAIL_PROVIDER || 'SMTP'; // Default to SMTP if not specified

let emailRepository;
let transporter;

// Load the appropriate email repository and transporter based on the provider
if (emailProvider === 'SMTP') {
  emailRepository = require('../repositories/SMTPRepository');
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER, // SMTP username
      pass: process.env.SMTP_PASS, // SMTP password
    },
  });
}

const sendEmail = async (subject, destination, template, data) => {
  let htmlContent;
  let file = template.file;

  if (template.type === 'mjml') {
    const mjmlTemplate = fs.readFileSync(path.join(__dirname, `../templates/mjml/${file}.mjml`), 'utf8');
    htmlContent = mjml2html(Mustache.render(mjmlTemplate, data)).html;
  } else {
    const mustacheTemplate = fs.readFileSync(path.join(__dirname, `../templates/html/${file}.mustache`), 'utf8');
    htmlContent = Mustache.render(mustacheTemplate, data);
  }

  const mustacheTextTemplate = fs.readFileSync(path.join(__dirname, `../templates/txt/${file}.txt`), 'utf8');
  const textContent = Mustache.render(mustacheTextTemplate, data);

  const emailParams = {
    Source: process.env.EMAIL_SOURCE,
    Destination: {
      ToAddresses: destination.toAddresses,
      CcAddresses: destination.ccAddresses,
      BccAddresses: destination.bccAddresses
    },
    Message: {
      Subject: { 
        Charset: 'UTF-8',
        Data: subject 
      },
      Body: {
        Html: {
          Charset: 'UTF-8',
          Data: htmlContent,
        },
        Text: {
          Charset: 'UTF-8',
          Data: textContent,
        },
      },
    }
  }
  return emailRepository.sendEmail(emailParams);
};

const verifyTransporter = async () => {
  if (transporter) {
    return transporter.verify();
  }
  return Promise.resolve(true);
};

module.exports = { sendEmail, verifyTransporter };
