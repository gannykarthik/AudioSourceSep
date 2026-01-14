from fastapi import FastAPI
import torch, numpy as np
from inference.asteroid_sep import AudioSeparator


app = FastAPI()
separator = AudioSeparator()

@app.post("/separate")
async def separate_audio(payload: dict):
    audio = np.array(payload["audio"], dtype=np.float32)
    audio_tensor = torch.tensor(audio).unsqueeze(0)
    sources = separator.separate(audio_tensor)
    return {"sources": sources.squeeze(0).tolist()}
