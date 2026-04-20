

* cấu trúc mở rộng dự án online khi có tên miền vs server hoặc hosting
project/
│── frontend/
│── backend/
│── docs/
│── .env
│── package.json
│── README.md

frontend/
│── public/           # file tĩnh (favicon, index.html)
│── src/
│   │── assets/       # ảnh, font
│   │── components/   # UI components (Button, Card…)
│   │── pages/        # các trang (Home, Login…)
│   │── layouts/      # layout (Header, Footer…)
│   │── hooks/        # custom hooks (React)
│   │── services/     # gọi API
│   │── store/        # state management (Redux, Zustand…)
│   │── utils/        # hàm dùng chung
│   │── styles/       # CSS / Tailwind
│   │── routes/       # cấu hình router
│   │── App.jsx
│   │── main.jsx
│── .env
│── package.json

backend/
│── src/
│   │── config/       # cấu hình (DB, env…)
│   │── controllers/  # xử lý request
│   │── models/       # schema / database
│   │── routes/       # định nghĩa API
│   │── middlewares/  # auth, validate…
│   │── services/     # business logic
│   │── utils/        # helper functions
│   │── validations/  # validate dữ liệu
│   │── app.js
│   │── server.js
│── .env
│── package.json

database/
│── migrations/
│── seeders/
│── schema.sql

docs/            # tài liệu API, hướng dẫn
.env             # biến môi trường
.gitignore
README.md