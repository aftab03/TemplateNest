
# TemplateNest - Premium Web Marketplace

TemplateNest is a comprehensive, full-stack style web template marketplace built with React and Tailwind CSS. It features a complete e-commerce flow, an advanced admin dashboard, an AI-powered sales assistant, and robust customization tools.

## 🚀 Key Features

### 🛒 Marketplace & E-Commerce
*   **Dynamic Catalog**: Filter templates by category, technology, features, and color palette.
*   **Tiered Pricing**: Flexible pricing models (Basic, Dev Service, Fully Managed).
*   **Cart & Checkout**: Multi-step checkout process with persistent cart state.
*   **Wishlist**: Save templates for later viewing.

### 🎨 Customization Wizard
*   **Interactive Editor**: Customize template branding (logo, colors, fonts) before purchase.
*   **Live Preview**: Real-time visualization of changes.
*   **Device Simulation**: View templates on Desktop, Tablet, and Mobile viewports.

### 🛡️ Admin Dashboard
*   **Template Management**: Full CRUD operations with detailed metadata (SEO, Tech Specs, Media).
*   **Order & Invoice System**: Manage client orders, track status, and generate invoices.
*   **CMS**: Create and publish dynamic pages (e.g., Privacy Policy, Terms).
*   **User Management**: Manage roles, statuses, and user data.
*   **Package Management**: Configure pricing tiers and service inclusions dynamically.

### 🤖 AI Integration
*   **NestBot**: A Google Gemini-powered sales assistant that guides users and recommends templates based on inventory data.

## 🛠️ Technical Stack

*   **Frontend**: React 18, React Router v6
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **Charts**: Recharts
*   **AI**: Google GenAI SDK (Gemini)
*   **State Management**: Custom `useLocalStorage` hook for persistence

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/templatenest.git
    cd templatenest
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env` file in the root directory and add your Google Gemini API Key:
    ```env
    REACT_APP_GEMINI_API_KEY=your_api_key_here
    ```
    *Note: The current build uses `process.env.API_KEY` injected by the build environment. Adjust `services/geminiService.ts` if running locally.*

4.  **Start the development server**
    ```bash
    npm start
    ```

## 🔐 Default Credentials

To access the Admin Dashboard for testing:

*   **Email**: `admin@templatehub.com`
*   **Password**: `admin123`

To access the Customer Account:

*   **Email**: `customer@templatehub.com`
*   **Password**: `customer123`

## 📁 Project Structure

*   `src/components`: Reusable UI components (TemplateCard, ChatBot, etc.)
*   `src/pages`: Main route views (Home, Cart, AdminDashboard, etc.)
*   `src/pages/admin`: Admin-specific sub-views (TemplateManager, OrderManager, etc.)
*   `src/hooks`: Custom React hooks (`useLocalStorage`)
*   `src/services`: External service integrations (Gemini AI)
*   `src/types.ts`: TypeScript interfaces and shared constants

## 📄 License

This project is licensed under the MIT License.
