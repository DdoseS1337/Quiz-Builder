# Quiz Builder

Full-stack application for building and managing custom quizzes.  
Users can create quizzes with different question types, view all quizzes, and check quiz details.

---

## 🚀 Getting Started

### 1. Backend

Instructions → [backend/README.md](./backend/README.md)

- Tech: NestJS, Prisma, PostgreSQL
- Runs at: `http://localhost:4000`
- Swagger docs: `http://localhost:4000/api`

### 2. Frontend

Instructions → [frontend/README.md](./frontend/README.md)

- Tech: Next.js (App Router), TypeScript
- Runs at: `http://localhost:3000`
- Connects to backend via `NEXT_PUBLIC_API_URL`

---

## 🛠 Development Workflow

1. Start **backend** first (port `4000` by default).
2. Start **frontend** (port `3000` by default).
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Features

- Create quizzes with multiple question types:
  - ✅ Boolean (True/False)
  - ✅ Input (short answer)
  - ✅ Checkbox (multi-select)
- Quiz dashboard with search and delete
- Quiz detail view (read-only)
- API documented via Swagger

### Example 1: Creating a Simple Quiz via Frontend
1. Navigate to the "Create Quiz" page on the frontend.
2. Enter a quiz title, e.g., "Science Trivia".
3. Add questions:
   - Boolean: "Is the Earth flat?" (Answer: False)
   - Input: "What is the capital of France?" (Answer: "Paris")
   - Checkbox: "Select planets in our solar system" (Options: Earth, Mars, Moon; Correct: Earth, Mars)
4. Submit to save.

## 📸 Screenshots: Creating a Quiz Step-by-Step

1. **Home Dashboard**  
   ![Quiz Dashboard](./screenshots/quiz-dashboard.png)  
   *Description: Overview of all quizzes with search and delete options.*

2. **Create Quiz Form**  
   ![Create Quiz Form](./screenshots/create-quiz-form.png)  
   *Description: Adding title and questions.*

3. **Adding Boolean Question**  
   ![Boolean Question](./screenshots/add-boolean-question.png)  
   *Description: Example of a True/False question type.*

4. **Quizzes List**  
   ![Quizzes List](./screenshots/quizzes-list.png)  
   *Description: List of quizzes.*

5. **Quiz Details View**  
   ![Quiz Details](./screenshots/quiz-details.png)  
   *Description: Read-only view of the saved quiz.*