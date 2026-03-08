import { useState } from "react";
import { ResumeData } from "@/types/resume";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { X, Loader2 } from "lucide-react";

interface ImportModalProps {
  open: boolean;
  onClose: () => void;
  onImport: (data: ResumeData) => void;
}

const ImportModal = ({ open, onClose, onImport }: ImportModalProps) => {
  const [text, setText] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleParse = async () => {
    if (!text.trim()) return;
    if (!apiKey.trim()) {
      setError("Please enter your Claude API key.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4096,
          system: `You are a resume parser. Parse the given resume text into this exact JSON structure. Return ONLY valid JSON, no explanation.
{
  "heading": { "fullName": "", "phone": "", "email": "", "linkedin": "", "github": "" },
  "education": [{ "id": "1", "school": "", "location": "", "degree": "", "dateRange": "" }],
  "experience": [{ "id": "1", "title": "", "dateRange": "", "company": "", "location": "", "bullets": [""] }],
  "projects": [{ "id": "1", "name": "", "techStack": "", "dateRange": "", "bullets": [""] }],
  "skills": [{ "id": "1", "category": "", "values": "" }]
}
Generate unique ids for each entry. Leave empty string if info not found.`,
          messages: [{ role: "user", content: text }],
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error?.message || `API error: ${response.status}`);
      }

      const result = await response.json();
      const content = result.content?.[0]?.text || "";
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Could not parse response");

      const parsed = JSON.parse(jsonMatch[0]) as ResumeData;
      onImport(parsed);
      onClose();
      setText("");
    } catch (err: any) {
      setError(err.message || "Failed to parse resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-card border border-border rounded-lg w-full max-w-lg mx-4 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-foreground">Import Resume</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-3">
          <label className="block text-xs text-muted-foreground mb-1">Claude API Key</label>
          <Input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-ant-..."
            className="bg-secondary border-border text-foreground text-sm"
          />
        </div>

        <div className="mb-3">
          <label className="block text-xs text-muted-foreground mb-1">Paste your resume text</label>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your plain-text resume here..."
            className="bg-secondary border-border text-foreground text-sm min-h-[200px]"
          />
        </div>

        {error && <p className="text-destructive text-xs mb-3">{error}</p>}

        <button
          onClick={handleParse}
          disabled={loading || !text.trim()}
          className="w-full bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? "Parsing..." : "Parse & Import"}
        </button>
      </div>
    </div>
  );
};

export default ImportModal;
