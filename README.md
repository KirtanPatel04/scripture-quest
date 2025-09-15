# Sacred Stories - Kids' Quran & Bible Learning App

A Duolingo-style educational app designed to help young children explore the Quran and the Bible through interactive storytelling, mini-games, and gamified learning experiences.

## 🌟 Overview

Sacred Stories makes religious education fun and engaging for children by combining traditional stories with modern interactive elements. Kids can explore both Quranic and Biblical narratives while developing interfaith understanding and moral values.

## ✨ Key Features

### 📚 Interactive Stories
- **Simplified narratives** from both Quran and Bible tailored for young minds
- **Colorful illustrations** and engaging visual elements
- **Audio narration** support (coming soon)
- **Age-appropriate content** with guided navigation

### 🎮 Educational Mini-Games
- **Matching games** - Connect characters to their stories
- **Drag & drop** - Put story events in correct order
- **Fill-in-the-blank** - Test story comprehension
- **Quiz challenges** - Multiple choice questions about lessons learned

### 🏆 Gamified Progress System
- **Points and badges** for completed activities
- **Daily streak tracking** to encourage consistent learning
- **Achievement system** with meaningful rewards
- **Progress visualization** for motivation

### 🔄 Side-by-Side Learning
- **Story comparison** feature highlighting shared themes
- **Universal values** exploration across traditions
- **Respectful interfaith** education approach
- **Common moral lessons** identification

### 👨‍👩‍👧‍👦 Parental Dashboard
- **Progress tracking** for children's learning journey  
- **Activity summaries** and performance insights
- **Discussion prompts** for family conversations
- **Content control** and safety features

## 🛠 Technology Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Wouter** for lightweight client-side routing
- **TailwindCSS** for responsive, kid-friendly styling  
- **Framer Motion** for smooth animations
- **Radix UI** components for accessibility
- **Tanstack Query** for efficient data management

### Backend  
- **Express.js** server with RESTful APIs
- **TypeScript** for consistent development experience
- **OpenAI Integration** for AI-powered story generation
- **In-memory storage** for development simplicity
- **Zod validation** for data integrity

### Development Tools
- **Vite** for fast development builds
- **ESLint & Prettier** for code quality
- **Drizzle ORM** for database management

## 🚀 Getting Started

### Prerequisites
- Node.js 20.x or later
- OpenAI API key (for AI-powered features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd sacred-stories
   ```

2. **Install dependencies**  
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Add your `OPENAI_API_KEY` when prompted
   - The app will guide you through API key setup

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5000`
   - The app serves both frontend and backend on the same port

## 📱 Using the App

### For Children
1. **Browse Stories** - Explore Quran and Bible stories in the Stories section
2. **Read & Listen** - Enjoy illustrated stories with audio narration
3. **Play Games** - Test knowledge with fun interactive games  
4. **Track Progress** - Watch points and streaks grow in the Progress section
5. **Compare Stories** - Discover shared values between traditions

### For Parents  
1. **Monitor Progress** - View detailed learning analytics
2. **Discussion Prompts** - Get conversation starters for family time
3. **Control Content** - Manage what stories and games are available
4. **Export Reports** - Download learning summaries

## 🎯 Educational Goals

### Primary Learning Objectives
- **Story Comprehension** - Understanding narrative structure and key events
- **Moral Development** - Learning values like forgiveness, courage, and kindness  
- **Cultural Awareness** - Respectful exposure to different religious traditions
- **Critical Thinking** - Comparing themes and drawing connections

### Interfaith Understanding
- **Shared Values** - Highlighting common moral teachings
- **Respectful Differences** - Acknowledging unique aspects of each tradition
- **Universal Wisdom** - Finding lessons that apply to all children
- **Family Discussion** - Encouraging open dialogue about beliefs

## 🔧 API Endpoints

### Stories
- `GET /api/stories` - Fetch all stories or filter by tradition
- `GET /api/stories/:id` - Get specific story details
- `POST /api/stories/generate` - AI-generate new stories
- `POST /api/stories/compare` - Compare two stories for similarities

### Games  
- `GET /api/games` - Fetch available games
- `GET /api/games/:id` - Get specific game details
- `POST /api/games/generate` - AI-generate games for stories

### User Progress
- `GET /api/user` - Get current user profile
- `PATCH /api/user/:id` - Update user information  
- `GET /api/progress/:userId` - Fetch user's learning progress
- `POST /api/progress` - Record completed activities

### Achievements
- `GET /api/achievements` - List all available achievements
- `GET /api/achievements/:userId` - Get user's earned achievements

## 🎨 Design Philosophy

### Kid-Friendly Interface
- **Large buttons** and touch-friendly interactions
- **Bright colors** and engaging visual hierarchy  
- **Simple navigation** with clear icons and labels
- **Responsive design** for various device sizes

### Accessibility Features
- **Clear typography** with readable font sizes
- **High contrast** color schemes
- **Keyboard navigation** support
- **Screen reader** compatibility
- **Multiple input methods** (touch, mouse, keyboard)

## 🔐 Safety & Privacy

### Child Protection
- **Age-appropriate content** filtering
- **No external links** within the app
- **Parental oversight** of all activities
- **Safe environment** for exploration

### Data Privacy  
- **Local storage** for development (no external data sharing)
- **Minimal data collection** - only learning progress
- **Transparent usage** - parents can see all recorded data
- **Secure handling** of any personal information

## 🚀 Future Enhancements

### Planned Features
- **Professional voice narration** with multiple languages
- **Advanced games** with difficulty adaptation
- **Social features** for family sharing
- **Offline mode** for uninterrupted learning
- **Additional traditions** and cultural stories

### Technical Improvements  
- **Real database** integration for production
- **Performance optimization** and caching
- **Mobile apps** for iOS and Android
- **Advanced analytics** and learning insights

## 🤝 Contributing

### Development Workflow
1. **Fork the repository** and create a feature branch
2. **Follow coding standards** - TypeScript, ESLint, Prettier
3. **Add tests** for new features when applicable
4. **Update documentation** for significant changes
5. **Submit pull request** with clear description

### Content Guidelines
- **Respectful representation** of all religious traditions
- **Age-appropriate language** and concepts
- **Accurate storytelling** based on authentic sources
- **Inclusive messaging** that welcomes all families

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 🙏 Acknowledgments

- **Religious scholars** who provided guidance on story accuracy
- **Child development experts** who informed our educational approach  
- **Open source community** for the amazing tools and libraries
- **Beta testing families** who provided valuable feedback

## 📞 Support

### Getting Help
- **Check the FAQ** section in the app's Help menu
- **Review documentation** for common setup issues
- **Contact support** through the app's feedback feature

### Reporting Issues
- **Bug reports** - Use GitHub Issues with detailed descriptions
- **Feature requests** - Share ideas in Discussions section  
- **Security concerns** - Email security@sacredstories.app

---

**Sacred Stories** - Building bridges of understanding, one story at a time. 🌈

Made with ❤️ for young learners and their families.
