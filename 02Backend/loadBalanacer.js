import express from "express";
import http from "http";

const loadBalancer = express();

const StrikeServer = [
    "https://12.34.15",
    "https://120.43.15",
    "https://222.34.43",
];

let index = 0;
function getServer(){
    const server = StrikeServer[index];
    index = (index+1) % (StrikeServer.length);

    return server;
};

loadBalancer.use((req,res) => {
    const server = getServer();
    const target = new URL(server);

    const proxyRequest = http.request(
        {
            hostname: target.hostname,
            port: target.port,
            path: req.originalUrl,
            method: req.method,
            headers: req.headers
        },

        (proxyResponse) => {
            res.writeHead(
                proxyResponse.statusCode,
                proxyResponse.headers
            );
            proxyResponse.pipe(res);
        }
    );

    proxyRequest.on("error", () => {
        res.status(502).json({
            message: "Backend sever unavailable"
        });
    });

    req.pipe(proxyRequest);
});


loadBalancer.listen(8000, () => {
    console.log("Load Balancer running on port 8000");
});