// =====================================================
// CYBERANYA 5.0 - SMART SELFIE ZONE
// Camera + Decorative Neon Frame + Download + Share
// Digital Participation Badge
// =====================================================


// 1. GET HTML ELEMENTS

const camera = document.getElementById("camera");
const photoCanvas = document.getElementById("photoCanvas");
const photoContext = photoCanvas.getContext("2d");

const studentName = document.getElementById("studentName");
const cameraMessage = document.getElementById("cameraMessage");
const cameraStatus = document.getElementById("cameraStatus");

const startCamera = document.getElementById("startCamera");
const capturePhoto = document.getElementById("capturePhoto");
const retakePhoto = document.getElementById("retakePhoto");
const downloadPhoto = document.getElementById("downloadPhoto");
const sharePhoto = document.getElementById("sharePhoto");


// 2. VARIABLES

let cameraStream = null;
let photoReady = false;


// =====================================================
// 3. OPEN CAMERA
// =====================================================

startCamera.addEventListener("click", async () => {

  try {

    cameraStatus.textContent = "Opening camera...";

    // Stop an older camera stream if one exists
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
    }

    // Request camera permission
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    });

    camera.srcObject = cameraStream;

    await camera.play();

    camera.style.display = "block";
    photoCanvas.style.display = "none";
    cameraMessage.style.display = "none";

    capturePhoto.disabled = false;
    retakePhoto.disabled = true;
    downloadPhoto.disabled = true;
    sharePhoto.disabled = true;

    photoReady = false;

    cameraStatus.textContent =
      "Camera ready! Enter your name and capture your selfie.";

  }

  catch (error) {

    console.error("Camera error:", error);

    cameraStatus.textContent =
      "Camera access failed. Allow camera permission and use localhost or HTTPS.";

  }

});


// =====================================================
// 4. CAPTURE PHOTO
// =====================================================

capturePhoto.addEventListener("click", () => {

  const name = studentName.value.trim();

  // Name validation
  if (!name) {
    cameraStatus.textContent =
      "Please enter your name before taking a selfie!";
    studentName.focus();
    return;
  }

  if (!cameraStream || camera.videoWidth === 0) {
    cameraStatus.textContent =
      "Please open the camera first.";
    return;
  }

  const width = 1200;

  const photoWidth = 1000;

  const photoHeight = Math.round(
    photoWidth * camera.videoHeight / camera.videoWidth
  );

  // Space for header and footer
  const headerHeight = 150;
  const footerHeight = 260;

  const photoX = 100;
  const photoY = headerHeight;

  const totalHeight =
    headerHeight + photoHeight + footerHeight;

  // Canvas size
  photoCanvas.width = width;
  photoCanvas.height = totalHeight;

  // Background
  photoContext.fillStyle = "#06112F";
  photoContext.fillRect(0, 0, width, totalHeight);

  // Draw photo in the center
  // Mirror effect for natural selfie appearance
  photoContext.save();

  photoContext.translate(photoX + photoWidth, photoY);
  photoContext.scale(-1, 1);

  photoContext.drawImage(
    camera,
    0,
    0,
    photoWidth,
    photoHeight
  );

  photoContext.restore();

  // Add the complete decorative frame
  drawCyberanyaFrame(
    width,
    totalHeight,
    photoX,
    photoY,
    photoWidth,
    photoHeight,
    name
  );

  // Show final photo
  camera.style.display = "none";
  photoCanvas.style.display = "block";

  photoReady = true;

  retakePhoto.disabled = false;
  downloadPhoto.disabled = false;
  sharePhoto.disabled = false;

  cameraStatus.textContent =
    "Your Cyberanya 5.0 selfie is ready!";

});


// =====================================================
// 5. DRAW CYBERANYA DECORATIVE FRAME
// =====================================================

