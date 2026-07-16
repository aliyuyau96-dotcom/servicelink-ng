# ServiceLink NG

🔗 **Connecting You to Trusted Services**

A modern web platform to discover, connect, and book trusted service professionals across Nigeria.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

✅ Search for services by category and location  
✅ Browse featured businesses with ratings and reviews  
✅ Explore services by state across Nigeria  
✅ Direct contact via call, WhatsApp, and directions  
✅ Verified and top-rated business listings  
✅ User testimonials and reviews  
✅ Partner registration CTA  
✅ Fully responsive design  
✅ Modern UI with smooth interactions  

## 🛠 Tech Stack

- **Frontend Framework**: React 18.2.0
- **Routing**: React Router DOM 6.20.0
- **Icons**: React Icons 4.12.0
- **HTTP Client**: Axios 1.6.2
- **Styling**: CSS3 with Flexbox & Grid
- **Build Tool**: Create React App

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aliyuyau96-dotcom/servicelink-ng.git
   cd servicelink-ng
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
servicelink-ng/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Search.jsx
│   │   ├── Categories.jsx
│   │   ├── FeaturedBusinesses.jsx
│   │   ├── BrowseByState.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Testimonials.jsx
│   │   ├── PartnerCTA.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── App.css
│   │   ├── Navigation.css
│   │   ├── Hero.css
│   │   ├── Search.css
│   │   ├── Categories.css
│   │   ├── FeaturedBusinesses.css
│   │   ├── BrowseByState.css
│   │   ├── WhyChooseUs.css
│   │   ├── Testimonials.css
│   │   ├── PartnerCTA.css
│   │   └── Footer.css
│   ├── App.jsx
│   └── index.js
├── package.json
├── .gitignore
└── README.md
```

## 📜 Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

## 🎨 Color Scheme

- **Primary Color**: `#ff6b35` (Orange)
- **Secondary Color**: `#667eea` (Purple-Blue)
- **Accent**: `#764ba2` (Purple)
- **Text**: `#333` (Dark Gray)
- **Background**: `#f9f9f9` (Light Gray)
- **Success**: `#27ae60` (Green)
- **Info**: `#3498db` (Blue)

## 🔧 Customization

### Adding New Components

1. Create a new file in `src/components/`
2. Import and add to `src/App.jsx`
3. Create corresponding CSS file in `src/styles/`

### Modifying Data

All business data is hardcoded in the respective components. To integrate with a backend:

1. Replace static arrays with API calls using Axios
2. Update component state management
3. Add loading and error states

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile (320px - 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (1024px+)

## 🚧 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication & registration
- [ ] Business profile dashboard
- [ ] Advanced search filters
- [ ] Rating and review system
- [ ] Payment integration
- [ ] Real-time notifications
- [ ] Multi-language support
- [ ] Analytics dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

For inquiries or support, please contact us at:
- Email: support@servicelink-ng.com
- WhatsApp: +234-800-XXXX

---

**Made with ❤️ for Nigeria**
