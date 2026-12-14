# Pet Store

A full-stack product management web app built with **React + TypeScript** on the front end and **ASP.NET Core Web API + Entity Framework Core + SQL Server** on the back end.

> Learning project to practice building a RESTful API in C# and consuming it from a modern React front end.

## Features

- Product list page with title, brand, and relative creation/update time (e.g. "an hour ago")
- Add product page
- Edit button on each product (the edit page itself is still on the roadmap)
- RESTful API for managing products (ASP.NET Core Web API)
- Interactive API documentation with Scalar (OpenAPI)
- Database schema managed with EF Core Code-First migrations
- Responsive UI: navbar with a hamburger menu on mobile
- CORS configured so the React app can call the API during development
- Success/error alerts with SweetAlert2

## Tech Stack

| Layer | Technologies |
|---|---|
| Front end | React, TypeScript, React Router, Axios, Material UI, SCSS, Moment.js, SweetAlert2 |
| Back end | C#, ASP.NET Core Web API, Entity Framework Core, LINQ, OpenAPI + Scalar |
| Database | Microsoft SQL Server |
| Tools | Visual Studio, VS Code, Scalar, Postman, Git/GitHub |

## Project Structure

```
pet-store-react-ts-dotnet/
├── frontend/                 # React + TypeScript (Create React App)
│   └── src/
│       ├── components/navbar/    # Navbar component and styles
│       ├── pages/                # home, products, add-product pages
│       ├── constants/            # API base URL
│       ├── types/                # shared TypeScript types (IProduct)
│       └── _mixins.scss          # reusable SCSS mixins
└── backend/                  # ASP.NET Core Web API
    ├── Controllers/              # API controllers
    ├── Entity/                   # ProductEntity
    ├── Migrations/               # EF Core migrations
    ├── appsettings.json          # connection string
    └── Program.cs                # services, CORS, OpenAPI/Scalar, middleware
```

> Adjust folder names to match your repository.

## Data Model

```csharp
public class ProductEntity
{
    public long Id { get; set; }
    public string Brand { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
```

Matching TypeScript type:

```ts
export interface IProduct {
  id: number;
  brand: string;
  title: string;
  createdAt: string; // ISO 8601 date string
  updatedAt: string;
}
```

## Getting Started

### Prerequisites

