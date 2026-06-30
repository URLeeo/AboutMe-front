# AboutMe Frontend

Next.js 14 frontend for the ASP.NET Core 8 AboutMeApp REST API.

## Run locally

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:5179
```

Open `http://localhost:3000`.

## Backend connection

The API layer uses the backend's actual routes:

- `POST /api/Auths/login`
- `POST /api/Auths/register`
- `POST /api/Auths/refresh-token?refreshtoken=...`
- `/api/UserProfiles`
- `/api/SocialMedias`
- `/api/Templates`
- `/api/v1/Educations`
- `/api/v1/Experiences`
- `/api/v1/Certificates`
- `/api/Roles`

If the ASP.NET Core backend does not already allow the frontend origin, enable CORS during development:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

app.UseCors("Frontend");
```

## Structure

- `src/app` contains App Router pages and route layouts.
- `src/components` contains reusable layout, form, CV, and UI components.
- `src/lib/api` contains typed Axios service modules.
- `src/store` contains Zustand auth state.
- `src/types` mirrors backend DTOs and shared response wrappers.
