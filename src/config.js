module.exports = {
    bindingAddress: '0.0.0.0',
    port: 8080,
    crossDomainPort: null,

    getServerInfo: (req) => ({
        hostname: new URL('http://' + req.headers.host).hostname,
        port: 443,
        crossDomainPort: null,
        protocol: 'https:',
    }),

    password: 'pon-aqui-una-contraseña-larga-tuya',

    getIP: (req) => (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim(),
};
