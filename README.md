# PharmaCare - Comprehensive Pharmacy Management System

A modern, full-featured pharmacy management application built with Next.js, React, and Tailwind CSS. This system provides complete functionality for managing inventory, sales, customers, suppliers, and generating comprehensive reports.

## 🚀 Features

### 📊 Dashboard
- Real-time overview of key pharmacy metrics
- Quick access to important statistics (total medicines, low stock alerts, daily sales, etc.)
- Recent sales and low stock alerts
- Quick action buttons for common tasks

### 💊 Inventory Management
- Complete medicine inventory tracking
- Add, edit, and delete medicines
- Stock level monitoring with low stock alerts
- Expiry date tracking with warnings
- Batch number and manufacturer tracking
- Pricing management (unit price and selling price)
- Search and filter functionality

### 💰 Sales & Billing
- Point-of-sale interface for processing sales
- Shopping cart functionality
- Customer selection for transactions
- Real-time inventory updates
- Sales history tracking
- Receipt generation

### 👥 Customer Management
- Customer database with detailed profiles
- Contact information and medical history
- Allergy tracking for safety
- Purchase history and spending analysis
- Customer search and filtering

### 🏢 Supplier Management
- Supplier database with contact details
- Payment terms tracking
- Supplier-medicine relationship mapping
- Communication tools and order management

### 📈 Reports & Analytics
- **Sales Reports**: Revenue analysis, transaction summaries, top-selling medicines
- **Inventory Reports**: Stock levels, category breakdowns, expiry alerts
- **Customer Reports**: Customer analysis, purchase patterns, loyalty metrics
- **Financial Summary**: Comprehensive financial overview and KPIs
- Date range filtering for all reports
- Export capabilities

## 🛠️ Technology Stack

- **Framework**: Next.js 15.3.4
- **Frontend**: React 18.3.1
- **Styling**: Tailwind CSS 4.0.15
- **Icons**: Lucide React
- **Charts**: Recharts (for future enhancements)
- **Date Handling**: date-fns
- **Storage**: Browser localStorage (can be extended to database)

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pharmacy-management-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
npm start
```

## 📱 Usage

### Initial Setup
1. The app comes with sample data to get you started
2. Navigate through different sections using the sidebar menu
3. Add your own medicines, customers, and suppliers
4. Start processing sales and generating reports

### Key Workflows

#### Adding New Medicine
1. Go to Inventory → Add New Medicine
2. Fill in all required details (name, category, manufacturer, etc.)
3. Set appropriate stock levels and pricing
4. Save to add to inventory

#### Processing a Sale
1. Go to Sales & Billing
2. Select a customer from the dropdown
3. Search and add medicines to cart
4. Review cart and adjust quantities if needed
5. Process sale to complete transaction

#### Generating Reports
1. Navigate to Reports & Analytics
2. Select date range for analysis
3. Choose from different report types (Sales, Inventory, Customer, Financial)
4. View detailed metrics and insights

## 🎨 UI/UX Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern Interface**: Clean, professional design with intuitive navigation
- **Dark/Light Theme**: Professional blue color scheme
- **Interactive Elements**: Hover effects, transitions, and feedback
- **Modal Forms**: Streamlined data entry experience
- **Search & Filter**: Quick access to information
- **Status Indicators**: Visual alerts for low stock, expiring medicines, etc.

## 🔧 Customization

### Adding New Features
The app is built with modularity in mind. To add new features:

1. Create new page components in the `app/` directory
2. Add navigation links in `app/layout.jsx`
3. Implement data persistence using localStorage or integrate with a database
4. Style using existing Tailwind CSS classes

### Data Storage
Currently uses browser localStorage. To integrate with a database:

1. Replace localStorage calls with API endpoints
2. Set up backend database (PostgreSQL, MongoDB, etc.)
3. Implement authentication and user management
4. Add data validation and error handling

## 📊 Sample Data

The app includes sample data for:
- 3 sample medicines with different stock levels
- 3 sample customers with contact information
- 3 sample suppliers with business details
- Demo sales transactions for testing reports

## 🔒 Security Considerations

For production use, consider implementing:
- User authentication and authorization
- Data encryption for sensitive information
- Input validation and sanitization
- HTTPS enforcement
- Regular security audits

## 🚀 Future Enhancements

Potential features for future versions:
- Multi-user support with role-based access
- Barcode scanning for inventory management
- Prescription management system
- Integration with insurance providers
- Mobile app companion
- Advanced analytics and AI insights
- Automated reordering system
- Print receipt functionality

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support and questions, please open an issue in the repository or contact the development team.

---

**PharmaCare** - Making pharmacy management simple, efficient, and modern.
