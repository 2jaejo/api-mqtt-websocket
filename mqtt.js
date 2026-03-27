const mqtt = require('mqtt');
const WebSocket = require('ws');

const MQTT_BROKER = 'mqtt://localhost:1883';
const WS_URL = 'ws://localhost:8171';

// WebSocket 클라이언트 연결 (재연결 포함)
let ws = null;

function connectWS() {
  ws = new WebSocket(WS_URL);

  ws.on('open', () => {
    console.log('✅ WebSocket 서버 연결 성공');
  });

  ws.on('close', () => {
    console.log('⚠️ WebSocket 연결 끊김 - 3초 후 재연결');
    setTimeout(connectWS, 3000);
  });

  ws.on('error', (err) => {
    console.error('WebSocket 오류:', err.message);
  });
}

connectWS();

const client = mqtt.connect(MQTT_BROKER);

client.on('connect', () => {
  console.log('✅ MQTT 연결 성공');

  client.subscribe('factory/data', (err) => {
    if (err) console.error('구독 실패:', err);
    else console.log('📡 factory/data 구독중');
  });

  client.subscribe('sensor/+', (err) => {
    if (err) console.error('구독 실패:', err);
    else console.log('📡 sensor/+ 구독중');
  });

  client.subscribe('sensors/abh/iot/+', (err) => {
    if (err) console.error('구독 실패:', err);
    else console.log('📡 sensors/abh/iot/+ 구독중');
  });

});

client.on('message', (topic, message) => {
  try {
    const payload = JSON.parse(message.toString());

    // WebSocket으로 데이터 전송
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    } else {
      console.warn('⚠️ WebSocket 미연결 - 데이터 스킵');
    }
    
  } catch (err) {
    console.error('❌ 처리 오류:', err.message);
  }
});

client.on('error', (err) => {
  console.error('MQTT 에러:', err.message);
});