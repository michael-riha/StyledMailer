const express = require("express");
const logger = require("../config/logger");
const router = express.Router();
const emailService = require("../services/emailService");

router.post("/send", async (req, res) => {
  const { subject, destination, template, data } = req.body;

  try {
        const result = await emailService.sendEmail(
          subject,
          destination,
          template,
          data
        );
        //TODO: results might differ add both unified options
        if (
          (result.hasOwnProperty("$metadata") &&
            [200, 202, 250].includes(result.$metadata.httpStatusCode)) ||
          (result.accepted?.length > 0 && result.rejected?.length < 1)
        ) {
          res.status(200).json({ message: "Email sent successfully", result });
          // return result; // Success
        } else {
          throw new Error("Email sending failed");
        }
    
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to send email", error: error.message });
  }
});

module.exports = router;
