# 🔐 Code Breaker - The Array Heist

An interactive educational game that teaches array operations through an engaging hacking theme! Players manipulate a digital code array to find hidden password patterns.

## 🎮 How to Play

### Objective
You are a hacker in training trying to break into a secure system. Your mission is to manipulate a digital code array to find the secret pattern hidden within it.

### Game Features

#### 🎯 Core Operations
- **Insert**: Add numbers at specific indices, shifting other elements right
- **Delete**: Remove numbers at specific indices, shifting other elements left  
- **Search**: Find specific patterns within the array
- **Reset**: Clear the entire array and start fresh

#### 🏆 Game Modes
- **Time Attack**: 60-second timer per level
- **Progressive Levels**: Pattern complexity increases with each level
- **Score System**: Earn points for successful operations and time bonuses

#### 🎨 Visual Features
- **Hacker Theme**: Dark matrix-style interface with glowing green elements
- **Smooth Animations**: Visual feedback for all array operations
- **Real-time Highlighting**: See search operations in action
- **Victory Effects**: Celebration animations when patterns are found

#### 🔊 Audio Features
- **Sound Effects**: Different tones for insert, delete, success, and error operations
- **Victory Fanfare**: Musical celebration when completing levels
- **Error Feedback**: Audio cues for invalid operations

## 🚀 Getting Started

1. **Open the Game**: Simply open `index.html` in your web browser
2. **Read the Secret Pattern**: The game shows you a hidden pattern to find (e.g., `[ ? ][ ? ][ ? ]`)
3. **Manipulate the Array**: Use the operation buttons to build your array
4. **Find the Pattern**: Insert numbers until you recreate the secret pattern
5. **Complete Levels**: Progress through increasingly difficult levels

## 🛠️ Controls

### Insert Operation
- Enter an **Index** (0-9) where you want to insert
- Enter a **Value** (0-9) to insert
- Click **Insert** or press Enter

### Delete Operation  
- Enter an **Index** (0-9) of the element to delete
- Click **Delete** or press Enter

### Pattern Search
- Enter a pattern like `2,1,4` (comma-separated numbers)
- Click **Search** or press Enter
- Watch as the game highlights each potential match

### Other Controls
- **Reset Array**: Clear all elements
- **New Level**: Skip to the next level
- **Enter Key**: Quick access to operations

## 🎓 Educational Value

This game teaches fundamental computer science concepts:

- **Array Manipulation**: Understanding how arrays work in memory
- **Index-based Operations**: Learning zero-based indexing
- **Element Shifting**: Visualizing how insert/delete affects other elements
- **Pattern Matching**: Linear search algorithms
- **Bounds Checking**: Understanding array limits and validation
- **Time Complexity**: Experiencing O(n) operations in real-time

## 🎯 Game Mechanics

### Level Progression
- **Level 1**: 2-digit patterns
- **Level 2**: 3-digit patterns  
- **Level 3+**: 4-digit patterns and beyond

### Scoring System
- **Insert/Delete Operations**: +1 point each
- **Pattern Found**: +10 points
- **Level Complete**: +100 points
- **Time Bonus**: +2 points per second remaining

### Time Management
- Each level has a 60-second timer
- Time bonus is awarded for quick completion
- Game over when time runs out

## 🎨 Visual Design

The game features a retro-hacker aesthetic with:
- **Matrix-style Background**: Animated digital rain effect
- **Glowing Elements**: Neon green borders and text
- **Smooth Animations**: CSS transitions for all interactions
- **Responsive Design**: Works on desktop and mobile devices
- **Color-coded Feedback**: Different colors for success, error, and info messages

## 🔧 Technical Features

- **Pure JavaScript**: No external dependencies
- **CSS Animations**: Smooth visual transitions
- **Web Audio API**: Dynamic sound generation
- **Responsive Design**: Mobile-friendly interface
- **Local Storage**: (Future feature for high scores)

## 🎵 Sound Effects

The game includes procedurally generated sound effects:
- **Insert**: High-pitched beep
- **Delete**: Low-pitched buzz
- **Success**: Rising tone
- **Error**: Descending buzz
- **Victory**: Musical fanfare
- **Game Over**: Deep warning tone

## 🏁 Winning the Game

To complete a level:
1. Insert numbers into the array using the Insert operation
2. Use Delete to remove incorrect numbers if needed
3. Build the array until it contains the secret pattern
4. The game automatically detects when you've found the pattern
5. Celebrate with victory animations and sound effects!

## 🎮 Tips for Success

- **Plan Ahead**: Think about where you need to place numbers
- **Use Search**: Test patterns before committing to the full array
- **Manage Time**: Don't spend too long on one approach
- **Learn from Mistakes**: Each error teaches you about array behavior
- **Watch Animations**: The visual feedback helps understand operations

## 🔮 Future Enhancements

Potential features for future versions:
- **Multiple Difficulty Modes**: Easy, Medium, Hard
- **Custom Pattern Length**: User-defined pattern sizes
- **High Score Leaderboard**: Local storage for best times
- **Tutorial Mode**: Guided learning for beginners
- **Multiplayer Mode**: Race against friends
- **Achievement System**: Unlock badges for milestones

---

**Happy Hacking!** 🚀

*Remember: Every great programmer started by understanding the basics. This game makes learning array operations fun and engaging!*
