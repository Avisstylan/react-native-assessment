# Product & Inventory Management App

A React Native mobile application for managing products and inventory. This project was developed as part of a technical assessment to demonstrate practical mobile application development, API integration, state management, reusable components, form validation, and business logic.

## 1. Project Overview

The Product & Inventory Management application provides a simple interface for managing product information, monitoring stock levels, and viewing inventory movement history.

The application integrates with a custom REST API and uses Redux Toolkit for centralized state management.

**Key objectives:**
- Implement complete product CRUD operations.
- Display dashboard summaries using API data.
- Provide product search, filtering, and sorting.
- Implement reusable UI components and maintainable architecture.
- Handle API requests, loading states, and errors.
- Validate forms using React Hook Form and Zod.
- Display inventory status and adjustment history.

## 2. Features

### Dashboard
- Displays total products.
- Displays total inventory units.
- Shows low-stock products.
- Shows out-of-stock products.
- Retrieves dashboard information dynamically through the REST API.

### Product Management
- Create new products.
- View product details.
- Update existing product information.
- Delete products with confirmation.
- Retrieve product listings from the backend.
- Maintain consistent product information across screens.

### Product Discovery
- Search products by name.
- Search products by SKU.
- Filter products by category.
- Filter products by stock status.
- Sort products by name.
- Sort products by selling price.
- Pull-to-refresh functionality.

### Inventory Management
- Display current stock quantities.
- Display minimum stock thresholds.
- Identify low-stock products.
- Identify out-of-stock products.
- Display inventory adjustment history retrieved from the API.

**Stock status rules:**
- **In Stock:** Current stock is greater than the minimum stock threshold.
- **Low Stock:** Current stock is less than or equal to the minimum stock threshold.
- **Out of Stock:** Current stock is zero.

### Inventory History
The application retrieves and displays inventory movement history through API integration.

History information includes the available adjustment details returned by the backend.

### Form Validation
- React Hook Form for form management.
- Zod for schema-based validation.
- Reusable form components.
- Validation feedback for invalid form inputs.

### API and Error Handling
- Centralized Axios configuration.
- Request and response interceptors.
- Bearer token authorization.
- API timeout configuration.
- Unauthorized response handling.
- Server error handling.
- Loading, empty, and error states.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React Native 0.88.1 | Mobile application development |
| React 19.3 | UI rendering |
| TypeScript 6 | Type safety |
| Redux Toolkit | State management |
| React Redux | Redux integration |
| Redux Persist | State persistence |
| AsyncStorage | Local storage |
| React Navigation 7 | Application navigation |
| Axios | REST API integration |
| React Hook Form | Form management |
| Zod | Form validation |
| react-native-dotenv | Environment configuration |
| date-fns | Date formatting |
| Jest | Testing framework |

## 4. Project Architecture

The project follows a modular structure with separate directories for screens, components, navigation, services, state management, models, and validation schemas.

```text
Assessment/
│
├── assets/
│   ├── Common/
│   ├── Home/
│   └── Products/
│
├── src/
│   ├── Components/
│   │
│   ├── Models/
│   │   ├── AuthModal.ts
│   │   ├── HomeModal.ts
│   │   ├── InventoryModel.ts
│   │   └── ProductModel.ts
│   │
│   ├── Navigation/
│   │   ├── BottomNavigation.tsx
│   │   └── MainNavigation.tsx
│   │
│   ├── Redux/
│   │   ├── reduxHooks.ts
│   │   └── Store.tsx
│   │
│   ├── Schemas/
│   │   ├── authSchema.ts
│   │   └── productSchema.ts
│   │
│   ├── Screens/
│   │   ├── Home.tsx
│   │   └── Splash.tsx
│   │
│   ├── Services/
│   │   ├── axiosClient.tsx
│   │   ├── navigationServices.tsx
│   │   └── serviceUrls.tsx
│   │
│   └── Utils/
│       ├── mockData.ts
│       └── stockUtils.ts
│
├── android/
├── ios/
├── App.tsx
├── package.json
├── tsconfig.json
├── babel.config.js
└── README.md
```

### Architecture Overview

**Components:** Reusable UI components shared across application screens.

**Screens:** Application screens responsible for displaying product and dashboard information.

**Navigation:** Centralized navigation configuration using React Navigation.

**Redux:** Centralized application state management using Redux Toolkit.

**Models:** TypeScript models and interfaces for application data.

**Schemas:** Zod validation schemas for authentication and product forms.

