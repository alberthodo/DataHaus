"use client";

interface Props {
  product: string;
  audience: string;
  onProductChange: (v: string) => void;
  onAudienceChange: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

export default function InputForm({
  product,
  audience,
  onProductChange,
  onAudienceChange,
  onSubmit,
  loading,
}: Props) {
  return (
    <section>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
      >
        <label>
          What are you building?
          <textarea
            value={product}
            onChange={(e) => onProductChange(e.target.value)}
            placeholder="e.g. A tool that automates cold email outreach for B2B sales teams"
            required
          />
        </label>
        <label>
          Who is it for?
          <input
            type="text"
            value={audience}
            onChange={(e) => onAudienceChange(e.target.value)}
            placeholder="e.g. Early-stage SaaS founders doing outbound sales"
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Analyzing Reddit conversations..." : "Generate insights"}
        </button>
      </form>
    </section>
  );
}
