const path = require('path');

const express = require('express');
const app = express();

app.use(express.json());

// ✅ 정적 파일 서비스
app.use(express.static(path.join(__dirname, 'public')));

// ✅ API 엔드포인트
app.post('/api/data', (req, res) => {
  console.log('DB 저장할 데이터:', req.body);
  res.json({ result: 'ok' });
});

// 서버 실행
app.listen(8170, () => {
  console.log('🚀 API 서버 8170 실행');
});