# ⚡ PokéDex Full-Stack Dictionary

A full-stack Pokémon Dictionary web application built with **React.js** and **C# (.NET 11)**. It integrates with the [PokéAPI](https://pokeapi.co/) to fetch, process, and display detailed Pokémon data through a clean RESTful backend and an interactive frontend dashboard.

---

## 🛠️ Tech Stack

* **Frontend:** React.js (Vite)
* **Backend:** C# / ASP.NET Core Web API (.NET 11)
* **API Documentation:** Swagger / OpenAPI
* **Testing:** xUnit (`BackendUnitTests`)
* **External Data Source:** [PokéAPI](https://pokeapi.co/)

---

## 🚀 Getting Started

Follow the instructions below to run the backend server, frontend client, and unit test suite locally via **Command Prompt**.

### 1. Run the Backend (C# .NET 11)

1. Open Command Prompt and navigate to the backend directory:
   ```cmd
   cd backend
   ```
2. Start the API server with hot-reload enabled:
   ```cmd
   dotnet watch run
   ```
   *(Alternatively, use `dotnet run`)*
3. Open your browser and explore the interactive API documentation via Swagger:
   ```text
   http://localhost:5096/swagger/index.html
   ```

---

### 2. Run the Frontend (React.js)

1. Open a **new** Command Prompt window and navigate to the frontend application directory:
   ```cmd
   cd frontend/my-dashboard
   ```
2. Start the development server:
   ```cmd
   npm run dev
   ```
3. Open your browser and view the application at:
   ```text
   http://localhost:5173/
   ```

---

## 🧪 Running Unit Tests

To verify backend logic and API behavior using the test suite:

1. Open Command Prompt and navigate to the backend directory:
   ```cmd
   cd backend
   ```
2. Execute the unit test project:
   ```cmd
   dotnet test .\BackendUnitTests\BackendUnitTests.csproj
   ```
   For per-test pass/fail names, run with normal console verbosity:
   ```cmd
   dotnet test .\BackendUnitTests\BackendUnitTests.csproj --logger "console;verbosity=normal"
   ```
3. Review the test execution summary and pass/fail results directly in the Command Prompt output.

---

## 🛑 Stopping the Servers

To safely shut down either the running backend or frontend process:

1. Click into the active Command Prompt window running the service.
2. Press **`Ctrl + C`**.
3. When prompted (`Terminate batch job (Y/N)?`), type **`Y`** and press **`Enter`**.

---

## 🙏 Acknowledgments

* Pokémon data and sprites provided by [PokéAPI](https://pokeapi.co/).