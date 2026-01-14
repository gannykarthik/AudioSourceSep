export function chooseModel(latency: number) {
  return latency > 200 ? "lightweight" : "high_quality";
}
