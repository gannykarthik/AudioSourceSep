import torch
from asteroid.models import ConvTasNet

class AudioSeparator:
    def __init__(self):
        self.model = ConvTasNet.from_pretrained(
            "JorisCos/ConvTasNet_Libri2Mix_sepclean_16k"
        )
        self.model.eval()

    def separate(self, audio_tensor):
        with torch.no_grad():
            return self.model(audio_tensor)
