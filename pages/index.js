export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "sans-serif",
        padding: "2rem",
        gap: "1rem",
        textAlign: "center",
      }}
    >
      <h1>OpenAI Relay</h1>
      <p>
        Deploy this project to Vercel, set the <code>OPENAI_API_KEY</code>{" "}
        environment variable, and send POST requests to{" "}
        <code>/api/chat</code>.
      </p>
      <pre
        style={{
          background: "#f3f4f6",
          borderRadius: "0.5rem",
          padding: "1rem",
          textAlign: "left",
          maxWidth: "32rem",
          overflowX: "auto",
        }}
      >
        {`curl https://YOUR-DEPLOYMENT.vercel.app/api/chat \\
  -H "Content-Type: application/json" \\
  -d '{"message": "How do I design a compiler front-end?"}'`}
      </pre>
    </main>
  );
}
