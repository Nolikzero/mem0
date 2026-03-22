/// <reference types="jest" />

const mockEmbedContent = jest.fn();
const mockGoogleGenAI = jest.fn().mockImplementation(() => ({
  models: { embedContent: mockEmbedContent },
}));

jest.mock("@google/genai", () => ({
  GoogleGenAI: mockGoogleGenAI,
}));

import { GoogleEmbedder } from "../src/embeddings/google";

describe("GoogleEmbedder (unit)", () => {
  beforeEach(() => {
    mockEmbedContent.mockClear();
    mockGoogleGenAI.mockClear();
  });

  it("forwards configured base URL to @google/genai", async () => {
    mockEmbedContent.mockResolvedValueOnce({
      embeddings: [{ values: [0.1, 0.2] }],
    });

    const embedder = new GoogleEmbedder({
      apiKey: "test-key",
      url: "https://gateway.example/gemini",
    });

    await embedder.embed("hello");

    expect(mockGoogleGenAI).toHaveBeenCalledWith({
      apiKey: "test-key",
      httpOptions: {
        baseUrl: "https://gateway.example/gemini",
      },
    });
  });
});
