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


