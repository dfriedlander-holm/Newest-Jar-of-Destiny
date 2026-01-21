# 🎲 Newest Jar of Destiny

A React-based application for randomly selecting a notetaker for weekly meetings with weighted random selection.

## Features

- **Participant Management**: Add, edit, and remove participants from the selection pool
- **Weighted Random Selection**: Fair selection system where recently selected participants have reduced probability
- **Weight Recovery**: Selection weights gradually return to normal over a 2-week period
- **Persistent Storage**: All data stored locally in browser using localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Visual Feedback**: Animated selection process with clear result display

## How It Works

1. **Add Participants**: Enter names of team members who can be selected as notetakers
2. **Selection Weights**: Each participant starts with 100% selection weight
3. **After Selection**: When selected, a participant's weight drops to 10%
4. **Weight Recovery**: Over the next 2 weeks, their weight gradually increases back to 100%
5. **Fair Distribution**: This ensures fair rotation while preventing the same person from being selected repeatedly

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## Usage

1. **Adding Participants**: Type a name in the input field and click "Add Participant" or press Enter
2. **Editing Names**: Click the "Edit" button next to a participant's name
3. **Removing Participants**: Click the "Remove" button to delete a participant
4. **Drawing Notetaker**: Click the "🎲 Draw Notetaker" button to randomly select someone
5. **View Selection History**: Each participant shows their current weight and last selection date

## Data Storage

All participant data is stored in your browser's localStorage, including:
- Participant names
- Selection history with timestamps
- Last selection date for weight calculation

## Deployment

This app is configured for GitHub Pages deployment:

```bash
npm run deploy
```

This will build the app and deploy it to the `gh-pages` branch.

## Technologies Used

- React 19
- CSS3 with responsive design
- localStorage for data persistence
- GitHub Pages for hosting

## License

ISC