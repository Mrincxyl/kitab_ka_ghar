# KitabGhar - Ebook Management System

KitabGhar is a full-stack ebook store and digital library. It allows users to browse, search and review ebooks, purchase books through a simulated payment process, maintain a personal library, read purchased PDFs, save bookmarks and track reading progress. Administrators can manage books, categories, users, orders and reviews from a dedicated dashboard.

This project is suitable as an academic full-stack application, a portfolio project or a starting point for a real ebook marketplace.

## Table of Contents

- [Project Summary](#project-summary)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Database Design](#database-design)
- [Application Workflow](#application-workflow)
- [Screens and Routes](#screens-and-routes)
- [Prerequisites](#prerequisites)
- [Run the Project in VS Code](#run-the-project-in-vs-code)
- [Demo Accounts](#demo-accounts)
- [Environment Configuration](#environment-configuration)
- [Useful Commands](#useful-commands)
- [Testing](#testing)
- [Create a GitHub Repository and Push](#create-a-github-repository-and-push)
- [Deployment Notes](#deployment-notes)
- [Project Team](#project-team)
- [Known Limitations](#known-limitations)

## Project Summary

| Item | Details |
|---|---|
| Project name | KitabGhar |
| Project type | Full-stack ecommerce and ebook reading system |
| Frontend | React 18, React Router, Bootstrap 5, Vite |
| Backend | Node.js, Express |
| Database | MySQL |
| Authentication | JSON Web Token (JWT) |
| Password security | bcrypt |
| File uploads | Multer |
| Payment handling | Simulated academic payment |
| PDF access | Authenticated and ownership-controlled |
| Recommended for | Data science, web development or academic mini-project submission |

## Features

### Public Features

- Responsive public home page
- Improved category and catalog browsing
- Search by ebook title or author
- Filter ebooks by category
- View ebook details, price, description and average rating
- View approved customer reviews
- Recent ebook recommendations
- Similar ebook recommendations
- About Us page with project and team information
- Contact Us page with support details and a frontend message form

### User Features

- Customer registration
- Secure login and logout
- Personal account dashboard
- Profile management
- Buy ebooks using a simulated payment method
- View purchase history and order status
- Receive database notifications
- Access a personal library
- Read authorized PDFs in the browser
- Save reading progress
- Add and remove PDF bookmarks
- Submit ebook ratings and reviews
- Receive recommendations based on previously purchased categories

### Admin Features

- Admin login and role-based route protection
- Enhanced administration dashboard
- Library-wide metrics: books, users, orders and revenue
- Add ebooks with cover image and PDF
- Edit ebook details, category, price and status
- Delete ebooks when possible
- Archive ebooks that are referenced by existing orders
- Search and manage the complete catalog
- View all orders and update order status
- Trigger customer order notifications
- Manage registered users
- Approve, hide or delete customer reviews

## Technology Stack

### Frontend

- React 18
- React Router DOM
- Vite
- Bootstrap 5
- Bootstrap Icons
- CSS
- Fetch API

### Backend

- Node.js
- Express
- JWT
- bcrypt
- CORS
- dotenv
- Multer
- mysql2

### Database

- MySQL 8 or compatible MariaDB
- Relational foreign keys
- SQL transactions are not explicitly used in every workflow, but order, item and payment records are inserted sequentially

## System Architecture

```text
                         ┌─────────────────────────┐
                         │        Browser          │
                         │  React + React Router   │
                         │  Bootstrap + Custom CSS │
                         └────────────┬────────────┘
                                      │ HTTP / JSON
                                      │ REST API
                         ┌────────────▼────────────┐
                         │       Vite Server       │
                         │   localhost:5173        │
                         │  /api proxy to backend  │
                         └────────────┬────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │      Express API        │
                         │      localhost:5000     │
                         │  JWT and role guards    │
                         │  Multer file uploads    │
                         └──────┬──────────┬───────┘
                                │          │
                     SQL queries │          │ Files
                                │          │
                 ┌──────────────▼───┐  ┌───▼────────────────┐
                 │      MySQL       │  │ backend/uploads/   │
                 │ database:        │  │ cover images/PDFs  │
                 │ kitabghar        │  │                    │
                 └──────────────────┘  └────────────────────┘
```

### Request Flow

1. The React frontend submits a request to a route such as `/api/auth/login`.
2. Vite forwards `/api` requests to the Express server on port `5000`.
3. Express applies authentication middleware when required.
4. JWT middleware verifies the token and checks the user role.
5. Route handlers read or write data through `mysql2/promise`.
6. Multer stores uploaded covers and PDFs in `backend/uploads`.
7. Express returns JSON or the requested PDF file.
8. React updates the interface and stores the login token and user details in `localStorage`.

## Project Structure

```text
kitabghar/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── books.js
│   │   ├── me.js
│   │   ├── orders.js
│   │   ├── recommend.js
│   │   ├── reviews.js
│   │   └── users.js
│   ├── uploads/
│   ├── .env
│   ├── db.js
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── database/
│   └── schema.sql
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── BookCard.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── TESTING.md
└── README.md
```

## Database Design

The schema creates the `kitabghar` database and the following major tables:

| Table | Purpose |
|---|---|
| `customers` | Stores account, name and role |
| `login` | Stores username and bcrypt password hash |
| `customer_details` | Stores email, phone and address information |
| `authors` | Stores author names and biographies |
| `categories` | Stores ebook categories |
| `ebooks` | Stores title, price, description, status and uploaded files |
| `orders` | Stores customer orders and order status |
| `order_items` | Links each order to one or more ebooks |
| `payments` | Stores the simulated payment method and amount |
| `reviews` | Stores ratings, comments and approval status |
| `bookmarks` | Stores customer PDF page bookmarks |
| `reading_progress` | Stores the latest page read by a customer |
| `notifications` | Stores customer-facing notifications |

### Relationships

- One customer can have many orders.
- An order belongs to one customer.
- An order can contain ebook order items.
- An ebook can belong to one author and one category.
- A customer can submit many reviews.
- Reading progress uses the customer and ebook combination as a primary key.
- Deleting a customer removes that customer's login, details and notifications through foreign-key cascades where configured.

## Application Workflow

### Registration and Login

1. A customer registers with name, username, email and password.
2. The backend checks that the username is unique.
3. The password is hashed with bcrypt.
4. Login validates credentials and creates a one-day JWT.
5. The frontend stores the token and user role in `localStorage`.
6. Admin routes and APIs are protected through role middleware.

### Buying an Ebook

1. The customer opens an ebook details page.
2. The customer chooses a simulated payment method.
3. The backend validates that the ebook is published.
4. An order with `completed` status is created.
5. An order item and payment record are inserted.
6. The customer can view the transaction in My Orders.
7. The ebook becomes accessible in My Library.

No real money is moved. This is deliberately an academic simulation.

### Reading an Ebook

1. The customer opens My Library.
2. The backend checks whether the customer purchased the ebook or whether the ebook is free.
3. Reading progress and bookmarks are loaded.
4. The PDF is delivered through an authenticated endpoint.
5. Page changes update reading progress.
6. The reader can save or remove bookmarks.

### Recommendations

- Recent ebooks are selected by newest creation date.
- Similar ebooks match the selected ebook's category or author.
- Personalized recommendations match categories already purchased and exclude ebooks already owned.

### Admin Management

1. The administrator logs in.
2. The dashboard loads books, users, orders and revenue totals.
3. Admin pages add, edit or archive ebooks.
4. Order status updates create customer notifications.
5. Review moderation can approve or hide customer comments.

## Screens and Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Public home and recent books |
| `/books` | Public | Searchable catalog |
| `/books/:id` | Public | Ebook details, reviews and purchase |
| `/login` | Public | Login |
| `/register` | Public | Customer registration |
| `/about` | Public | Project and team information |
| `/contact` | Public | Contact details and message UI |
| `/dashboard` | Customer | Customer account dashboard |
| `/library` | Customer | Purchased books |
| `/read/:id` | Customer | PDF reader |
| `/my-orders` | Customer | Purchase history |
| `/profile` | Customer | Profile management |
| `/admin` | Admin | Administration dashboard |
| `/admin/add-book` | Admin | Add ebook |
| `/admin/books` | Admin | Manage ebooks |
| `/admin/edit-book/:id` | Admin | Edit ebook |
| `/admin/orders` | Admin | Manage orders |
| `/admin/users` | Admin | Manage users |
| `/admin/reviews` | Admin | Moderate reviews |

## Prerequisites

Install the following before running the project:

1. Node.js 18 or newer
2. npm
3. MySQL 8 or MariaDB
4. Visual Studio Code
5. Git

Verify the command-line tools:

```powershell
node --version
npm --version
git --version
mysql --version
```

If `mysql --version` is not recognized, use the full MySQL executable path from your installation. A common Windows path is:

```text
C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe
```

## Run the Project in VS Code

The project has two independent applications. Use two VS Code terminals: one for Express and one for Vite.

### Step 1: Open the project

1. Open VS Code.
2. Select **File > Open Folder**.
3. Open `C:\Users\tohid\Downloads\kitabghar\kitabghar`.
4. Open a VS Code terminal with **Terminal > New Terminal**.

### Step 2: Start MySQL

Start MySQL using MySQL Workbench or Windows Services:

```powershell
Get-Service | Where-Object { $_.Name -like "*MySQL*" -or $_.DisplayName -like "*MySQL*" } | Format-Table Name, Status
```

If MySQL is installed but stopped, start it from MySQL Workbench or an Administrator PowerShell:

```powershell
Start-Service MySQL84
```

The service name may be `MySQL80`, `MySQL84` or a custom name. Use Services or MySQL Installer if the name differs.

### Step 3: Create the database

From the project root:

```powershell
cd C:\Users\tohid\Downloads\kitabghar\kitabghar
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" -u root -p < database\schema.sql
```

Enter the MySQL root password when prompted.

The SQL file:

- Creates the `kitabghar` database.
- Creates all tables.
- Inserts categories and authors.
- Inserts the sample ebook collection.

### Step 4: Configure the backend

Open `backend/.env` and set it to match the local MySQL installation:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=kitabghar
JWT_SECRET=replace_with_a_long_random_secret
PORT=5000
```

If the MySQL root password is blank and your local installation permits it:

```env
DB_PASSWORD=
```

Do not commit the real `.env` file or production secrets.

### Step 5: Install backend dependencies

In Terminal 1:

```powershell
cd C:\Users\tohid\Downloads\kitabghar\kitabghar\backend
npm install
```

### Step 6: Create demo users

Seed demo accounts once:

```powershell
npm run seed
```

This creates the admin and customer accounts. It may fail if it is run repeatedly because usernames and emails are unique. Reset the database before reseeding:

```powershell
cd C:\Users\tohid\Downloads\kitabghar\kitabghar
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" -u root -p < database\schema.sql
cd backend
npm run seed
```

### Step 7: Start the backend

```powershell
npm start
```

Successful output:

```text
KitabGhar API on port 5000
```

Keep this terminal running.

### Step 8: Install frontend dependencies

Open Terminal 2 in VS Code:

```powershell
cd C:\Users\tohid\Downloads\kitabghar\kitabghar\frontend
npm install
```

### Step 9: Start the frontend

```powershell
npm run dev
```

Open the URL printed by Vite, normally:

```text
http://localhost:5173
```

The frontend proxies `/api` and `/uploads` requests to `http://localhost:5000` through `vite.config.js`.

## Demo Accounts

| Role | Username | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Customer | `customer` | `customer123` |

Additional seeded users may include `govinda` and `jatender`.

## Environment Configuration

| Variable | Example | Purpose |
|---|---|---|
| `DB_HOST` | `localhost` | MySQL host |
| `DB_USER` | `root` | MySQL username |
| `DB_PASSWORD` | `password` | MySQL password |
| `DB_NAME` | `kitabghar` | Database name |
| `JWT_SECRET` | long random string | JWT signing key |
| `PORT` | `5000` | Express server port |

Generate a random JWT secret with PowerShell:

```powershell
[Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

## Useful Commands

### Frontend

```powershell
cd frontend
npm install
npm run dev
npm run build
```

### Backend

```powershell
cd backend
npm install
npm run seed
npm start
```

### Reset and recreate the database

```powershell
cd C:\Users\tohid\Downloads\kitabghar\kitabghar
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysql.exe" -u root -p < database\schema.sql
```

### Check the API

```powershell
Invoke-RestMethod http://localhost:5000/api/books/categories
Invoke-RestMethod http://localhost:5000/api/books
```

### Check the frontend

```powershell
Invoke-WebRequest http://localhost:5173
```

## Testing

The project includes the manual test plan in [TESTING.md](TESTING.md).

Core testing areas:

- Registration and duplicate username validation
- Login and invalid credentials
- Admin role protection
- Add, edit and delete ebook workflows
- Search and category filtering
- Purchase and receipt generation
- Order status updates
- Reading access for purchased and free books
- Reading progress and PDF bookmarks
- Review submission and moderation
- Responsive public and dashboard screens

Before submission, run:

```powershell
cd frontend
npm run build
```

Then run the backend and frontend and manually test the routes and demo accounts.

## Create a GitHub Repository and Push

The project should first contain a `.gitignore` that excludes dependencies, environment files, build output and uploaded runtime files.

### Step 1: Initialize Git

From the project root:

```powershell
cd C:\Users\tohid\Downloads\kitabghar\kitabghar
git init
git branch -M main
```

### Step 2: Check files before committing

```powershell
git status
```

Confirm that `backend/.env`, `node_modules`, `frontend/dist` and runtime uploads are not listed.

### Step 3: Create the GitHub repository

1. Sign in to GitHub.
2. Select **New repository**.
3. Enter a repository name, for example `kitabghar`.
4. Add a description.
5. Choose Public or Private.
6. Do not initialize with README, `.gitignore` or license if the local project already contains them.
7. Create the repository.

### Step 4: Commit and push

Replace `YOUR_GITHUB_USERNAME` with the GitHub username and `YOUR_REPOSITORY_NAME` with the repository name:

```powershell
git add .
git commit -m "Initial commit: Complete KitabGhar ebook management system"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

If GitHub uses authentication with a Personal Access Token instead of a password, enter the token as the password when prompted.

### Step 5: Verify the push

```powershell
git remote -v
git status
git log --oneline
```

Open the GitHub repository in a browser and confirm that README, `frontend`, `backend` and `database` are present.

## Deployment Notes

The current setup is designed for local development. Before internet deployment:

- Replace `.env` values with production secrets.
- Use HTTPS.
- Host MySQL in a managed or secured database service.
- Store uploads in object storage or a persistent server volume.
- Implement a real payment provider if real transactions are required.
- Add server-side contact form delivery.
- Add rate limiting and stronger security headers.
- Restrict CORS to trusted frontend origins.
- Add automated tests and database migrations.
- Use an environment-specific frontend API URL instead of the local Vite proxy.
- Change the JWT secret and do not expose it in source control.

## Project Team

| Name | Specialization | GitHub |
|---|---|---|
| SK RAIHAN ALI | Data Science | [Mrincxyl](https://github.com/Mrincxyl) |
| Amir Ali | Data Science | [Amir8944](https://github.com/Amir8944) |
| Joydwip Bhuniya | Data Science | [JoydwipBhuniya](https://github.com/JoydwipBhuniya) |

## Known Limitations

- Payments are simulated and do not connect to a real payment gateway.
- The contact form currently displays a frontend confirmation and does not send or store messages on the backend.
- Uploaded files are stored in a local `backend/uploads` directory.
- The project uses `localStorage` for the JWT, which is suitable for a local academic project but not a production-grade security model.
- Demo user seeding is not safe for repeated execution.
- PDF access depends on the local Express server and backend file storage.
