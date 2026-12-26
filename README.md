# Mini Task #16 – URL Shortener

A lightweight URL Shortener application developed using **Node.js, Express.js, and EJS**. The application converts long URLs into shorter, shareable links and redirects users to their original destinations.

This project demonstrates server-side routing, dynamic URL generation, HTTP redirection, and server-rendered web interfaces using the Express.js framework.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and HTTP routing |
| EJS | Server-side templating engine |
| HTML5 | Application structure |
| CSS3 | User interface styling |
| JavaScript | Client-side interactions |

## Features

- **URL Shortening:** Converts long URLs into compact, shareable links.
- **Unique Short Codes:** Generates identifiers for shortened URLs.
- **URL Redirection:** Redirects users from shortened links to their original destinations.
- **Dynamic Rendering:** Uses EJS to render application pages.
- **Express Routing:** Handles URL creation and redirection through dedicated routes.
- **Lightweight Architecture:** Implements URL shortening without requiring a database.

## Application Workflow

1. The user enters a long URL through the application interface.
2. The frontend submits the URL to the Express backend.
3. The backend generates a short identifier.
4. The application associates the identifier with the original URL using its configured storage mechanism.
5. The generated shortened URL is displayed to the user.
6. When someone accesses the shortened URL, Express retrieves the corresponding original URL.
7. The application redirects the visitor to the original destination.

## Project Structure

```text
urlShortener/
│
├── config/
├── controller/
├── model/
├── public/
│   ├── css/
│   ├── js/
│   └── assets/
│
├── routes/
├── views/
│   └── *.ejs
│
├── app.js
├── env.js
├── package.json
├── package-lock.json
└── .env.example
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Zoyakhan8/url-shortener.git
cd url-shortener
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file using `.env.example` as a reference, if environment variables are required.

### 4. Start the Application

```bash
npm start
```

If a start script is not configured in `package.json`, run:

```bash
node app.js
```

Open the application in your browser using the configured local server address.

## Learning Outcomes

Through this mini project, I explored:

- Building backend applications with Node.js and Express.js.
- Implementing HTTP routes and redirection.
- Generating shortened URL identifiers.
- Working with EJS templates.
- Understanding client-server communication.
- Organizing backend code using routes, controllers, and models.

## Future Improvements

- MongoDB integration for persistent URL storage.
- User authentication and personalized URL management.
- Custom short URL aliases.
- Link expiration.
- Click analytics and usage statistics.
- QR code generation.

## Author

**Zoya Khan**

- GitHub: [Zoyakhan8](https://github.com/Zoyakhan8)
- LinkedIn: [Zoya Khan](https://www.linkedin.com/in/zoya-khan-b3a902388/)

---

*Mini Task #16 | Built with Node.js, Express.js, and EJS.*
