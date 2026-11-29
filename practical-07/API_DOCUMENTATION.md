# API Documentation: Academic Course Management Service
**Author:** Shanvi (Roll No: 23BCON1740)  
**Base URL (combined project):** `http://localhost:3000/practical-07/api`

**Standalone:** `http://localhost:3007/api`

**Vercel:** `https://YOUR-PROJECT.vercel.app/practical-07/api`

## Endpoints Summary

| Method | Endpoint | Description | Status Codes |
|---|---|---|---|
| `GET` | `/courses` | Retrieve list of all courses | `200 OK` |
| `GET` | `/courses/:id` | Retrieve single course details | `200 OK`, `404 Not Found` |
| `POST` | `/courses` | Create a new academic course | `201 Created`, `400 Bad Request` |
| `PUT` | `/courses/:id` | Update existing course attributes | `200 OK`, `404 Not Found` |
| `DELETE`| `/courses/:id` | Delete course from system | `200 OK`, `404 Not Found` |

### Sample JSON Request (POST /courses)
```json
{
  "code": "AI-705",
  "title": "Generative AI Architectures",
  "instructor": "Shanvi",
  "credits": 4
}
```
