module.exports = {
  apps: [
    {
      name: "api",
      script: "./api.js",
      watch: true,
      instances: 1,
      autorestart: true
    },
    {
      name: "websocket",
      script: "./websocket.js",
      watch: true,
      instances: 1,
      autorestart: true
    },
    {
      name: "mqtt",
      script: "./mqtt.js",
      watch: true,
      instances: 1,
      autorestart: true
    }
  ]
};