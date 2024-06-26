import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Safer first dates start with a check</h1>
      <p>Our checklist before meeting someone from an app, including a photo check.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Use photos you were sent by the match, and keep the check to your own safety.</small></p>
    </main>
  );
}
