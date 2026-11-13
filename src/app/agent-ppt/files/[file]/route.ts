import { listPptFileNames, readPptFile } from '@/lib/agent';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return listPptFileNames().map((file) => ({ file }));
}

export function GET(_request: Request, { params }: { params: { file: string } }) {
  const buffer = readPptFile(decodeURIComponent(params.file));
  if (!buffer) return new Response('Not Found', { status: 404 });

  return new Response(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    },
  });
}