function drawCyberanyaFrame(
  width,
  totalHeight,
  photoX,
  photoY,
  photoWidth,
  photoHeight,
  name
) {

  const ctx = photoContext;

  const footerY = photoY + photoHeight;

  // --------------------------------
  // BACKGROUND GRADIENT
  // --------------------------------
ctx.fillStyle = "#071A55";
ctx.fillRect(0, 0, width, photoY);
ctx.fillStyle = "#123F91";
ctx.fillRect(0, footerY, width, 260);


  // --------------------------------
  // PHOTO
  // --------------------------------

  // Photo was drawn before this function.
  // Draw the frame around it without covering the photo.


  // --------------------------------
  // TOP NEON HEADER
  // --------------------------------

  const headerGradient = ctx.createLinearGradient(
    0, 0, width, 0
  );

  headerGradient.addColorStop(0, "#071A55");
  headerGradient.addColorStop(0.5, "#1647A5");
  headerGradient.addColorStop(1, "#071A55");

  ctx.fillStyle = headerGradient;

  ctx.fillRect(0, 0, width, photoY);

  ctx.strokeStyle = "#36D9FF";
  ctx.lineWidth = 8;

  ctx.strokeRect(8, 8, width - 16, photoY - 12);


  // Main event title
  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 65px Arial";

  ctx.fillText(
    "CYBERANYA 5.0",
    width / 2,
    83
  );

  // Subtitle
  ctx.fillStyle = "#BCEEFF";
  ctx.font = "bold 27px Arial";

  ctx.fillText(
    "AN ANNUAL TECHNICAL FESTIVAL",
    width / 2,
    125
  );


  // --------------------------------
  // PHOTO NEON BORDER
  // --------------------------------

  ctx.save();

  ctx.shadowColor = "#00CFFF";
  ctx.shadowBlur = 25;

  ctx.strokeStyle = "#42DCFF";
  ctx.lineWidth = 12;

  ctx.strokeRect(
    photoX,
    photoY,
    photoWidth,
    photoHeight
  );

  ctx.restore();


  // --------------------------------
  // LEFT TECH PANEL
  // --------------------------------

  ctx.fillStyle = "#0A1748";

  ctx.fillRect(
    0,
    photoY,
    photoX,
    photoHeight
  );

  ctx.strokeStyle = "#347BFF";
  ctx.lineWidth = 5;

  ctx.strokeRect(
    10,
    photoY + 10,
    photoX - 20,
    photoHeight - 20
  );

  ctx.textAlign = "center";

  const leftItems = [
    { symbol: "</>", label: "CODE" },
    { symbol: "✦", label: "INNOVATE" },
    { symbol: "⚙", label: "EXPLORE" },
    { symbol: "★", label: "ACHIEVE" }
  ];

  const itemGap = (photoHeight - 80) / 4;

  leftItems.forEach((item, index) => {

    const itemY = photoY + 65 + index * itemGap;

    ctx.fillStyle = "#64DEFF";
    ctx.font = "bold 43px Arial";

    ctx.fillText(
      item.symbol,
      photoX / 2,
      itemY
    );

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 20px Arial";

    ctx.fillText(
      item.label,
      photoX / 2,
      itemY + 35
    );

  });


  // --------------------------------
  // RIGHT TECH PANEL
  // --------------------------------

  const rightX = photoX + photoWidth;

  ctx.fillStyle = "#0A1748";

  ctx.fillRect(
    rightX + 5,
    photoY,
    width - rightX - 5,
    photoHeight
  );

  ctx.strokeStyle = "#9C57FF";
  ctx.lineWidth = 5;

  ctx.strokeRect(
    rightX + 15,
    photoY + 10,
    width - rightX - 30,
    photoHeight - 20
  );

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 27px Arial";

  ctx.fillText(
    "TECH",
    rightX + 50,
    photoY + photoHeight * 0.38
  );

  ctx.fillStyle = "#64DEFF";
  ctx.font = "bold 25px Arial";

  ctx.fillText(
    "HAS NO",
    rightX + 50,
    photoY + photoHeight * 0.43
  );

  ctx.fillStyle = "#FFD76A";
  ctx.font = "bold 27px Arial";

  ctx.fillText(
    "LIMITS!",
    rightX + 50,
    photoY + photoHeight * 0.48
  );


  // --------------------------------
  // BOTTOM DECORATIVE FOOTER
  // --------------------------------

  const footerGradient = ctx.createLinearGradient(
    0, footerY, width, footerY + 260
  );

  footerGradient.addColorStop(0, "#0B286B");
  footerGradient.addColorStop(0.5, "#192E82");
  footerGradient.addColorStop(1, "#370D66");

  ctx.fillStyle = footerGradient;

  ctx.fillRect(
    0,
    footerY,
    width,
    260
  );


  // Footer border
  ctx.strokeStyle = "#3BD9FF";
  ctx.lineWidth = 9;

  ctx.strokeRect(
    8,
    footerY + 5,
    width - 16,
    245
  );


  // --------------------------------
  // PARTICIPANT NAME
  // --------------------------------

  ctx.textAlign = "center";

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 48px Arial";

  // Fit long names inside the canvas
  ctx.fillText(
    name.toUpperCase(),
    width / 2,
    footerY + 65,
    width - 100
  );


  // --------------------------------
  // FINAL TAGLINE
  // --------------------------------

  ctx.fillStyle = "#FFD76A";
  ctx.font = "bold 32px Arial";

  ctx.fillText(
    "Proud to Be Part of Cyberanya!",
    width / 2,
    footerY + 125,
    width - 60
  );


  // --------------------------------
  // SECONDARY TAGLINE
  // --------------------------------

  ctx.fillStyle = "#C8EEFF";
  ctx.font = "bold 27px Arial";

  ctx.fillText(
    "One Fest • Endless Memories",
    width / 2,
    footerY + 185
  );


  // --------------------------------
  // FINAL FOOTER
  // --------------------------------

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "21px Arial";

  ctx.fillText(
    "DREAM • CREATE • CELEBRATE",
    width / 2,
    footerY + 225
  );

}


