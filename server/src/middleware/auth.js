import jwt from 'jsonwebtoken';

export function signToken(user) {
  return jwt.sign(
    { sub: user.id, loginId: user.loginId, name: user.name, isAdminOrHr: user.isAdminOrHr, suites: user.suites, employeeId: user.employeeId },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );
}

export function requireAuth(req, res, next) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Not signed in' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Session expired, please sign in again' }); }
}

// Enforced on the server: hiding a tab in React is not security.
export const requireSuite = (suite) => (req, res, next) =>
  req.user.suites.includes(suite) ? next() : res.status(403).json({ error: `No access to ${suite}` });

export const requireAdminOrHr = (req, res, next) =>
  req.user.isAdminOrHr ? next() : res.status(403).json({ error: 'Admin or HR only' });
