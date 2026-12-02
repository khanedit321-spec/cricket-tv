CRICKET TV – INTEGRATED CAMERA CONTROL ROOM

FILES
- index.html: Cricket TV control room, score graphics and camera slots.
- camera.html: Android phone camera sender page.
- server.js: HTTP + WebSocket signaling server.
- START_CRICKET_TV.bat: Windows startup helper.

RUN ON WINDOWS
1. Install Node.js LTS.
2. Extract this ZIP into a normal folder.
3. Double-click START_CRICKET_TV.bat.
4. Keep the black server window open.
5. On laptop open http://localhost:8080

PHONE CAMERA / HOSTING
Phone browsers require HTTPS for camera access (localhost is a special exception only on the same device).
Deploy this Node.js app on a host that supports Node.js apps and WebSocket upgrades.
Use the hosted HTTPS address on laptop for the control room and open https://YOUR-DOMAIN/camera.html on each phone.
Allow camera permission and tap START LIVE CAMERA.
Both laptop and phones need internet access.

IMPORTANT
- Phone video uses WebRTC; signaling uses WebSocket.
- STUN is configured. Some mobile networks/firewalls require a TURN server.
- ICE candidate queuing has been added on both ends to avoid candidates arriving before remote description.
- Up to 10 camera slots are present in the existing control room, but capacity and reliability depend on laptop, network, browser and TURN availability.
- This is not a native Android app.
- YouTube/Facebook/TikTok direct streaming is NOT implemented in this package. Use OBS or a separately implemented broadcast backend.
- DSLR/HDMI, RTSP CCTV and drone adapters are NOT implemented.
- Do not market these unsupported features as included.
- Before selling, test on the actual hosting account and at least two physical phones. Do not enter social media passwords or stream keys into this app.


PHONE CAMERA QR CONNECT (NEW)
1. Laptop par hosted Cricket TV website kholein.
2. Phone Camera Connect section mein Show Phone QR / Link dabayein.
3. Doosre phone se QR scan karein (ya link Chrome mein kholein).
4. Phone par START LIVE CAMERA dabayein aur permission Allow karein.
5. Laptop par phone ka naam ONLINE nazar aana chahiye aur video camera slot mein aani chahiye.
NOTE: Agar phone ONLINE hota hai magar video nahi aati, to alag networks/mobile data par TURN relay service ki zaroorat ho sakti hai. Sirf file upload kaam karna live connection ka test nahi hai.
