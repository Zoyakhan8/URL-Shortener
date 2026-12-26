# Mini Task #16 – URL Shortener

A lightweight URL Shortener application developed using **Node.js, Express.js, and EJS**. The application converts lengthy URLs into compact, shareable links and redirects users to their original destinations.

It supports both automatically generated short URLs and user-defined custom aliases, providing flexibility in how shortened links are created.

This project demonstrates backend routing, URL processing, dynamic identifier generation, HTTP redirection, and server-side rendering using the Express.js framework.

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and HTTP routing |
| EJS | Server-side templating engine |
| HTML5 | Application structure |
| CSS3 | User interface styling |
| JavaScript | Client-side interactions |

## 2. Features

### 2.1 URL Shortening

- Converts long URLs into compact, shareable links.
- Generates short identifiers for original URLs.
- Creates shortened URLs that can be accessed through the application.

### 2.2 Custom Short Aliases

- Allows users to specify their preferred short URL identifiers.
- Supports personalized URL creation instead of relying exclusively on automatically generated identifiers.
- Provides greater control over the appearance and readability of shortened links.

### 2.3 Automatic Short Code Generation

- Generates short identifiers for URLs.
- Associates generated identifiers with their corresponding original URLs.
- Provides an alternative when users do not specify a custom alias.

### 2.4 URL Redirection

- Handles requests to shortened URLs.
- Resolves short identifiers to their corresponding original URLs.
- Redirects visitors to the destination using Express.js routing.

### 2.5 Dynamic Server-Side Rendering

- Uses EJS templates to render application pages.
- Dynamically displays URL-related information.
- Separates presentation logic from backend request handling.

### 2.6 Lightweight Backend Architecture

- Built using Node.js and Express.js.
- Organized into routes, controllers, and models.
- Implements URL management without requiring a database.

## 3. Application Workflow

```text
       User Opens Application
                |
                v
       Enters Original URL
                |
                v
       Selects Short Alias
       or Automatic Generation
                |
                v
         Express Backend
                |
                v
       Validate URL and Alias
                |
                v
       Generate / Assign Code
                |
                v
       Store URL Mapping
                |
                v
       Display Shortened URL
                |
                v
       Visitor Opens Short URL
                |
                v
       Resolve Original URL
                |
                v
       Redirect to Destination
```

## 4. Project Architecture

The application follows a modular backend structure to separate request handling, application logic, and data organization.

| Component | Responsibility |
|---|---|
| `app.js` | Express application initialization |
| `routes/` | Application endpoint definitions |
| `controller/` | URL shortening and redirection logic |
| `model/` | URL-related data organization |
| `views/` | EJS templates |
| `public/` | Static assets, stylesheets, and client-side scripts |
| `env.js` | Environment configuration |

## 5. Project Structure

```text
urlShortener/
│
├── controller/
│   └── ...
│
├── model/
│   └── ...
│
├── public/
│   ├── css/
│   ├── js/
│   └── assets/
│
├── routes/
│   └── ...
│
├── views/
│   └── *.ejs
│
├── app.js
├── env.js
├── package.json
├── package-lock.json
├── .env
├── .env.example
└── .gitignore
```

## 6. Installation & Setup

### Prerequisites

- Node.js
- npm

### Step 1: Clone the Repository

```bash
git clone https://github.com/Zoyakhan8/url-shortener.git
cd url-shortener
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file using `.env.example` as a reference, if environment variables are required.

Keep sensitive credentials and configuration values out of version control.

### Step 4: Start the Application

If the project has a start script configured:

```bash
npm start
```

Alternatively:

```bash
node app.js
```

Open the application using the local server address configured in the project.

## 7. Learning Outcomes

This project provided practical experience with:

- Developing backend applications using Node.js.
- Building HTTP servers and routes with Express.js.
- Implementing URL shortening and redirection.
- Generating and managing custom URL aliases.
- Working with EJS server-side templates.
- Understanding client-server communication.
- Organizing backend code using routes, controllers, and models.
- Handling URL-related application workflows.

## 8. Future Improvements

Potential enhancements include:

- MongoDB integration for persistent URL storage.
- User authentication and personalized URL management.
- URL expiration and automatic cleanup.
- Click analytics and usage statistics.
- QR code generation.
- Link management dashboard.
- Rate limiting and additional abuse-prevention measures.

## 9. Author

**Zoya Khan**

- GitHub: [Zoyakhan8](https://github.com/Zoyakhan8)
- LinkedIn: [Zoya Khan](https://www.linkedin.com/in/zoya-khan-b3a902388/)

---

**Mini Task #16 | URL Shortener**

*Built with Node.js, Express.js, and EJS.*
