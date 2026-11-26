# Tung Tung Sahur Jarvis — starter web project

This is a front-end prototype for the planned Android assistant.

## Included
- Online/offline status indicator (`navigator.onLine`)
- The same character and main bundle remain selected when network status changes
- Double-click the character to open Voice & Character Menu
- Voice style controls: original-style, robot-style, funny-style, and a placeholder for a personal recording
- Basic browser text-to-speech and optional browser speech recognition
- Basic sample commands: time, date, joke

## Important limitations
This is **not yet a complete Android Jarvis app**.
- Browser speech recognition support varies and may require internet or browser services.
- Speech synthesis uses voices installed on the device. The voice options adjust pitch/rate; they do not clone a copyrighted character voice.
- “My recording” is a placeholder. Recording and playback need to be implemented with clear microphone permission.
- YouTube search, current information, and online AI require internet.
- Torch, volume, launching apps, background wake-word listening, and deeper phone control require a native Android layer and Android permissions. A normal HTML page cannot control these directly.
- Offline AI answers require a downloaded on-device language model and enough device storage/RAM. This prototype does not include a language model.

## Preview
Open `index.html` in a modern browser. Double-click the wooden character to open the menu.

## Suggested next step
Import these files into an Android project (for example, Android Studio with a WebView plus native Android bridges) to build an APK. Keep network changes separate from character/voice selection so the character never changes automatically.
