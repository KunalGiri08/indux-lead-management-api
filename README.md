# Indux Technology – Lead Management REST API

## 1. Project Overview

This project is a backend REST API for a **Lead Management System**.

A lead is a potential customer who has shown interest in a company's products or services but has not necessarily become a customer yet.

The API allows a business team to:
- create and store leads
- view and search leads
- filter leads by status/source
- update lead information
- move leads through a sales pipeline
- assign leads to team members
- view lead statistics
- delete leads
- authenticate users with JWT

## 2. Why this use case fits Indux Technology

Indux Technology provides business-focused IT solutions including Custom CRM, Manufacturing ERP and Sales Automation. Its website describes CRM as a way to streamline sales, marketing and support pipelines, and Sales Automation as a way to track performance and accelerate the sales cycle.

Therefore, a Lead Management API is directly relevant to the company's CRM and sales-automation business processes.

Company website: https://induxtechnology.com/

## 3. Company Research

### Products / Services
The current company website highlights:
- Custom CRM
- Manufacturing ERP
- Sales Automation
- Web and application solutions
- Other custom IT solutions

### Target Audience
The company targets businesses ranging from startups to larger enterprises that need technology solutions for growth, operations and digital transformation.

### Industry
Technology / Information and Media / IT Solutions.

### Existing Website / Applications
The public website provides service information, contact/lead capture forms and showcases products/work such as Indux CRM, HRMS and InduxERP.

### Main Business Processes
A simplified business flow is:
1. A prospective client discovers the company.
2. The prospect submits an enquiry/contact form.
3. The sales team receives and qualifies the enquiry.
4. The lead is contacted and followed up.
5. A qualified lead can become a customer.
6. Sales performance can be measured using pipeline information.

### Important User Requirements
A sales team needs:
- centralized lead information
- searchable and filterable records
- clear lead status
- assignment to team members
- notes for follow-ups
- basic sales metrics
- secure authenticated access

### Potential Backend Improvement
A dedicated Lead Management API can centralize enquiries from website forms or other channels and expose consistent APIs for a CRM dashboard. It can reduce manual tracking, improve follow-up visibility and provide basic conversion statistics.

## 4. Business Flow

```text
Potential Customer
       |
       v
   New Lead
       |
       v
   Contacted
       |
       v
   Qualified
     /    \
    v      v
Converted  Lost
```

## 5. Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT authentication
- bcryptjs
- Helmet
- CORS
- Express Rate Limit
- Morgan
- Nodemon

## 6. Project Structure

```text
indux-lead-management-api/
├── postman/
│   └── Indux-Lead-Management.postman_collection.json
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── leadController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Lead.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── leadRoutes.js
│   ├── utils/
│   │   └── asyncHandler.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 7. Setup

### Prerequisites
- Node.js 18+
- MongoDB local installation or MongoDB Atlas
- Postman (recommended for testing)

### Install

```bash
npm install
```

### Environment variables

Create `.env` from `.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/indux_lead_management
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### Run

Development:

```bash
npm run dev
```

Production-style:

```bash
npm start
```

The API will run at:

```text
http://localhost:5000
```

## 8. API Endpoints

### Health
| Method | Endpoint | Auth |
|---|---|---|
| GET | `/api/health` | No |

### Authentication
| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/auth/me` | Yes |

### Leads
| Method | Endpoint | Auth |
|---|---|---|
| POST | `/api/leads` | Yes |
| GET | `/api/leads` | Yes |
| GET | `/api/leads/:id` | Yes |
| PUT | `/api/leads/:id` | Yes |
| PATCH | `/api/leads/:id/status` | Yes |
| PATCH | `/api/leads/:id/assign` | Yes |
| DELETE | `/api/leads/:id` | Yes |
| GET | `/api/leads/stats` | Yes |

## 9. Lead Fields

```text
name
email
phone
company
requirement
source
status
notes
assignedTo
createdAt
updatedAt
```

### Status values

```text
new
contacted
qualified
converted
lost
```

### Source values

```text
website
referral
social_media
advertisement
cold_call
other
```

## 10. Example Requests

### Register

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "name": "Demo Admin",
  "email": "demo@example.com",
  "password": "password123"
}
```

### Create Lead

```http
POST /api/leads
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": "+91 9876543210",
  "company": "ABC Solutions",
  "requirement": "Custom CRM development",
  "source": "website",
  "notes": "Interested in CRM automation"
}
```

### Filter

```http
GET /api/leads?status=qualified&source=website
Authorization: Bearer YOUR_TOKEN
```

### Search

```http
GET /api/leads?search=rahul
Authorization: Bearer YOUR_TOKEN
```

### Statistics

```http
GET /api/leads/stats
Authorization: Bearer YOUR_TOKEN
```

## 11. Security / Backend Practices

This project demonstrates:
- password hashing with bcrypt
- JWT-based authentication
- protected lead endpoints
- Helmet security headers
- CORS
- request rate limiting
- input validation
- centralized error handling
- MongoDB indexes
- pagination
- filtering and search

## 12. Testing

Import:

`postman/Indux-Lead-Management.postman_collection.json`

into Postman.

Recommended sequence:
1. Register
2. Login
3. Copy the returned JWT token into the Postman `token` variable
4. Create a lead
5. Copy the returned lead ID into `leadId`
6. Test list/search/filter
7. Test update/status/assignment
8. Test statistics
9. Test delete

## 13. Possible Future Improvements

For a production version:
- role-based access control
- lead activity/follow-up history
- reminders
- WhatsApp integration
- email notifications
- Google Calendar integration
- audit logs
- dashboard frontend
- lead import/export
- duplicate lead detection

## 14. Submission Notes

Before submission:
1. Run the API locally.
2. Test all endpoints in Postman.
3. Create a GitHub repository.
4. Never upload `.env`.
5. Upload `.env.example` instead.
6. Add the GitHub repository link and API documentation when submitting.

## 15. Interview Explanation

If asked "What did you build?", explain:

> I built a Lead Management REST API for a business like Indux Technology. The purpose is to centralize potential customer enquiries and track them through a sales pipeline. I implemented JWT authentication, lead CRUD operations, status management, assignment, search, filtering, pagination and statistics. I selected this use case because it aligns with Indux Technology's CRM and sales automation services.

