// server.js
const express = require("express");
const cors = require("cors");
const puppeteer = require("puppeteer");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json({ limit: "10mb" }));
app.use(cors());

// ✅ Health check
app.get("/", (req, res) => {
  res.send("✅ Server is running on port 5000");
});

// ✅ Generate beautifully styled PDF
app.post("/api/generate-pdf", async (req, res) => {
  try {
    const data = req.body;

    // ✅ Create clean, modern HTML layout
    const htmlContent = `
      <html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 0;
              padding: 0;
              background: #f5f5f5;
            }

            .resume {
              display: flex;
              flex-direction: row;
              width: 100%;
              min-height: 100vh;
            }

            .left-panel {
              background-color: #132743;
              color: white;
              width: 30%;
              padding: 30px 25px;
              box-sizing: border-box;
            }

            .left-panel img {
              width: 120px;
              height: 120px;
              border-radius: 50%;
              object-fit: cover;
              display: block;
              margin: 0 auto 20px auto;
            }

            .left-panel h2 {
              text-align: center;
              margin: 10px 0 0;
              font-size: 20px;
              font-weight: bold;
            }

            .left-panel h4 {
              text-align: center;
              margin: 5px 0 20px;
              font-weight: normal;
              font-size: 14px;
            }

            .section-title {
              font-weight: bold;
              text-transform: uppercase;
              font-size: 12px;
              margin-top: 25px;
              margin-bottom: 8px;
              border-bottom: 1px solid #ddd;
              padding-bottom: 3px;
            }

            .left-panel p {
              margin: 4px 0;
              font-size: 12px;
              line-height: 1.4;
            }

            .right-panel {
              background-color: white;
              color: #000;
              width: 70%;
              padding: 30px 40px;
              box-sizing: border-box;
            }

            .right-panel h3 {
              font-size: 13px;
              font-weight: bold;
              text-transform: uppercase;
              color: #132743;
              margin-bottom: 6px;
              margin-top: 20px;
            }

            .right-panel p {
              font-size: 12px;
              line-height: 1.5;
              margin: 0 0 8px;
            }

            .right-panel strong {
              color: #132743;
            }
          </style>
        </head>
        <body>
          <div class="resume">
            <div class="left-panel">
              ${
                data.profileImage
                  ? `<img src="${data.profileImage}" alt="Profile Image" />`
                  : ""
              }
              <h2>${data.name || "Your Name"}</h2>
              <h4>${data.title || ""}</h4>

              <div class="section">
                <div class="section-title">Contact</div>
                <p>${data.email || ""}</p>
                <p>${data.phone || ""}</p>
                <p>${data.address || ""}</p>
                <p>${data.github || ""}</p>
                <p>${data.linkedin || ""}</p>
              </div>

              <div class="section">
                <div class="section-title">Education</div>
                <p>${data.education || ""}</p>
              </div>

              <div class="section">
                <div class="section-title">Skills</div>
                <p>${data.skills || ""}</p>
              </div>

              <div class="section">
                <div class="section-title">Languages</div>
                <p>${data.languages || ""}</p>
              </div>
            </div>

            <div class="right-panel">
              <h3>Profile</h3>
              <p>${data.profile || ""}</p>

              <h3>Work Experience</h3>
              <p>${data.experience || ""}</p>

              <h3>Projects</h3>
              <p>${data.projects || ""}</p>

              <h3>References</h3>
              <p>${data.reference || ""}</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // ✅ Launch Puppeteer
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "0px", bottom: "0px", left: "0px", right: "0px" },
    });

    await browser.close();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="resume.pdf"');
    res.send(pdfBuffer);
  } catch (error) {
    console.error("❌ PDF generation error:", error);
    res.status(500).json({ message: "Error generating PDF" });
  }
});

// ✅ Test route
app.get("/test", (req, res) => {
  res.send("✅ /test route working fine");
});

app.listen(PORT, () => {
  console.log(`✅ Backend server running at http://localhost:${PORT}`);
});

