const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8171 });

// sensor_id별 마지막 데이터 캐시
const cache = {};

wss.on('connection', (ws) => {
  console.log('클라이언트 접속');

  // 새 클라이언트 연결 시 캐시된 데이터 즉시 전송
  Object.values(cache).forEach(data => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(data));
    }
  });

  // 수신된 메시지를 다른 모든 클라이언트에 relay
  ws.on('message', (raw) => {
    try {
      const data = JSON.parse(raw);

      // 캐시 업데이트
      if (data.sensor_id) {
        cache[data.sensor_id] = data;
      }

      // 송신자 제외 전체 broadcast
      wss.clients.forEach(client => {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(data));
        }
      });
    } catch (err) {
      console.error('메시지 파싱 오류:', err.message);
    }
  });

  ws.on('close', () => {
    console.log('클라이언트 종료');
  });
});

console.log('WebSocket 서버 8171 실행');