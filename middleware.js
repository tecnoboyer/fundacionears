import { NextResponse } from 'next/server';

function logSecurityEvent(event) {
  const timestamp = new Date().toISOString();
  console.error(`🚨 SECURITY: ${timestamp} - ${event.type} - ${event.reason} - IP: ${event.ip} - URL: ${event.url}`);
}

const PLATFORM_ROUTES = {
  dashboard: [
    '/dashboard',
    '/dashboard/library',
    '/dashboard/support',
    '/dashboard/video'
  ],
  platform: ['/platform'],
  infrastructure: ['/infrastructure'],
};

const LOGIN_PATH = '/login';

const PUBLIC_PATHS = [
  '/',                  
  '/login',
  '/register',
  '/following',
  '/webinar',
  '/services',
  '/ai-literacy',
  '/about',
  '/contact',
  '/services/career-ark',
  '/services/ai-literacy',
  '/services/calendar',   
  '/services/industry-framework',
  '/services/assisted-living',
  '/services/efficiency',
  '/videos'
];

const MALICIOUS_PATTERNS = [
  /\.\.\//g,
  /\.\.\\/g,
  /\/etc\/passwd/gi,
  /\\etc\\passwd/gi,
  /%2f\.\.%2f/gi,
  /%5c\.\.%5c/gi,
  /\.\.%00/gi,
  /javascript:/gi,
  /data:/gi,
  /vbscript:/gi,
];

const SUSPICIOUS_EXTENSIONS = [
  '.php', '.asp', '.aspx', '.jsp', '.cgi', '.pl', '.sh', '.bash',
  '.env', '.git', '.htaccess', '.htpasswd', '.config', '.ini'
];

function decodeSessionToken(token) {
  try {
    const decoded = Buffer.from(token, 'base64').toString('utf8');
    return JSON.parse(decoded);
  } catch (error) {
    return null;
  }
}

function sanitizeAndValidateURL(url) {
  const { pathname } = url;
  
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return { isValid: false, reason: 'Malformed URL encoding' };
  }
  
  for (const pattern of MALICIOUS_PATTERNS) {
    if (pattern.test(decodedPath) || pattern.test(pathname)) {
      return { isValid: false, reason: 'Malicious pattern detected' };
    }
  }
  
  for (const ext of SUSPICIOUS_EXTENSIONS) {
    if (decodedPath.toLowerCase().includes(ext) || pathname.toLowerCase().includes(ext)) {
      return { isValid: false, reason: 'Suspicious file access attempt' };
    }
  }
  
  const pathSegments = decodedPath.split('/').filter(segment => segment.length > 0);
  if (pathSegments.length > 10) {
    return { isValid: false, reason: 'Excessive path segments' };
  }
  
  if (decodedPath.includes('//') || decodedPath.includes('\\\\')) {
    return { isValid: false, reason: 'Suspicious path pattern' };
  }
  
  return { isValid: true, sanitizedPath: pathname };
}

function getClientIP(request) {
  return request.headers.get('x-forwarded-for') || 
         request.headers.get('x-real-ip') ||
         'unknown';
}

export function middleware(request) {
  const { pathname } = new URL(request.url);

  console.log(`🔍 Middleware checking: ${pathname}`);

  const sanitizationResult = sanitizeAndValidateURL(new URL(request.url));
  if (!sanitizationResult.isValid) {
    logSecurityEvent({
      type: 'PATH_TRAVERSAL_ATTEMPT',
      ip: getClientIP(request),
      userAgent: request.headers.get('user-agent'),
      method: request.method,
      url: request.url,
      path: pathname,
      reason: sanitizationResult.reason,
      severity: 'HIGH'
    });
    
    return NextResponse.redirect(new URL('/', request.url));
  }

  const sessionToken = request.cookies.get('session_token')?.value;
  const user = sessionToken ? decodeSessionToken(sessionToken) : null;

  console.log(`👤 User: ${user ? user.platform : 'none'}`);

  if (PUBLIC_PATHS.includes(pathname) || pathname.startsWith('/videos')) {
    if (user?.platform) {
      return NextResponse.redirect(new URL(`/${user.platform}`, request.url));
    }
    return NextResponse.next();
  }

  if (!user) {
    console.log(` Redirecting to login from ${pathname}`);
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  const allowed = PLATFORM_ROUTES[user.platform] || [];
  const isAllowed = allowed.some((path) => pathname.startsWith(path));

  console.log(`✅ Path ${pathname} allowed: ${isAllowed}`);

  if (!isAllowed) {
    return NextResponse.redirect(new URL(`/${user.platform}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|svg|css|js|mp4|mov|avi)$).*)',
  ],
};