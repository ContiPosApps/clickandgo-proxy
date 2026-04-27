const express = require("express");
const request = require("request");
const app = express();

app.use((req, res) => {
  const targetUrl = "https://clickandgo.adexia.es" + req.url;

  const options = {
    url: targetUrl,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
    timeout: 15000
  };

  request(options)
    .on("response", (response) => {
      delete response.headers["x-frame-options"];
      delete response.headers["content-security-policy"];
      delete response.headers["frame-ancestors"];
    })
    .on("error", (err) => {
      console.error("Proxy error:", err);
      res.status(504).send("El servidor de destino no responde");
    })
    .pipe(res);
});

app.listen(3005, () => {
  console.log("Proxy running on http://localhost:3005");
});
