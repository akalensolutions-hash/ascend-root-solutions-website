 # Ascend Root Solutions - Cybersecurity & Technology Company Website

A modern, secure, and premium website for Ascend Root Solutions, a cybersecurity & startup technology company.

## 🌱 Project Overview

**Tagline:** Rooted in Trust. Rising with Technology.

This website showcases comprehensive cybersecurity services and technology development solutions for individuals and businesses.

## 🛡 Our Services

### 🔐 Personal Cyber Security Services
- Mobile Security Scanning
- Home Network Security
- Social Media Protection
- Anti Spyware Protection
- Ransomware Protection
- Malware Prevention
- Cloud Storage Solution
- Data Backup Solution
- Password Manager Setup
- Safe Browsing / VPN Setup
- Dark Web Monitoring
- Cyber Awareness Support
- Cyber Incident Support

### 🏢 Business Cyber Security Services
- Vulnerability Assessment
- Web Application Penetration Testing
- Mobile Application Penetration Testing
- API Application Penetration Testing
- Cloud Application Penetration Testing
- Network Security
- Phishing & Fraud Protection Strategy
- Employee Cyber Awareness Training

### 🚀 Startup Tech Development Services
- Business Website Development
- E-commerce Website Development
- Android & iOS Mobile App Development
- Admin Dashboards
- CRM Integrations
- API Integrations
- SEO-Optimized Structure
- Device Responsive UI Design

## ⚙ Technology Stack

### Frontend
- **React.js** - Modern JavaScript framework
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **React Router** - Client-side routing

### Backend
- **PHP** - Server-side scripting language
- **MySQL** - Database

### 🔒 Security Features

- **SSL Encryption**: Ensures secure communication between client and server.
- **Secure API structure**: Designed to protect data integrity and confidentiality.
- **Input Validation and Sanitization**: All user inputs are validated and sanitized to prevent common vulnerabilities.
- **Rate Limiting**: API endpoints are protected against abuse (implementation depends on web server/PHP configuration).
- **CORS Protection**: Configured to allow requests only from authorized origins.
- **SQL Injection Prevention**: Parameterized queries or ORMs should be used in PHP to prevent SQL injection.
- **XSS Protection**: Implemented through proper output encoding and Content Security Policy headers.
- **Cookie Consent Banner**: A user-friendly banner is displayed to obtain consent for cookie usage, enhancing privacy compliance.
- **CSRF Protection**: Anti-CSRF tokens should be used for state-changing requests.
- **Password Hashing**: Passwords should be securely hashed using strong algorithms (e.g., `password_hash()` in PHP).

## 📁 Project Structure

```
ascend-root-solutions/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main App component
│   │   └── index.js       # Entry point
│   ├── package.json
│   └── tailwind.config.js
├── public_html/            # Publicly accessible files, including client build and API files
│   ├── api/
│   │   ├── career.php
│   │   ├── config.php
│   │   └── contact.php
│   ├── static/
│   ├── .htaccess
│   ├── asset-manifest.json
│   ├── index.html
│   └── ... (other static assets)
├── database/
│   └── schema.sql        # Database schema
├── package.json           # Root package.json
├── .env.example          # Environment variables template
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- PHP (v7.4 or higher)
- MySQL (v8 or higher)
- Node.js (v14 or higher)
- npm or yarn
- A web server (e.g., Apache, Nginx) with PHP support

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ascend-root-solutions
   ```

2. **Install client dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Set up environment variables for client**
   ```bash
   cp client/.env.example client/.env
   # Edit client/.env if necessary
   ```

4. **Configure PHP backend**
   - Ensure your web server (Apache/Nginx) is configured to serve the `public_html` directory.
   - PHP files in `api/` and `public_html/api/` will be handled by the web server.

5. **Set up the database**
   ```bash
   mysql -u root -p < database/schema.sql
   ```

6. **Start the development server for the client**
   ```bash
   cd client
   npm start
   ```
   This will start the frontend development server (http://localhost:3000). The PHP backend will be served by your web server.

### Production Deployment

1. **Build the frontend**
   ```bash
   cd client
   npm run build
   cd ..
   ```

2. **Deploy the application**
   - Copy the contents of the `public_html` directory to your web server's document root.
   - Ensure your web server is configured to serve PHP files and the `public_html` directory.

## 🔧 Configuration

### Environment Variables

The client-side application might use environment variables during its build process. Create a `.env` file in the `client/` directory if needed for client-specific configurations.

For the PHP backend, database credentials are typically configured directly in PHP files (e.g., `api/config.php`) or through server-level environment variables.

```env
# Database Configuration (Example for client-side build or local PHP setup)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=ascend_root_solutions
```

### Analytics

Google Analytics has been integrated into `public_html/index.html` for website usage tracking. Please replace `YOUR_GA_MEASUREMENT_ID` with your actual Google Analytics Measurement ID in `public_html/index.html`.

### Database Setup

1. Create a MySQL database named `ascend_root_solutions`
2. Import the schema from `database/schema.sql`
3. Update database credentials in `.env` file

## 🔒 Security Features

- **Input Validation**: All user inputs are validated and sanitized
- **Rate Limiting**: API endpoints are protected against abuse
- **SQL Injection Prevention**: Parameterized queries are used
- **XSS Protection**: Content Security Policy headers
- **CORS Protection**: Configured for production domains

- **Password Hashing**: bcryptjs for secure password storage

## 📱 Responsive Design

The website is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile devices

## 🎨 Design Features

- **Modern UI**: Clean, professional design
- **Brand Colors**: Dark Blue (Trust & Security), Green (Root & Growth)
- **Typography**: Inter and Poppins fonts
- **Animations**: Smooth transitions and micro-interactions
- **Loading Screen**: Professional loading animation
- **SEO Optimized**: Meta tags and structured data

## 📞 Contact Information

- **Email**: support@ascendroot.com
- **Phone**: +91 78518 01381
- **WhatsApp**: Available for quick consultations

## 🌐 Pages

1. **Home** - Hero section and service overview
2. **About Us** - Company story and values
3. **Personal Cyber Security** - Individual security services
4. **Business Cyber Security** - Enterprise security solutions
5. **Startup Tech Development** - Technology development services
6.
7. **Contact Us** - Secure contact form and information

## 🛠 Development Scripts

- `npm start` (in `client/` directory) - Start the frontend development server
- `npm run build` (in `client/` directory) - Build frontend for production

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For any questions or support regarding this website, please contact:
- Email: support@ascendroot.com
- Phone: +91 78518 01381

---

**Ascend Root Solutions** - Rooted in Trust. Rising with Technology. 🌱
