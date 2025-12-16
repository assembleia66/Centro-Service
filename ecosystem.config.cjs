module.exports = {
    apps: [{
        name: 'centro-service',
        script: 'server/index.js',
        instances: 1,
        autorestart: true,
        watch: false,
        max_memory_restart: '500M',
        env: {
            NODE_ENV: 'production',
            PORT: 3001
        },
        env_production: {
            NODE_ENV: 'production',
            PORT: 3001,
            VITE_GEMINI_API_KEY: 'AIzaSyCcAMOqNzGnnXtnoxP1Dmjn9-RqwzTrQFA'
        }
    }]
};
