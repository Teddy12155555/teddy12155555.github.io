# Tai-Ming Huang — Personal Website

The layout is generated from a small content file, so routine updates do not
require editing HTML or CSS.

## Add a publication

1. Open `site-data.js`.
2. Add a new object at the **top** of the `publications` list:

```js
{
  title: "Paper title",
  authors: "First Author, Tai-Ming Huang, Last Author",
  venue: "Conference 2027",
  tags: ["Deepfake Detection", "Vision-Language Models", "AI Safety"],
  image: "asset/image/paper-preview.png",
  links: [
    { label: "Paper", url: "https://example.com/paper" },
    { label: "Code", url: "https://github.com/example/repo" },
    { label: "Project page", url: "https://example.com/project" }
  ]
},
```

Use `image: null` when a preview image is not available, and `links: []` when
there are no links yet. The site automatically bolds `Tai-Ming Huang` in
the author list and updates the publication count.

Resource links automatically include icons based on their label: `Paper`, `PDF`,
`arXiv`, `Code`, `Project page` (or `Project`), `Slides`, `Poster`, `Video`, `Demo`,
`Dataset`, and `Supplementary`. Labels are case-insensitive; other labels get a
generic link icon. The icons use the Font Awesome files already bundled with
the site.

Separate a distinction from the venue with `·`, for example
`venue: "ICIP 2026 · Spotlight"`, to show it as a separate badge.

Add `*` immediately after each equal-contribution author:

```js
authors: "First Author*, Tai-Ming Huang*, Last Author",
```

The site will automatically show `* Equal contribution.` below that paper's
venue. No additional field is required.

## Research tags

Add one or more `tags` to each publication. Reuse the exact labels below to keep
the categories consistent. The site creates the filter buttons and counts from
the data automatically, ordered by the number of papers in each topic. New tag
labels also work without editing the renderer.

Filters support multiple selections: a paper is shown when it matches **any**
selected tag. Click a selected tag again to remove it; **All papers** clears the
selection. With no selected tags, every paper is shown in its original order.
The result count updates without reloading the page. Papers with no `tags` still
appear under All papers.

These are overlapping editorial topics based on research tasks and core models:

| Tag | Scope | Current papers |
| --- | --- | --- |
| AI Safety | A cross-cutting site theme for content authenticity and information protection | All Deepfake Detection and Information Hiding papers |
| Vision-Language Models | Multimodal models, hallucination mitigation, and adaptation of vision-language foundation models such as CLIP | SHCD, Two-Stage Agentic Framework, ThinkFake, ExDF, DFD-FCG, AdaptCLIP |
| Deepfake Detection | Detection of manipulated faces and AI-generated images | Two-Stage Agentic Framework, ThinkFake, ExDF, DFD-FCG, AdaptCLIP |
| Image Generation & Editing | Controllable image editing and image-to-image translation | Dragonite, DirectDrag, unpaired image-to-image translation (PanelGAN) |
| Information Hiding | Image steganography, data hiding, and reversible visual processing | Adapt2Hide, AMBTC and lookup-table data hiding |
| Agentic AI | Agent-based reasoning and explanation pipelines | Two-Stage Agentic Framework |
| Medical Imaging | Medical image analysis and segmentation | DE-Seg |
| Video Restoration | Recovery of video quality, including deinterlacing | VDNet |
| Model Compression | Reducing model size and computational requirements | Adjustable Model Compression Using Multiple Genetic Algorithm |

The broader AI Safety tag is assigned explicitly alongside the specific topic
on each relevant paper. When adding a new deepfake or information-hiding paper,
include `"AI Safety"` in its tags to keep this grouping.

Classification references: [ThinkFake abstract](https://arxiv.org/abs/2509.19841),
[DFD-FCG abstract](https://github.com/aiiu-lab/DFD-FCG),
[AdaptCLIP abstract](https://link.springer.com/chapter/10.1007/978-3-031-78305-0_13),
[Adapt2Hide project](https://aiiu-lab.github.io/Adapt2Hide/), and the existing
paper titles and project figures in this repository.

## Add a recent highlight

Add a new object at the **top** of the `highlights` list in `site-data.js`:

```js
{
  date: "2027-01-15",
  title: "Paper title",
  venue: "Conference 2027"
},
```

Dates use `YYYY-MM-DD`, which keeps them consistent and machine-readable.

## Files you will usually edit

- `site-data.js`: experiences, awards, highlights, and publications
- `asset/image/`: profile and publication images
- `asset/docs/Tai-Ming-Huang-CV.pdf`: the public CV linked from the contact row

The page structure lives in `index.html`, while visual styling lives in
`asset/css/style.css`. Routine publication updates should not require changes
to either file.

## Experience, awards, and public CV

Keep `experiences` and `awards` in `site-data.js` in reverse chronological order.
Experience entries use `period`, `role`, `organization`, `unit`, `mentor`, and a
`details` array. Award entries use `year`, `title`, and `result`; the honors count
updates automatically. The LINE Fresh event retains its 2025 competition name
and its 2026 award year from the supplied CV.

The public CV includes education, research and internship experience, selected
publications, all five awards, and skills. Industry-academia collaboration
projects are intentionally excluded from both the website and the public PDF.
Replace the PDF at the same path to keep the download link stable; only publish
the reviewed public version. The original supplied CV is kept separately and
was not modified.

The Intel internship is shown as 2021-2022 because the supplied CV's end-month
abbreviation is ambiguous. Publication titles, years, and statuses in the public
CV follow the supplied CV, including its selected list of ten publications.
The website retains its existing list of fourteen publications.
