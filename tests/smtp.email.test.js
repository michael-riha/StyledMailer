const request = require('supertest');
const app = require('../src/app'); // Adjust the path as needed

describe('POST /email/send', () => {
  it('should send an email', async () => {
    const response = await request(app)
      .post('/email/send')
      .send({
        subject: "Test subject",
        destination: {
          toAddresses: ["michael.riha@gmail.com"],
          ccAddresses: [],
          bccAddresses: []
        },
        template: {
          type: "mjml",
          file: "template"
        },
        data: {
          subject: "Test subject",
          message: "This is a test email"
        }
      });
    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe('Email sent successfully');
  });

  it('should fail to send an email with missing fields', async () => {
    const response = await request(app)
      .post('/email/send')
      .send({
        subject: "Test subject",
        destination: {
          toAddresses:  ["michael.riha@gmail.com"],
          ccAddresses: [],
          bccAddresses: []
        },
        template: {
          type: "mjml",
          file: "none"
        },
        data: {
          subject: "Test subject",
          message: "This is a test email"
        }
      });
    expect(response.statusCode).toBe(500);
    expect(response.body.message).toBe('Failed to send email');
  });

  it('should handle payloads within the limit', async () => {
    const largePayload = {
      data: 'a'.repeat(1024 * 1024 * 2.66)
    };

    await request(app)
      .post('/email/send')
      .send(largePayload)
      .expect(200); 
  });

  it('should fail if payload exceeds the limit', async () => {
    const largePayload = {
      data: 'a'.repeat(1024 * 1024 * 6)
    };

    await request(app)
      .post('/email/send')
      .send(largePayload)
      .expect(413); 
  });
});
