# APTrack Workflow Manager

**Team EMANY — ATF AI Challenge Warmup**

APTrack Workflow Manager is a full-stack to-do list application designed as a warmup prototype for APTrack, an AI-Enabled Appointment and Promotion Tracking System for Nigerian universities.

In this warmup version:
- A **list** represents an administrative workflow or application case.
- An **item** represents an action or required document within that workflow.
- **Done** means the action/document step is completed.
- **Open** means the action/document step is still pending.

Example illustrative workflows:
- Promotion Documentation
- Appointment Application Review

All example data in the demo account is illustrative only and does not contain actual university records.

**Guiding principle:** AI recommends. Humans decide. Every action is audited.

## Live Application

https://emany-atf-warmup-aptrack.onrender.com

Note: The live app is hosted on Render free tier, so first load may take 30–60 seconds to wake up.

## 【entity-GitHub¦canonical_name=GitHub】 Repository

https://github.com/Machpadaco/emany-atf-warmup-aptrack

## Test Account

A test account with illustrative workflow lists containing both done and open items is provided privately in the ATF submission.

Test account email: `TO_BE_FILLED_AFTER_CREATING_JUDGE_ACCOUNT`

Please do not use the test account to store real personal or university data.

## Features

### Authentication
- User registration with name, email, and password
- User login and logout
- Passwords hashed with bcryptjs
- Session maintained with HTTP-only JWT cookie
- Protected API routes

### Workflow Lists
- Create multiple workflow lists
- View all lists belonging to the logged-in user
- Rename list title and description
- Delete list with confirmation
- Deleting a list also deletes its items
- Each list card shows open, done, and total item counts

### Workflow Items
- Add items/actions/documents to a list
- Edit item title and notes
- Mark item as done or open using checkbox
- Delete item with confirmation
- List page shows open, done, and total counts

### Dashboard
- Welcome message with logged-in user name
- Statistics: total workflow lists, open actions, completed actions
- Create list form
- Responsive list cards

### Ownership and Privacy
- Every list and item is linked to its owner user ID
- API queries always filter by logged-in user
- A user cannot view, edit, or delete another user's lists or items, even by guessing an ID
- Secrets are stored in environment variables and are not committed to 【entity-GitHub¦canonical_name=GitHub】

### Responsive Design
- Desktop, tablet, and mobile layouts
- Separate external CSS file for each page
- Separate responsive CSS file for each page, loaded by JavaScript
- Reusable header, footer, dashboard stats, list card, and item card components
- Separate external JavaScript file for each page and component

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, 【entity-Express¦canonical_name=Express】
- Database: MongoDB Atlas, Mongoose
- Authentication: JSON Web Token, bcryptjs, cookie-parser
- Environment variables: dotenv
- Hosting: Render
- Version control: 【entity-GitHub¦canonical_name=GitHub】

No React is used in this warmup application.

## Project Structure

```text
emany-atf-warmup-aptrack/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── itemController.js
│   │   └── listController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Item.js
│   │   ├── List.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── itemRoutes.js
│   │   └── listRoutes.js
│   └── server.js
├── frontend/
│   ├── components/
│   │   ├── dashboard-stats.html
│   │   ├── footer.html
│   │   ├── header.html
│   │   ├── item-card.html
│   │   └── list-card.html
│   ├── css/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── responsive/
│   │   └── main.css
│   ├── js/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   └── config.js
│   ├── dashboard.html
│   ├── index.html
│   ├── list.html
│   └── register.html
├── .env.example
├── .gitignore
├── package.json
└── README.md