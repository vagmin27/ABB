# Project Structure

```text
C:\Users\Dell\Desktop\ABB\
├── README.md
├── PROJECT_STRUCTURE.md
├── MISSING_FILES_REPORT.md
├── INSTALL_GUIDE.md
├── ai-layer/
│   ├── .env.example
│   ├── main.py
│   ├── requirements.txt
│   └── app/
│       ├── api/routes.py
│       ├── core/constants.py
│       ├── models/schemas.py
│       ├── services/
│       │   ├── anomaly_service.py
│       │   └── copilot_service.py
│       └── utils/calculations.py
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── src/
│   │   ├── app.js
│   │   ├── config/db.js, env.js
│   │   ├── controllers/aiController.js, sensorController.js
│   │   ├── middleware/authMiddleware.js, errorHandler.js
│   │   ├── models/Machine.js, Telemetry.js, User.js
│   │   ├── routes/aiRoutes.js, sensorRoutes.js
│   │   ├── services/aiService.js, machineService.js, sensorService.js, telemetryService.js
│   │   ├── sockets/telemetrySocket.js
│   │   └── utils/telemetryMath.js
│   └── public/sensor.html
└── frontend/
    ├── .env.example
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx, main.jsx, index.css
        ├── components/
        │   ├── alerts/AlertPanel.jsx
        │   ├── charts/LiveTelemetryChart.jsx, StatusGauge.jsx
        │   ├── common/GlassCard.jsx, MetricTile.jsx, MiniTrend.jsx, StatCard.jsx
        │   ├── controls/MachineControls.jsx
        │   ├── dashboard/AIInsightsPanel.jsx, TelemetryCard.jsx
        │   ├── diagnostics/DiagnosticView.jsx
        │   ├── digitalTwin/DigitalTwinView.jsx, ScadaDiagram.jsx
        │   └── layout/Navbar.jsx, Sidebar.jsx
        ├── constants/machines.js, mapLayouts.js, status.js, themes.js
        ├── context/AppContext.jsx, TelemetryContext.jsx, ThemeContext.jsx
        ├── hooks/useApi.js, useVoiceCopilot.js
        ├── pages/Analytics.jsx, Dashboard.jsx, Settings.jsx
        ├── services/api.js
        ├── styles/
        │   ├── alerts.css, animations.css, dashboard.css, globals.css, theme.css, twin.css
        │   └── components/glasscard.css, layout.css
        └── utils/calculations.js, formatters.js, storage.js, telemetryHelpers.js
```