- [.NET SDK](https://dotnet.microsoft.com/download) 9.0 or later (the built-in OpenAPI support used by Scalar requires .NET 9+)
- [Node.js](https://nodejs.org/) (LTS) and npm
- SQL Server (LocalDB, Express, or full edition; on macOS/Linux use SQL Server in Docker)
- EF Core CLI tool:

  ```bash
  dotnet tool install --global dotnet-ef
  ```

### 1. Back end

1. Open the `backend` folder in Visual Studio (or use the terminal).
2. Set your connection string in `appsettings.json`:

   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=.\\<your-instance-name>;Database=PetStoreDb;Trusted_Connection=True;TrustServerCertificate=True"
   }
   ```

   Change `Server` to match your SQL Server:

   | SQL Server | `Server` value |
   |---|---|
   | Default instance | `localhost` |
   | SQL Server Express | `localhost\\SQLEXPRESS` |
   | LocalDB (Windows only) | `(localdb)\\MSSQLLocalDB` |
   | Docker (SQL auth) | `localhost,1433;User Id=sa;Password=<your-password>` (remove `Trusted_Connection`) |

   > Remember to escape the backslash (`\\`) inside JSON.

3. Create the database from the migrations (run from the `backend` folder, where the `.csproj` is):

   ```bash
   dotnet ef database update
   ```

   (or run `Update-Database` in the Package Manager Console)

4. Trust the development HTTPS certificate (first time only):

   ```bash
   dotnet dev-certs https --trust
   ```

5. Run the API with the HTTPS profile:

   ```bash
   dotnet run --launch-profile https
   ```

   The port comes from `Properties/launchSettings.json` (this README assumes `https://localhost:7122`). Check the console output for the real URL.

6. Open the API docs (Development environment only):

   - Scalar UI: `https://localhost:7122/scalar/v1`
   - OpenAPI document: `https://localhost:7122/openapi/v1.json`

#### Setting up Scalar (replacing Swagger)

Remove the Swashbuckle package if it is installed, then add:

```bash
dotnet remove package Swashbuckle.AspNetCore
dotnet add package Microsoft.AspNetCore.OpenApi
dotnet add package Scalar.AspNetCore
```

In `Program.cs`:

```csharp
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddOpenApi();            // replaces AddSwaggerGen()

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();                     // /openapi/v1.json
    app.MapScalarApiReference();          // /scalar/v1  (replaces UseSwagger/UseSwaggerUI)
}

app.UseHttpsRedirection();
app.UseCors();                            // before MapControllers
app.MapControllers();
app.Run();
```

Also remove `AddEndpointsApiExplorer()`, `UseSwagger()` and `UseSwaggerUI()` if they are still there.

### 2. Front end

1. Open the `frontend` folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Check that the API base URL in `src/constants/url.constants.ts` matches your running API (e.g. `https://localhost:7122`).
4. Start the app:

   ```bash
   npm start
   ```

   The app runs on `http://localhost:3000`.

> If the browser shows a certificate warning for `https://localhost:7122`, run `dotnet dev-certs https --trust` or open the API URL once and accept the development certificate.

### CORS

The API must allow the React dev origin, otherwise the browser blocks every request:

```csharp
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy => policy
        .WithOrigins("http://localhost:3000")
        .AllowAnyHeader()
        .AllowAnyMethod());
});
```

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get one product (needed for the edit page) |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/{id}` | Update a product |
| DELETE | `/api/products/{id}` | Delete a product |

> The paths above are examples. Open Scalar (`/scalar/v1`) to see the exact routes of your controller and adjust this table.

## Troubleshooting

| Problem | Fix |
|---|---|
| `dotnet ef` is not recognized | Install the tool: `dotnet tool install --global dotnet-ef`, and make sure the project references `Microsoft.EntityFrameworkCore.Design` |
| `/scalar/v1` returns 404 | Check that the app runs in the `Development` environment and that `MapScalarApiReference()` is called |
| `AddOpenApi` does not exist | You are on .NET 8 or earlier; upgrade to .NET 9+ |
| Cannot connect to SQL Server | Check the `Server` value, that the SQL Server service is running, and keep `TrustServerCertificate=True` for local development |
| Browser says "CORS policy" or "Network Error" | Add the `http://localhost:3000` origin, call `UseCors()` before `MapControllers()`, and accept the HTTPS dev certificate |
| `https://localhost:7122` refuses the connection | `dotnet run` may have used the HTTP profile; use `--launch-profile https` or check the port in `launchSettings.json` |
| Relative time shows "in X hours" or the wrong hour | SQL Server returns dates with no timezone marker. Store with `DateTime.UtcNow` and parse on the front end with `moment.utc(value).fromNow()` |

## What I Learned

- Building and structuring a REST API with ASP.NET Core and EF Core Code-First migrations
- Documenting an API with OpenAPI and Scalar
- Why CORS is needed and how to configure it for a separate front-end origin
- Keeping C# models and TypeScript interfaces consistent (e.g. `long` id vs `number`)
- Handling date/time with UTC to avoid timezone issues
- Writing responsive layouts with SCSS (mixins, media queries)

## Roadmap

- [x] Product list page
- [x] Add product page
- [ ] Edit product
- [ ] Delete product with confirmation
- [ ] Pagination and search
- [ ] Authentication (see the JwtAuthDotNet project)
- [ ] Migrate from Create React App (deprecated) to Vite
- [ ] Replace Moment.js (maintenance mode) with date-fns or Day.js

## Author

**Jirawat Jaipean** - [GitHub](https://github.com/Newbie382)
