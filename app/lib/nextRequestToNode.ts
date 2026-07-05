import { Readable } from 'stream';

export function nextRequestToNode(req: Request): any {
  const readable = Readable.fromWeb(req.body as any);
  const nodeReq = Object.assign(readable, {
    headers: Object.fromEntries(req.headers.entries()),
    method: req.method,
    url: req.url,
  });
  return nodeReq;
}
