# Scada Tech Digital Platform - System Documentation

## 1. System Architecture

The platform follows a modern **Service-Oriented Architecture (SOA)**, designed for high availability, security, and localization.

### Frontend (Client Layer)
- **Tech**: React.js, Tailwind CSS, Vite.
- **Features**: 
  - Dual-layout engine (LTR/RTL) for English/Arabic.
  - State management for Cart, Auth, and Tickets.
  - PWA capabilities for offline access.
  - Responsive design for mobile and desktop.

### Backend (API Layer)
- **Tech**: Node.js (NestJS).
- **Structure**: REST API with specific modules (Auth, Users, Services, Orders, Tickets).
- **Security**: JWT Guards, RBAC Guards, Rate Limiting (Throttler), Helmet, CORS.

### Database Layer
- **Tech**: MySQL 8.0 or PostgreSQL 15.
- **ORM**: Prisma or TypeORM.
- **Design**: Normalized relational schema (3NF).

### Integration Layer
- **Payment**: Paymob/Fawry (Egypt), Stripe (International).
- **Notifications**: SendGrid (Email), Twilio (SMS).
- **Storage**: AWS S3 or MinIO for attachments.

---

## 2. Admin Dashboard Architecture

The Admin Panel serves as the central nervous system for Scada Tech.

### Modules
1.  **Overview**: KPI Cards (Sales, Active Orders, Tickets), Revenue Charts, Activity Feed.
2.  **CMS (Content Management)**:
    - Edit Home Page Hero section.
    - Manage Blog posts.
    - Update Contact details.
3.  **Service Catalog**:
    - CRUD operations for Services.
    - Toggle Active/Inactive status.
4.  **Order Management**:
    - Workflow: New -> In Progress -> Completed.
    - Invoice generation trigger.
5.  **Support Tickets**:
    - SLA Tracking.
    - Priority-based filtering.
6.  **User Management**:
    - RBAC (Role-Based Access Control).
    - Password Resets.
7.  **File Manager**:
    - Centralized asset repository for images and documents.

### Navigation Structure (Sidebar)
- **Dashboard** (Home)
- **Sales & Orders**
- **Services Catalog**
- **Support Tickets**
- **Content (CMS)**
- **File Manager**
- **Users & Roles**
- **Settings**

---

## 3. Roles & Permissions Matrix

| Permission | Super Admin | Sales Staff | Support Agent | Content Manager |
|------------|-------------|-------------|---------------|-----------------|
| **Global Access** | ✅ | ✅ | ✅ | ✅ |
| **Manage Users** | ✅ | ❌ | ❌ | ❌ |
| **View Financials**| ✅ | ✅ | ❌ | ❌ |
| **Edit Content** | ✅ | ❌ | ❌ | ✅ |
| **Manage Services**| ✅ | ✅ | ❌ | ❌ |
| **Process Orders** | ✅ | ✅ | ❌ | ❌ |
| **Resolve Tickets**| ✅ | ❌ | ✅ | ❌ |
| **Upload Files** | ✅ | ✅ | ✅ | ✅ |

---

## 4. API Endpoints Structure (Admin)

- `GET /api/v1/admin/stats` - Dashboard KPIs.
- `POST /api/v1/admin/cms/update` - Update website copy.
- `POST /api/v1/admin/files/upload` - Multipart file upload.
- `PATCH /api/v1/admin/users/:id/role` - Change user role.
- `GET /api/v1/admin/logs` - Fetch system audit logs.

---

## 5. Security Best Practices

1.  **Authentication**: 
    - Use **JWT (JSON Web Tokens)** with short expiration (15 mins) and Refresh Tokens (7 days).
    - **bcrypt** or **Argon2** for password hashing.
2.  **Authorization**:
    - Implement **RBAC (Role-Based Access Control)** middleware.
    - Validate resource ownership (e.g., Client A cannot view Client B's order).
3.  **Data Protection**:
    - **HTTPS/TLS** encryption for all traffic.
    - Input validation using **DTOs** (Data Transfer Objects) and libraries like `class-validator`.
    - SQL Injection prevention via **ORM/Prepared Statements**.
4.  **Infrastructure**:
    - **Rate Limiting** to prevent DDoS and brute-force attacks.
    - **Audit Logging** for all critical actions (Login, Payment, Data Deletion).
    - Regular automated backups.

---

## 6. Full SQL Schema

(See previous documentation for core tables. Additions for CMS/Files below)

```sql
CREATE TABLE cms_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  key_name VARCHAR(100) UNIQUE,
  value_en TEXT,
  value_ar TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE media_files (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  filename VARCHAR(255),
  file_url VARCHAR(255),
  mime_type VARCHAR(100),
  size_kb INT,
  uploaded_by BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploaded_by) REFERENCES users(id)
);
```