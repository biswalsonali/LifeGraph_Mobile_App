# LifeGraph Mobile App

A verified personal growth portfolio app built with Expo, React Native, TypeScript, and Supabase.

## Features

- User authentication (login/signup)
- Create and manage achievements
- Upload proof images and files
- Public/private achievement visibility
- Share public profile links
- Achievement timeline
- Edit and delete achievements

## Tech Stack

- **Frontend**: React Native, Expo, TypeScript
- **Backend**: Supabase (database, auth, storage)
- **State Management**: Zustand
- **Forms**: React Hook Form
- **Navigation**: Expo Router
- **Storage**: AsyncStorage

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up Supabase project
4. Create `.env` file with:
   ```
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
5. Set up Supabase database tables (see supabase migrations)
6. Run the app: `npx expo start`

## Project Structure

See the folder structure above for detailed organization.

## Production Deployment

- Build for production: `npx expo build`
- Deploy to app stores using EAS Build
- Set up CI/CD with GitHub Actions
- Monitor with Sentry or similar

## Contributing

- Use feature branches
- Follow TypeScript best practices
- Write tests for new features
- Keep commits clean and descriptive

## License

MIT
