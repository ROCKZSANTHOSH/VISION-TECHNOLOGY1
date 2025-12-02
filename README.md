## VISION TECHNOLOGY Website

Modern training and outsourcing website for **VISION TECHNOLOGY** (Founder: **Santhosh Kottiswaran**) with:

- Course listing for Robotics, Networking, Ethical Hacking, AI/ML, Python & Coding
- Contact and demo booking forms
- Admin dashboard with CRUD for courses, students/leads, demo bookings and invoices
- Invoice generation and PDF download

### 1. Stack

- **Frontend**: HTML, CSS, vanilla JavaScript (`frontend/`)
- **Backend**: Node.js + Express (`backend/`)
- **Database**: MySQL (or compatible) using pure SQL (`backend/sql/schema.sql`)

### 2. Setup

1. Install Node dependencies:

```bash
npm install
```

2. Create a MySQL database and import schema:

```bash
mysql -u root -p
CREATE DATABASE vision_technology;
USE vision_technology;
SOURCE backend/sql/schema.sql;
```

3. Create a `.env` file in the project root based on these keys:

```bash
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=vision_technology
ADMIN_PASSWORD=vision-admin
ADMIN_TOKEN=vision-admin-token
```

4. Start the server:

```bash
npm start
```

Then open `http://localhost:4000` in a browser.

### 3. Main URLs

- Public site: `http://localhost:4000/`
- Admin dashboard: `http://localhost:4000/admin.html`

### 4. Admin login

- Default password: `vision-admin` (or whatever you set in `ADMIN_PASSWORD`)
- After login, the dashboard shows:
  - **Courses**: Add/delete courses visible on public site and demo form.
  - **Students & Leads**: View enquiries from contact & demo forms.
  - **Demo Bookings**: View demo requests.
  - **Invoices**: Create invoices and download PDFs.

### 5. Invoice PDFs

- Admin can create invoices from the dashboard.
- Each invoice row has a **Download** button to get a branded PDF invoice for sharing with clients.


