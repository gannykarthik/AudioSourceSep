export async function captureAudio() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  return stream;
}