// =====================================================
// 6. RETAKE PHOTO
// =====================================================

retakePhoto.addEventListener("click", () => {

  if (!cameraStream) {
    cameraStatus.textContent =
      "Please open the camera again.";
    return;
  }

  photoCanvas.style.display = "none";
  camera.style.display = "block";

  retakePhoto.disabled = true;
  downloadPhoto.disabled = true;
  sharePhoto.disabled = true;

  photoReady = false;

  cameraStatus.textContent =
    "Camera ready! Take another selfie.";

});


// =====================================================
// 7. DOWNLOAD PHOTO
// =====================================================

downloadPhoto.addEventListener("click", () => {

  if (!photoReady) {
    cameraStatus.textContent =
      "Please capture a photo first.";
    return;
  }

  const link = document.createElement("a");

  link.download = "Cyberanya-5-Selfie.png";

  link.href = photoCanvas.toDataURL("image/png");

  link.click();

  cameraStatus.textContent =
    "Your Cyberanya photo download has started!";

});


// =====================================================
// 8. SHARE PHOTO
// =====================================================

sharePhoto.addEventListener("click", async () => {

  if (!photoReady) {
    cameraStatus.textContent =
      "Please capture a photo first.";
    return;
  }

  photoCanvas.toBlob(async (blob) => {

    if (!blob) {
      cameraStatus.textContent =
        "Unable to prepare your photo.";
      return;
    }

    const file = new File(
      [blob],
      "Cyberanya-5-Selfie.png",
      { type: "image/png" }
    );

    try {

      if (
        navigator.canShare &&
        navigator.canShare({ files: [file] })
      ) {

        await navigator.share({
          title: "My Cyberanya 5.0 Memory",
          text: "Proud to Be Part of Cyberanya! One Fest • Endless Memories.",
          files: [file]
        });

        cameraStatus.textContent =
          "Share menu opened successfully!";

      }

      else {

        cameraStatus.textContent =
          "Sharing is not supported on this browser. Please download your photo.";

      }

    }

    catch (error) {

      if (error.name !== "AbortError") {
        cameraStatus.textContent =
          "Unable to share photo. Please try downloading it.";
      }

    }

  }, "image/png");

});


