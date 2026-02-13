

# `StyledMailer`

> [!NOTE]
> A API Service to send styled emails.

## Structure
```
email-service/
├── Dockerfile
├── compose.yml
├── src/
│   ├── config/
│   │   └── logger.js
│   ├── controllers/
│   │   └── emailController.js
│   ├── services/
│   │   └── emailService.js
│   ├── repositories/
│   │   └── <EMAIL_PROVIDER>Repository.js
│   ├── templates/
│   │   ├── html/
│   │   ├── mjml/
│   │   └── txt/
│   ├── app.js
│   └── server.js
├── tests/
│   └── <EMAIL_PROVIDER>.email.test.js
├── .vscode/
│   └── launch.json
├── package.json
├── jest.config.js
├── template.env
└── README.md
```
## Usage

1) Copy template.env file and adapt for `docker compose` as `.env`
    - `cp template.env .env`
2) `docker compose up --build`

---

### Send an `email`

```bash
curl -X POST http://localhost:8082/email/send \
-H "Content-Type: application/json" \
-d '{
  "subject": "some nice subject",
  "destination": {
    "toAddresses": ["<your.email>@gmail.com"],
    "ccAddresses": [],
    "bccAddresses": []
  },
  "template": {
    "type": "mjml",
    "file": "template"
  },
  "data": {
    "subject": "some nice subject",
    "message": "This is the body of the email"
  }
}'
```

> [!NOTE]
> When creating a new template, it is mandatory to also create a corresponding `.txt` template.

### View the `email` for debugging

open `http://localhost:9998/` for user e2e testing purpose

---

## Debugging

- [for debuggin purpose change `entrypoint` (`tail -f /dev/null`) in the `compose.yaml`](./compose.yaml#L6-L7)
- enter `email-service`: `docker compose exec email-service /bin/bash`
  - `VSC` remote debugging of server
    - ☝️ _debugger needs to be connected_ ( ⏯️ "Docker: Attach to Styled Server")<br>
      `npm run debug:start`
  - `VSC` remote debugging of tests
    - ☝️ _debugger needs to be connected_ ( ⏯️ "Docker: Attach to Styled Server")<br> 
      `npm run debug:test`

## Tests

### #offTopic Caveats

passing vars to a `npm`-script?

- ❌ `"debug:test:smtp": "TEST_PATH=./tests/smtp.email.test.js EMAIL_PROVIDER=SMTP npm run debug:test:base -- $TESTS_PATH",`

👆 `TEST_PATH` is set and available via `process.env.TESTS_PATH`<br>
but it is never passed to the `cli` command `process.argv` 🤯

#### Debug

- `process.execArgv`
- `process.argv`

## TODOs

- rewrite in Typescript
- bundle with `bun`
