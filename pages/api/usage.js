export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "GET") {
    res.status(405).json({
      error: "Method not allowed. Use GET to retrieve usage details.",
    });
    return;
  }

  res.status(200).json({
    curl:
      "curl https://YOUR-DEPLOYMENT.vercel.app/api/chat " +
      '-H "Content-Type: application/json" ' +
      '-d \'{"message":"Explain lexical analysis in a compiler."}\'',
  });
}
