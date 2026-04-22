# 💕 The Mavimbelas - Girlfriend Proposal Website

A beautiful, modern website to express your feelings and propose to your crush with an elegant design and photo gallery functionality.

## 🌟 Features

✨ **Heartfelt Message Section** - Write and save a meaningful message about why you love her
💍 **Romantic Proposal** - An interactive "Will you be my girlfriend?" section with celebratory effects
📸 **Photo Gallery** - Upload and display photos together with drag-and-drop support
🎨 **Modern Design** - Beautiful glassmorphism UI with smooth animations
📱 **Responsive** - Works perfectly on mobile and desktop devices
💾 **Local Storage** - Your message is saved locally in the browser

## 🚀 Getting Started

### Prerequisites
- Node.js (v12 or higher)
- npm

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   Navigate to `http://localhost:3000`

## 🎯 How to Use

### 1. Customize Your Message
- Click the "Let me tell you something" button to scroll to the message section
- Click the "✏️ Edit" button
- Write from your heart about why you love her
- Click "Save Message" to keep it (it's saved in your browser)

### 2. The Proposal
- Scroll down to the big question section
- When she clicks "YES!", confetti will fall and the page will celebrate!
- If she's not ready, the message is encouraging and you can ask again

### 3. Upload Photos
- Scroll to "Our Memories" section
- Either:
  - **Click the upload area** and select photos
  - **Drag and drop** photos directly onto the upload area
  - Upload multiple photos at once!
  
- Photos are stored on your PC's server
- Hover over photos and click the × to delete them

## 📁 File Structure

```
TheMavimbelas/
├── server.js           # Express server (handles uploads)
├── package.json        # Node dependencies
├── public/
│   ├── index.html      # Main website
│   ├── style.css       # Beautiful styling
│   └── script.js       # Interactivity & upload logic
├── uploads/            # Your photos are saved here
└── README.md           # This file
```

## ⚙️ Server Configuration

**Default Port:** 3000
**Photo Storage:** `./uploads/` folder on your PC
**Photo Size Limit:** 5MB per file
**Supported Formats:** JPG, PNG, GIF, WebP

The server must be running for photo upload/download to work.

## 💡 Customization Tips

### Change Colors
Edit the `:root` CSS variables in `public/style.css`:
```css
:root {
  --primary: #ff4757;        /* Main color */
  --primary-light: #ff6b7a;  /* Lighter shade */
  --success: #2ed573;        /* Yes button color */
}
```

### Edit Background Gradient
Modify the `background` property in the `body` CSS rule in `style.css`

### Add More Emojis
Feel free to add emojis anywhere in the HTML for extra personality!

## 🔧 Troubleshooting

### "Cannot connect to server"
- Make sure `npm start` is running in the terminal
- Check that port 3000 isn't being used by something else
- Try restarting the server

### Photos not uploading
- Check file is an image (JPG, PNG, GIF, WebP)
- Check file size is under 5MB
- Check server is running (`npm start`)
- Check browser console for errors (F12)

### Message not saving
- Check browser allows localStorage
- Try a different browser
- Clear browser cache and try again

## 📝 Important Notes

- The message is saved in your **browser's local storage** - it will persist even after closing
- Photos are stored in the `uploads/` folder on your PC
- You need to keep the server running when sharing the website with her
- If using on another computer, update the API URL in `script.js` from `localhost` to your PC's IP

## 🌐 Sharing with Her

When you're ready to share:

1. Make sure your PC is connected to the same network
2. Find your PC's IP address:
   - **Windows:** Open CMD and type `ipconfig` (look for IPv4 Address)
   - **Mac/Linux:** Open Terminal and type `ifconfig`
3. Update the API URL in `script.js`:
   ```javascript
   const API = "http://YOUR_PC_IP:3000";
   ```
4. Open `http://YOUR_PC_IP:3000` on her device
5. Keep the server running (`npm start`) on your PC

## 📸 Photo Management

- Photos are stored as timestamped files in the `uploads/` folder
- You can manually delete photos by removing files from the uploads folder
- The gallery refreshes automatically when you upload/delete

## 🎉 Special Moments

When she says YES:
- Confetti will fall from the top
- Page shows a celebratory message
- Colors remain on the festive gradient

## 💕 Final Thoughts

Good luck with your proposal! Make sure to:
- Personalize the message with specific memories and reasons
- Be genuine and from the heart
- Smile when you show her! 😊

---

**Made with ❤️ by you, for her.**
