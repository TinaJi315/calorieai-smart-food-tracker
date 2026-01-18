# CalorieAI - Smart Food Tracker

A smart food tracking application that uses AI to analyze food images and calculate nutritional information. Built with React, TypeScript, and Supabase.

## Features

- 📸 **AI-Powered Food Analysis**: Scan food with your camera and get instant nutritional information using Google's Gemini AI
- 📊 **Nutrition Tracking**: Track calories, protein, carbs, and fat consumption throughout the day
- 📈 **Progress Visualization**: View your daily and weekly nutrition statistics
- ⚙️ **Customizable Goals**: Set personalized daily nutrition goals based on your needs
- 💾 **Persistent Storage**: All your data is stored securely in Supabase

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **AI**: Google Gemini API
- **Build Tool**: Vite

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd calorieai---smart-food-tracker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Go to [Supabase](https://supabase.com/) and create a new project
2. Once your project is ready, go to **Project Settings** → **API**
3. Copy your **Project URL** and **anon public** API key
4. Go to the **SQL Editor** in your Supabase dashboard
5. Copy the contents of `supabase/schema.sql` and execute it in the SQL Editor
   - This will create the `users` and `meals` tables with proper Row Level Security policies

### 4. Configure Environment Variables

Create or update the `.env.local` file in the project root:

```env
GEMINI_API_KEY=your-gemini-api-key
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

**To get your Gemini API Key:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create a new API key
3. Copy and paste it into `.env.local`

### 5. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Database Schema

### Users Table
- Stores user profile information including:
  - Personal details (name, age, avatar)
  - Nutrition goals (calories, protein, carbs, fat)
  - Preferences (dietary preference, activity level)
  - Settings (notifications, reminder time)

### Meals Table
- Stores meal entries with:
  - Meal details (name, type, time)
  - Nutritional information (calories, protein, carbs, fat)
  - Image URL
  - Foreign key to user

## How It Works

1. **Scan Food**: Click the camera button and take a photo of your food
2. **AI Analysis**: Gemini AI analyzes the image and estimates nutritional values
3. **Review & Save**: Review the analysis and add it to your meal log
4. **Track Progress**: View your daily statistics and track your nutrition goals
5. **Customize**: Update your profile and nutrition goals in the settings

## Project Structure

```
calorieai---smart-food-tracker/
├── components/          # React components
├── services/           # API service layers
│   ├── geminiService.ts    # Gemini AI integration
│   ├── userService.ts      # User CRUD operations
│   └── mealService.ts      # Meal CRUD operations
├── lib/                # Utility libraries
│   └── supabase.ts         # Supabase client
├── supabase/          # Database schema
│   └── schema.sql          # SQL schema definition
├── types.ts           # TypeScript type definitions
├── App.tsx            # Main application component
└── .env.local         # Environment variables (not in git)
```

## Building for Production

```bash
npm run build
npm run preview
```

## Notes

- The app currently uses a default user ID for simplicity. In a production app, you would implement proper authentication.
- Make sure your Supabase project is properly configured with the schema before running the app.
- The AI analysis requires an active internet connection and a valid Gemini API key.

## License

MIT