**Services:** API configuration, Axios instance, endpoint management, and navigation services.

**Utils:** Shared utility functions, stock-related calculations, and supporting data.

## 5. API Integration

The application communicates with a custom REST API using Axios.

API calls are organized into a centralized service layer to avoid placing HTTP request logic directly inside UI components.

### API Configuration

The API base URL is configured using environment variables.

Example:

```env
API_BASE_URL=https://your-backend-url.com/
```

### Configured API Endpoints

| Module | Endpoint |
|---|---|
| Authentication | `api/auth/register` |
| Login | `api/auth/login` |
| Dashboard | `api/dashboard` |
| Product listing | `api/products` |
| Product details | `api/products` |
| Add product | `api/products` |
| Update product | `api/products` |
| Delete product | `api/products` |
| Product history | `api/products` |

The actual HTTP methods and resource identifiers are determined by the backend API contract.

### Axios Interceptors

The centralized Axios instance handles:

- Automatically attaching access tokens.
- Setting common request headers.
- Handling unauthorized responses.
- Attempting access-token refresh.
- Retrying failed requests after token refresh.
- Handling multiple concurrent unauthorized requests using a request queue.
- Displaying server error messages.

The API timeout is configured to 15 seconds.

## 6. State Management

Redux Toolkit is used to manage application-wide state.

The Redux architecture helps maintain consistent data across different screens and simplifies handling asynchronous API operations.

Redux Persist and AsyncStorage dependencies are included for state persistence.

## 7. Form Validation

React Hook Form and Zod are used together to manage and validate product forms.

This approach provides:

- Centralized validation schemas.
- Type-safe form handling.
- Reusable form fields.
- Validation error feedback.
- Better separation of form logic and UI components.

## 8. Installation and Setup

### Prerequisites

Make sure the development environment includes:

- Node.js 22.11.0 or later.
- npm or Yarn.
- React Native CLI development environment.
- Android Studio for Android development.
- Xcode for iOS development (macOS).

### Step 1: Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### Step 2: Navigate to the project

```bash
cd Assessment
```

### Step 3: Install dependencies

Using npm:

```bash
npm install
```

Or using Yarn:

```bash
yarn install
```

### Step 4: Configure environment variables

Create a `.env` file in the project root.

```env
API_BASE_URL=https://your-backend-url.com/
```

Replace the placeholder with your actual backend API base URL.

Do not commit private API credentials or production secrets to the repository.

### Step 5: Start Metro

```bash
npm start
```

### Step 6: Run the Android application

```bash
npm run android
```

### Step 7: Run the iOS application

Install CocoaPods dependencies if required:

```bash
cd ios
pod install
cd ..
```

Then run:

```bash
npm run ios
```

## 9. Available Scripts

| Command | Description |
|---|---|
| `npm start` | Starts Metro bundler |
| `npm run android` | Runs the Android application |
| `npm run ios` | Runs the iOS application |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs Jest tests |

## 10. Business Logic

The application includes the following business logic:

- Dashboard summary values are retrieved dynamically from the backend.
- Products can be searched using product names and SKUs.
- Product lists support category and stock-status filtering.
- Product lists can be sorted by name and price.
- Stock status is determined using current stock and minimum stock values.
- Product creation and modification are handled through API integration.
- Product deletion requires user confirmation.
- Inventory history is retrieved through the backend API.

## 11. Assumptions and Technical Decisions

- A custom REST API is used as the backend.
- API calls are centralized through an Axios service layer.
- Redux Toolkit is used for application state management.
- TypeScript is used to improve code maintainability and type safety.
- Zod schemas are used for form validation.
- Reusable components are preferred to reduce code duplication.
- Dashboard information is retrieved dynamically rather than hardcoded.

## 12. Known Limitations

The following functionality can be considered for future improvements:

- Implement stock increase and decrease operations.
- Add stock adjustment reasons.
- Maintain complete inventory adjustment workflows.
- Add automated unit and integration test coverage.
- Improve offline support and network recovery.

## 13. Future Improvements

- Implement complete inventory adjustment functionality.
- Add comprehensive test coverage using Jest and React Native Testing Library.
- Improve offline data synchronization.
- Add advanced product analytics.
- Improve inventory reporting and export functionality.
- Add role-based access control.

## 14. Conclusion

This project demonstrates practical React Native development using TypeScript, Redux Toolkit, REST API integration, reusable components, and schema-based form validation.

The application focuses on maintainability, structured API communication, consistent state management, and a user-friendly mobile experience.
