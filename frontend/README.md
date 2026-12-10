# Formera frontend

Run these commands from `frontend`.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. Run `npm run build` for the type check and production bundle. The output goes to `dist/`.

After installing the frontend dependencies, you can also run `npm.cmd run dev` from the repository root in Windows PowerShell.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/main.tsx` | Mounts the showcase on the home page. |
| `src/components/editorial-showcase-demo.tsx` | Wraps the component and passes through its props. |
| `src/components/ui/editorial-column-showcase.tsx` | Contains the reusable showcase and its default story data. |
| `src/components/ui/editorial-column-showcase.css` | Defines the showcase layout, cursors, and responsive behavior. |
| `src/index.css` | Imports Tailwind and defines global styles and theme tokens. |
| `public/images/` | Holds the four photos and their square crops. |

`components.json` gives shadcn the `@/components/ui` destination so the CLI installs reusable UI components in a predictable place and imports resolve through the same alias. The Vite plugin configures Tailwind, and TypeScript is already installed. To add another shadcn component, run `npx shadcn@latest add <component>` from this folder. For a fresh project, use `npx shadcn@latest init -t vite`. [shadcn Vite setup](https://ui.shadcn.com/docs/installation/vite) · [Tailwind Vite setup](https://tailwindcss.com/docs/installation/using-vite)

Pass `sections` to supply your own story data and images. The showcase manages its own selection by default. Pass `activeId` and `onActiveChange` to manage selection from a parent. It uses the browser's reduced-motion preference and needs no context provider.

## Image prompts

For a branded replacement set, add this direction to each prompt. Generate a landscape image in 16:10, at least 1800 px wide, with the subject near the center for mobile cropping. Keep the upper and lower edges visually quiet for white text. Use realistic materials, soft side lighting, warm greys and walnut, and omit text, watermarks, and logos. Generate a matching 1:1 close-up for each preview. Export both as JPG.

| Background / preview | Prompt |
| --- | --- |
| `approach.jpg` / `approach-detail.jpg` | Sculptural walnut lounge chair with an oatmeal seat in a warm plaster gallery, photographed at three-quarter angle. For the close-up, frame the curved armrest and edge of the upholstery. |
| `technology.jpg` / `technology-detail.jpg` | Bentwood chair components and a clean clamping jig on a dark workshop bench, with raking light showing the wood layers. For the close-up, frame the laminated edge and exposed joinery. |
| `story.jpg` / `story-detail.jpg` | Quiet furniture studio at dawn with a prototype chair, a workbench, and side light from a tall window. For the close-up, frame a worn tool and a softly lit seat sample. |
| `design-team.jpg` / `design-team-detail.jpg` | Two industrial designers reviewing a full-scale seating prototype in a pared-back workshop. For the close-up, frame their hands comparing a fabric swatch and a curved wood sample. |

Replace the corresponding files in `public/images/` to use the generated set. The showcase uses still photography.

Stock image credits on Unsplash

- Approach by [ObjectType RAW](https://unsplash.com/photos/a-sleek-modern-chair-in-a-studio-WFlyr8IV0rI)
- Technology by [Austin](https://unsplash.com/photos/a-man-working-on-a-piece-of-wood-iXkyevQaKws)
- Story by [Preslav Rachev](https://unsplash.com/photos/a-chair-sits-near-a-window-and-shadow-ceRTU7gOAtI)
- Design Team by [Bailey Alexander](https://unsplash.com/photos/a-man-working-on-a-chair-in-a-workshop-DAd_Wn6Mj78)
