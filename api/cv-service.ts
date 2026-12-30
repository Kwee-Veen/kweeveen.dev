import { get } from '@vercel/blob';
import { CVS } from './_cv.config';

export async function GET(request: Request) {
  const name = CVS.get(new URL(request.url).searchParams.get('type') ?? '');
  if (!name) return new Response('Not found', { status: 404 });

  const file = await get(name, {
    access: 'private',
    token: process.env['CVDB_READ_WRITE_TOKEN'],
    useCache: false, // serve the cv immediately
  });
  if (!file) return new Response('Not found', { status: 404 });

  return new Response(file.stream, {
    headers: {
      'Content-Type': 'application/pdf',
      // HTTP headers can't hold Japanese text so the cv name has to be encoded
      'Content-Disposition': 
        `attachment; filename*=UTF-8''${encodeURIComponent(name)}`,
    },
  });
}