# Recruiting Website

This project is a recruiting website that consists of two main parts: the frontend and the backend.

## Project Structure

The project is organized as follows:

```
recruiting-website
├── Client          # Frontend React application
│   ├── public      # Public assets
│   ├── src         # Source code for the React app
│   ├── package.json # NPM configuration for the frontend
│   ├── tsconfig.json # TypeScript configuration for the frontend
│   └── README.md   # Documentation for the frontend
├── CoreNova        # Backend application
│   ├── src         # Source code for the backend
│   ├── package.json # NPM configuration for the backend
│   ├── tsconfig.json # TypeScript configuration for the backend
│   └── README.md   # Documentation for the backend
└── README.md       # Documentation for the overall project
```

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the `Client` directory and install dependencies:
   ```
   cd Client
   npm install
   ```

3. Navigate to the `CoreNova` directory and install dependencies:
   ```
   cd ../CoreNova
   npm install
   ```

### Running the Application

- To run the frontend:
  ```
  cd Client
  npm start
  ```

- To run the backend:
  ```
  cd CoreNova
  npm start
  ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.