// =====================================================
// 9. DIGITAL PARTICIPATION BADGE
// =====================================================

const badgeCanvas = document.getElementById("badgeCanvas");
const badgeContext = badgeCanvas.getContext("2d");

const badgeName = document.getElementById("badgeName");
const createBadge = document.getElementById("createBadge");
const downloadBadge = document.getElementById("downloadBadge");
const badgeStatus = document.getElementById("badgeStatus");

let badgeReady = false;


// Generate badge

createBadge.addEventListener("click", () => {

  const name = badgeName.value.trim();

  if (!name) {
    badgeStatus.textContent =
      "Please enter your name first.";
    badgeName.focus();
    return;
  }

  badgeCanvas.width = 1000;
  badgeCanvas.height = 650;

  // Background gradient
  const gradient = badgeContext.createLinearGradient(
    0, 0, 1000, 650
  );

  gradient.addColorStop(0, "#071C54");
  gradient.addColorStop(1, "#54208C");

  badgeContext.fillStyle = gradient;

  badgeContext.fillRect(0, 0, 1000, 650);

  // Neon border
  badgeContext.strokeStyle = "#4BD9FF";
  badgeContext.lineWidth = 16;

  badgeContext.strokeRect(20, 20, 960, 610);

  badgeContext.textAlign = "center";

  // Club name intentionally omitted
  badgeContext.fillStyle = "#72E1FF";
  badgeContext.font = "bold 35px Arial";

  badgeContext.fillText(
    "SPECIAL EVENT MEMORY",
    500, 115
  );

  // Event name
  badgeContext.fillStyle = "#FFFFFF";
  badgeContext.font = "bold 75px Arial";

  badgeContext.fillText(
    "CYBERANYA 5.0",
    500, 225
  );

  // Badge heading
  badgeContext.fillStyle = "#FFD76A";
  badgeContext.font = "bold 43px Arial";

  badgeContext.fillText(
    "MY CYBERANYA MOMENT",
    500, 310
  );

  // Participant name
  badgeContext.fillStyle = "#FFFFFF";
  badgeContext.font = "bold 48px Arial";

  badgeContext.fillText(
    name.toUpperCase(),
    500, 415,
    900
  );

  // Tagline
  badgeContext.fillStyle = "#BFEAFF";
  badgeContext.font = "27px Arial";

  badgeContext.fillText(
    "Proud to Be Part of Cyberanya!",
    500, 500
  );

  badgeContext.font = "23px Arial";

  badgeContext.fillText(
    "One Fest • Endless Memories",
    500, 555
  );

  badgeCanvas.style.display = "block";

  badgeReady = true;
  downloadBadge.disabled = false;

  badgeStatus.textContent =
    "Your Cyberanya digital memory badge is ready!";

});


// =====================================================
// 10. DOWNLOAD BADGE
// =====================================================

downloadBadge.addEventListener("click", () => {

  if (!badgeReady) {
    badgeStatus.textContent =
      "Generate your badge first.";
    return;
  }

  const link = document.createElement("a");

  link.download = "Cyberanya-5-Badge.png";

  link.href = badgeCanvas.toDataURL("image/png");

  link.click();

  badgeStatus.textContent =
    "Your badge download has started!";

});


// =====================================================
// 11. STOP CAMERA WHEN LEAVING PAGE
// =====================================================

window.addEventListener("pagehide", () => {

  if (cameraStream) {

    cameraStream.getTracks().forEach(track => {
      track.stop();
    });

    cameraStream = null;

  }

});


// =====================================================
// END OF CYBERANYA SMART ZONE SCRIPT
// =====================================================