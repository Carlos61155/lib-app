var Ff = Object.defineProperty;
var es = (A) => {
  throw TypeError(A);
};
var Yf = (A, e, t) => e in A ? Ff(A, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : A[e] = t;
var v = (A, e, t) => Yf(A, typeof e != "symbol" ? e + "" : e, t), _i = (A, e, t) => e.has(A) || es("Cannot " + t);
var M = (A, e, t) => (_i(A, e, "read from private field"), t ? t.call(A) : e.get(A)), P = (A, e, t) => e.has(A) ? es("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(A) : e.set(A, t), K = (A, e, t, n) => (_i(A, e, "write to private field"), n ? n.call(A, t) : e.set(A, t), t), b = (A, e, t) => (_i(A, e, "access private method"), t);
var vi = (A, e, t, n) => ({
  set _(r) {
    K(A, e, r, t);
  },
  get _() {
    return M(A, e, n);
  }
});
import { ipcMain as tA, app as IA, dialog as Fu, BrowserWindow as Yu, Menu as Hf } from "electron";
import Hu, { createHash as Kf, randomUUID as ra, randomBytes as Oi } from "node:crypto";
import { readdir as qf, readFile as ia, stat as ts, mkdir as aa, writeFile as Jf, unlink as $f } from "node:fs/promises";
import * as xf from "node:path";
import aA from "node:path";
import { fileURLToPath as Ku } from "node:url";
import jf from "node:fs";
import zf from "node:async_hooks";
import Vf from "node:events";
import Zf from "node:os";
import Xf from "better-sqlite3";
import qu from "bcrypt";
import { createRequire as Wf } from "node:module";
var Vt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, lo = Object.defineProperty, Aw = Object.getOwnPropertyDescriptor, ew = Object.getOwnPropertyNames, tw = Object.prototype.hasOwnProperty, nw = (A, e) => {
  for (var t in e)
    lo(A, t, { get: e[t], enumerable: !0 });
}, rw = (A, e, t, n) => {
  if (e && typeof e == "object" || typeof e == "function")
    for (let r of ew(e))
      !tw.call(A, r) && r !== t && lo(A, r, { get: () => e[r], enumerable: !(n = Aw(e, r)) || n.enumerable });
  return A;
}, iw = (A) => rw(lo({}, "__esModule", { value: !0 }), A), Ju = {};
nw(Ju, {
  AnyNull: () => nl,
  AnyNullClass: () => gi,
  DbNull: () => el,
  DbNullClass: () => ui,
  Decimal: () => sr,
  JsonNull: () => tl,
  JsonNullClass: () => li,
  NullTypes: () => cw,
  ObjectEnumValue: () => Al,
  PrismaClientInitializationError: () => $u,
  PrismaClientKnownRequestError: () => ju,
  PrismaClientRustError: () => zu,
  PrismaClientRustPanicError: () => Vu,
  PrismaClientUnknownRequestError: () => Zu,
  PrismaClientValidationError: () => Xu,
  Sql: () => hi,
  empty: () => sh,
  hasBatchIndex: () => aw,
  isAnyNull: () => dw,
  isDbNull: () => lw,
  isJsonNull: () => gw,
  isObjectEnumValue: () => uw,
  join: () => oh,
  raw: () => wl,
  sql: () => ch
});
var _A = iw(Ju);
function aw(A) {
  return typeof A.batchRequestIdx == "number";
}
function on(A, e) {
  Object.defineProperty(A, "name", {
    value: e,
    configurable: !0
  });
}
var $u = class xu extends Error {
  constructor(t, n, r) {
    super(t);
    v(this, "clientVersion");
    v(this, "errorCode");
    v(this, "retryable");
    this.name = "PrismaClientInitializationError", this.clientVersion = n, this.errorCode = r, Error.captureStackTrace(xu);
  }
  get [Symbol.toStringTag]() {
    return "PrismaClientInitializationError";
  }
};
on($u, "PrismaClientInitializationError");
var ju = class extends Error {
  constructor(e, { code: t, clientVersion: n, meta: r, batchRequestIdx: i }) {
    super(e);
    v(this, "code");
    v(this, "meta");
    v(this, "clientVersion");
    v(this, "batchRequestIdx");
    this.name = "PrismaClientKnownRequestError", this.code = t, this.clientVersion = n, this.meta = r, Object.defineProperty(this, "batchRequestIdx", {
      value: i,
      enumerable: !1,
      writable: !0
    });
  }
  get [Symbol.toStringTag]() {
    return "PrismaClientKnownRequestError";
  }
};
on(ju, "PrismaClientKnownRequestError");
function ow(A) {
  var e, t, n, r, i, a, o;
  if ((e = A.fields) != null && e.message) {
    let s = (t = A.fields) == null ? void 0 : t.message;
    return (n = A.fields) != null && n.file && (s += ` in ${A.fields.file}`, (r = A.fields) != null && r.line && (s += `:${A.fields.line}`), (i = A.fields) != null && i.column && (s += `:${A.fields.column}`)), (a = A.fields) != null && a.reason && (s += `
${(o = A.fields) == null ? void 0 : o.reason}`), s;
  }
  return "Unknown error";
}
function sw(A) {
  var e;
  return ((e = A.fields) == null ? void 0 : e.message) === "PANIC";
}
var zu = class extends Error {
  constructor({ clientVersion: e, error: t }) {
    const n = ow(t);
    super(n ?? "Unknown error");
    v(this, "clientVersion");
    v(this, "_isPanic");
    this._isPanic = sw(t), this.clientVersion = e;
  }
  get [Symbol.toStringTag]() {
    return "PrismaClientRustError";
  }
  isPanic() {
    return this._isPanic;
  }
};
on(zu, "PrismaClientRustError");
var Vu = class extends Error {
  constructor(e, t) {
    super(e);
    v(this, "clientVersion");
    this.name = "PrismaClientRustPanicError", this.clientVersion = t;
  }
  get [Symbol.toStringTag]() {
    return "PrismaClientRustPanicError";
  }
};
on(Vu, "PrismaClientRustPanicError");
var Zu = class extends Error {
  constructor(e, { clientVersion: t, batchRequestIdx: n }) {
    super(e);
    v(this, "clientVersion");
    v(this, "batchRequestIdx");
    this.name = "PrismaClientUnknownRequestError", this.clientVersion = t, Object.defineProperty(this, "batchRequestIdx", {
      value: n,
      writable: !0,
      enumerable: !1
    });
  }
  get [Symbol.toStringTag]() {
    return "PrismaClientUnknownRequestError";
  }
};
on(Zu, "PrismaClientUnknownRequestError");
var Xu = class extends Error {
  constructor(e, { clientVersion: t }) {
    super(e);
    v(this, "name", "PrismaClientValidationError");
    v(this, "clientVersion");
    this.clientVersion = t;
  }
  get [Symbol.toStringTag]() {
    return "PrismaClientValidationError";
  }
};
on(Xu, "PrismaClientValidationError");
var ci = Symbol(), Wu = Symbol.for("prisma.objectEnumValue"), Du, Lt, Qu, Al = (Du = Wu, Qu = class {
  constructor(A) {
    v(this, Du, !0);
    P(this, Lt);
    A === ci ? K(this, Lt, `Prisma.${this._getName()}`) : K(this, Lt, `new Prisma.${this._getNamespace()}.${this._getName()}()`);
  }
  _getName() {
    return this.constructor.name;
  }
  toString() {
    return M(this, Lt);
  }
}, Lt = new WeakMap(), Qu);
function go(A, e) {
  Object.defineProperty(A, "name", {
    value: e,
    configurable: !0
  });
}
var fo = class extends Al {
  _getNamespace() {
    return "NullTypes";
  }
}, so, Eu, ui = (Eu = class extends fo {
  constructor() {
    super(...arguments);
    // Phantom private property to prevent structural type equality
    // eslint-disable-next-line no-unused-private-class-members
    P(this, so);
  }
}, so = new WeakMap(), Eu);
go(ui, "DbNull");
var co, yu, li = (yu = class extends fo {
  constructor() {
    super(...arguments);
    // Phantom private property to prevent structural type equality
    // eslint-disable-next-line no-unused-private-class-members
    P(this, co);
  }
}, co = new WeakMap(), yu);
go(li, "JsonNull");
var uo, Mu, gi = (Mu = class extends fo {
  constructor() {
    super(...arguments);
    // Phantom private property to prevent structural type equality
    // eslint-disable-next-line no-unused-private-class-members
    P(this, uo);
  }
}, uo = new WeakMap(), Mu);
go(gi, "AnyNull");
var cw = {
  DbNull: ui,
  JsonNull: li,
  AnyNull: gi
}, el = new ui(ci), tl = new li(ci), nl = new gi(ci);
function uw(A) {
  return typeof A == "object" && A !== null && A[Wu] === !0;
}
function lw(A) {
  return A === el;
}
function gw(A) {
  return A === tl;
}
function dw(A) {
  return A === nl;
}
var Nt = 9e15, Ve = 1e9, oa = "0123456789abcdef", Kr = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", qr = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", sa = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed at run-time using the `Decimal.config` method.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used when rounding to `precision`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The modulo mode used when calculating the modulus: a mod n.
  // The quotient (q = a / n) is calculated according to the corresponding rounding mode.
  // The remainder (r) is calculated as: r = a - n * q.
  //
  // UP         0 The remainder is positive if the dividend is negative, else is negative.
  // DOWN       1 The remainder has the same sign as the dividend (JavaScript %).
  // FLOOR      3 The remainder has the same sign as the divisor (Python %).
  // HALF_EVEN  6 The IEEE 754 remainder function.
  // EUCLID     9 Euclidian division. q = sign(n) * floor(a / abs(n)). Always positive.
  //
  // Truncated division (1), floored division (3), the IEEE 754 remainder (6), and Euclidian
  // division (9) are commonly used for the modulus operation. The other rounding modes can also
  // be used, but they may not give useful results.
  modulo: 1,
  // 0 to 9
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -EXP_LIMIT
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to EXP_LIMIT
  // The minimum exponent value, beneath which underflow to zero occurs.
  // JavaScript numbers: -324  (5e-324)
  minE: -Nt,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: Nt,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, rl, ke, j = !0, di = "[DecimalError] ", $e = di + "Invalid argument: ", il = di + "Precision limit exceeded", al = di + "crypto unavailable", ol = "[object Decimal]", YA = Math.floor, OA = Math.pow, fw = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, ww = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, hw = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, sl = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, ce = 1e7, J = 7, Cw = 9007199254740991, pw = Kr.length - 1, ca = qr.length - 1, S = { toStringTag: ol };
S.absoluteValue = S.abs = function() {
  var A = new this.constructor(this);
  return A.s < 0 && (A.s = 1), F(A);
};
S.ceil = function() {
  return F(new this.constructor(this), this.e + 1, 2);
};
S.clampedTo = S.clamp = function(A, e) {
  var t, n = this, r = n.constructor;
  if (A = new r(A), e = new r(e), !A.s || !e.s) return new r(NaN);
  if (A.gt(e)) throw Error($e + e);
  return t = n.cmp(A), t < 0 ? A : n.cmp(e) > 0 ? e : new r(n);
};
S.comparedTo = S.cmp = function(A) {
  var e, t, n, r, i = this, a = i.d, o = (A = new i.constructor(A)).d, s = i.s, c = A.s;
  if (!a || !o)
    return !s || !c ? NaN : s !== c ? s : a === o ? 0 : !a ^ s < 0 ? 1 : -1;
  if (!a[0] || !o[0]) return a[0] ? s : o[0] ? -c : 0;
  if (s !== c) return s;
  if (i.e !== A.e) return i.e > A.e ^ s < 0 ? 1 : -1;
  for (n = a.length, r = o.length, e = 0, t = n < r ? n : r; e < t; ++e)
    if (a[e] !== o[e]) return a[e] > o[e] ^ s < 0 ? 1 : -1;
  return n === r ? 0 : n > r ^ s < 0 ? 1 : -1;
};
S.cosine = S.cos = function() {
  var A, e, t = this, n = t.constructor;
  return t.d ? t.d[0] ? (A = n.precision, e = n.rounding, n.precision = A + Math.max(t.e, t.sd()) + J, n.rounding = 1, t = mw(n, dl(n, t)), n.precision = A, n.rounding = e, F(ke == 2 || ke == 3 ? t.neg() : t, A, e, !0)) : new n(1) : new n(NaN);
};
S.cubeRoot = S.cbrt = function() {
  var A, e, t, n, r, i, a, o, s, c, u = this, l = u.constructor;
  if (!u.isFinite() || u.isZero()) return new l(u);
  for (j = !1, i = u.s * OA(u.s * u, 1 / 3), !i || Math.abs(i) == 1 / 0 ? (t = TA(u.d), A = u.e, (i = (A - t.length + 1) % 3) && (t += i == 1 || i == -2 ? "0" : "00"), i = OA(t, 1 / 3), A = YA((A + 1) / 3) - (A % 3 == (A < 0 ? -1 : 2)), i == 1 / 0 ? t = "5e" + A : (t = i.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + A), n = new l(t), n.s = u.s) : n = new l(i.toString()), a = (A = l.precision) + 3; ; )
    if (o = n, s = o.times(o).times(o), c = s.plus(u), n = lA(c.plus(u).times(o), c.plus(s), a + 2, 1), TA(o.d).slice(0, a) === (t = TA(n.d)).slice(0, a))
      if (t = t.slice(a - 3, a + 1), t == "9999" || !r && t == "4999") {
        if (!r && (F(o, A + 1, 0), o.times(o).times(o).eq(u))) {
          n = o;
          break;
        }
        a += 4, r = 1;
      } else {
        (!+t || !+t.slice(1) && t.charAt(0) == "5") && (F(n, A + 1, 1), e = !n.times(n).times(n).eq(u));
        break;
      }
  return j = !0, F(n, A, l.rounding, e);
};
S.decimalPlaces = S.dp = function() {
  var A, e = this.d, t = NaN;
  if (e) {
    if (A = e.length - 1, t = (A - YA(this.e / J)) * J, A = e[A], A) for (; A % 10 == 0; A /= 10) t--;
    t < 0 && (t = 0);
  }
  return t;
};
S.dividedBy = S.div = function(A) {
  return lA(this, new this.constructor(A));
};
S.dividedToIntegerBy = S.divToInt = function(A) {
  var e = this, t = e.constructor;
  return F(lA(e, new t(A), 0, 1, 1), t.precision, t.rounding);
};
S.equals = S.eq = function(A) {
  return this.cmp(A) === 0;
};
S.floor = function() {
  return F(new this.constructor(this), this.e + 1, 3);
};
S.greaterThan = S.gt = function(A) {
  return this.cmp(A) > 0;
};
S.greaterThanOrEqualTo = S.gte = function(A) {
  var e = this.cmp(A);
  return e == 1 || e === 0;
};
S.hyperbolicCosine = S.cosh = function() {
  var A, e, t, n, r, i = this, a = i.constructor, o = new a(1);
  if (!i.isFinite()) return new a(i.s ? 1 / 0 : NaN);
  if (i.isZero()) return o;
  t = a.precision, n = a.rounding, a.precision = t + Math.max(i.e, i.sd()) + 4, a.rounding = 1, r = i.d.length, r < 32 ? (A = Math.ceil(r / 3), e = (1 / wi(4, A)).toString()) : (A = 16, e = "2.3283064365386962890625e-10"), i = Zt(a, 1, i.times(e), new a(1), !0);
  for (var s, c = A, u = new a(8); c--; )
    s = i.times(i), i = o.minus(s.times(u.minus(s.times(u))));
  return F(i, a.precision = t, a.rounding = n, !0);
};
S.hyperbolicSine = S.sinh = function() {
  var A, e, t, n, r = this, i = r.constructor;
  if (!r.isFinite() || r.isZero()) return new i(r);
  if (e = i.precision, t = i.rounding, i.precision = e + Math.max(r.e, r.sd()) + 4, i.rounding = 1, n = r.d.length, n < 3)
    r = Zt(i, 2, r, r, !0);
  else {
    A = 1.4 * Math.sqrt(n), A = A > 16 ? 16 : A | 0, r = r.times(1 / wi(5, A)), r = Zt(i, 2, r, r, !0);
    for (var a, o = new i(5), s = new i(16), c = new i(20); A--; )
      a = r.times(r), r = r.times(o.plus(a.times(s.times(a).plus(c))));
  }
  return i.precision = e, i.rounding = t, F(r, e, t, !0);
};
S.hyperbolicTangent = S.tanh = function() {
  var A, e, t = this, n = t.constructor;
  return t.isFinite() ? t.isZero() ? new n(t) : (A = n.precision, e = n.rounding, n.precision = A + 7, n.rounding = 1, lA(t.sinh(), t.cosh(), n.precision = A, n.rounding = e)) : new n(t.s);
};
S.inverseCosine = S.acos = function() {
  var A = this, e = A.constructor, t = A.abs().cmp(1), n = e.precision, r = e.rounding;
  return t !== -1 ? t === 0 ? A.isNeg() ? we(e, n, r) : new e(0) : new e(NaN) : A.isZero() ? we(e, n + 4, r).times(0.5) : (e.precision = n + 6, e.rounding = 1, A = new e(1).minus(A).div(A.plus(1)).sqrt().atan(), e.precision = n, e.rounding = r, A.times(2));
};
S.inverseHyperbolicCosine = S.acosh = function() {
  var A, e, t = this, n = t.constructor;
  return t.lte(1) ? new n(t.eq(1) ? 0 : NaN) : t.isFinite() ? (A = n.precision, e = n.rounding, n.precision = A + Math.max(Math.abs(t.e), t.sd()) + 4, n.rounding = 1, j = !1, t = t.times(t).minus(1).sqrt().plus(t), j = !0, n.precision = A, n.rounding = e, t.ln()) : new n(t);
};
S.inverseHyperbolicSine = S.asinh = function() {
  var A, e, t = this, n = t.constructor;
  return !t.isFinite() || t.isZero() ? new n(t) : (A = n.precision, e = n.rounding, n.precision = A + 2 * Math.max(Math.abs(t.e), t.sd()) + 6, n.rounding = 1, j = !1, t = t.times(t).plus(1).sqrt().plus(t), j = !0, n.precision = A, n.rounding = e, t.ln());
};
S.inverseHyperbolicTangent = S.atanh = function() {
  var A, e, t, n, r = this, i = r.constructor;
  return r.isFinite() ? r.e >= 0 ? new i(r.abs().eq(1) ? r.s / 0 : r.isZero() ? r : NaN) : (A = i.precision, e = i.rounding, n = r.sd(), Math.max(n, A) < 2 * -r.e - 1 ? F(new i(r), A, e, !0) : (i.precision = t = n - r.e, r = lA(r.plus(1), new i(1).minus(r), t + A, 1), i.precision = A + 4, i.rounding = 1, r = r.ln(), i.precision = A, i.rounding = e, r.times(0.5))) : new i(NaN);
};
S.inverseSine = S.asin = function() {
  var A, e, t, n, r = this, i = r.constructor;
  return r.isZero() ? new i(r) : (e = r.abs().cmp(1), t = i.precision, n = i.rounding, e !== -1 ? e === 0 ? (A = we(i, t + 4, n).times(0.5), A.s = r.s, A) : new i(NaN) : (i.precision = t + 6, i.rounding = 1, r = r.div(new i(1).minus(r.times(r)).sqrt().plus(1)).atan(), i.precision = t, i.rounding = n, r.times(2)));
};
S.inverseTangent = S.atan = function() {
  var A, e, t, n, r, i, a, o, s, c = this, u = c.constructor, l = u.precision, d = u.rounding;
  if (c.isFinite()) {
    if (c.isZero())
      return new u(c);
    if (c.abs().eq(1) && l + 4 <= ca)
      return a = we(u, l + 4, d).times(0.25), a.s = c.s, a;
  } else {
    if (!c.s) return new u(NaN);
    if (l + 4 <= ca)
      return a = we(u, l + 4, d).times(0.5), a.s = c.s, a;
  }
  for (u.precision = o = l + 10, u.rounding = 1, t = Math.min(28, o / J + 2 | 0), A = t; A; --A) c = c.div(c.times(c).plus(1).sqrt().plus(1));
  for (j = !1, e = Math.ceil(o / J), n = 1, s = c.times(c), a = new u(c), r = c; A !== -1; )
    if (r = r.times(s), i = a.minus(r.div(n += 2)), r = r.times(s), a = i.plus(r.div(n += 2)), a.d[e] !== void 0) for (A = e; a.d[A] === i.d[A] && A--; ) ;
  return t && (a = a.times(2 << t - 1)), j = !0, F(a, u.precision = l, u.rounding = d, !0);
};
S.isFinite = function() {
  return !!this.d;
};
S.isInteger = S.isInt = function() {
  return !!this.d && YA(this.e / J) > this.d.length - 2;
};
S.isNaN = function() {
  return !this.s;
};
S.isNegative = S.isNeg = function() {
  return this.s < 0;
};
S.isPositive = S.isPos = function() {
  return this.s > 0;
};
S.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
S.lessThan = S.lt = function(A) {
  return this.cmp(A) < 0;
};
S.lessThanOrEqualTo = S.lte = function(A) {
  return this.cmp(A) < 1;
};
S.logarithm = S.log = function(A) {
  var e, t, n, r, i, a, o, s, c = this, u = c.constructor, l = u.precision, d = u.rounding, w = 5;
  if (A == null)
    A = new u(10), e = !0;
  else {
    if (A = new u(A), t = A.d, A.s < 0 || !t || !t[0] || A.eq(1)) return new u(NaN);
    e = A.eq(10);
  }
  if (t = c.d, c.s < 0 || !t || !t[0] || c.eq(1))
    return new u(t && !t[0] ? -1 / 0 : c.s != 1 ? NaN : t ? 0 : 1 / 0);
  if (e)
    if (t.length > 1)
      i = !0;
    else {
      for (r = t[0]; r % 10 === 0; ) r /= 10;
      i = r !== 1;
    }
  if (j = !1, o = l + w, a = Je(c, o), n = e ? Jr(u, o + 10) : Je(A, o), s = lA(a, n, o, 1), Fn(s.d, r = l, d))
    do
      if (o += 10, a = Je(c, o), n = e ? Jr(u, o + 10) : Je(A, o), s = lA(a, n, o, 1), !i) {
        +TA(s.d).slice(r + 1, r + 15) + 1 == 1e14 && (s = F(s, l + 1, 0));
        break;
      }
    while (Fn(s.d, r += 10, d));
  return j = !0, F(s, l, d);
};
S.minus = S.sub = function(A) {
  var e, t, n, r, i, a, o, s, c, u, l, d, w = this, B = w.constructor;
  if (A = new B(A), !w.d || !A.d)
    return !w.s || !A.s ? A = new B(NaN) : w.d ? A.s = -A.s : A = new B(A.d || w.s !== A.s ? w : NaN), A;
  if (w.s != A.s)
    return A.s = -A.s, w.plus(A);
  if (c = w.d, d = A.d, o = B.precision, s = B.rounding, !c[0] || !d[0]) {
    if (d[0]) A.s = -A.s;
    else if (c[0]) A = new B(w);
    else return new B(s === 3 ? -0 : 0);
    return j ? F(A, o, s) : A;
  }
  if (t = YA(A.e / J), u = YA(w.e / J), c = c.slice(), i = u - t, i) {
    for (l = i < 0, l ? (e = c, i = -i, a = d.length) : (e = d, t = u, a = c.length), n = Math.max(Math.ceil(o / J), a) + 2, i > n && (i = n, e.length = 1), e.reverse(), n = i; n--; ) e.push(0);
    e.reverse();
  } else {
    for (n = c.length, a = d.length, l = n < a, l && (a = n), n = 0; n < a; n++)
      if (c[n] != d[n]) {
        l = c[n] < d[n];
        break;
      }
    i = 0;
  }
  for (l && (e = c, c = d, d = e, A.s = -A.s), a = c.length, n = d.length - a; n > 0; --n) c[a++] = 0;
  for (n = d.length; n > i; ) {
    if (c[--n] < d[n]) {
      for (r = n; r && c[--r] === 0; ) c[r] = ce - 1;
      --c[r], c[n] += ce;
    }
    c[n] -= d[n];
  }
  for (; c[--a] === 0; ) c.pop();
  for (; c[0] === 0; c.shift()) --t;
  return c[0] ? (A.d = c, A.e = fi(c, t), j ? F(A, o, s) : A) : new B(s === 3 ? -0 : 0);
};
S.modulo = S.mod = function(A) {
  var e, t = this, n = t.constructor;
  return A = new n(A), !t.d || !A.s || A.d && !A.d[0] ? new n(NaN) : !A.d || t.d && !t.d[0] ? F(new n(t), n.precision, n.rounding) : (j = !1, n.modulo == 9 ? (e = lA(t, A.abs(), 0, 3, 1), e.s *= A.s) : e = lA(t, A, 0, n.modulo, 1), e = e.times(A), j = !0, t.minus(e));
};
S.naturalExponential = S.exp = function() {
  return ua(this);
};
S.naturalLogarithm = S.ln = function() {
  return Je(this);
};
S.negated = S.neg = function() {
  var A = new this.constructor(this);
  return A.s = -A.s, F(A);
};
S.plus = S.add = function(A) {
  var e, t, n, r, i, a, o, s, c, u, l = this, d = l.constructor;
  if (A = new d(A), !l.d || !A.d)
    return !l.s || !A.s ? A = new d(NaN) : l.d || (A = new d(A.d || l.s === A.s ? l : NaN)), A;
  if (l.s != A.s)
    return A.s = -A.s, l.minus(A);
  if (c = l.d, u = A.d, o = d.precision, s = d.rounding, !c[0] || !u[0])
    return u[0] || (A = new d(l)), j ? F(A, o, s) : A;
  if (i = YA(l.e / J), n = YA(A.e / J), c = c.slice(), r = i - n, r) {
    for (r < 0 ? (t = c, r = -r, a = u.length) : (t = u, n = i, a = c.length), i = Math.ceil(o / J), a = i > a ? i + 1 : a + 1, r > a && (r = a, t.length = 1), t.reverse(); r--; ) t.push(0);
    t.reverse();
  }
  for (a = c.length, r = u.length, a - r < 0 && (r = a, t = u, u = c, c = t), e = 0; r; )
    e = (c[--r] = c[r] + u[r] + e) / ce | 0, c[r] %= ce;
  for (e && (c.unshift(e), ++n), a = c.length; c[--a] == 0; ) c.pop();
  return A.d = c, A.e = fi(c, n), j ? F(A, o, s) : A;
};
S.precision = S.sd = function(A) {
  var e, t = this;
  if (A !== void 0 && A !== !!A && A !== 1 && A !== 0) throw Error($e + A);
  return t.d ? (e = cl(t.d), A && t.e + 1 > e && (e = t.e + 1)) : e = NaN, e;
};
S.round = function() {
  var A = this, e = A.constructor;
  return F(new e(A), A.e + 1, e.rounding);
};
S.sine = S.sin = function() {
  var A, e, t = this, n = t.constructor;
  return t.isFinite() ? t.isZero() ? new n(t) : (A = n.precision, e = n.rounding, n.precision = A + Math.max(t.e, t.sd()) + J, n.rounding = 1, t = Bw(n, dl(n, t)), n.precision = A, n.rounding = e, F(ke > 2 ? t.neg() : t, A, e, !0)) : new n(NaN);
};
S.squareRoot = S.sqrt = function() {
  var A, e, t, n, r, i, a = this, o = a.d, s = a.e, c = a.s, u = a.constructor;
  if (c !== 1 || !o || !o[0])
    return new u(!c || c < 0 && (!o || o[0]) ? NaN : o ? a : 1 / 0);
  for (j = !1, c = Math.sqrt(+a), c == 0 || c == 1 / 0 ? (e = TA(o), (e.length + s) % 2 == 0 && (e += "0"), c = Math.sqrt(e), s = YA((s + 1) / 2) - (s < 0 || s % 2), c == 1 / 0 ? e = "5e" + s : (e = c.toExponential(), e = e.slice(0, e.indexOf("e") + 1) + s), n = new u(e)) : n = new u(c.toString()), t = (s = u.precision) + 3; ; )
    if (i = n, n = i.plus(lA(a, i, t + 2, 1)).times(0.5), TA(i.d).slice(0, t) === (e = TA(n.d)).slice(0, t))
      if (e = e.slice(t - 3, t + 1), e == "9999" || !r && e == "4999") {
        if (!r && (F(i, s + 1, 0), i.times(i).eq(a))) {
          n = i;
          break;
        }
        t += 4, r = 1;
      } else {
        (!+e || !+e.slice(1) && e.charAt(0) == "5") && (F(n, s + 1, 1), A = !n.times(n).eq(a));
        break;
      }
  return j = !0, F(n, s, u.rounding, A);
};
S.tangent = S.tan = function() {
  var A, e, t = this, n = t.constructor;
  return t.isFinite() ? t.isZero() ? new n(t) : (A = n.precision, e = n.rounding, n.precision = A + 10, n.rounding = 1, t = t.sin(), t.s = 1, t = lA(t, new n(1).minus(t.times(t)).sqrt(), A + 10, 0), n.precision = A, n.rounding = e, F(ke == 2 || ke == 4 ? t.neg() : t, A, e, !0)) : new n(NaN);
};
S.times = S.mul = function(A) {
  var e, t, n, r, i, a, o, s, c, u = this, l = u.constructor, d = u.d, w = (A = new l(A)).d;
  if (A.s *= u.s, !d || !d[0] || !w || !w[0])
    return new l(!A.s || d && !d[0] && !w || w && !w[0] && !d ? NaN : !d || !w ? A.s / 0 : A.s * 0);
  for (t = YA(u.e / J) + YA(A.e / J), s = d.length, c = w.length, s < c && (i = d, d = w, w = i, a = s, s = c, c = a), i = [], a = s + c, n = a; n--; ) i.push(0);
  for (n = c; --n >= 0; ) {
    for (e = 0, r = s + n; r > n; )
      o = i[r] + w[n] * d[r - n - 1] + e, i[r--] = o % ce | 0, e = o / ce | 0;
    i[r] = (i[r] + e) % ce | 0;
  }
  for (; !i[--a]; ) i.pop();
  return e ? ++t : i.shift(), A.d = i, A.e = fi(i, t), j ? F(A, l.precision, l.rounding) : A;
};
S.toBinary = function(A, e) {
  return wo(this, 2, A, e);
};
S.toDecimalPlaces = S.toDP = function(A, e) {
  var t = this, n = t.constructor;
  return t = new n(t), A === void 0 ? t : (zA(A, 0, Ve), e === void 0 ? e = n.rounding : zA(e, 0, 8), F(t, A + t.e + 1, e));
};
S.toExponential = function(A, e) {
  var t, n = this, r = n.constructor;
  return A === void 0 ? t = pe(n, !0) : (zA(A, 0, Ve), e === void 0 ? e = r.rounding : zA(e, 0, 8), n = F(new r(n), A + 1, e), t = pe(n, !0, A + 1)), n.isNeg() && !n.isZero() ? "-" + t : t;
};
S.toFixed = function(A, e) {
  var t, n, r = this, i = r.constructor;
  return A === void 0 ? t = pe(r) : (zA(A, 0, Ve), e === void 0 ? e = i.rounding : zA(e, 0, 8), n = F(new i(r), A + r.e + 1, e), t = pe(n, !1, A + n.e + 1)), r.isNeg() && !r.isZero() ? "-" + t : t;
};
S.toFraction = function(A) {
  var e, t, n, r, i, a, o, s, c, u, l, d, w = this, B = w.d, C = w.constructor;
  if (!B) return new C(w);
  if (c = t = new C(1), n = s = new C(0), e = new C(n), i = e.e = cl(B) - w.e - 1, a = i % J, e.d[0] = OA(10, a < 0 ? J + a : a), A == null)
    A = i > 0 ? e : c;
  else {
    if (o = new C(A), !o.isInt() || o.lt(c)) throw Error($e + o);
    A = o.gt(e) ? i > 0 ? e : c : o;
  }
  for (j = !1, o = new C(TA(B)), u = C.precision, C.precision = i = B.length * J * 2; l = lA(o, e, 0, 1, 1), r = t.plus(l.times(n)), r.cmp(A) != 1; )
    t = n, n = r, r = c, c = s.plus(l.times(r)), s = r, r = e, e = o.minus(l.times(r)), o = r;
  return r = lA(A.minus(t), n, 0, 1, 1), s = s.plus(r.times(c)), t = t.plus(r.times(n)), s.s = c.s = w.s, d = lA(c, n, i, 1).minus(w).abs().cmp(lA(s, t, i, 1).minus(w).abs()) < 1 ? [c, n] : [s, t], C.precision = u, j = !0, d;
};
S.toHexadecimal = S.toHex = function(A, e) {
  return wo(this, 16, A, e);
};
S.toNearest = function(A, e) {
  var t = this, n = t.constructor;
  if (t = new n(t), A == null) {
    if (!t.d) return t;
    A = new n(1), e = n.rounding;
  } else {
    if (A = new n(A), e === void 0 ? e = n.rounding : zA(e, 0, 8), !t.d) return A.s ? t : A;
    if (!A.d)
      return A.s && (A.s = t.s), A;
  }
  return A.d[0] ? (j = !1, t = lA(t, A, 0, e, 1).times(A), j = !0, F(t)) : (A.s = t.s, t = A), t;
};
S.toNumber = function() {
  return +this;
};
S.toOctal = function(A, e) {
  return wo(this, 8, A, e);
};
S.toPower = S.pow = function(A) {
  var e, t, n, r, i, a, o = this, s = o.constructor, c = +(A = new s(A));
  if (!o.d || !A.d || !o.d[0] || !A.d[0]) return new s(OA(+o, c));
  if (o = new s(o), o.eq(1)) return o;
  if (n = s.precision, i = s.rounding, A.eq(1)) return F(o, n, i);
  if (e = YA(A.e / J), e >= A.d.length - 1 && (t = c < 0 ? -c : c) <= Cw)
    return r = ul(s, o, t, n), A.s < 0 ? new s(1).div(r) : F(r, n, i);
  if (a = o.s, a < 0) {
    if (e < A.d.length - 1) return new s(NaN);
    if (A.d[e] & 1 || (a = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = a, o;
  }
  return t = OA(+o, c), e = t == 0 || !isFinite(t) ? YA(c * (Math.log("0." + TA(o.d)) / Math.LN10 + o.e + 1)) : new s(t + "").e, e > s.maxE + 1 || e < s.minE - 1 ? new s(e > 0 ? a / 0 : 0) : (j = !1, s.rounding = o.s = 1, t = Math.min(12, (e + "").length), r = ua(A.times(Je(o, n + t)), n), r.d && (r = F(r, n + 5, 1), Fn(r.d, n, i) && (e = n + 10, r = F(ua(A.times(Je(o, e + t)), e), e + 5, 1), +TA(r.d).slice(n + 1, n + 15) + 1 == 1e14 && (r = F(r, n + 1, 0)))), r.s = a, j = !0, s.rounding = i, F(r, n, i));
};
S.toPrecision = function(A, e) {
  var t, n = this, r = n.constructor;
  return A === void 0 ? t = pe(n, n.e <= r.toExpNeg || n.e >= r.toExpPos) : (zA(A, 1, Ve), e === void 0 ? e = r.rounding : zA(e, 0, 8), n = F(new r(n), A, e), t = pe(n, A <= n.e || n.e <= r.toExpNeg, A)), n.isNeg() && !n.isZero() ? "-" + t : t;
};
S.toSignificantDigits = S.toSD = function(A, e) {
  var t = this, n = t.constructor;
  return A === void 0 ? (A = n.precision, e = n.rounding) : (zA(A, 1, Ve), e === void 0 ? e = n.rounding : zA(e, 0, 8)), F(new n(t), A, e);
};
S.toString = function() {
  var A = this, e = A.constructor, t = pe(A, A.e <= e.toExpNeg || A.e >= e.toExpPos);
  return A.isNeg() && !A.isZero() ? "-" + t : t;
};
S.truncated = S.trunc = function() {
  return F(new this.constructor(this), this.e + 1, 1);
};
S.valueOf = S.toJSON = function() {
  var A = this, e = A.constructor, t = pe(A, A.e <= e.toExpNeg || A.e >= e.toExpPos);
  return A.isNeg() ? "-" + t : t;
};
function TA(A) {
  var e, t, n, r = A.length - 1, i = "", a = A[0];
  if (r > 0) {
    for (i += a, e = 1; e < r; e++)
      n = A[e] + "", t = J - n.length, t && (i += Ye(t)), i += n;
    a = A[e], n = a + "", t = J - n.length, t && (i += Ye(t));
  } else if (a === 0)
    return "0";
  for (; a % 10 === 0; ) a /= 10;
  return i + a;
}
function zA(A, e, t) {
  if (A !== ~~A || A < e || A > t)
    throw Error($e + A);
}
function Fn(A, e, t, n) {
  var r, i, a, o;
  for (i = A[0]; i >= 10; i /= 10) --e;
  return --e < 0 ? (e += J, r = 0) : (r = Math.ceil((e + 1) / J), e %= J), i = OA(10, J - e), o = A[r] % i | 0, n == null ? e < 3 ? (e == 0 ? o = o / 100 | 0 : e == 1 && (o = o / 10 | 0), a = t < 4 && o == 99999 || t > 3 && o == 49999 || o == 5e4 || o == 0) : a = (t < 4 && o + 1 == i || t > 3 && o + 1 == i / 2) && (A[r + 1] / i / 100 | 0) == OA(10, e - 2) - 1 || (o == i / 2 || o == 0) && (A[r + 1] / i / 100 | 0) == 0 : e < 4 ? (e == 0 ? o = o / 1e3 | 0 : e == 1 ? o = o / 100 | 0 : e == 2 && (o = o / 10 | 0), a = (n || t < 4) && o == 9999 || !n && t > 3 && o == 4999) : a = ((n || t < 4) && o + 1 == i || !n && t > 3 && o + 1 == i / 2) && (A[r + 1] / i / 1e3 | 0) == OA(10, e - 3) - 1, a;
}
function Or(A, e, t) {
  for (var n, r = [0], i, a = 0, o = A.length; a < o; ) {
    for (i = r.length; i--; ) r[i] *= e;
    for (r[0] += oa.indexOf(A.charAt(a++)), n = 0; n < r.length; n++)
      r[n] > t - 1 && (r[n + 1] === void 0 && (r[n + 1] = 0), r[n + 1] += r[n] / t | 0, r[n] %= t);
  }
  return r.reverse();
}
function mw(A, e) {
  var t, n, r;
  if (e.isZero()) return e;
  n = e.d.length, n < 32 ? (t = Math.ceil(n / 3), r = (1 / wi(4, t)).toString()) : (t = 16, r = "2.3283064365386962890625e-10"), A.precision += t, e = Zt(A, 1, e.times(r), new A(1));
  for (var i = t; i--; ) {
    var a = e.times(e);
    e = a.times(a).minus(a).times(8).plus(1);
  }
  return A.precision -= t, e;
}
var lA = /* @__PURE__ */ function() {
  function A(n, r, i) {
    var a, o = 0, s = n.length;
    for (n = n.slice(); s--; )
      a = n[s] * r + o, n[s] = a % i | 0, o = a / i | 0;
    return o && n.unshift(o), n;
  }
  function e(n, r, i, a) {
    var o, s;
    if (i != a)
      s = i > a ? 1 : -1;
    else
      for (o = s = 0; o < i; o++)
        if (n[o] != r[o]) {
          s = n[o] > r[o] ? 1 : -1;
          break;
        }
    return s;
  }
  function t(n, r, i, a) {
    for (var o = 0; i--; )
      n[i] -= o, o = n[i] < r[i] ? 1 : 0, n[i] = o * a + n[i] - r[i];
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function(n, r, i, a, o, s) {
    var c, u, l, d, w, B, C, _, O, Q, R, $, fA, Z, eA, g, f, h, D, I, E = n.constructor, N = n.s == r.s ? 1 : -1, p = n.d, m = r.d;
    if (!p || !p[0] || !m || !m[0])
      return new E(
        // Return NaN if either NaN, or both Infinity or 0.
        !n.s || !r.s || (p ? m && p[0] == m[0] : !m) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          p && p[0] == 0 || !m ? N * 0 : N / 0
        )
      );
    for (s ? (w = 1, u = n.e - r.e) : (s = ce, w = J, u = YA(n.e / w) - YA(r.e / w)), D = m.length, f = p.length, O = new E(N), Q = O.d = [], l = 0; m[l] == (p[l] || 0); l++) ;
    if (m[l] > (p[l] || 0) && u--, i == null ? (Z = i = E.precision, a = E.rounding) : o ? Z = i + (n.e - r.e) + 1 : Z = i, Z < 0)
      Q.push(1), B = !0;
    else {
      if (Z = Z / w + 2 | 0, l = 0, D == 1) {
        for (d = 0, m = m[0], Z++; (l < f || d) && Z--; l++)
          eA = d * s + (p[l] || 0), Q[l] = eA / m | 0, d = eA % m | 0;
        B = d || l < f;
      } else {
        for (d = s / (m[0] + 1) | 0, d > 1 && (m = A(m, d, s), p = A(p, d, s), D = m.length, f = p.length), g = D, R = p.slice(0, D), $ = R.length; $ < D; ) R[$++] = 0;
        I = m.slice(), I.unshift(0), h = m[0], m[1] >= s / 2 && ++h;
        do
          d = 0, c = e(m, R, D, $), c < 0 ? (fA = R[0], D != $ && (fA = fA * s + (R[1] || 0)), d = fA / h | 0, d > 1 ? (d >= s && (d = s - 1), C = A(m, d, s), _ = C.length, $ = R.length, c = e(C, R, _, $), c == 1 && (d--, t(C, D < _ ? I : m, _, s))) : (d == 0 && (c = d = 1), C = m.slice()), _ = C.length, _ < $ && C.unshift(0), t(R, C, $, s), c == -1 && ($ = R.length, c = e(m, R, D, $), c < 1 && (d++, t(R, D < $ ? I : m, $, s))), $ = R.length) : c === 0 && (d++, R = [0]), Q[l++] = d, c && R[0] ? R[$++] = p[g] || 0 : (R = [p[g]], $ = 1);
        while ((g++ < f || R[0] !== void 0) && Z--);
        B = R[0] !== void 0;
      }
      Q[0] || Q.shift();
    }
    if (w == 1)
      O.e = u, rl = B;
    else {
      for (l = 1, d = Q[0]; d >= 10; d /= 10) l++;
      O.e = l + u * w - 1, F(O, o ? i + O.e + 1 : i, a, B);
    }
    return O;
  };
}();
function F(A, e, t, n) {
  var r, i, a, o, s, c, u, l, d, w = A.constructor;
  A: if (e != null) {
    if (l = A.d, !l) return A;
    for (r = 1, o = l[0]; o >= 10; o /= 10) r++;
    if (i = e - r, i < 0)
      i += J, a = e, u = l[d = 0], s = u / OA(10, r - a - 1) % 10 | 0;
    else if (d = Math.ceil((i + 1) / J), o = l.length, d >= o)
      if (n) {
        for (; o++ <= d; ) l.push(0);
        u = s = 0, r = 1, i %= J, a = i - J + 1;
      } else
        break A;
    else {
      for (u = o = l[d], r = 1; o >= 10; o /= 10) r++;
      i %= J, a = i - J + r, s = a < 0 ? 0 : u / OA(10, r - a - 1) % 10 | 0;
    }
    if (n = n || e < 0 || l[d + 1] !== void 0 || (a < 0 ? u : u % OA(10, r - a - 1)), c = t < 4 ? (s || n) && (t == 0 || t == (A.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (t == 4 || n || t == 6 && // Check whether the digit to the left of the rounding digit is odd.
    (i > 0 ? a > 0 ? u / OA(10, r - a) : 0 : l[d - 1]) % 10 & 1 || t == (A.s < 0 ? 8 : 7)), e < 1 || !l[0])
      return l.length = 0, c ? (e -= A.e + 1, l[0] = OA(10, (J - e % J) % J), A.e = -e || 0) : l[0] = A.e = 0, A;
    if (i == 0 ? (l.length = d, o = 1, d--) : (l.length = d + 1, o = OA(10, J - i), l[d] = a > 0 ? (u / OA(10, r - a) % OA(10, a) | 0) * o : 0), c)
      for (; ; )
        if (d == 0) {
          for (i = 1, a = l[0]; a >= 10; a /= 10) i++;
          for (a = l[0] += o, o = 1; a >= 10; a /= 10) o++;
          i != o && (A.e++, l[0] == ce && (l[0] = 1));
          break;
        } else {
          if (l[d] += o, l[d] != ce) break;
          l[d--] = 0, o = 1;
        }
    for (i = l.length; l[--i] === 0; ) l.pop();
  }
  return j && (A.e > w.maxE ? (A.d = null, A.e = NaN) : A.e < w.minE && (A.e = 0, A.d = [0])), A;
}
function pe(A, e, t) {
  if (!A.isFinite()) return gl(A);
  var n, r = A.e, i = TA(A.d), a = i.length;
  return e ? (t && (n = t - a) > 0 ? i = i.charAt(0) + "." + i.slice(1) + Ye(n) : a > 1 && (i = i.charAt(0) + "." + i.slice(1)), i = i + (A.e < 0 ? "e" : "e+") + A.e) : r < 0 ? (i = "0." + Ye(-r - 1) + i, t && (n = t - a) > 0 && (i += Ye(n))) : r >= a ? (i += Ye(r + 1 - a), t && (n = t - r - 1) > 0 && (i = i + "." + Ye(n))) : ((n = r + 1) < a && (i = i.slice(0, n) + "." + i.slice(n)), t && (n = t - a) > 0 && (r + 1 === a && (i += "."), i += Ye(n))), i;
}
function fi(A, e) {
  var t = A[0];
  for (e *= J; t >= 10; t /= 10) e++;
  return e;
}
function Jr(A, e, t) {
  if (e > pw)
    throw j = !0, t && (A.precision = t), Error(il);
  return F(new A(Kr), e, 1, !0);
}
function we(A, e, t) {
  if (e > ca) throw Error(il);
  return F(new A(qr), e, t, !0);
}
function cl(A) {
  var e = A.length - 1, t = e * J + 1;
  if (e = A[e], e) {
    for (; e % 10 == 0; e /= 10) t--;
    for (e = A[0]; e >= 10; e /= 10) t++;
  }
  return t;
}
function Ye(A) {
  for (var e = ""; A--; ) e += "0";
  return e;
}
function ul(A, e, t, n) {
  var r, i = new A(1), a = Math.ceil(n / J + 4);
  for (j = !1; ; ) {
    if (t % 2 && (i = i.times(e), rs(i.d, a) && (r = !0)), t = YA(t / 2), t === 0) {
      t = i.d.length - 1, r && i.d[t] === 0 && ++i.d[t];
      break;
    }
    e = e.times(e), rs(e.d, a);
  }
  return j = !0, i;
}
function ns(A) {
  return A.d[A.d.length - 1] & 1;
}
function ll(A, e, t) {
  for (var n, r, i = new A(e[0]), a = 0; ++a < e.length; ) {
    if (r = new A(e[a]), !r.s) {
      i = r;
      break;
    }
    n = i.cmp(r), (n === t || n === 0 && i.s === t) && (i = r);
  }
  return i;
}
function ua(A, e) {
  var t, n, r, i, a, o, s, c = 0, u = 0, l = 0, d = A.constructor, w = d.rounding, B = d.precision;
  if (!A.d || !A.d[0] || A.e > 17)
    return new d(A.d ? A.d[0] ? A.s < 0 ? 0 : 1 / 0 : 1 : A.s ? A.s < 0 ? 0 : A : NaN);
  for (e == null ? (j = !1, s = B) : s = e, o = new d(0.03125); A.e > -2; )
    A = A.times(o), l += 5;
  for (n = Math.log(OA(2, l)) / Math.LN10 * 2 + 5 | 0, s += n, t = i = a = new d(1), d.precision = s; ; ) {
    if (i = F(i.times(A), s, 1), t = t.times(++u), o = a.plus(lA(i, t, s, 1)), TA(o.d).slice(0, s) === TA(a.d).slice(0, s)) {
      for (r = l; r--; ) a = F(a.times(a), s, 1);
      if (e == null)
        if (c < 3 && Fn(a.d, s - n, w, c))
          d.precision = s += 10, t = i = o = new d(1), u = 0, c++;
        else
          return F(a, d.precision = B, w, j = !0);
      else
        return d.precision = B, a;
    }
    a = o;
  }
}
function Je(A, e) {
  var t, n, r, i, a, o, s, c, u, l, d, w = 1, B = 10, C = A, _ = C.d, O = C.constructor, Q = O.rounding, R = O.precision;
  if (C.s < 0 || !_ || !_[0] || !C.e && _[0] == 1 && _.length == 1)
    return new O(_ && !_[0] ? -1 / 0 : C.s != 1 ? NaN : _ ? 0 : C);
  if (e == null ? (j = !1, u = R) : u = e, O.precision = u += B, t = TA(_), n = t.charAt(0), Math.abs(i = C.e) < 15e14) {
    for (; n < 7 && n != 1 || n == 1 && t.charAt(1) > 3; )
      C = C.times(A), t = TA(C.d), n = t.charAt(0), w++;
    i = C.e, n > 1 ? (C = new O("0." + t), i++) : C = new O(n + "." + t.slice(1));
  } else
    return c = Jr(O, u + 2, R).times(i + ""), C = Je(new O(n + "." + t.slice(1)), u - B).plus(c), O.precision = R, e == null ? F(C, R, Q, j = !0) : C;
  for (l = C, s = a = C = lA(C.minus(1), C.plus(1), u, 1), d = F(C.times(C), u, 1), r = 3; ; ) {
    if (a = F(a.times(d), u, 1), c = s.plus(lA(a, new O(r), u, 1)), TA(c.d).slice(0, u) === TA(s.d).slice(0, u))
      if (s = s.times(2), i !== 0 && (s = s.plus(Jr(O, u + 2, R).times(i + ""))), s = lA(s, new O(w), u, 1), e == null)
        if (Fn(s.d, u - B, Q, o))
          O.precision = u += B, c = a = C = lA(l.minus(1), l.plus(1), u, 1), d = F(C.times(C), u, 1), r = o = 1;
        else
          return F(s, O.precision = R, Q, j = !0);
      else
        return O.precision = R, s;
    s = c, r += 2;
  }
}
function gl(A) {
  return String(A.s * A.s / 0);
}
function Lr(A, e) {
  var t, n, r;
  for ((t = e.indexOf(".")) > -1 && (e = e.replace(".", "")), (n = e.search(/e/i)) > 0 ? (t < 0 && (t = n), t += +e.slice(n + 1), e = e.substring(0, n)) : t < 0 && (t = e.length), n = 0; e.charCodeAt(n) === 48; n++) ;
  for (r = e.length; e.charCodeAt(r - 1) === 48; --r) ;
  if (e = e.slice(n, r), e) {
    if (r -= n, A.e = t = t - n - 1, A.d = [], n = (t + 1) % J, t < 0 && (n += J), n < r) {
      for (n && A.d.push(+e.slice(0, n)), r -= J; n < r; ) A.d.push(+e.slice(n, n += J));
      e = e.slice(n), n = J - e.length;
    } else
      n -= r;
    for (; n--; ) e += "0";
    A.d.push(+e), j && (A.e > A.constructor.maxE ? (A.d = null, A.e = NaN) : A.e < A.constructor.minE && (A.e = 0, A.d = [0]));
  } else
    A.e = 0, A.d = [0];
  return A;
}
function Iw(A, e) {
  var t, n, r, i, a, o, s, c, u;
  if (e.indexOf("_") > -1) {
    if (e = e.replace(/(\d)_(?=\d)/g, "$1"), sl.test(e)) return Lr(A, e);
  } else if (e === "Infinity" || e === "NaN")
    return +e || (A.s = NaN), A.e = NaN, A.d = null, A;
  if (ww.test(e))
    t = 16, e = e.toLowerCase();
  else if (fw.test(e))
    t = 2;
  else if (hw.test(e))
    t = 8;
  else
    throw Error($e + e);
  for (i = e.search(/p/i), i > 0 ? (s = +e.slice(i + 1), e = e.substring(2, i)) : e = e.slice(2), i = e.indexOf("."), a = i >= 0, n = A.constructor, a && (e = e.replace(".", ""), o = e.length, i = o - i, r = ul(n, new n(t), i, i * 2)), c = Or(e, t, ce), u = c.length - 1, i = u; c[i] === 0; --i) c.pop();
  return i < 0 ? new n(A.s * 0) : (A.e = fi(c, u), A.d = c, j = !1, a && (A = lA(A, r, o * 4)), s && (A = A.times(Math.abs(s) < 54 ? OA(2, s) : sr.pow(2, s))), j = !0, A);
}
function Bw(A, e) {
  var t, n = e.d.length;
  if (n < 3)
    return e.isZero() ? e : Zt(A, 2, e, e);
  t = 1.4 * Math.sqrt(n), t = t > 16 ? 16 : t | 0, e = e.times(1 / wi(5, t)), e = Zt(A, 2, e, e);
  for (var r, i = new A(5), a = new A(16), o = new A(20); t--; )
    r = e.times(e), e = e.times(i.plus(r.times(a.times(r).minus(o))));
  return e;
}
function Zt(A, e, t, n, r) {
  var i, a, o, s, c = A.precision, u = Math.ceil(c / J);
  for (j = !1, s = t.times(t), o = new A(n); ; ) {
    if (a = lA(o.times(s), new A(e++ * e++), c, 1), o = r ? n.plus(a) : n.minus(a), n = lA(a.times(s), new A(e++ * e++), c, 1), a = o.plus(n), a.d[u] !== void 0) {
      for (i = u; a.d[i] === o.d[i] && i--; ) ;
      if (i == -1) break;
    }
    i = o, o = n, n = a, a = i;
  }
  return j = !0, a.d.length = u + 1, a;
}
function wi(A, e) {
  for (var t = A; --e; ) t *= A;
  return t;
}
function dl(A, e) {
  var t, n = e.s < 0, r = we(A, A.precision, 1), i = r.times(0.5);
  if (e = e.abs(), e.lte(i))
    return ke = n ? 4 : 1, e;
  if (t = e.divToInt(r), t.isZero())
    ke = n ? 3 : 2;
  else {
    if (e = e.minus(t.times(r)), e.lte(i))
      return ke = ns(t) ? n ? 2 : 3 : n ? 4 : 1, e;
    ke = ns(t) ? n ? 1 : 4 : n ? 3 : 2;
  }
  return e.minus(r).abs();
}
function wo(A, e, t, n) {
  var r, i, a, o, s, c, u, l, d, w = A.constructor, B = t !== void 0;
  if (B ? (zA(t, 1, Ve), n === void 0 ? n = w.rounding : zA(n, 0, 8)) : (t = w.precision, n = w.rounding), !A.isFinite())
    u = gl(A);
  else {
    for (u = pe(A), a = u.indexOf("."), B ? (r = 2, e == 16 ? t = t * 4 - 3 : e == 8 && (t = t * 3 - 2)) : r = e, a >= 0 && (u = u.replace(".", ""), d = new w(1), d.e = u.length - a, d.d = Or(pe(d), 10, r), d.e = d.d.length), l = Or(u, 10, r), i = s = l.length; l[--s] == 0; ) l.pop();
    if (!l[0])
      u = B ? "0p+0" : "0";
    else {
      if (a < 0 ? i-- : (A = new w(A), A.d = l, A.e = i, A = lA(A, d, t, n, 0, r), l = A.d, i = A.e, c = rl), a = l[t], o = r / 2, c = c || l[t + 1] !== void 0, c = n < 4 ? (a !== void 0 || c) && (n === 0 || n === (A.s < 0 ? 3 : 2)) : a > o || a === o && (n === 4 || c || n === 6 && l[t - 1] & 1 || n === (A.s < 0 ? 8 : 7)), l.length = t, c)
        for (; ++l[--t] > r - 1; )
          l[t] = 0, t || (++i, l.unshift(1));
      for (s = l.length; !l[s - 1]; --s) ;
      for (a = 0, u = ""; a < s; a++) u += oa.charAt(l[a]);
      if (B) {
        if (s > 1)
          if (e == 16 || e == 8) {
            for (a = e == 16 ? 4 : 3, --s; s % a; s++) u += "0";
            for (l = Or(u, r, e), s = l.length; !l[s - 1]; --s) ;
            for (a = 1, u = "1."; a < s; a++) u += oa.charAt(l[a]);
          } else
            u = u.charAt(0) + "." + u.slice(1);
        u = u + (i < 0 ? "p" : "p+") + i;
      } else if (i < 0) {
        for (; ++i; ) u = "0" + u;
        u = "0." + u;
      } else if (++i > s) for (i -= s; i--; ) u += "0";
      else i < s && (u = u.slice(0, i) + "." + u.slice(i));
    }
    u = (e == 16 ? "0x" : e == 2 ? "0b" : e == 8 ? "0o" : "") + u;
  }
  return A.s < 0 ? "-" + u : u;
}
function rs(A, e) {
  if (A.length > e)
    return A.length = e, !0;
}
function Dw(A) {
  return new this(A).abs();
}
function Qw(A) {
  return new this(A).acos();
}
function Ew(A) {
  return new this(A).acosh();
}
function yw(A, e) {
  return new this(A).plus(e);
}
function Mw(A) {
  return new this(A).asin();
}
function bw(A) {
  return new this(A).asinh();
}
function Nw(A) {
  return new this(A).atan();
}
function kw(A) {
  return new this(A).atanh();
}
function _w(A, e) {
  A = new this(A), e = new this(e);
  var t, n = this.precision, r = this.rounding, i = n + 4;
  return !A.s || !e.s ? t = new this(NaN) : !A.d && !e.d ? (t = we(this, i, 1).times(e.s > 0 ? 0.25 : 0.75), t.s = A.s) : !e.d || A.isZero() ? (t = e.s < 0 ? we(this, n, r) : new this(0), t.s = A.s) : !A.d || e.isZero() ? (t = we(this, i, 1).times(0.5), t.s = A.s) : e.s < 0 ? (this.precision = i, this.rounding = 1, t = this.atan(lA(A, e, i, 1)), e = we(this, i, 1), this.precision = n, this.rounding = r, t = A.s < 0 ? t.minus(e) : t.plus(e)) : t = this.atan(lA(A, e, i, 1)), t;
}
function vw(A) {
  return new this(A).cbrt();
}
function Ow(A) {
  return F(A = new this(A), A.e + 1, 2);
}
function Lw(A, e, t) {
  return new this(A).clamp(e, t);
}
function Sw(A) {
  if (!A || typeof A != "object") throw Error(di + "Object expected");
  var e, t, n, r = A.defaults === !0, i = [
    "precision",
    1,
    Ve,
    "rounding",
    0,
    8,
    "toExpNeg",
    -Nt,
    0,
    "toExpPos",
    0,
    Nt,
    "maxE",
    0,
    Nt,
    "minE",
    -Nt,
    0,
    "modulo",
    0,
    9
  ];
  for (e = 0; e < i.length; e += 3)
    if (t = i[e], r && (this[t] = sa[t]), (n = A[t]) !== void 0)
      if (YA(n) === n && n >= i[e + 1] && n <= i[e + 2]) this[t] = n;
      else throw Error($e + t + ": " + n);
  if (t = "crypto", r && (this[t] = sa[t]), (n = A[t]) !== void 0)
    if (n === !0 || n === !1 || n === 0 || n === 1)
      if (n)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[t] = !0;
        else
          throw Error(al);
      else
        this[t] = !1;
    else
      throw Error($e + t + ": " + n);
  return this;
}
function Uw(A) {
  return new this(A).cos();
}
function Rw(A) {
  return new this(A).cosh();
}
function fl(A) {
  var e, t, n;
  function r(i) {
    var a, o, s, c = this;
    if (!(c instanceof r)) return new r(i);
    if (c.constructor = r, is(i)) {
      c.s = i.s, j ? !i.d || i.e > r.maxE ? (c.e = NaN, c.d = null) : i.e < r.minE ? (c.e = 0, c.d = [0]) : (c.e = i.e, c.d = i.d.slice()) : (c.e = i.e, c.d = i.d ? i.d.slice() : i.d);
      return;
    }
    if (s = typeof i, s === "number") {
      if (i === 0) {
        c.s = 1 / i < 0 ? -1 : 1, c.e = 0, c.d = [0];
        return;
      }
      if (i < 0 ? (i = -i, c.s = -1) : c.s = 1, i === ~~i && i < 1e7) {
        for (a = 0, o = i; o >= 10; o /= 10) a++;
        j ? a > r.maxE ? (c.e = NaN, c.d = null) : a < r.minE ? (c.e = 0, c.d = [0]) : (c.e = a, c.d = [i]) : (c.e = a, c.d = [i]);
        return;
      }
      if (i * 0 !== 0) {
        i || (c.s = NaN), c.e = NaN, c.d = null;
        return;
      }
      return Lr(c, i.toString());
    }
    if (s === "string")
      return (o = i.charCodeAt(0)) === 45 ? (i = i.slice(1), c.s = -1) : (o === 43 && (i = i.slice(1)), c.s = 1), sl.test(i) ? Lr(c, i) : Iw(c, i);
    if (s === "bigint")
      return i < 0 ? (i = -i, c.s = -1) : c.s = 1, Lr(c, i.toString());
    throw Error($e + i);
  }
  if (r.prototype = S, r.ROUND_UP = 0, r.ROUND_DOWN = 1, r.ROUND_CEIL = 2, r.ROUND_FLOOR = 3, r.ROUND_HALF_UP = 4, r.ROUND_HALF_DOWN = 5, r.ROUND_HALF_EVEN = 6, r.ROUND_HALF_CEIL = 7, r.ROUND_HALF_FLOOR = 8, r.EUCLID = 9, r.config = r.set = Sw, r.clone = fl, r.isDecimal = is, r.abs = Dw, r.acos = Qw, r.acosh = Ew, r.add = yw, r.asin = Mw, r.asinh = bw, r.atan = Nw, r.atanh = kw, r.atan2 = _w, r.cbrt = vw, r.ceil = Ow, r.clamp = Lw, r.cos = Uw, r.cosh = Rw, r.div = Tw, r.exp = Pw, r.floor = Gw, r.hypot = Fw, r.ln = Yw, r.log = Hw, r.log10 = qw, r.log2 = Kw, r.max = Jw, r.min = $w, r.mod = xw, r.mul = jw, r.pow = zw, r.random = Vw, r.round = Zw, r.sign = Xw, r.sin = Ww, r.sinh = Ah, r.sqrt = eh, r.sub = th, r.sum = nh, r.tan = rh, r.tanh = ih, r.trunc = ah, A === void 0 && (A = {}), A && A.defaults !== !0)
    for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], e = 0; e < n.length; ) A.hasOwnProperty(t = n[e++]) || (A[t] = this[t]);
  return r.config(A), r;
}
function Tw(A, e) {
  return new this(A).div(e);
}
function Pw(A) {
  return new this(A).exp();
}
function Gw(A) {
  return F(A = new this(A), A.e + 1, 3);
}
function Fw() {
  var A, e, t = new this(0);
  for (j = !1, A = 0; A < arguments.length; )
    if (e = new this(arguments[A++]), e.d)
      t.d && (t = t.plus(e.times(e)));
    else {
      if (e.s)
        return j = !0, new this(1 / 0);
      t = e;
    }
  return j = !0, t.sqrt();
}
function is(A) {
  return A instanceof sr || A && A.toStringTag === ol || !1;
}
function Yw(A) {
  return new this(A).ln();
}
function Hw(A, e) {
  return new this(A).log(e);
}
function Kw(A) {
  return new this(A).log(2);
}
function qw(A) {
  return new this(A).log(10);
}
function Jw() {
  return ll(this, arguments, -1);
}
function $w() {
  return ll(this, arguments, 1);
}
function xw(A, e) {
  return new this(A).mod(e);
}
function jw(A, e) {
  return new this(A).mul(e);
}
function zw(A, e) {
  return new this(A).pow(e);
}
function Vw(A) {
  var e, t, n, r, i = 0, a = new this(1), o = [];
  if (A === void 0 ? A = this.precision : zA(A, 1, Ve), n = Math.ceil(A / J), this.crypto)
    if (crypto.getRandomValues)
      for (e = crypto.getRandomValues(new Uint32Array(n)); i < n; )
        r = e[i], r >= 429e7 ? e[i] = crypto.getRandomValues(new Uint32Array(1))[0] : o[i++] = r % 1e7;
    else if (crypto.randomBytes) {
      for (e = crypto.randomBytes(n *= 4); i < n; )
        r = e[i] + (e[i + 1] << 8) + (e[i + 2] << 16) + ((e[i + 3] & 127) << 24), r >= 214e7 ? crypto.randomBytes(4).copy(e, i) : (o.push(r % 1e7), i += 4);
      i = n / 4;
    } else
      throw Error(al);
  else for (; i < n; ) o[i++] = Math.random() * 1e7 | 0;
  for (n = o[--i], A %= J, n && A && (r = OA(10, J - A), o[i] = (n / r | 0) * r); o[i] === 0; i--) o.pop();
  if (i < 0)
    t = 0, o = [0];
  else {
    for (t = -1; o[0] === 0; t -= J) o.shift();
    for (n = 1, r = o[0]; r >= 10; r /= 10) n++;
    n < J && (t -= J - n);
  }
  return a.e = t, a.d = o, a;
}
function Zw(A) {
  return F(A = new this(A), A.e + 1, this.rounding);
}
function Xw(A) {
  return A = new this(A), A.d ? A.d[0] ? A.s : 0 * A.s : A.s || NaN;
}
function Ww(A) {
  return new this(A).sin();
}
function Ah(A) {
  return new this(A).sinh();
}
function eh(A) {
  return new this(A).sqrt();
}
function th(A, e) {
  return new this(A).sub(e);
}
function nh() {
  var A = 0, e = arguments, t = new this(e[A]);
  for (j = !1; t.s && ++A < e.length; ) t = t.plus(e[A]);
  return j = !0, F(t, this.precision, this.rounding);
}
function rh(A) {
  return new this(A).tan();
}
function ih(A) {
  return new this(A).tanh();
}
function ah(A) {
  return F(A = new this(A), A.e + 1, 1);
}
S[Symbol.for("nodejs.util.inspect.custom")] = S.toString;
S[Symbol.toStringTag] = "Decimal";
var sr = S.constructor = fl(sa);
Kr = new sr(Kr);
qr = new sr(qr);
var hi = class la {
  constructor(e, t) {
    if (e.length - 1 !== t.length)
      throw e.length === 0 ? new TypeError("Expected at least 1 string") : new TypeError(`Expected ${e.length} strings to have ${e.length - 1} values`);
    const n = t.reduce((a, o) => a + (o instanceof la ? o.values.length : 1), 0);
    this.values = new Array(n), this.strings = new Array(n + 1), this.strings[0] = e[0];
    let r = 0, i = 0;
    for (; r < t.length; ) {
      const a = t[r++], o = e[r];
      if (a instanceof la) {
        this.strings[i] += a.strings[0];
        let s = 0;
        for (; s < a.values.length; )
          this.values[i++] = a.values[s++], this.strings[i] = a.strings[s];
        this.strings[i] += o;
      } else
        this.values[i++] = a, this.strings[i] = o;
    }
  }
  get sql() {
    const e = this.strings.length;
    let t = 1, n = this.strings[0];
    for (; t < e; )
      n += `?${this.strings[t++]}`;
    return n;
  }
  get statement() {
    const e = this.strings.length;
    let t = 1, n = this.strings[0];
    for (; t < e; )
      n += `:${t}${this.strings[t++]}`;
    return n;
  }
  get text() {
    const e = this.strings.length;
    let t = 1, n = this.strings[0];
    for (; t < e; )
      n += `$${t}${this.strings[t++]}`;
    return n;
  }
  inspect() {
    return {
      sql: this.sql,
      statement: this.statement,
      text: this.text,
      values: this.values
    };
  }
};
function oh(A, e = ",", t = "", n = "") {
  if (A.length === 0)
    throw new TypeError("Expected `join([])` to be called with an array of multiple elements, but got an empty array");
  return new hi([t, ...Array(A.length - 1).fill(e), n], A);
}
function wl(A) {
  return new hi([A], []);
}
var sh = wl("");
function ch(A, ...e) {
  return new hi(A, e);
}
var uh = Object.create, Ci = Object.defineProperty, lh = Object.getOwnPropertyDescriptor, gh = Object.getOwnPropertyNames, dh = Object.getPrototypeOf, fh = Object.prototype.hasOwnProperty, hl = (A, e) => () => (A && (e = A(A = 0)), e), sn = (A, e) => () => (e || A((e = { exports: {} }).exports, e), e.exports), cn = (A, e) => {
  for (var t in e) Ci(A, t, { get: e[t], enumerable: !0 });
}, Cl = (A, e, t, n) => {
  if (e && typeof e == "object" || typeof e == "function") for (let r of gh(e)) !fh.call(A, r) && r !== t && Ci(A, r, { get: () => e[r], enumerable: !(n = lh(e, r)) || n.enumerable });
  return A;
}, Qe = (A, e, t) => (t = A != null ? uh(dh(A)) : {}, Cl(e || !A || !A.__esModule ? Ci(t, "default", { value: A, enumerable: !0 }) : t, A)), wh = (A) => Cl(Ci({}, "__esModule", { value: !0 }), A), hh = sn((A, e) => {
  e.exports = { name: "@prisma/engines-version", version: "8.1.0-1.d1b3f377ca835d73fd50954a5e22128b9ebdd6b8", main: "index.js", types: "index.d.ts", license: "Apache-2.0", author: "Tim Suchanek <suchanek@prisma.io>", prisma: { enginesVersion: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8" }, repository: { type: "git", url: "https://github.com/prisma/engines-wrapper.git", directory: "packages/engines-version" }, devDependencies: { "@types/node": "18.19.76", typescript: "4.9.5" }, files: ["index.js", "index.d.ts"], scripts: { build: "tsc -d" } };
}), Ch = sn((A) => {
  Object.defineProperty(A, "__esModule", { value: !0 }), A.enginesVersion = void 0, A.enginesVersion = hh().prisma.enginesVersion;
}), ph = sn((A, e) => {
  e.exports = (t) => {
    let n = t.match(/^[ \t]*(?=\S)/gm);
    return n ? n.reduce((r, i) => Math.min(r, i.length), 1 / 0) : 0;
  };
}), mh = sn((A, e) => {
  e.exports = (t, n = 1, r) => {
    if (r = { indent: " ", includeEmptyLines: !1, ...r }, typeof t != "string") throw new TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof t}\``);
    if (typeof n != "number") throw new TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof n}\``);
    if (typeof r.indent != "string") throw new TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof r.indent}\``);
    if (n === 0) return t;
    let i = r.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
    return t.replace(i, r.indent.repeat(n));
  };
}), Ih = sn((A, e) => {
  e.exports = (t = {}) => {
    let n;
    if (t.repoUrl) n = t.repoUrl;
    else if (t.user && t.repo) n = `https://github.com/${t.user}/${t.repo}`;
    else throw new Error("You need to specify either the `repoUrl` option or both the `user` and `repo` options");
    let r = new URL(`${n}/issues/new`), i = ["body", "title", "labels", "template", "milestone", "assignee", "projects"];
    for (let a of i) {
      let o = t[a];
      if (o !== void 0) {
        if (a === "labels" || a === "projects") {
          if (!Array.isArray(o)) throw new TypeError(`The \`${a}\` option should be an array`);
          o = o.join(",");
        }
        r.searchParams.set(a, o);
      }
    }
    return r.toString();
  }, e.exports.default = e.exports;
}), pl = sn((A, e) => {
  e.exports = /* @__PURE__ */ function() {
    function t(n, r, i, a, o) {
      return n < r || i < r ? n > i ? i + 1 : n + 1 : a === o ? r : r + 1;
    }
    return function(n, r) {
      if (n === r) return 0;
      if (n.length > r.length) {
        var i = n;
        n = r, r = i;
      }
      for (var a = n.length, o = r.length; a > 0 && n.charCodeAt(a - 1) === r.charCodeAt(o - 1); ) a--, o--;
      for (var s = 0; s < a && n.charCodeAt(s) === r.charCodeAt(s); ) s++;
      if (a -= s, o -= s, a === 0 || o < 3) return o;
      var c = 0, u, l, d, w, B, C, _, O, Q, R, $, fA, Z = [];
      for (u = 0; u < a; u++) Z.push(u + 1), Z.push(n.charCodeAt(s + u));
      for (var eA = Z.length - 1; c < o - 3; ) for (Q = r.charCodeAt(s + (l = c)), R = r.charCodeAt(s + (d = c + 1)), $ = r.charCodeAt(s + (w = c + 2)), fA = r.charCodeAt(s + (B = c + 3)), C = c += 4, u = 0; u < eA; u += 2) _ = Z[u], O = Z[u + 1], l = t(_, l, d, Q, O), d = t(l, d, w, R, O), w = t(d, w, B, $, O), C = t(w, B, C, fA, O), Z[u] = C, B = w, w = d, d = l, l = _;
      for (; c < o; ) for (Q = r.charCodeAt(s + (l = c)), C = ++c, u = 0; u < eA; u += 2) _ = Z[u], Z[u] = C = t(_, l, C, Q, Z[u + 1]), l = _;
      return C;
    };
  }();
}), Bh = hl(() => {
}), Dh = hl(() => {
}), ml = {};
cn(ml, { AnyNull: () => Me.AnyNull, DMMF: () => Ol, DbNull: () => Me.DbNull, Debug: () => me, Decimal: () => ZQ.Decimal, Extensions: () => Il, JsonNull: () => Me.JsonNull, NullTypes: () => Me.NullTypes, ObjectEnumValue: () => Me.ObjectEnumValue, PrismaClientInitializationError: () => EA.PrismaClientInitializationError, PrismaClientKnownRequestError: () => EA.PrismaClientKnownRequestError, PrismaClientRustPanicError: () => EA.PrismaClientRustPanicError, PrismaClientUnknownRequestError: () => EA.PrismaClientUnknownRequestError, PrismaClientValidationError: () => EA.PrismaClientValidationError, Public: () => Bl, Sql: () => wn.Sql, createParam: () => pp, defineDmmfProperty: () => kp, deserializeJsonObject: () => Ct, deserializeRawResult: () => Ed, dmmfToRuntimeDataModel: () => bh, empty: () => wn.empty, getPrismaClient: () => PQ, getRuntime: () => VQ, isAnyNull: () => Me.isAnyNull, isDbNull: () => Me.isDbNull, isJsonNull: () => Me.isJsonNull, isObjectEnumValue: () => Me.isObjectEnumValue, join: () => wn.join, makeStrictEnum: () => YQ, makeTypedQueryFactory: () => vp, raw: () => wn.raw, serializeJsonQuery: () => ng, skip: () => eg, sqltag: () => wn.sql, warnOnce: () => gC });
var dt = wh(ml), Il = {};
cn(Il, { defineExtension: () => Qh, getExtensionContext: () => Eh });
function Qh(A) {
  return typeof A == "function" ? A : (e) => e.$extends(A);
}
function Eh(A) {
  return A;
}
var Bl = {};
cn(Bl, { validator: () => yh });
function yh(...A) {
  return (e) => e;
}
var kn = class {
  constructor() {
    v(this, "_map", /* @__PURE__ */ new Map());
  }
  get(A) {
    var e;
    return (e = this._map.get(A)) == null ? void 0 : e.value;
  }
  set(A, e) {
    this._map.set(A, { value: e });
  }
  getOrCreate(A, e) {
    let t = this._map.get(A);
    if (t) return t.value;
    let n = e();
    return this.set(A, n), n;
  }
};
function pi(A) {
  return A.substring(0, 1).toLowerCase() + A.substring(1);
}
function Mh(A, e) {
  let t = {};
  for (let n of A) {
    let r = n[e];
    t[r] = n;
  }
  return t;
}
function ga(A) {
  let e;
  return { get() {
    return e || (e = { value: A() }), e.value;
  } };
}
function bh(A) {
  return { models: Li(A.models), enums: Li(A.enums), types: Li(A.types) };
}
function Li(A) {
  let e = {};
  for (let { name: t, ...n } of A) e[t] = n;
  return e;
}
var Nh = _A, da = {};
cn(da, { $: () => Ml, bgBlack: () => Ph, bgBlue: () => Hh, bgCyan: () => qh, bgGreen: () => Fh, bgMagenta: () => Kh, bgRed: () => Gh, bgWhite: () => Jh, bgYellow: () => Yh, black: () => Sh, blue: () => _n, bold: () => ft, cyan: () => it, dim: () => ho, gray: () => Io, green: () => po, grey: () => Th, hidden: () => Oh, inverse: () => vh, italic: () => _h, magenta: () => Uh, red: () => mi, reset: () => kh, strikethrough: () => Lh, underline: () => Co, white: () => Rh, yellow: () => mo });
var fa, Dl, Ql, El, yl = !0;
typeof process < "u" && ({ FORCE_COLOR: fa, NODE_DISABLE_COLORS: Dl, NO_COLOR: Ql, TERM: El } = process.env || {}, yl = process.stdout && process.stdout.isTTY);
var Ml = { enabled: !Dl && Ql == null && El !== "dumb" && (fa != null && fa !== "0" || yl) };
function gA(A, e) {
  let t = new RegExp(`\\x1b\\[${e}m`, "g"), n = `\x1B[${A}m`, r = `\x1B[${e}m`;
  return function(i) {
    return !Ml.enabled || i == null ? i : n + (~("" + i).indexOf(r) ? i.replace(t, r + n) : i) + r;
  };
}
var kh = gA(0, 0), ft = gA(1, 22), ho = gA(2, 22), _h = gA(3, 23), Co = gA(4, 24), vh = gA(7, 27), Oh = gA(8, 28), Lh = gA(9, 29), Sh = gA(30, 39), mi = gA(31, 39), po = gA(32, 39), mo = gA(33, 39), _n = gA(34, 39), Uh = gA(35, 39), it = gA(36, 39), Rh = gA(37, 39), Io = gA(90, 39), Th = gA(90, 39), Ph = gA(40, 49), Gh = gA(41, 49), Fh = gA(42, 49), Yh = gA(43, 49), Hh = gA(44, 49), Kh = gA(45, 49), qh = gA(46, 49), Jh = gA(47, 49), $h = 100, as = ["green", "yellow", "blue", "magenta", "cyan", "red"], vn = [], os = Date.now(), xh = 0, wa = typeof process < "u" ? process.env : {};
globalThis.DEBUG ?? (globalThis.DEBUG = wa.DEBUG ?? "");
globalThis.DEBUG_COLORS ?? (globalThis.DEBUG_COLORS = wa.DEBUG_COLORS ? wa.DEBUG_COLORS === "true" : !0);
var On = { enable(A) {
  typeof A == "string" && (globalThis.DEBUG = A);
}, disable() {
  let A = globalThis.DEBUG;
  return globalThis.DEBUG = "", A;
}, enabled(A) {
  let e = globalThis.DEBUG.split(",").map((r) => r.replace(/[.+?^${}()|[\]\\]/g, "\\$&")), t = e.some((r) => r === "" || r[0] === "-" ? !1 : A.match(RegExp(r.split("*").join(".*") + "$"))), n = e.some((r) => r === "" || r[0] !== "-" ? !1 : A.match(RegExp(r.slice(1).split("*").join(".*") + "$")));
  return t && !n;
}, log: (...A) => {
  let [e, t, ...n] = A;
  (console.warn ?? console.log)(`${e} ${t}`, ...n);
}, formatters: {} };
function jh(A) {
  let e = { color: as[xh++ % as.length], enabled: On.enabled(A), namespace: A, log: On.log, extend: () => {
  } }, t = (...n) => {
    let { enabled: r, namespace: i, color: a, log: o } = e;
    if (n.length !== 0 && vn.push([i, ...n]), vn.length > $h && vn.shift(), On.enabled(i) || r) {
      let s = n.map((u) => typeof u == "string" ? u : zh(u)), c = `+${Date.now() - os}ms`;
      os = Date.now(), globalThis.DEBUG_COLORS ? o(da[a](ft(i)), ...s, da[a](c)) : o(i, ...s, c);
    }
  };
  return new Proxy(t, { get: (n, r) => e[r], set: (n, r, i) => e[r] = i });
}
var me = new Proxy(jh, { get: (A, e) => On[e], set: (A, e, t) => On[e] = t });
function zh(A, e = 2) {
  let t = /* @__PURE__ */ new Set();
  return JSON.stringify(A, (n, r) => {
    if (typeof r == "object" && r !== null) {
      if (t.has(r)) return "[Circular *]";
      t.add(r);
    } else if (typeof r == "bigint") return r.toString();
    return r;
  }, e);
}
function Vh(A = 7500) {
  let e = vn.map(([t, ...n]) => `${t} ${n.map((r) => typeof r == "string" ? r : JSON.stringify(r)).join(" ")}`).join(`
`);
  return e.length < A ? e : e.slice(-A);
}
function Zh() {
  vn.length = 0;
}
function Ii(A, e) {
  throw new Error(e);
}
var Xh = Qe(ph(), 1);
function Wh(A) {
  let e = (0, Xh.default)(A);
  if (e === 0) return A;
  let t = new RegExp(`^[ \\t]{${e}}`, "gm");
  return A.replace(t, "");
}
var AC = "prisma+postgres", bl = `${AC}:`;
function eC(A) {
  return (A == null ? void 0 : A.toString().startsWith(`${bl}//`)) ?? !1;
}
function tC(A) {
  if (!eC(A)) return !1;
  let { host: e } = new URL(A);
  return e.includes("localhost") || e.includes("127.0.0.1") || e.includes("[::1]");
}
var ha = {};
cn(ha, { error: () => iC, info: () => rC, log: () => nC, query: () => aC, should: () => Nl, tags: () => cr, warn: () => kl });
var cr = { error: mi("prisma:error"), warn: mo("prisma:warn"), info: it("prisma:info"), query: _n("prisma:query") }, Nl = { warn: () => !process.env.PRISMA_DISABLE_WARNINGS };
function nC(...A) {
  console.log(...A);
}
function kl(A, ...e) {
  Nl.warn() && console.warn(`${cr.warn} ${A}`, ...e);
}
function rC(A, ...e) {
  console.info(`${cr.info} ${A}`, ...e);
}
function iC(A, ...e) {
  console.error(`${cr.error} ${A}`, ...e);
}
function aC(A, ...e) {
  console.log(`${cr.query} ${A}`, ...e);
}
function oC({ onlyFirst: A = !1 } = {}) {
  let e = ["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?(?:\\u0007|\\u001B\\u005C|\\u009C))", "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]))"].join("|");
  return new RegExp(e, A ? void 0 : "g");
}
var sC = oC();
function Ca(A) {
  if (typeof A != "string") throw new TypeError(`Expected a \`string\`, got \`${typeof A}\``);
  return A.replace(sC, "");
}
var fr = Qe(aA);
function cC(A) {
  return fr.default.sep === fr.default.posix.sep ? A : A.split(fr.default.sep).join(fr.default.posix.sep);
}
function uC(A, e) {
  return Object.prototype.hasOwnProperty.call(A, e);
}
function _l(A, e) {
  let t = {};
  for (let n of Object.keys(A)) t[n] = e(A[n], n);
  return t;
}
function lC(A, e) {
  if (A.length === 0) return;
  let t = A[0];
  for (let n = 1; n < A.length; n++) e(t, A[n]) < 0 && (t = A[n]);
  return t;
}
function vl(A, e) {
  Object.defineProperty(A, "name", { value: e, configurable: !0 });
}
var ss = /* @__PURE__ */ new Set(), gC = (A, e, ...t) => {
  ss.has(A) || (ss.add(A), kl(e, ...t));
};
function Bo(A) {
  return A instanceof Date || Object.prototype.toString.call(A) === "[object Date]";
}
function Do(A) {
  return A.toString() !== "Invalid Date";
}
var dC = _A;
function Qo(A) {
  return dC.Decimal.isDecimal(A) ? !0 : A !== null && typeof A == "object" && typeof A.s == "number" && typeof A.e == "number" && typeof A.toFixed == "function" && Array.isArray(A.d);
}
var fC = _A, Ol = {};
cn(Ol, { ModelAction: () => Bi, datamodelEnumToSchemaEnum: () => wC });
function wC(A) {
  return { name: A.name, values: A.values.map((e) => e.name) };
}
var Bi = ((A) => (A.findUnique = "findUnique", A.findUniqueOrThrow = "findUniqueOrThrow", A.findFirst = "findFirst", A.findFirstOrThrow = "findFirstOrThrow", A.findMany = "findMany", A.create = "create", A.createMany = "createMany", A.createManyAndReturn = "createManyAndReturn", A.update = "update", A.updateMany = "updateMany", A.updateManyAndReturn = "updateManyAndReturn", A.upsert = "upsert", A.delete = "delete", A.deleteMany = "deleteMany", A.groupBy = "groupBy", A.count = "count", A.aggregate = "aggregate", A.findRaw = "findRaw", A.aggregateRaw = "aggregateRaw", A))(Bi || {}), hC = Qe(mh()), CC = Qe(jf), pC = { keyword: it, entity: it, value: (A) => ft(_n(A)), punctuation: _n, directive: it, function: it, variable: (A) => ft(_n(A)), string: (A) => ft(po(A)), boolean: mo, number: it, comment: Io }, mC = (A) => A, wr = {}, IC = 0, X = { manual: wr.Prism && wr.Prism.manual, disableWorkerMessageHandler: wr.Prism && wr.Prism.disableWorkerMessageHandler, util: { encode: function(A) {
  if (A instanceof de) {
    let e = A;
    return new de(e.type, X.util.encode(e.content), e.alias);
  } else return Array.isArray(A) ? A.map(X.util.encode) : A.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\u00a0/g, " ");
}, type: function(A) {
  return Object.prototype.toString.call(A).slice(8, -1);
}, objId: function(A) {
  return A.__id || Object.defineProperty(A, "__id", { value: ++IC }), A.__id;
}, clone: function A(e, t) {
  let n, r, i = X.util.type(e);
  switch (t = t || {}, i) {
    case "Object":
      if (r = X.util.objId(e), t[r]) return t[r];
      n = {}, t[r] = n;
      for (let a in e) e.hasOwnProperty(a) && (n[a] = A(e[a], t));
      return n;
    case "Array":
      return r = X.util.objId(e), t[r] ? t[r] : (n = [], t[r] = n, e.forEach(function(a, o) {
        n[o] = A(a, t);
      }), n);
    default:
      return e;
  }
} }, languages: { extend: function(A, e) {
  let t = X.util.clone(X.languages[A]);
  for (let n in e) t[n] = e[n];
  return t;
}, insertBefore: function(A, e, t, n) {
  n = n || X.languages;
  let r = n[A], i = {};
  for (let o in r) if (r.hasOwnProperty(o)) {
    if (o == e) for (let s in t) t.hasOwnProperty(s) && (i[s] = t[s]);
    t.hasOwnProperty(o) || (i[o] = r[o]);
  }
  let a = n[A];
  return n[A] = i, X.languages.DFS(X.languages, function(o, s) {
    s === a && o != A && (this[o] = i);
  }), i;
}, DFS: function A(e, t, n, r) {
  r = r || {};
  let i = X.util.objId;
  for (let a in e) if (e.hasOwnProperty(a)) {
    t.call(e, a, e[a], n || a);
    let o = e[a], s = X.util.type(o);
    s === "Object" && !r[i(o)] ? (r[i(o)] = !0, A(o, t, null, r)) : s === "Array" && !r[i(o)] && (r[i(o)] = !0, A(o, t, a, r));
  }
} }, plugins: {}, highlight: function(A, e, t) {
  let n = { code: A, grammar: e, language: t };
  return X.hooks.run("before-tokenize", n), n.tokens = X.tokenize(n.code, n.grammar), X.hooks.run("after-tokenize", n), de.stringify(X.util.encode(n.tokens), n.language);
}, matchGrammar: function(A, e, t, n, r, i, a) {
  for (let C in t) {
    if (!t.hasOwnProperty(C) || !t[C]) continue;
    if (C == a) return;
    let _ = t[C];
    _ = X.util.type(_) === "Array" ? _ : [_];
    for (let O = 0; O < _.length; ++O) {
      let Q = _[O], R = Q.inside, $ = !!Q.lookbehind, fA = !!Q.greedy, Z = 0, eA = Q.alias;
      if (fA && !Q.pattern.global) {
        let g = Q.pattern.toString().match(/[imuy]*$/)[0];
        Q.pattern = RegExp(Q.pattern.source, g + "g");
      }
      Q = Q.pattern || Q;
      for (let g = n, f = r; g < e.length; f += e[g].length, ++g) {
        let h = e[g];
        if (e.length > A.length) return;
        if (h instanceof de) continue;
        if (fA && g != e.length - 1) {
          Q.lastIndex = f;
          var l = Q.exec(A);
          if (!l) break;
          var u = l.index + ($ ? l[1].length : 0), d = l.index + l[0].length, o = g, s = f;
          for (let m = e.length; o < m && (s < d || !e[o].type && !e[o - 1].greedy); ++o) s += e[o].length, u >= s && (++g, f = s);
          if (e[g] instanceof de) continue;
          c = o - g, h = A.slice(f, s), l.index -= f;
        } else {
          Q.lastIndex = 0;
          var l = Q.exec(h), c = 1;
        }
        if (!l) {
          if (i) break;
          continue;
        }
        $ && (Z = l[1] ? l[1].length : 0);
        var u = l.index + Z, l = l[0].slice(Z), d = u + l.length, w = h.slice(0, u), B = h.slice(d);
        let D = [g, c];
        w && (++g, f += w.length, D.push(w));
        let I = new de(C, R ? X.tokenize(l, R) : l, eA, l, fA);
        if (D.push(I), B && D.push(B), Array.prototype.splice.apply(e, D), c != 1 && X.matchGrammar(A, e, t, g, f, !0, C), i) break;
      }
    }
  }
}, tokenize: function(A, e) {
  let t = [A], n = e.rest;
  if (n) {
    for (let r in n) e[r] = n[r];
    delete e.rest;
  }
  return X.matchGrammar(A, t, e, 0, 0, !1), t;
}, hooks: { all: {}, add: function(A, e) {
  let t = X.hooks.all;
  t[A] = t[A] || [], t[A].push(e);
}, run: function(A, e) {
  let t = X.hooks.all[A];
  if (!(!t || !t.length)) for (var n = 0, r; r = t[n++]; ) r(e);
} }, Token: de };
X.languages.clike = { comment: [{ pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/, lookbehind: !0 }, { pattern: /(^|[^\\:])\/\/.*/, lookbehind: !0, greedy: !0 }], string: { pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/, greedy: !0 }, "class-name": { pattern: /((?:\b(?:class|interface|extends|implements|trait|instanceof|new)\s+)|(?:catch\s+\())[\w.\\]+/i, lookbehind: !0, inside: { punctuation: /[.\\]/ } }, keyword: /\b(?:if|else|while|do|for|return|in|instanceof|function|new|try|throw|catch|finally|null|break|continue)\b/, boolean: /\b(?:true|false)\b/, function: /\w+(?=\()/, number: /\b0x[\da-f]+\b|(?:\b\d+\.?\d*|\B\.\d+)(?:e[+-]?\d+)?/i, operator: /--?|\+\+?|!=?=?|<=?|>=?|==?=?|&&?|\|\|?|\?|\*|\/|~|\^|%/, punctuation: /[{}[\];(),.:]/ };
X.languages.javascript = X.languages.extend("clike", { "class-name": [X.languages.clike["class-name"], { pattern: /(^|[^$\w\xA0-\uFFFF])[_$A-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\.(?:prototype|constructor))/, lookbehind: !0 }], keyword: [{ pattern: /((?:^|})\s*)(?:catch|finally)\b/, lookbehind: !0 }, { pattern: /(^|[^.])\b(?:as|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/, lookbehind: !0 }], number: /\b(?:(?:0[xX](?:[\dA-Fa-f](?:_[\dA-Fa-f])?)+|0[bB](?:[01](?:_[01])?)+|0[oO](?:[0-7](?:_[0-7])?)+)n?|(?:\d(?:_\d)?)+n|NaN|Infinity)\b|(?:\b(?:\d(?:_\d)?)+\.?(?:\d(?:_\d)?)*|\B\.(?:\d(?:_\d)?)+)(?:[Ee][+-]?(?:\d(?:_\d)?)+)?/, function: /[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/, operator: /-[-=]?|\+[+=]?|!=?=?|<<?=?|>>?>?=?|=(?:==?|>)?|&[&=]?|\|[|=]?|\*\*?=?|\/=?|~|\^=?|%=?|\?|\.{3}/ });
X.languages.javascript["class-name"][0].pattern = /(\b(?:class|interface|extends|implements|instanceof|new)\s+)[\w.\\]+/;
X.languages.insertBefore("javascript", "keyword", { regex: { pattern: /((?:^|[^$\w\xA0-\uFFFF."'\])\s])\s*)\/(\[(?:[^\]\\\r\n]|\\.)*]|\\.|[^/\\\[\r\n])+\/[gimyus]{0,6}(?=\s*($|[\r\n,.;})\]]))/, lookbehind: !0, greedy: !0 }, "function-variable": { pattern: /[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|[_$a-zA-Z\xA0-\uFFFF][$\w\xA0-\uFFFF]*)\s*=>))/, alias: "function" }, parameter: [{ pattern: /(function(?:\s+[_$A-Za-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*)?\s*\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\))/, lookbehind: !0, inside: X.languages.javascript }, { pattern: /[_$a-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*(?=\s*=>)/i, inside: X.languages.javascript }, { pattern: /(\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\)\s*=>)/, lookbehind: !0, inside: X.languages.javascript }, { pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:[_$A-Za-z\xA0-\uFFFF][$\w\xA0-\uFFFF]*\s*)\(\s*)(?!\s)(?:[^()]|\([^()]*\))+?(?=\s*\)\s*\{)/, lookbehind: !0, inside: X.languages.javascript }], constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/ });
X.languages.markup && X.languages.markup.tag.addInlined("script", "javascript");
X.languages.js = X.languages.javascript;
X.languages.typescript = X.languages.extend("javascript", { keyword: /\b(?:abstract|as|async|await|break|case|catch|class|const|constructor|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|is|keyof|let|module|namespace|new|null|of|package|private|protected|public|readonly|return|require|set|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\b/, builtin: /\b(?:string|Function|any|number|boolean|Array|symbol|console|Promise|unknown|never)\b/ });
X.languages.ts = X.languages.typescript;
function de(A, e, t, n, r) {
  this.type = A, this.content = e, this.alias = t, this.length = (n || "").length | 0, this.greedy = !!r;
}
de.stringify = function(A, e) {
  return typeof A == "string" ? A : Array.isArray(A) ? A.map(function(t) {
    return de.stringify(t, e);
  }).join("") : BC(A.type)(A.content);
};
function BC(A) {
  return pC[A] || mC;
}
function DC(A) {
  return QC(A, X.languages.javascript);
}
function QC(A, e) {
  return X.tokenize(A, e).map((t) => de.stringify(t)).join("");
}
function EC(A) {
  return Wh(A);
}
var yC = class Re {
  constructor(e, t) {
    v(this, "firstLineNumber");
    v(this, "lines");
    this.firstLineNumber = e, this.lines = t;
  }
  static read(e) {
    let t;
    try {
      t = CC.default.readFileSync(e, "utf-8");
    } catch {
      return null;
    }
    return Re.fromContent(t);
  }
  static fromContent(e) {
    let t = e.split(/\r?\n/);
    return new Re(1, t);
  }
  get lastLineNumber() {
    return this.firstLineNumber + this.lines.length - 1;
  }
  mapLineAt(e, t) {
    if (e < this.firstLineNumber || e > this.lastLineNumber) return this;
    let n = e - this.firstLineNumber, r = [...this.lines];
    return r[n] = t(r[n]), new Re(this.firstLineNumber, r);
  }
  mapLines(e) {
    return new Re(this.firstLineNumber, this.lines.map((t, n) => e(t, this.firstLineNumber + n)));
  }
  lineAt(e) {
    return this.lines[e - this.firstLineNumber];
  }
  prependSymbolAt(e, t) {
    return this.mapLines((n, r) => r === e ? `${t} ${n}` : `  ${n}`);
  }
  slice(e, t) {
    let n = Math.max(e, this.firstLineNumber), r = Math.min(t, this.lastLineNumber);
    if (n > r) return new Re(e, []);
    let i = this.lines.slice(n - this.firstLineNumber, r - this.firstLineNumber + 1).join(`
`);
    return new Re(n, EC(i).split(`
`));
  }
  highlight() {
    let e = DC(this.toString());
    return new Re(this.firstLineNumber, e.split(`
`));
  }
  toString() {
    return this.lines.join(`
`);
  }
}, MC = { red: mi, gray: Io, dim: ho, bold: ft, underline: Co, highlightSource: (A) => A.highlight() }, bC = { red: (A) => A, gray: (A) => A, dim: (A) => A, bold: (A) => A, underline: (A) => A, highlightSource: (A) => A };
function NC({ message: A, originalMethod: e, isPanic: t, callArguments: n }) {
  return { functionName: `prisma.${e}()`, message: A, isPanic: t ?? !1, callArguments: n };
}
function kC({ callsite: A, message: e, originalMethod: t, isPanic: n, callArguments: r }, i) {
  var l;
  let a = NC({ message: e, originalMethod: t, isPanic: n, callArguments: r });
  if (!A || typeof window < "u" || process.env.NODE_ENV === "production") return a;
  let o = A.getLocation();
  if (!o || !o.lineNumber || !o.columnNumber) return a;
  let s = Math.max(1, o.lineNumber - 3), c = (l = yC.read(o.fileName)) == null ? void 0 : l.slice(s, o.lineNumber), u = c == null ? void 0 : c.lineAt(o.lineNumber);
  if (c && u) {
    let d = vC(u), w = _C(u);
    if (!w) return a;
    a.functionName = `${w.code})`, a.location = o, n || (c = c.mapLineAt(o.lineNumber, (C) => C.slice(0, w.openingBraceIndex))), c = i.highlightSource(c);
    let B = String(c.lastLineNumber).length;
    if (a.contextLines = c.mapLines((C, _) => i.gray(String(_).padStart(B)) + " " + C).mapLines((C) => i.dim(C)).prependSymbolAt(o.lineNumber, i.bold(i.red("→"))), r) {
      let C = d + B + 1;
      C += 2, a.callArguments = (0, hC.default)(r, C).slice(C);
    }
  }
  return a;
}
function _C(A) {
  let e = Object.keys(Bi).join("|"), t = new RegExp(String.raw`\.(${e})\(`).exec(A);
  if (t) {
    let n = t.index + t[0].length, r = A.lastIndexOf(" ", t.index) + 1;
    return { code: A.slice(r, n), openingBraceIndex: n };
  }
  return null;
}
function vC(A) {
  let e = 0;
  for (let t = 0; t < A.length; t++) {
    if (A.charAt(t) !== " ") return e;
    e++;
  }
  return e;
}
function OC({ functionName: A, location: e, message: t, isPanic: n, contextLines: r, callArguments: i }, a) {
  let o = [""], s = e ? " in" : ":";
  if (n ? (o.push(a.red(`Oops, an unknown error occurred! This is ${a.bold("on us")}, you did nothing wrong.`)), o.push(a.red(`It occurred in the ${a.bold(`\`${A}\``)} invocation${s}`))) : o.push(a.red(`Invalid ${a.bold(`\`${A}\``)} invocation${s}`)), e && o.push(a.underline(LC(e))), r) {
    o.push("");
    let c = [r.toString()];
    i && (c.push(i), c.push(a.dim(")"))), o.push(c.join("")), i && o.push("");
  } else o.push(""), i && o.push(i), o.push("");
  return o.push(t), o.join(`
`);
}
function LC(A) {
  let e = [A.fileName];
  return A.lineNumber && e.push(String(A.lineNumber)), A.columnNumber && e.push(String(A.columnNumber)), e.join(":");
}
function Ll(A) {
  let e = A.showColors ? MC : bC, t;
  return t = kC(A, e), OC(t, e);
}
var SC = Qe(pl());
function UC(A, e, t) {
  let n = Sl(A), r = RC(n), i = PC(r);
  i ? Fl(i, e, t) : e.addErrorMessage(() => "Unknown error");
}
function Sl(A) {
  return A.errors.flatMap((e) => e.kind === "Union" ? Sl(e) : [e]);
}
function RC(A) {
  let e = /* @__PURE__ */ new Map(), t = [];
  for (let n of A) {
    if (n.kind !== "InvalidArgumentType") {
      t.push(n);
      continue;
    }
    let r = `${n.selectionPath.join(".")}:${n.argumentPath.join(".")}`, i = e.get(r);
    i ? e.set(r, { ...n, argument: { ...n.argument, typeNames: TC(i.argument.typeNames, n.argument.typeNames) } }) : e.set(r, n);
  }
  return t.push(...e.values()), t;
}
function TC(A, e) {
  return [...new Set(A.concat(e))];
}
function PC(A) {
  return lC(A, (e, t) => {
    let n = cs(e), r = cs(t);
    return n !== r ? n - r : us(e) - us(t);
  });
}
function cs(A) {
  let e = 0;
  return Array.isArray(A.selectionPath) && (e += A.selectionPath.length), Array.isArray(A.argumentPath) && (e += A.argumentPath.length), e;
}
function us(A) {
  switch (A.kind) {
    case "InvalidArgumentValue":
    case "ValueTooLarge":
      return 20;
    case "InvalidArgumentType":
      return 10;
    case "RequiredArgumentMissing":
      return -10;
    default:
      return 0;
  }
}
var Ie = class {
  constructor(A, e) {
    v(this, "isRequired", !1);
    this.name = A, this.value = e;
  }
  makeRequired() {
    return this.isRequired = !0, this;
  }
  write(A) {
    let { colors: { green: e } } = A.context;
    A.addMarginSymbol(e(this.isRequired ? "+" : "?")), A.write(e(this.name)), this.isRequired || A.write(e("?")), A.write(e(": ")), typeof this.value == "string" ? A.write(e(this.value)) : A.write(this.value);
  }
};
Dh();
var Ul = class {
  constructor(A = 0, e) {
    v(this, "lines", []);
    v(this, "currentLine", "");
    v(this, "currentIndent", 0);
    v(this, "marginSymbol");
    v(this, "afterNextNewLineCallback");
    this.context = e, this.currentIndent = A;
  }
  write(A) {
    return typeof A == "string" ? this.currentLine += A : A.write(this), this;
  }
  writeJoined(A, e, t = (n, r) => r.write(n)) {
    let n = e.length - 1;
    for (let r = 0; r < e.length; r++) t(e[r], this), r !== n && this.write(A);
    return this;
  }
  writeLine(A) {
    return this.write(A).newLine();
  }
  newLine() {
    this.lines.push(this.indentedCurrentLine()), this.currentLine = "", this.marginSymbol = void 0;
    let A = this.afterNextNewLineCallback;
    return this.afterNextNewLineCallback = void 0, A == null || A(), this;
  }
  withIndent(A) {
    return this.indent(), A(this), this.unindent(), this;
  }
  afterNextNewline(A) {
    return this.afterNextNewLineCallback = A, this;
  }
  indent() {
    return this.currentIndent++, this;
  }
  unindent() {
    return this.currentIndent > 0 && this.currentIndent--, this;
  }
  addMarginSymbol(A) {
    return this.marginSymbol = A, this;
  }
  toString() {
    return this.lines.concat(this.indentedCurrentLine()).join(`
`);
  }
  getCurrentLineLength() {
    return this.currentLine.length;
  }
  indentedCurrentLine() {
    let A = this.currentLine.padStart(this.currentLine.length + 2 * this.currentIndent);
    return this.marginSymbol ? this.marginSymbol + A.slice(1) : A;
  }
};
Bh();
var GC = class {
  constructor(A) {
    this.value = A;
  }
  write(A) {
    A.write(this.value);
  }
  markAsError() {
    this.value.markAsError();
  }
}, hr = (A) => A, Rl = { bold: hr, red: hr, green: hr, dim: hr, enabled: !1 }, FC = { bold: ft, red: mi, green: po, dim: ho, enabled: !0 }, Eo = { write(A) {
  A.writeLine(",");
} }, Di = class {
  constructor(A) {
    v(this, "isUnderlined", !1);
    v(this, "color", (A) => A);
    this.contents = A;
  }
  underline() {
    return this.isUnderlined = !0, this;
  }
  setColor(A) {
    return this.color = A, this;
  }
  write(A) {
    let e = A.getCurrentLineLength();
    A.write(this.color(this.contents)), this.isUnderlined && A.afterNextNewline(() => {
      A.write(" ".repeat(e)).writeLine(this.color("~".repeat(this.contents.length)));
    });
  }
}, yo = class {
  constructor() {
    v(this, "hasError", !1);
  }
  markAsError() {
    return this.hasError = !0, this;
  }
}, Tl = class extends yo {
  constructor() {
    super(...arguments);
    v(this, "items", []);
  }
  addItem(e) {
    return this.items.push(new GC(e)), this;
  }
  getField(e) {
    return this.items[e];
  }
  getPrintWidth() {
    return this.items.length === 0 ? 2 : Math.max(...this.items.map((e) => e.value.getPrintWidth())) + 2;
  }
  write(e) {
    if (this.items.length === 0) {
      this.writeEmpty(e);
      return;
    }
    this.writeWithItems(e);
  }
  writeEmpty(e) {
    let t = new Di("[]");
    this.hasError && t.setColor(e.context.colors.red).underline(), e.write(t);
  }
  writeWithItems(e) {
    let { colors: t } = e.context;
    e.writeLine("[").withIndent(() => e.writeJoined(Eo, this.items).newLine()).write("]"), this.hasError && e.afterNextNewline(() => {
      e.writeLine(t.red("~".repeat(this.getPrintWidth())));
    });
  }
  asObject() {
  }
}, Pl = class Sr extends yo {
  constructor() {
    super(...arguments);
    v(this, "fields", {});
    v(this, "suggestions", []);
  }
  addField(t) {
    this.fields[t.name] = t;
  }
  addSuggestion(t) {
    this.suggestions.push(t);
  }
  getField(t) {
    return this.fields[t];
  }
  getDeepField(t) {
    let [n, ...r] = t, i = this.getField(n);
    if (!i) return;
    let a = i;
    for (let o of r) {
      let s;
      if (a.value instanceof Sr ? s = a.value.getField(o) : a.value instanceof Tl && (s = a.value.getField(Number(o))), !s) return;
      a = s;
    }
    return a;
  }
  getDeepFieldValue(t) {
    var n;
    return t.length === 0 ? this : (n = this.getDeepField(t)) == null ? void 0 : n.value;
  }
  hasField(t) {
    return !!this.getField(t);
  }
  removeAllFields() {
    this.fields = {};
  }
  removeField(t) {
    delete this.fields[t];
  }
  getFields() {
    return this.fields;
  }
  isEmpty() {
    return Object.keys(this.fields).length === 0;
  }
  getFieldValue(t) {
    var n;
    return (n = this.getField(t)) == null ? void 0 : n.value;
  }
  getDeepSubSelectionValue(t) {
    let n = this;
    for (let r of t) {
      if (!(n instanceof Sr)) return;
      let i = n.getSubSelectionValue(r);
      if (!i) return;
      n = i;
    }
    return n;
  }
  getDeepSelectionParent(t) {
    let n = this.getSelectionParent();
    if (!n) return;
    let r = n;
    for (let i of t) {
      let a = r.value.getFieldValue(i);
      if (!a || !(a instanceof Sr)) return;
      let o = a.getSelectionParent();
      if (!o) return;
      r = o;
    }
    return r;
  }
  getSelectionParent() {
    var r, i;
    let t = (r = this.getField("select")) == null ? void 0 : r.value.asObject();
    if (t) return { kind: "select", value: t };
    let n = (i = this.getField("include")) == null ? void 0 : i.value.asObject();
    if (n) return { kind: "include", value: n };
  }
  getSubSelectionValue(t) {
    var n;
    return (n = this.getSelectionParent()) == null ? void 0 : n.value.fields[t].value;
  }
  getPrintWidth() {
    let t = Object.values(this.fields);
    return t.length == 0 ? 2 : Math.max(...t.map((n) => n.getPrintWidth())) + 2;
  }
  write(t) {
    let n = Object.values(this.fields);
    if (n.length === 0 && this.suggestions.length === 0) {
      this.writeEmpty(t);
      return;
    }
    this.writeWithContents(t, n);
  }
  asObject() {
    return this;
  }
  writeEmpty(t) {
    let n = new Di("{}");
    this.hasError && n.setColor(t.context.colors.red).underline(), t.write(n);
  }
  writeWithContents(t, n) {
    t.writeLine("{").withIndent(() => {
      t.writeJoined(Eo, [...n, ...this.suggestions]).newLine();
    }), t.write("}"), this.hasError && t.afterNextNewline(() => {
      t.writeLine(t.context.colors.red("~".repeat(this.getPrintWidth())));
    });
  }
}, $A = class extends yo {
  constructor(A) {
    super(), this.text = A;
  }
  getPrintWidth() {
    return this.text.length;
  }
  write(A) {
    let e = new Di(this.text);
    this.hasError && e.underline().setColor(A.context.colors.red), A.write(e);
  }
  asObject() {
  }
}, Gl = class {
  constructor() {
    v(this, "fields", []);
  }
  addField(A, e) {
    return this.fields.push({ write(t) {
      let { green: n, dim: r } = t.context.colors;
      t.write(n(r(`${A}: ${e}`))).addMarginSymbol(n(r("+")));
    } }), this;
  }
  write(A) {
    let { colors: { green: e } } = A.context;
    A.writeLine(e("{")).withIndent(() => {
      A.writeJoined(Eo, this.fields).newLine();
    }).write(e("}")).addMarginSymbol(e("+"));
  }
};
function Fl(A, e, t) {
  switch (A.kind) {
    case "MutuallyExclusiveFields":
      YC(A, e);
      break;
    case "IncludeOnScalar":
      HC(A, e);
      break;
    case "EmptySelection":
      KC(A, e, t);
      break;
    case "UnknownSelectionField":
      xC(A, e);
      break;
    case "InvalidSelectionValue":
      jC(A, e);
      break;
    case "UnknownArgument":
      zC(A, e);
      break;
    case "UnknownInputField":
      VC(A, e);
      break;
    case "RequiredArgumentMissing":
      ZC(A, e);
      break;
    case "InvalidArgumentType":
      XC(A, e);
      break;
    case "InvalidArgumentValue":
      WC(A, e);
      break;
    case "ValueTooLarge":
      Ap(A, e);
      break;
    case "SomeFieldsMissing":
      ep(A, e);
      break;
    case "TooManyFieldsGiven":
      tp(A, e);
      break;
    case "Union":
      UC(A, e, t);
      break;
    default:
      throw new Error("not implemented: " + A.kind);
  }
}
function YC(A, e) {
  var n, r, i;
  let t = (n = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : n.asObject();
  t && ((r = t.getField(A.firstField)) == null || r.markAsError(), (i = t.getField(A.secondField)) == null || i.markAsError()), e.addErrorMessage((a) => `Please ${a.bold("either")} use ${a.green(`\`${A.firstField}\``)} or ${a.green(`\`${A.secondField}\``)}, but ${a.red("not both")} at the same time.`);
}
function HC(A, e) {
  var a, o;
  let [t, n] = Xt(A.selectionPath), r = A.outputType, i = (a = e.arguments.getDeepSelectionParent(t)) == null ? void 0 : a.value;
  if (i && ((o = i.getField(n)) == null || o.markAsError(), r)) for (let s of r.fields) s.isRelation && i.addSuggestion(new Ie(s.name, "true"));
  e.addErrorMessage((s) => {
    let c = `Invalid scalar field ${s.red(`\`${n}\``)} for ${s.bold("include")} statement`;
    return r ? c += ` on model ${s.bold(r.name)}. ${ur(s)}` : c += ".", c += `
Note that ${s.bold("include")} statements only accept relation fields.`, c;
  });
}
function KC(A, e, t) {
  var r, i;
  let n = (r = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : r.asObject();
  if (n) {
    let a = (i = n.getField("omit")) == null ? void 0 : i.value.asObject();
    if (a) {
      qC(A, e, a);
      return;
    }
    if (n.hasField("select")) {
      JC(A, e);
      return;
    }
  }
  if (t != null && t[pi(A.outputType.name)]) {
    $C(A, e);
    return;
  }
  e.addErrorMessage(() => `Unknown field at "${A.selectionPath.join(".")} selection"`);
}
function qC(A, e, t) {
  t.removeAllFields();
  for (let n of A.outputType.fields) t.addSuggestion(new Ie(n.name, "false"));
  e.addErrorMessage((n) => `The ${n.red("omit")} statement includes every field of the model ${n.bold(A.outputType.name)}. At least one field must be included in the result`);
}
function JC(A, e) {
  var i;
  let t = A.outputType, n = (i = e.arguments.getDeepSelectionParent(A.selectionPath)) == null ? void 0 : i.value, r = (n == null ? void 0 : n.isEmpty()) ?? !1;
  n && (n.removeAllFields(), Kl(n, t)), e.addErrorMessage((a) => r ? `The ${a.red("`select`")} statement for type ${a.bold(t.name)} must not be empty. ${ur(a)}` : `The ${a.red("`select`")} statement for type ${a.bold(t.name)} needs ${a.bold("at least one truthy value")}.`);
}
function $C(A, e) {
  var r, i;
  let t = new Gl();
  for (let a of A.outputType.fields) a.isRelation || t.addField(a.name, "false");
  let n = new Ie("omit", t).makeRequired();
  if (A.selectionPath.length === 0) e.arguments.addSuggestion(n);
  else {
    let [a, o] = Xt(A.selectionPath), s = (i = (r = e.arguments.getDeepSelectionParent(a)) == null ? void 0 : r.value.asObject()) == null ? void 0 : i.getField(o);
    if (s) {
      let c = (s == null ? void 0 : s.value.asObject()) ?? new Pl();
      c.addSuggestion(n), s.value = c;
    }
  }
  e.addErrorMessage((a) => `The global ${a.red("omit")} configuration excludes every field of the model ${a.bold(A.outputType.name)}. At least one field must be included in the result`);
}
function xC(A, e) {
  let t = ql(A.selectionPath, e);
  if (t.parentKind !== "unknown") {
    t.field.markAsError();
    let n = t.parent;
    switch (t.parentKind) {
      case "select":
        Kl(n, A.outputType);
        break;
      case "include":
        np(n, A.outputType);
        break;
      case "omit":
        rp(n, A.outputType);
        break;
    }
  }
  e.addErrorMessage((n) => {
    let r = [`Unknown field ${n.red(`\`${t.fieldName}\``)}`];
    return t.parentKind !== "unknown" && r.push(`for ${n.bold(t.parentKind)} statement`), r.push(`on model ${n.bold(`\`${A.outputType.name}\``)}.`), r.push(ur(n)), r.join(" ");
  });
}
function jC(A, e) {
  let t = ql(A.selectionPath, e);
  t.parentKind !== "unknown" && t.field.value.markAsError(), e.addErrorMessage((n) => `Invalid value for selection field \`${n.red(t.fieldName)}\`: ${A.underlyingError}`);
}
function zC(A, e) {
  var r, i;
  let t = A.argumentPath[0], n = (r = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : r.asObject();
  n && ((i = n.getField(t)) == null || i.markAsError(), ip(n, A.arguments)), e.addErrorMessage((a) => Yl(a, t, A.arguments.map((o) => o.name)));
}
function VC(A, e) {
  var i, a, o;
  let [t, n] = Xt(A.argumentPath), r = (i = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : i.asObject();
  if (r) {
    (a = r.getDeepField(A.argumentPath)) == null || a.markAsError();
    let s = (o = r.getDeepFieldValue(t)) == null ? void 0 : o.asObject();
    s && Jl(s, A.inputType);
  }
  e.addErrorMessage((s) => Yl(s, n, A.inputType.fields.map((c) => c.name)));
}
function Yl(A, e, t) {
  let n = [`Unknown argument \`${A.red(e)}\`.`], r = op(e, t);
  return r && n.push(`Did you mean \`${A.green(r)}\`?`), t.length > 0 && n.push(ur(A)), n.join(" ");
}
function ZC(A, e) {
  var s, c, u;
  let t;
  e.addErrorMessage((l) => (t == null ? void 0 : t.value) instanceof $A && t.value.text === "null" ? `Argument \`${l.green(i)}\` must not be ${l.red("null")}.` : `Argument \`${l.green(i)}\` is missing.`);
  let n = (s = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : s.asObject();
  if (!n) return;
  let [r, i] = Xt(A.argumentPath), a = new Gl(), o = (c = n.getDeepFieldValue(r)) == null ? void 0 : c.asObject();
  if (o) {
    if (t = o.getField(i), t && o.removeField(i), A.inputTypes.length === 1 && A.inputTypes[0].kind === "object") {
      for (let l of A.inputTypes[0].fields) a.addField(l.name, l.typeNames.join(" | "));
      o.addSuggestion(new Ie(i, a).makeRequired());
    } else {
      let l = A.inputTypes.map(Hl).join(" | ");
      o.addSuggestion(new Ie(i, l).makeRequired());
    }
    if (A.dependentArgumentPath) {
      (u = n.getDeepField(A.dependentArgumentPath)) == null || u.markAsError();
      let [, l] = Xt(A.dependentArgumentPath);
      e.addErrorMessage((d) => `Argument \`${d.green(i)}\` is required because argument \`${d.green(l)}\` was provided.`);
    }
  }
}
function Hl(A) {
  return A.kind === "list" ? `${Hl(A.elementType)}[]` : A.name;
}
function XC(A, e) {
  var r, i;
  let t = A.argument.name, n = (r = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : r.asObject();
  n && ((i = n.getDeepFieldValue(A.argumentPath)) == null || i.markAsError()), e.addErrorMessage((a) => {
    let o = Qi("or", A.argument.typeNames.map((s) => a.green(s)));
    return `Argument \`${a.bold(t)}\`: Invalid value provided. Expected ${o}, provided ${a.red(A.inferredType)}.`;
  });
}
function WC(A, e) {
  var r, i;
  let t = A.argument.name, n = (r = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : r.asObject();
  n && ((i = n.getDeepFieldValue(A.argumentPath)) == null || i.markAsError()), e.addErrorMessage((a) => {
    let o = [`Invalid value for argument \`${a.bold(t)}\``];
    if (A.underlyingError && o.push(`: ${A.underlyingError}`), o.push("."), A.argument.typeNames.length > 0) {
      let s = Qi("or", A.argument.typeNames.map((c) => a.green(c)));
      o.push(` Expected ${s}.`);
    }
    return o.join("");
  });
}
function Ap(A, e) {
  var i, a;
  let t = A.argument.name, n = (i = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : i.asObject(), r;
  if (n) {
    let o = (a = n.getDeepField(A.argumentPath)) == null ? void 0 : a.value;
    o == null || o.markAsError(), o instanceof $A && (r = o.text);
  }
  e.addErrorMessage((o) => {
    let s = ["Unable to fit value"];
    return r && s.push(o.red(r)), s.push(`into a 64-bit signed integer for field \`${o.bold(t)}\``), s.join(" ");
  });
}
function ep(A, e) {
  var r, i;
  let t = A.argumentPath[A.argumentPath.length - 1], n = (r = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : r.asObject();
  if (n) {
    let a = (i = n.getDeepFieldValue(A.argumentPath)) == null ? void 0 : i.asObject();
    a && Jl(a, A.inputType);
  }
  e.addErrorMessage((a) => {
    let o = [`Argument \`${a.bold(t)}\` of type ${a.bold(A.inputType.name)} needs`];
    return A.constraints.minFieldCount === 1 ? A.constraints.requiredFields ? o.push(`${a.green("at least one of")} ${Qi("or", A.constraints.requiredFields.map((s) => `\`${a.bold(s)}\``))} arguments.`) : o.push(`${a.green("at least one")} argument.`) : o.push(`${a.green(`at least ${A.constraints.minFieldCount}`)} arguments.`), o.push(ur(a)), o.join(" ");
  });
}
function tp(A, e) {
  var i, a;
  let t = A.argumentPath[A.argumentPath.length - 1], n = (i = e.arguments.getDeepSubSelectionValue(A.selectionPath)) == null ? void 0 : i.asObject(), r = [];
  if (n) {
    let o = (a = n.getDeepFieldValue(A.argumentPath)) == null ? void 0 : a.asObject();
    o && (o.markAsError(), r = Object.keys(o.getFields()));
  }
  e.addErrorMessage((o) => {
    let s = [`Argument \`${o.bold(t)}\` of type ${o.bold(A.inputType.name)} needs`];
    return A.constraints.minFieldCount === 1 && A.constraints.maxFieldCount == 1 ? s.push(`${o.green("exactly one")} argument,`) : A.constraints.maxFieldCount == 1 ? s.push(`${o.green("at most one")} argument,`) : s.push(`${o.green(`at most ${A.constraints.maxFieldCount}`)} arguments,`), s.push(`but you provided ${Qi("and", r.map((c) => o.red(c)))}. Please choose`), A.constraints.maxFieldCount === 1 ? s.push("one.") : s.push(`${A.constraints.maxFieldCount}.`), s.join(" ");
  });
}
function Kl(A, e) {
  for (let t of e.fields) A.hasField(t.name) || A.addSuggestion(new Ie(t.name, "true"));
}
function np(A, e) {
  for (let t of e.fields) t.isRelation && !A.hasField(t.name) && A.addSuggestion(new Ie(t.name, "true"));
}
function rp(A, e) {
  for (let t of e.fields) !A.hasField(t.name) && !t.isRelation && A.addSuggestion(new Ie(t.name, "true"));
}
function ip(A, e) {
  for (let t of e) A.hasField(t.name) || A.addSuggestion(new Ie(t.name, t.typeNames.join(" | ")));
}
function ql(A, e) {
  var c, u, l, d;
  let [t, n] = Xt(A), r = (c = e.arguments.getDeepSubSelectionValue(t)) == null ? void 0 : c.asObject();
  if (!r) return { parentKind: "unknown", fieldName: n };
  let i = (u = r.getFieldValue("select")) == null ? void 0 : u.asObject(), a = (l = r.getFieldValue("include")) == null ? void 0 : l.asObject(), o = (d = r.getFieldValue("omit")) == null ? void 0 : d.asObject(), s = i == null ? void 0 : i.getField(n);
  return i && s ? { parentKind: "select", parent: i, field: s, fieldName: n } : (s = a == null ? void 0 : a.getField(n), a && s ? { parentKind: "include", field: s, parent: a, fieldName: n } : (s = o == null ? void 0 : o.getField(n), o && s ? { parentKind: "omit", field: s, parent: o, fieldName: n } : { parentKind: "unknown", fieldName: n }));
}
function Jl(A, e) {
  if (e.kind === "object") for (let t of e.fields) A.hasField(t.name) || A.addSuggestion(new Ie(t.name, t.typeNames.join(" | ")));
}
function Xt(A) {
  let e = [...A], t = e.pop();
  if (!t) throw new Error("unexpected empty path");
  return [e, t];
}
function ur({ green: A, enabled: e }) {
  return "Available options are " + (e ? `listed in ${A("green")}` : "marked with ?") + ".";
}
function Qi(A, e) {
  if (e.length === 1) return e[0];
  let t = [...e], n = t.pop();
  return `${t.join(", ")} ${A} ${n}`;
}
var ap = 3;
function op(A, e) {
  let t = 1 / 0, n;
  for (let r of e) {
    let i = (0, SC.default)(A, r);
    i > ap || i < t && (t = i, n = r);
  }
  return n;
}
var sp = _A, $l = class {
  constructor(A, e, t, n, r) {
    v(this, "modelName");
    v(this, "name");
    v(this, "typeName");
    v(this, "isList");
    v(this, "isEnum");
    this.modelName = A, this.name = e, this.typeName = t, this.isList = n, this.isEnum = r;
  }
  _toGraphQLInputType() {
    let A = this.isList ? "List" : "", e = this.isEnum ? "Enum" : "";
    return `${A}${e}${this.typeName}FieldRefInput<${this.modelName}>`;
  }
};
function Mo(A) {
  return A instanceof $l;
}
var ls = ": ", cp = class {
  constructor(A, e) {
    v(this, "hasError", !1);
    this.name = A, this.value = e;
  }
  markAsError() {
    this.hasError = !0;
  }
  getPrintWidth() {
    return this.name.length + this.value.getPrintWidth() + ls.length;
  }
  write(A) {
    let e = new Di(this.name);
    this.hasError && e.underline().setColor(A.context.colors.red), A.write(e).write(ls).write(this.value);
  }
}, up = class {
  constructor(A) {
    v(this, "arguments");
    v(this, "errorMessages", []);
    this.arguments = A;
  }
  write(A) {
    A.write(this.arguments);
  }
  addErrorMessage(A) {
    this.errorMessages.push(A);
  }
  renderAllMessages(A) {
    return this.errorMessages.map((e) => e(A)).join(`
`);
  }
};
function bo(A) {
  return new up(xl(A));
}
function xl(A) {
  let e = new Pl();
  for (let [t, n] of Object.entries(A)) {
    let r = new cp(t, jl(n));
    e.addField(r);
  }
  return e;
}
function jl(A) {
  if (typeof A == "string") return new $A(JSON.stringify(A));
  if (typeof A == "number" || typeof A == "boolean") return new $A(String(A));
  if (typeof A == "bigint") return new $A(`${A}n`);
  if (A === null) return new $A("null");
  if (A === void 0) return new $A("undefined");
  if (Qo(A)) return new $A(`new Prisma.Decimal("${A.toFixed()}")`);
  if (A instanceof Uint8Array) return Buffer.isBuffer(A) ? new $A(`Buffer.alloc(${A.byteLength})`) : new $A(`new Uint8Array(${A.byteLength})`);
  if (A instanceof Date) {
    let e = Do(A) ? A.toISOString() : "Invalid Date";
    return new $A(`new Date("${e}")`);
  }
  return (0, sp.isObjectEnumValue)(A) ? new $A(`Prisma.${A._getName()}`) : Mo(A) ? new $A(`prisma.${pi(A.modelName)}.$fields.${A.name}`) : Array.isArray(A) ? lp(A) : typeof A == "object" ? xl(A) : new $A(Object.prototype.toString.call(A));
}
function lp(A) {
  let e = new Tl();
  for (let t of A) e.addItem(jl(t));
  return e;
}
function zl(A, e) {
  let t = e === "pretty" ? FC : Rl, n = A.renderAllMessages(t), r = new Ul(0, { colors: t }).write(A).toString();
  return { message: n, args: r };
}
function Vl({ args: A, errors: e, errorFormat: t, callsite: n, originalMethod: r, clientVersion: i, globalOmit: a }) {
  let o = bo(A);
  for (let l of e) Fl(l, o, a);
  let { message: s, args: c } = zl(o, t), u = Ll({ message: s, callsite: n, originalMethod: r, showColors: t === "pretty", callArguments: c });
  throw new fC.PrismaClientValidationError(u, { clientVersion: i });
}
function lr(A) {
  return A.replace(/^./, (e) => e.toLowerCase());
}
function gp(A, e, t) {
  let n = lr(t);
  return !e.result || !(e.result.$allModels || e.result[n]) ? A : dp({ ...A, ...gs(e.name, A, e.result.$allModels), ...gs(e.name, A, e.result[n]) });
}
function dp(A) {
  let e = new kn(), t = (n, r) => e.getOrCreate(n, () => r.has(n) ? [n] : (r.add(n), A[n] ? A[n].needs.flatMap((i) => t(i, r)) : [n]));
  return _l(A, (n) => ({ ...n, needs: t(n.name, /* @__PURE__ */ new Set()) }));
}
function gs(A, e, t) {
  return t ? _l(t, ({ needs: n, compute: r }, i) => ({ name: i, needs: n ? Object.keys(n).filter((a) => n[a]) : [], compute: fp(e, i, r) })) : {};
}
function fp(A, e, t) {
  var r;
  let n = (r = A == null ? void 0 : A[e]) == null ? void 0 : r.compute;
  return n ? (i, a) => t({ ...i, [e]: n(i, a) }, a) : t;
}
function wp(A, e) {
  if (!e) return A;
  let t = { ...A };
  for (let n of Object.values(e)) if (A[n.name]) for (let r of n.needs) t[r] = !0;
  return t;
}
function hp(A, e) {
  if (!e) return A;
  let t = { ...A };
  for (let n of Object.values(e)) if (!A[n.name]) for (let r of n.needs) delete t[r];
  return t;
}
var ds = class {
  constructor(A, e) {
    v(this, "computedFieldsCache", new kn());
    v(this, "modelExtensionsCache", new kn());
    v(this, "queryCallbacksCache", new kn());
    v(this, "clientExtensions", ga(() => {
      var A, e;
      return this.extension.client ? { ...(A = this.previous) == null ? void 0 : A.getAllClientExtensions(), ...this.extension.client } : (e = this.previous) == null ? void 0 : e.getAllClientExtensions();
    }));
    v(this, "batchCallbacks", ga(() => {
      var t, n;
      let A = ((t = this.previous) == null ? void 0 : t.getAllBatchQueryCallbacks()) ?? [], e = (n = this.extension.query) == null ? void 0 : n.$__internalBatch;
      return e ? A.concat(e) : A;
    }));
    this.extension = A, this.previous = e;
  }
  getAllComputedFields(A) {
    return this.computedFieldsCache.getOrCreate(A, () => {
      var e;
      return gp((e = this.previous) == null ? void 0 : e.getAllComputedFields(A), this.extension, A);
    });
  }
  getAllClientExtensions() {
    return this.clientExtensions.get();
  }
  getAllModelExtensions(A) {
    return this.modelExtensionsCache.getOrCreate(A, () => {
      var t, n;
      let e = lr(A);
      return !this.extension.model || !(this.extension.model[e] || this.extension.model.$allModels) ? (t = this.previous) == null ? void 0 : t.getAllModelExtensions(A) : { ...(n = this.previous) == null ? void 0 : n.getAllModelExtensions(A), ...this.extension.model.$allModels, ...this.extension.model[e] };
    });
  }
  getAllQueryCallbacks(A, e) {
    return this.queryCallbacksCache.getOrCreate(`${A}:${e}`, () => {
      var i;
      let t = ((i = this.previous) == null ? void 0 : i.getAllQueryCallbacks(A, e)) ?? [], n = [], r = this.extension.query;
      return !r || !(r[A] || r.$allModels || r[e] || r.$allOperations) ? t : (r[A] !== void 0 && (r[A][e] !== void 0 && n.push(r[A][e]), r[A].$allOperations !== void 0 && n.push(r[A].$allOperations)), A !== "$none" && r.$allModels !== void 0 && (r.$allModels[e] !== void 0 && n.push(r.$allModels[e]), r.$allModels.$allOperations !== void 0 && n.push(r.$allModels.$allOperations)), r[e] !== void 0 && n.push(r[e]), r.$allOperations !== void 0 && n.push(r.$allOperations), t.concat(n));
    });
  }
  getAllBatchQueryCallbacks() {
    return this.batchCallbacks.get();
  }
}, Zl = class Ur {
  constructor(e) {
    this.head = e;
  }
  static empty() {
    return new Ur();
  }
  static single(e) {
    return new Ur(new ds(e));
  }
  isEmpty() {
    return this.head === void 0;
  }
  append(e) {
    return new Ur(new ds(e, this.head));
  }
  getAllComputedFields(e) {
    var t;
    return (t = this.head) == null ? void 0 : t.getAllComputedFields(e);
  }
  getAllClientExtensions() {
    var e;
    return (e = this.head) == null ? void 0 : e.getAllClientExtensions();
  }
  getAllModelExtensions(e) {
    var t;
    return (t = this.head) == null ? void 0 : t.getAllModelExtensions(e);
  }
  getAllQueryCallbacks(e, t) {
    var n;
    return ((n = this.head) == null ? void 0 : n.getAllQueryCallbacks(e, t)) ?? [];
  }
  getAllBatchQueryCallbacks() {
    var e;
    return ((e = this.head) == null ? void 0 : e.getAllBatchQueryCallbacks()) ?? [];
  }
}, Xl = class {
  constructor(A) {
    this.name = A;
  }
};
function Cp(A) {
  return A instanceof Xl;
}
function pp(A) {
  return new Xl(A);
}
var Wl = Symbol(), Ag = class {
  constructor(A) {
    if (A !== Wl) throw new Error("Skip instance can not be constructed directly");
  }
  ifUndefined(A) {
    return A === void 0 ? eg : A;
  }
}, eg = new Ag(Wl);
function xe(A) {
  return A instanceof Ag;
}
var mp = { findUnique: "findUnique", findUniqueOrThrow: "findUniqueOrThrow", findFirst: "findFirst", findFirstOrThrow: "findFirstOrThrow", findMany: "findMany", count: "aggregate", create: "createOne", createMany: "createMany", createManyAndReturn: "createManyAndReturn", update: "updateOne", updateMany: "updateMany", updateManyAndReturn: "updateManyAndReturn", upsert: "upsertOne", delete: "deleteOne", deleteMany: "deleteMany", executeRaw: "executeRaw", queryRaw: "queryRaw", aggregate: "aggregate", groupBy: "groupBy", runCommandRaw: "runCommandRaw", findRaw: "findRaw", aggregateRaw: "aggregateRaw" }, tg = "explicitly `undefined` values are not allowed";
function ng({ modelName: A, action: e, args: t, runtimeDataModel: n, extensions: r = Zl.empty(), callsite: i, clientMethod: a, errorFormat: o, clientVersion: s, previewFeatures: c, globalOmit: u, wrapRawValues: l }) {
  let d = new Np({ runtimeDataModel: n, modelName: A, action: e, rootArgs: t, callsite: i, extensions: r, selectionPath: [], argumentPath: [], originalMethod: a, errorFormat: o, clientVersion: s, previewFeatures: c, globalOmit: u, wrapRawValues: l });
  return { modelName: A, action: mp[e], query: Yn(t, d) };
}
function Yn({ select: A, include: e, ...t } = {}, n) {
  let r = t.omit;
  return delete t.omit, { arguments: ig(t, n), selection: Ip(A, e, r, n) };
}
function Ip(A, e, t, n) {
  return A ? (e ? n.throwValidationError({ kind: "MutuallyExclusiveFields", firstField: "include", secondField: "select", selectionPath: n.getSelectionPath() }) : t && n.throwValidationError({ kind: "MutuallyExclusiveFields", firstField: "omit", secondField: "select", selectionPath: n.getSelectionPath() }), Ep(A, n)) : Bp(n, e, t);
}
function Bp(A, e, t) {
  let n = {};
  return A.modelOrType && !A.isRawAction() && (n.$composites = !0, n.$scalars = !0), e && Dp(n, e, A), Qp(n, t, A), n;
}
function Dp(A, e, t) {
  for (let [n, r] of Object.entries(e)) {
    if (xe(r)) continue;
    let i = t.nestSelection(n);
    if (No(r, i), r === !1 || r === void 0) {
      A[n] = !1;
      continue;
    }
    let a = t.findField(n);
    if (a && a.kind !== "object" && t.throwValidationError({ kind: "IncludeOnScalar", selectionPath: t.getSelectionPath().concat(n), outputType: t.getOutputTypeDescription() }), a) {
      A[n] = Yn(r === !0 ? {} : r, i);
      continue;
    }
    if (r === !0) {
      A[n] = !0;
      continue;
    }
    A[n] = Yn(r, i);
  }
}
function Qp(A, e, t) {
  let n = t.getComputedFields(), r = { ...t.getGlobalOmit(), ...e }, i = hp(r, n);
  for (let [a, o] of Object.entries(i)) {
    if (xe(o)) continue;
    No(o, t.nestSelection(a));
    let s = t.findField(a);
    n != null && n[a] && !s || (A[a] = !o);
  }
}
function Ep(A, e) {
  let t = {}, n = e.getComputedFields(), r = wp(A, n);
  for (let [i, a] of Object.entries(r)) {
    if (xe(a)) continue;
    let o = e.nestSelection(i);
    No(a, o);
    let s = e.findField(i);
    if (!(n != null && n[i] && !s)) {
      if (a === !1 || a === void 0 || xe(a)) {
        t[i] = !1;
        continue;
      }
      if (a === !0) {
        (s == null ? void 0 : s.kind) === "object" ? t[i] = Yn({}, o) : t[i] = !0;
        continue;
      }
      t[i] = Yn(a, o);
    }
  }
  return t;
}
function rg(A, e) {
  if (A === null) return null;
  if (typeof A == "string" || typeof A == "number" || typeof A == "boolean") return A;
  if (typeof A == "bigint") return { $type: "BigInt", value: String(A) };
  if (Bo(A)) {
    if (Do(A)) return { $type: "DateTime", value: A.toISOString() };
    e.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: e.getSelectionPath(), argumentPath: e.getArgumentPath(), argument: { name: e.getArgumentName(), typeNames: ["Date"] }, underlyingError: "Provided Date object is invalid" });
  }
  if (Cp(A)) return { $type: "Param", value: A.name };
  if (Mo(A)) return { $type: "FieldRef", value: { _ref: A.name, _container: A.modelName } };
  if (Array.isArray(A)) return yp(A, e);
  if (ArrayBuffer.isView(A)) {
    let { buffer: t, byteOffset: n, byteLength: r } = A;
    return { $type: "Bytes", value: Buffer.from(t, n, r).toString("base64") };
  }
  if (Mp(A)) return A.values;
  if (Qo(A)) return { $type: "Decimal", value: A.toFixed() };
  if ((0, Nh.isObjectEnumValue)(A)) {
    let t = A._getName();
    if (t !== "DbNull" && t !== "JsonNull" && t !== "AnyNull") throw new Error(`Invalid ObjectEnumValue: expected DbNull, JsonNull, or AnyNull, got ${t}`);
    return { $type: "Enum", value: t };
  }
  if (bp(A)) return A.toJSON();
  if (typeof A == "object") return ig(A, e);
  e.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: e.getSelectionPath(), argumentPath: e.getArgumentPath(), argument: { name: e.getArgumentName(), typeNames: [] }, underlyingError: `We could not serialize ${Object.prototype.toString.call(A)} value. Serialize the object to JSON or implement a ".toJSON()" method on it` });
}
function ig(A, e) {
  if (e.shouldWrapRawValues() && A.$type) return { $type: "Raw", value: A };
  let t = {};
  for (let n in A) {
    let r = A[n], i = e.nestArgument(n);
    xe(r) || (r !== void 0 ? t[n] = rg(r, i) : e.isPreviewFeatureOn("strictUndefinedChecks") && e.throwValidationError({ kind: "InvalidArgumentValue", argumentPath: i.getArgumentPath(), selectionPath: e.getSelectionPath(), argument: { name: e.getArgumentName(), typeNames: [] }, underlyingError: tg }));
  }
  return t;
}
function yp(A, e) {
  let t = [];
  for (let n = 0; n < A.length; n++) {
    let r = e.nestArgument(String(n)), i = A[n];
    if (i === void 0 || xe(i)) {
      let a = i === void 0 ? "undefined" : "Prisma.skip";
      e.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: r.getSelectionPath(), argumentPath: r.getArgumentPath(), argument: { name: `${e.getArgumentName()}[${n}]`, typeNames: [] }, underlyingError: `Can not use \`${a}\` value within array. Use \`null\` or filter out \`${a}\` values` });
    }
    t.push(rg(i, r));
  }
  return t;
}
function Mp(A) {
  return typeof A == "object" && A !== null && A.__prismaRawParameters__ === !0;
}
function bp(A) {
  return typeof A == "object" && A !== null && typeof A.toJSON == "function";
}
function No(A, e) {
  A === void 0 && e.isPreviewFeatureOn("strictUndefinedChecks") && e.throwValidationError({ kind: "InvalidSelectionValue", selectionPath: e.getSelectionPath(), underlyingError: tg });
}
var Np = class pa {
  constructor(e) {
    v(this, "modelOrType");
    this.params = e, this.params.modelName && (this.modelOrType = this.params.runtimeDataModel.models[this.params.modelName] ?? this.params.runtimeDataModel.types[this.params.modelName]);
  }
  throwValidationError(e) {
    Vl({ errors: [e], originalMethod: this.params.originalMethod, args: this.params.rootArgs ?? {}, callsite: this.params.callsite, errorFormat: this.params.errorFormat, clientVersion: this.params.clientVersion, globalOmit: this.params.globalOmit });
  }
  getSelectionPath() {
    return this.params.selectionPath;
  }
  getArgumentPath() {
    return this.params.argumentPath;
  }
  getArgumentName() {
    return this.params.argumentPath[this.params.argumentPath.length - 1];
  }
  getOutputTypeDescription() {
    if (!(!this.params.modelName || !this.modelOrType)) return { name: this.params.modelName, fields: this.modelOrType.fields.map((e) => ({ name: e.name, typeName: "boolean", isRelation: e.kind === "object" })) };
  }
  isRawAction() {
    return ["executeRaw", "queryRaw", "runCommandRaw", "findRaw", "aggregateRaw"].includes(this.params.action);
  }
  isPreviewFeatureOn(e) {
    return this.params.previewFeatures.includes(e);
  }
  shouldWrapRawValues() {
    return this.params.wrapRawValues ?? !0;
  }
  getComputedFields() {
    if (this.params.modelName) return this.params.extensions.getAllComputedFields(this.params.modelName);
  }
  findField(e) {
    var t;
    return (t = this.modelOrType) == null ? void 0 : t.fields.find((n) => n.name === e);
  }
  nestSelection(e) {
    let t = this.findField(e), n = (t == null ? void 0 : t.kind) === "object" ? t.type : void 0;
    return new pa({ ...this.params, modelName: n, selectionPath: this.params.selectionPath.concat(e) });
  }
  getGlobalOmit() {
    var e;
    return this.params.modelName && this.shouldApplyGlobalOmit() ? ((e = this.params.globalOmit) == null ? void 0 : e[pi(this.params.modelName)]) ?? {} : {};
  }
  shouldApplyGlobalOmit() {
    switch (this.params.action) {
      case "findFirst":
      case "findFirstOrThrow":
      case "findUniqueOrThrow":
      case "findMany":
      case "upsert":
      case "findUnique":
      case "createManyAndReturn":
      case "create":
      case "update":
      case "updateManyAndReturn":
      case "delete":
        return !0;
      case "executeRaw":
      case "aggregateRaw":
      case "runCommandRaw":
      case "findRaw":
      case "createMany":
      case "deleteMany":
      case "groupBy":
      case "updateMany":
      case "count":
      case "aggregate":
      case "queryRaw":
        return !1;
      default:
        Ii(this.params.action, "Unknown action");
    }
  }
  nestArgument(e) {
    return new pa({ ...this.params, argumentPath: this.params.argumentPath.concat(e) });
  }
};
function kp(A, e) {
  let t = ga(() => _p(e));
  Object.defineProperty(A, "dmmf", { get: () => t.get() });
}
function _p(A) {
  return { datamodel: { models: Si(A.models), enums: Si(A.enums), types: Si(A.types) } };
}
function Si(A) {
  return Object.entries(A).map(([e, t]) => ({ name: e, ...t }));
}
var Ui = /* @__PURE__ */ new WeakMap(), $r = "$$PrismaTypedSql", ag = class {
  constructor(A, e) {
    Ui.set(this, { sql: A, values: e }), Object.defineProperty(this, $r, { value: $r });
  }
  get sql() {
    return Ui.get(this).sql;
  }
  get values() {
    return Ui.get(this).values;
  }
};
function vp(A) {
  return (...e) => new ag(A, e);
}
function og(A) {
  return A != null && A[$r] === $r;
}
var Op = _A, Lp = zf, Sp = Vf;
function sg(A) {
  return { getKeys() {
    return Object.keys(A);
  }, getPropertyValue(e) {
    return A[e];
  } };
}
function Ce(A, e) {
  return { getKeys() {
    return [A];
  }, getPropertyValue() {
    return e();
  } };
}
function ko(A) {
  let e = new kn();
  return { getKeys() {
    return A.getKeys();
  }, getPropertyValue(t) {
    return e.getOrCreate(t, () => A.getPropertyValue(t));
  }, getPropertyDescriptor(t) {
    var n;
    return (n = A.getPropertyDescriptor) == null ? void 0 : n.call(A, t);
  } };
}
var ma = { enumerable: !0, configurable: !0, writable: !0 };
function cg(A) {
  let e = new Set(A);
  return { getPrototypeOf: () => Object.prototype, getOwnPropertyDescriptor: () => ma, has: (t, n) => e.has(n), set: (t, n, r) => e.add(n) && Reflect.set(t, n, r), ownKeys: () => [...e] };
}
var fs = Symbol.for("nodejs.util.inspect.custom");
function Wt(A, e) {
  let t = Up(e), n = /* @__PURE__ */ new Set(), r = new Proxy(A, { get(i, a) {
    if (n.has(a)) return i[a];
    let o = t.get(a);
    return o ? o.getPropertyValue(a) : i[a];
  }, has(i, a) {
    var s;
    if (n.has(a)) return !0;
    let o = t.get(a);
    return o ? ((s = o.has) == null ? void 0 : s.call(o, a)) ?? !0 : Reflect.has(i, a);
  }, ownKeys(i) {
    let a = ws(Reflect.ownKeys(i), t), o = ws(Array.from(t.keys()), t);
    return [.../* @__PURE__ */ new Set([...a, ...o, ...n])];
  }, set(i, a, o) {
    var s, c, u;
    return ((u = (c = (s = t.get(a)) == null ? void 0 : s.getPropertyDescriptor) == null ? void 0 : c.call(s, a)) == null ? void 0 : u.writable) === !1 ? !1 : (n.add(a), Reflect.set(i, a, o));
  }, getOwnPropertyDescriptor(i, a) {
    let o = Reflect.getOwnPropertyDescriptor(i, a);
    if (o && !o.configurable) return o;
    let s = t.get(a);
    return s ? s.getPropertyDescriptor ? { ...ma, ...s == null ? void 0 : s.getPropertyDescriptor(a) } : ma : o;
  }, defineProperty(i, a, o) {
    return n.add(a), Reflect.defineProperty(i, a, o);
  }, getPrototypeOf: () => Object.prototype });
  return r[fs] = function() {
    let i = { ...this };
    return delete i[fs], i;
  }, r;
}
function Up(A) {
  let e = /* @__PURE__ */ new Map();
  for (let t of A) {
    let n = t.getKeys();
    for (let r of n) e.set(r, t);
  }
  return e;
}
function ws(A, e) {
  return A.filter((t) => {
    var n, r;
    return ((r = (n = e.get(t)) == null ? void 0 : n.has) == null ? void 0 : r.call(n, t)) ?? !0;
  });
}
function Ia(A) {
  return { getKeys() {
    return A;
  }, has() {
    return !1;
  }, getPropertyValue() {
  } };
}
function Rp(A) {
  if (A === void 0) return "";
  let e = bo(A);
  return new Ul(0, { colors: Rl }).write(e).toString();
}
var gr = "<unknown>";
function Tp(A) {
  var e = A.split(`
`);
  return e.reduce(function(t, n) {
    var r = Fp(n) || Hp(n) || Jp(n) || zp(n) || xp(n);
    return r && t.push(r), t;
  }, []);
}
var Pp = /^\s*at (.*?) ?\(((?:file|https?|blob|chrome-extension|native|eval|webpack|rsc|<anonymous>|\/|[a-z]:\\|\\\\).*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i, Gp = /\((\S*)(?::(\d+))(?::(\d+))\)/;
function Fp(A) {
  var e = Pp.exec(A);
  if (!e) return null;
  var t = e[2] && e[2].indexOf("native") === 0, n = e[2] && e[2].indexOf("eval") === 0, r = Gp.exec(e[2]);
  return n && r != null && (e[2] = r[1], e[3] = r[2], e[4] = r[3]), { file: t ? null : e[2], methodName: e[1] || gr, arguments: t ? [e[2]] : [], lineNumber: e[3] ? +e[3] : null, column: e[4] ? +e[4] : null };
}
var Yp = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:file|ms-appx|https?|webpack|rsc|blob):.*?):(\d+)(?::(\d+))?\)?\s*$/i;
function Hp(A) {
  var e = Yp.exec(A);
  return e ? { file: e[2], methodName: e[1] || gr, arguments: [], lineNumber: +e[3], column: e[4] ? +e[4] : null } : null;
}
var Kp = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)((?:file|https?|blob|chrome|webpack|rsc|resource|\[native).*?|[^@]*bundle)(?::(\d+))?(?::(\d+))?\s*$/i, qp = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
function Jp(A) {
  var e = Kp.exec(A);
  if (!e) return null;
  var t = e[3] && e[3].indexOf(" > eval") > -1, n = qp.exec(e[3]);
  return t && n != null && (e[3] = n[1], e[4] = n[2], e[5] = null), { file: e[3], methodName: e[1] || gr, arguments: e[2] ? e[2].split(",") : [], lineNumber: e[4] ? +e[4] : null, column: e[5] ? +e[5] : null };
}
var $p = /^\s*(?:([^@]*)(?:\((.*?)\))?@)?(\S.*?):(\d+)(?::(\d+))?\s*$/i;
function xp(A) {
  var e = $p.exec(A);
  return e ? { file: e[3], methodName: e[1] || gr, arguments: [], lineNumber: +e[4], column: e[5] ? +e[5] : null } : null;
}
var jp = /^\s*at (?:((?:\[object object\])?[^\\/]+(?: \[as \S+\])?) )?\(?(.*?):(\d+)(?::(\d+))?\)?\s*$/i;
function zp(A) {
  var e = jp.exec(A);
  return e ? { file: e[2], methodName: e[1] || gr, arguments: [], lineNumber: +e[3], column: e[4] ? +e[4] : null } : null;
}
var Vp = class {
  getLocation() {
    return null;
  }
}, Zp = class {
  constructor() {
    v(this, "_error");
    this._error = new Error();
  }
  getLocation() {
    let A = this._error.stack;
    if (!A) return null;
    let e = Tp(A).find((t) => {
      if (!t.file) return !1;
      let n = cC(t.file);
      return n !== "<anonymous>" && !n.includes("@prisma") && !n.includes("/packages/client/src/runtime/") && !n.endsWith("/runtime/client.js") && !n.startsWith("internal/") && !t.methodName.includes("new ") && !t.methodName.includes("getCallSite") && !t.methodName.includes("Proxy.") && t.methodName.split(".").length < 4;
    });
    return !e || !e.file ? null : { fileName: e.file, lineNumber: e.lineNumber, columnNumber: e.column };
  }
};
function Ln(A) {
  return A === "minimal" ? typeof $EnabledCallSite == "function" && A !== "minimal" ? new $EnabledCallSite() : new Vp() : new Zp();
}
var Xp = { _avg: !0, _count: !0, _sum: !0, _min: !0, _max: !0 };
function xr(A = {}) {
  let e = Wp(A);
  return Object.entries(e).reduce((t, [n, r]) => (Xp[n] !== void 0 ? t.select[n] = { select: r } : t[n] = r, t), { select: {} });
}
function Wp(A = {}) {
  return typeof A._count == "boolean" ? { ...A, _count: { _all: A._count } } : A;
}
function Ba(A = {}) {
  return (e) => (typeof A._count == "boolean" && (e._count = e._count._all), e);
}
function Am(A, e) {
  let t = Ba(A);
  return e({ action: "aggregate", unpacker: t, argsMapper: xr })(A);
}
function em(A = {}) {
  let { select: e, ...t } = A;
  return xr(typeof e == "object" ? { ...t, _count: e } : { ...t, _count: { _all: !0 } });
}
function tm(A = {}) {
  return typeof A.select == "object" ? (e) => Ba(A)(e)._count : (e) => Ba(A)(e)._count._all;
}
function nm(A, e) {
  return e({ action: "count", unpacker: tm(A), argsMapper: em })(A);
}
function rm(A = {}) {
  let e = xr(A);
  if (Array.isArray(e.by)) for (let t of e.by) typeof t == "string" && (e.select[t] = !0);
  else typeof e.by == "string" && (e.select[e.by] = !0);
  return e;
}
function im(A = {}) {
  return (e) => (typeof (A == null ? void 0 : A._count) == "boolean" && e.forEach((t) => {
    t._count = t._count._all;
  }), e);
}
function am(A, e) {
  return e({ action: "groupBy", unpacker: im(A), argsMapper: rm })(A);
}
function om(A, e, t) {
  if (e === "aggregate") return (n) => Am(n, t);
  if (e === "count") return (n) => nm(n, t);
  if (e === "groupBy") return (n) => am(n, t);
}
function sm(A, e) {
  let t = e.fields.filter((r) => !r.relationName), n = Mh(t, "name");
  return new Proxy({}, { get(r, i) {
    if (i in r || typeof i == "symbol") return r[i];
    let a = n[i];
    if (a) return new $l(A, i, a.type, a.isList, a.kind === "enum");
  }, ...cg(Object.keys(n)) });
}
var ug = (A) => Array.isArray(A) ? A : A.split("."), lg = (A, e) => ug(e).reduce((t, n) => t && t[n], A), cm = (A, e, t) => ug(e).reduceRight((n, r, i, a) => Object.assign({}, lg(A, a.slice(0, i)), { [r]: n }), t);
function um(A, e) {
  return A === void 0 || e === void 0 ? [] : [...e, "select", A];
}
function lm(A, e, t) {
  return e === void 0 ? A ?? {} : cm(e, t, A || !0);
}
function gg(A, e, t, n, r, i) {
  let a = A._runtimeDataModel.models[e], o;
  return (s) => {
    let c = Ln(A._errorFormat), u = um(n, r), l = lm(s, i, u), d = t({ dataPath: u, callsite: c })(l), w = gm(A, e);
    return new Proxy(d, { get(B, C) {
      if (!w.includes(C)) return B[C];
      o ?? (o = Object.fromEntries(a.fields.map((Q) => [Q.name, Q])));
      let _ = [o[C].type, t, C], O = [u, l];
      return gg(A, ..._, ...O);
    }, ...cg([...w, ...Object.getOwnPropertyNames(d)]) });
  };
}
function gm(A, e) {
  return A._runtimeDataModel.models[e].fields.filter((t) => t.kind === "object").map((t) => t.name);
}
var dm = ["findUnique", "findUniqueOrThrow", "findFirst", "findFirstOrThrow", "create", "update", "upsert", "delete"], fm = ["aggregate", "count", "groupBy"];
function hs(A, e) {
  let t = A._extensions.getAllModelExtensions(e) ?? {}, n = [wm(A, e), Cm(A, e), sg(t), Ce("name", () => e), Ce("$name", () => e), Ce("$parent", () => A._appliedParent)];
  return Wt({}, n);
}
function wm(A, e) {
  let t = lr(e), n = Object.keys(Bi).concat("count");
  return { getKeys() {
    return n;
  }, getPropertyValue(r) {
    let i = r, a = (o) => (s) => {
      let c = Ln(A._errorFormat);
      return A._createPrismaPromise((u) => {
        let l = { args: s, dataPath: [], action: i, model: e, clientMethod: `${t}.${r}`, jsModelName: t, transaction: u, callsite: c };
        return A._request({ ...l, ...o });
      }, { action: i, args: s, model: e });
    };
    return dm.includes(i) ? gg(A, e, a) : hm(r) ? om(A, r, a) : a({});
  } };
}
function hm(A) {
  return fm.includes(A);
}
function Cm(A, e) {
  return ko(Ce("fields", () => {
    let t = A._runtimeDataModel.models[e];
    return sm(e, t);
  }));
}
function pm(A) {
  return A.replace(/^./, (e) => e.toUpperCase());
}
var Da = Symbol();
function Qa(A) {
  let e = [mm(A), Im(A), Ce(Da, () => A), Ce("$parent", () => A._appliedParent)], t = A._extensions.getAllClientExtensions();
  return t && e.push(sg(t)), Wt(A, e);
}
function mm(A) {
  let e = Object.getPrototypeOf(A._originalClient), t = [...new Set(Object.getOwnPropertyNames(e))];
  return { getKeys() {
    return t;
  }, getPropertyValue(n) {
    return A[n];
  } };
}
function Im(A) {
  let e = Object.keys(A._runtimeDataModel.models), t = e.map(lr), n = [...new Set(e.concat(t))];
  return ko({ getKeys() {
    return n;
  }, getPropertyValue(r) {
    let i = pm(r);
    if (A._runtimeDataModel.models[i] !== void 0) return hs(A, i);
    if (A._runtimeDataModel.models[r] !== void 0) return hs(A, r);
  }, getPropertyDescriptor(r) {
    if (!t.includes(r)) return { enumerable: !1 };
  } });
}
function Bm(A) {
  return A[Da] ? A[Da] : A;
}
function Dm(A) {
  if (typeof A == "function") return A(this);
  let e = Object.create(this._originalClient, { _extensions: { value: this._extensions.append(A) }, _appliedParent: { value: this, configurable: !0 }, $on: { value: void 0 } });
  return Qa(e);
}
function Qm({ result: A, modelName: e, select: t, omit: n, extensions: r }) {
  let i = r.getAllComputedFields(e);
  if (!i) return A;
  let a = [], o = [];
  for (let s of Object.values(i)) {
    if (n) {
      if (n[s.name]) continue;
      let c = s.needs.filter((u) => n[u]);
      c.length > 0 && o.push(Ia(c));
    } else if (t) {
      if (!t[s.name]) continue;
      let c = s.needs.filter((u) => !t[u]);
      c.length > 0 && o.push(Ia(c));
    }
    Em(A, s.needs) && a.push(ym(s, Wt(A, a), e));
  }
  return a.length > 0 || o.length > 0 ? Wt(A, [...a, ...o]) : A;
}
function Em(A, e) {
  return e.every((t) => uC(A, t));
}
function ym(A, e, t) {
  return ko(Ce(A.name, () => A.compute(e, t)));
}
function _o({ visitor: A, result: e, args: t, runtimeDataModel: n, modelName: r }) {
  if (Array.isArray(e)) {
    for (let a = 0; a < e.length; a++) e[a] = _o({ result: e[a], args: t, modelName: r, runtimeDataModel: n, visitor: A });
    return e;
  }
  let i = A(e, r, t) ?? e;
  return t.include && Cs({ includeOrSelect: t.include, result: i, parentModelName: r, runtimeDataModel: n, visitor: A }), t.select && Cs({ includeOrSelect: t.select, result: i, parentModelName: r, runtimeDataModel: n, visitor: A }), i;
}
function Cs({ includeOrSelect: A, result: e, parentModelName: t, runtimeDataModel: n, visitor: r }) {
  for (let [i, a] of Object.entries(A)) {
    if (!a || e[i] == null || xe(a)) continue;
    let o = n.models[t].fields.find((c) => c.name === i);
    if (!o || o.kind !== "object" || !o.relationName) continue;
    let s = typeof a == "object" ? a : {};
    e[i] = _o({ visitor: r, result: e[i], args: s, modelName: o.type, runtimeDataModel: n });
  }
}
function Mm({ result: A, modelName: e, args: t, extensions: n, runtimeDataModel: r, globalOmit: i }) {
  return n.isEmpty() || A == null || typeof A != "object" || !r.models[e] ? A : _o({ result: A, args: t ?? {}, modelName: e, runtimeDataModel: r, visitor: (a, o, s) => {
    let c = lr(o);
    return Qm({ result: a, modelName: c, select: s.select, omit: s.select ? void 0 : { ...i == null ? void 0 : i[c], ...s.omit }, extensions: n });
  } });
}
var jr = _A, bm = ["$connect", "$disconnect", "$on", "$use", "$extends"], Nm = bm;
function km(A) {
  if (A instanceof jr.Sql) return _m(A);
  if (og(A)) return vm(A);
  if (Array.isArray(A)) {
    let t = [A[0]];
    for (let n = 1; n < A.length; n++) t[n] = Sn(A[n]);
    return t;
  }
  let e = {};
  for (let t in A) e[t] = Sn(A[t]);
  return e;
}
function _m(A) {
  return new jr.Sql(A.strings, A.values);
}
function vm(A) {
  return new ag(A.sql, A.values);
}
function Sn(A) {
  if (typeof A != "object" || A == null || (0, jr.isObjectEnumValue)(A) || Mo(A) || xe(A)) return A;
  if (Qo(A)) return new jr.Decimal(A.toFixed());
  if (Bo(A)) return /* @__PURE__ */ new Date(+A);
  if (ArrayBuffer.isView(A)) return A.slice(0);
  if (Array.isArray(A)) {
    let e = A.length, t;
    for (t = Array(e); e--; ) t[e] = Sn(A[e]);
    return t;
  }
  if (typeof A == "object") {
    let e = {};
    for (let t in A) t === "__proto__" ? Object.defineProperty(e, t, { value: Sn(A[t]), configurable: !0, enumerable: !0, writable: !0 }) : e[t] = Sn(A[t]);
    return e;
  }
  Ii(A, "Unknown value");
}
function dg(A, e, t, n = 0) {
  return A._createPrismaPromise((r) => {
    var a;
    let i = e.customDataProxyFetch;
    return "transaction" in e && r !== void 0 && (((a = e.transaction) == null ? void 0 : a.kind) === "batch" && e.transaction.lock.then(), e.transaction = r), n === t.length ? A._executeRequest(e) : t[n]({ model: e.model, operation: e.model ? e.action : e.clientMethod, args: km(e.args ?? {}), __internalParams: e, query: (o, s = e) => {
      let c = s.customDataProxyFetch;
      return s.customDataProxyFetch = wg(i, c), s.args = o, dg(A, s, t, n + 1);
    } });
  });
}
function Om(A, e) {
  let { jsModelName: t, action: n, clientMethod: r } = e, i = t ? n : r;
  if (A._extensions.isEmpty()) return A._executeRequest(e);
  let a = A._extensions.getAllQueryCallbacks(t ?? "$none", i);
  return dg(A, e, a);
}
function Lm(A) {
  return (e) => {
    let t = { requests: e }, n = e[0].extensions.getAllBatchQueryCallbacks();
    return n.length ? fg(t, n, 0, A) : A(t);
  };
}
function fg(A, e, t, n) {
  if (t === e.length) return n(A);
  let r = A.customDataProxyFetch, i = A.requests[0].transaction;
  return e[t]({ args: { queries: A.requests.map((a) => ({ model: a.modelName, operation: a.action, args: a.args })), transaction: i ? { isolationLevel: i.kind === "batch" ? i.isolationLevel : void 0 } : void 0 }, __internalParams: A, query(a, o = A) {
    let s = o.customDataProxyFetch;
    return o.customDataProxyFetch = wg(r, s), fg(o, e, t + 1, n);
  } });
}
var ps = (A) => A;
function wg(A = ps, e = ps) {
  return (t) => A(e(t));
}
function Sm({ dataPath: A, modelName: e, args: t, runtimeDataModel: n }) {
  let r = { modelName: e, args: t ?? {} }, i = Um(A);
  if (!i || i.length === 0) return r;
  let a = e, o = t ?? {};
  for (let s of i) {
    let c = n.models[a];
    if (!c) return r;
    let u = c.fields.find((l) => l.name === s);
    if (!u) throw new Error(`Could not resolve relation field "${s}" on model "${a}" from dataPath "${A.join(".")}"`);
    if (u.kind !== "object" || !u.relationName) return r;
    a = u.type, o = Rm(o, s);
  }
  return { modelName: a, args: o };
}
function Um(A) {
  let e = [];
  for (let t = 0; t < A.length; t += 2) {
    let n = A[t], r = A[t + 1];
    if (n !== "select" && n !== "include" || r === void 0) return;
    e.push(r);
  }
  return e;
}
function Rm(A, e) {
  var r, i;
  let t = (r = A.select) == null ? void 0 : r[e];
  if (ms(t)) return t;
  let n = (i = A.include) == null ? void 0 : i[e];
  return ms(n) ? n : {};
}
function ms(A) {
  return !!A && typeof A == "object" && !Array.isArray(A);
}
var Tm = _A, zr = _A;
function Hn(A) {
  return ArrayBuffer.isView(A) && Object.prototype.toString.call(A) === "[object Uint8Array]";
}
function Vr(A) {
  return Object.prototype.toString.call(A) === "[object Date]";
}
function kA(A, e) {
  throw new Error(e);
}
function hg(A, e) {
  return A === e || A !== null && e !== null && typeof A == "object" && typeof e == "object" && Object.keys(A).length === Object.keys(e).length && Object.keys(A).every((t) => hg(A[t], e[t]));
}
function vo(A, e) {
  let t = Object.keys(A), n = Object.keys(e);
  return (t.length < n.length ? t : n).every((r) => {
    var i, a;
    if (typeof A[r] == typeof e[r] && typeof A[r] != "object") return A[r] === e[r];
    if (zr.Decimal.isDecimal(A[r]) || zr.Decimal.isDecimal(e[r])) {
      let o = Is(A[r]), s = Is(e[r]);
      return o && s && o.equals(s);
    } else if (Hn(A[r]) || Hn(e[r])) {
      let o = Bs(A[r]), s = Bs(e[r]);
      return o && s && o.equals(s);
    } else {
      if (Vr(A[r]) || Vr(e[r])) return ((i = Ds(A[r])) == null ? void 0 : i.getTime()) === ((a = Ds(e[r])) == null ? void 0 : a.getTime());
      if (typeof A[r] == "bigint" || typeof e[r] == "bigint") return Qs(A[r]) === Qs(e[r]);
      if (typeof A[r] == "number" || typeof e[r] == "number") return Es(A[r]) === Es(e[r]);
    }
    return hg(A[r], e[r]);
  });
}
function Is(A) {
  return zr.Decimal.isDecimal(A) ? A : typeof A == "number" || typeof A == "string" ? new zr.Decimal(A) : void 0;
}
function Bs(A) {
  return Buffer.isBuffer(A) ? A : Hn(A) ? Buffer.from(A.buffer, A.byteOffset, A.byteLength) : typeof A == "string" ? Buffer.from(A, "base64") : void 0;
}
function Ds(A) {
  return Vr(A) ? A : typeof A == "string" || typeof A == "number" ? new Date(A) : void 0;
}
function Qs(A) {
  return typeof A == "bigint" ? A : typeof A == "number" || typeof A == "string" ? BigInt(A) : void 0;
}
function Es(A) {
  return typeof A == "number" ? A : typeof A == "string" ? Number(A) : void 0;
}
function An(A) {
  return JSON.stringify(A, (e, t) => typeof t == "bigint" ? t.toString() : ArrayBuffer.isView(t) ? Buffer.from(t.buffer, t.byteOffset, t.byteLength).toString("base64") : t);
}
var Ri = 8192;
function Cg(A, e) {
  if (e.length <= Ri) {
    A.push(...e);
    return;
  }
  for (let t = 0; t < e.length; t += Ri) A.push(...e.slice(t, t + Ri));
}
function Pm(A) {
  return A !== null && typeof A == "object" && typeof A.$type == "string";
}
function Gm(A, e) {
  let t = {};
  for (let n of Object.keys(A)) t[n] = e(A[n], n);
  return t;
}
function Ct(A) {
  return A === null ? A : Array.isArray(A) ? A.map(Ct) : typeof A == "object" ? Pm(A) ? Fm(A) : A.constructor !== null && A.constructor.name !== "Object" ? A : Gm(A, Ct) : A;
}
function Fm({ $type: A, value: e }) {
  switch (A) {
    case "BigInt":
      return BigInt(e);
    case "Bytes":
      return new Uint8Array(Buffer.from(e, "base64"));
    case "DateTime":
      return new Date(e);
    case "Decimal":
      return new Tm.Decimal(e);
    case "Json":
      return JSON.parse(e);
    case "Raw":
      return e;
    case "FieldRef":
      throw new Error("FieldRef tagged values cannot be deserialized to JavaScript values");
    case "Enum":
      return e;
    default:
      kA(e, "Unknown tagged value");
  }
}
function pg(A) {
  return A.name === "DriverAdapterError" && typeof A.cause == "object";
}
var z = { Int32: 0, Int64: 1, Float: 2, Double: 3, Numeric: 4, Boolean: 5, Character: 6, Text: 7, Date: 8, Time: 9, DateTime: 10, Json: 11, Enum: 12, Bytes: 13, Set: 14, Uuid: 15, Int32Array: 64, Int64Array: 65, FloatArray: 66, DoubleArray: 67, NumericArray: 68, BooleanArray: 69, CharacterArray: 70, TextArray: 71, DateArray: 72, TimeArray: 73, DateTimeArray: 74, JsonArray: 75, EnumArray: 76, BytesArray: 77, UuidArray: 78, UnknownNumber: 128 }, Oe = class extends Error {
  constructor(e, t, n) {
    super(e);
    v(this, "name", "UserFacingError");
    v(this, "code");
    v(this, "meta");
    this.code = t, this.meta = n ?? {};
  }
  toQueryResponseErrorObject() {
    return { error: this.message, user_facing_error: { is_panic: !1, message: this.message, meta: this.meta, error_code: this.code } };
  }
};
function Dt(A) {
  if (!pg(A)) throw A;
  let e = qm(A), t = Ig(A);
  if (e !== void 0 && t !== void 0) {
    let n = { driverAdapterError: A };
    throw A.cause.kind === "UniqueConstraintViolation" && A.cause.table && (n.table = A.cause.table), new Oe(t, e, n);
  }
  throw Km(A.cause.kind) ? Hm(A) : A;
}
function ys(A) {
  throw pg(A) ? Ym(A) : A;
}
function Ym(A) {
  let e = A.cause.originalCode ?? "N/A", t = mg(A);
  return new Oe(`Raw query failed. Code: \`${e}\`. Message: \`${t}\``, "P2010", { driverAdapterError: A });
}
function Hm(A) {
  let e = A.cause.originalCode ?? "N/A", t = mg(A);
  return new Oe(`Database error. Code: \`${e}\`. Message: \`${t}\``, "P2039", { driverAdapterError: A });
}
function mg(A) {
  return A.cause.originalMessage ?? Ig(A) ?? A.message ?? "N/A";
}
function Km(A) {
  switch (A) {
    case "postgres":
    case "mysql":
    case "sqlite":
    case "mssql":
      return !0;
    default:
      return !1;
  }
}
function qm(A) {
  switch (A.cause.kind) {
    case "AuthenticationFailed":
      return "P1000";
    case "DatabaseNotReachable":
      return "P1001";
    case "DatabaseDoesNotExist":
      return "P1003";
    case "SocketTimeout":
      return "P1008";
    case "DatabaseAlreadyExists":
      return "P1009";
    case "DatabaseAccessDenied":
      return "P1010";
    case "TlsConnectionError":
      return "P1011";
    case "ConnectionClosed":
      return "P1017";
    case "TransactionAlreadyClosed":
      return "P1018";
    case "LengthMismatch":
      return "P2000";
    case "UniqueConstraintViolation":
      return "P2002";
    case "ForeignKeyConstraintViolation":
    case "RestrictViolation":
      return "P2003";
    case "InvalidInputValue":
      return "P2007";
    case "UnsupportedNativeDataType":
      return "P2010";
    case "NullConstraintViolation":
      return "P2011";
    case "ValueOutOfRange":
      return "P2020";
    case "TableDoesNotExist":
      return "P2021";
    case "ColumnNotFound":
      return "P2022";
    case "InvalidIsolationLevel":
    case "InconsistentColumnData":
      return "P2023";
    case "MissingFullTextSearchIndex":
      return "P2030";
    case "TransactionWriteConflict":
      return "P2034";
    case "GenericJs":
      return "P2036";
    case "TooManyConnections":
      return "P2037";
    case "postgres":
    case "sqlite":
    case "mysql":
    case "mssql":
      return;
    default:
      kA(A.cause, `Unknown error: ${An(A.cause)}`);
  }
}
function Ig(A) {
  switch (A.cause.kind) {
    case "AuthenticationFailed":
      return `Authentication failed against the database server, the provided database credentials for \`${A.cause.user ?? "(not available)"}\` are not valid`;
    case "DatabaseNotReachable": {
      let e = A.cause.host && A.cause.port ? `${A.cause.host}:${A.cause.port}` : A.cause.host;
      return `Can't reach database server${e ? ` at ${e}` : ""}`;
    }
    case "DatabaseDoesNotExist":
      return `Database \`${A.cause.db ?? "(not available)"}\` does not exist on the database server`;
    case "SocketTimeout":
      return "Operation has timed out";
    case "DatabaseAlreadyExists":
      return `Database \`${A.cause.db ?? "(not available)"}\` already exists on the database server`;
    case "DatabaseAccessDenied":
      return `User was denied access on the database \`${A.cause.db ?? "(not available)"}\``;
    case "TlsConnectionError":
      return `Error opening a TLS connection: ${A.cause.reason}`;
    case "ConnectionClosed":
      return "Server has closed the connection.";
    case "TransactionAlreadyClosed":
      return A.cause.cause;
    case "LengthMismatch":
      return `The provided value for the column is too long for the column's type. Column: ${A.cause.column ?? "(not available)"}`;
    case "UniqueConstraintViolation":
      return `Unique constraint failed on the ${Ti(A.cause.constraint)}`;
    case "ForeignKeyConstraintViolation":
    case "RestrictViolation":
      return `Foreign key constraint violated on the ${Ti(A.cause.constraint)}`;
    case "UnsupportedNativeDataType":
      return `Failed to deserialize column of type '${A.cause.type}'. If you're using $queryRaw and this column is explicitly marked as \`Unsupported\` in your Prisma schema, try casting this column to any supported Prisma type such as \`String\`.`;
    case "NullConstraintViolation":
      return `Null constraint violation on the ${Ti(A.cause.constraint)}`;
    case "ValueOutOfRange":
      return `Value out of range for the type: ${A.cause.cause}`;
    case "TableDoesNotExist":
      return `The table \`${A.cause.table ?? "(not available)"}\` does not exist in the current database.`;
    case "ColumnNotFound":
      return `The column \`${A.cause.column ?? "(not available)"}\` does not exist in the current database.`;
    case "InvalidIsolationLevel":
      return `Error in connector: Conversion error: ${A.cause.level}`;
    case "InconsistentColumnData":
      return `Inconsistent column data: ${A.cause.cause}`;
    case "MissingFullTextSearchIndex":
      return "Cannot find a fulltext index to use for the native search, try adding a @@fulltext([Fields...]) to your schema";
    case "TransactionWriteConflict":
      return "Transaction failed due to a write conflict or a deadlock. Please retry your transaction";
    case "GenericJs":
      return `Error in external connector (id ${A.cause.id})`;
    case "TooManyConnections":
      return `Too many database connections opened: ${A.cause.cause}`;
    case "InvalidInputValue":
      return `Invalid input value: ${A.cause.message}`;
    case "sqlite":
    case "postgres":
    case "mysql":
    case "mssql":
      return;
    default:
      kA(A.cause, `Unknown error: ${An(A.cause)}`);
  }
}
function Ti(A) {
  return A && "fields" in A ? `fields: (${A.fields.map((e) => `\`${e}\``).join(", ")})` : A && "index" in A ? `constraint: \`${A.index}\`` : A && "foreignKey" in A ? "foreign key" : "(not available)";
}
function Jm(A) {
  if (typeof A != "object" || A === null) return !1;
  let e = A;
  return "$type" in e && e.$type === "Param" || "prisma__type" in e && e.prisma__type === "param";
}
function $m(A) {
  var e;
  return "prisma__type" in A ? (e = A.prisma__value) == null ? void 0 : e.name : A.value.name;
}
function xm(A, e) {
  let t = {};
  for (let [n, r] of Object.entries(A)) if (t[n] = r, Jm(r)) {
    let i = $m(r);
    i && i in e && (t[n] = e[i]);
  }
  return t;
}
function jm(A, e, t = {}) {
  let n = A.map((i) => e.keys.reduce((a, o) => (a[o] = Ct(i[o]), a), {})), r = new Set(e.nestedSelection);
  return e.arguments.map((i) => {
    let a = xm(i, t), o = n.findIndex((s) => vo(s, a));
    if (o === -1) return e.expectNonEmpty ? new Oe("An operation failed because it depends on one or more records that were required but not found", "P2025") : null;
    {
      let s = Object.entries(A[o]).filter(([c]) => r.has(c));
      return Object.fromEntries(s);
    }
  });
}
var zm = _A, mA = class extends Oe {
  constructor(e, t) {
    super(e, "P2023", t);
    v(this, "name", "DataMapperError");
  }
}, Ms = /* @__PURE__ */ new WeakMap();
function Vm(A) {
  let e = Ms.get(A);
  return e || (e = Object.entries(A), Ms.set(A, e)), e;
}
function bs(A, e, t) {
  switch (e.type) {
    case "affectedRows":
      if (typeof A != "number") throw new mA(`Expected an affected rows count, got: ${typeof A} (${A})`);
      return { count: A };
    case "object":
      return Oo(A, e.fields, t, e.skipNulls);
    case "field":
      return Ea(A, "<result>", e.fieldType, t);
    default:
      kA(e, `Invalid data mapping type: '${e.type}'`);
  }
}
function Oo(A, e, t, n) {
  if (A === null) return null;
  if (Array.isArray(A)) {
    let r = A;
    return n && (r = r.filter((i) => i !== null)), r.map((i) => Ns(i, e, t));
  }
  if (typeof A == "object") return Ns(A, e, t);
  if (typeof A == "string") {
    let r;
    try {
      r = JSON.parse(A);
    } catch (i) {
      throw new mA("Expected an array or object, got a string that is not valid JSON", { cause: i });
    }
    return Oo(r, e, t, n);
  }
  throw new mA(`Expected an array or an object, got: ${typeof A}`);
}
function Ns(A, e, t) {
  if (typeof A != "object") throw new mA(`Expected an object, but got '${typeof A}'`);
  let n = {};
  for (let [r, i] of Vm(e)) switch (i.type) {
    case "affectedRows":
      throw new mA(`Unexpected 'AffectedRows' node in data mapping for field '${r}'`);
    case "object": {
      let { serializedName: a, fields: o, skipNulls: s } = i;
      if (a !== null && !Object.hasOwn(A, a)) throw new mA(`Missing data field (Object): '${r}'; node: ${JSON.stringify(i)}; data: ${JSON.stringify(A)}`);
      let c = a !== null ? A[a] : A;
      n[r] = Oo(c, o, t, s);
      break;
    }
    case "field":
      {
        let a = i.dbName;
        if (Object.hasOwn(A, a)) n[r] = Zm(A[a], a, i.fieldType, t);
        else throw new mA(`Missing data field (Value): '${a}'; node: ${JSON.stringify(i)}; data: ${JSON.stringify(A)}`);
      }
      break;
    default:
      kA(i, `DataMapper: Invalid data mapping node type: '${i.type}'`);
  }
  return n;
}
function Zm(A, e, t, n) {
  return A === null ? t.arity === "list" ? [] : null : t.arity === "list" ? A.map((r, i) => Ea(r, `${e}[${i}]`, t, n)) : Ea(A, e, t, n);
}
function Ea(A, e, t, n) {
  switch (t.type) {
    case "unsupported":
      return A;
    case "string": {
      if (typeof A != "string") throw new mA(`Expected a string in column '${e}', got ${typeof A}: ${A}`);
      return A;
    }
    case "int":
      switch (typeof A) {
        case "number":
          return Math.trunc(A);
        case "string": {
          let r = Math.trunc(Number(A));
          if (Number.isNaN(r) || !Number.isFinite(r)) throw new mA(`Expected an integer in column '${e}', got string: ${A}`);
          if (!Number.isSafeInteger(r)) throw new mA(`Integer value in column '${e}' is too large to represent as a JavaScript number without loss of precision, got: ${A}. Consider using BigInt type.`);
          return r;
        }
        default:
          throw new mA(`Expected an integer in column '${e}', got ${typeof A}: ${A}`);
      }
    case "bigint": {
      if (typeof A != "number" && typeof A != "string") throw new mA(`Expected a bigint in column '${e}', got ${typeof A}: ${A}`);
      return { $type: "BigInt", value: A };
    }
    case "float": {
      if (typeof A == "number") return A;
      if (typeof A == "string") {
        let r = Number(A);
        if (Number.isNaN(r) && !/^[-+]?nan$/.test(A.toLowerCase())) throw new mA(`Expected a float in column '${e}', got string: ${A}`);
        return r;
      }
      throw new mA(`Expected a float in column '${e}', got ${typeof A}: ${A}`);
    }
    case "boolean": {
      if (typeof A == "boolean") return A;
      if (typeof A == "number") return A === 1;
      if (typeof A == "string") {
        if (A === "true" || A === "TRUE" || A === "1") return !0;
        if (A === "false" || A === "FALSE" || A === "0") return !1;
        throw new mA(`Expected a boolean in column '${e}', got ${typeof A}: ${A}`);
      }
      if (Array.isArray(A) || Hn(A)) {
        for (let r of A) if (r !== 0) return !0;
        return !1;
      }
      throw new mA(`Expected a boolean in column '${e}', got ${typeof A}: ${A}`);
    }
    case "decimal":
      if (typeof A != "number" && typeof A != "string" && !zm.Decimal.isDecimal(A)) throw new mA(`Expected a decimal in column '${e}', got ${typeof A}: ${A}`);
      return { $type: "Decimal", value: A };
    case "datetime": {
      if (typeof A == "string") return { $type: "DateTime", value: Wm(A) };
      if (typeof A == "number" || Vr(A)) return { $type: "DateTime", value: A };
      throw new mA(`Expected a date in column '${e}', got ${typeof A}: ${A}`);
    }
    case "object":
      return { $type: "Json", value: An(A) };
    case "json":
      return { $type: "Json", value: `${A}` };
    case "bytes": {
      switch (t.encoding) {
        case "base64":
          if (typeof A != "string") throw new mA(`Expected a base64-encoded byte array in column '${e}', got ${typeof A}: ${A}`);
          return { $type: "Bytes", value: A };
        case "hex":
          if (typeof A != "string" || !A.startsWith("\\x")) throw new mA(`Expected a hex-encoded byte array in column '${e}', got ${typeof A}: ${A}`);
          return { $type: "Bytes", value: Buffer.from(A.slice(2), "hex").toString("base64") };
        case "array":
          if (Array.isArray(A)) return { $type: "Bytes", value: Buffer.from(A).toString("base64") };
          if (Hn(A)) return { $type: "Bytes", value: Buffer.from(A).toString("base64") };
          throw new mA(`Expected a byte array in column '${e}', got ${typeof A}: ${A}`);
        default:
          kA(t.encoding, `DataMapper: Unknown bytes encoding: ${t.encoding}`);
      }
      break;
    }
    case "enum": {
      let r = n[t.name];
      if (r === void 0) throw new mA(`Unknown enum '${t.name}'`);
      let i = r[`${A}`];
      if (i === void 0) throw new mA(`Value '${A}' not found in enum '${t.name}'`);
      return i;
    }
    default:
      kA(t, `DataMapper: Unknown result type: ${t.type}`);
  }
}
var Xm = /\d{2}:\d{2}:\d{2}(?:\.\d+)?(Z|[+-]\d{2}(:?\d{2})?)?$/;
function Wm(A) {
  let e = Xm.exec(A);
  if (e === null) return `${A}T00:00:00Z`;
  let t = A, [n, r, i] = e;
  if (r !== void 0 && r !== "Z" && i === void 0 ? t = `${A}:00` : r === void 0 && (t = `${A}Z`), n.length === A.length) return `1970-01-01T${t}`;
  let a = e.index - 1;
  return t[a] === " " && (t = `${t.slice(0, a)}T${t.slice(a + 1)}`), t;
}
function ge(A) {
  if (typeof A != "object") return A;
  var e, t, n = Object.prototype.toString.call(A);
  if (n === "[object Object]") {
    if (A.constructor !== Object && typeof A.constructor == "function") {
      t = new A.constructor();
      for (e in A) A.hasOwnProperty(e) && t[e] !== A[e] && (t[e] = ge(A[e]));
    } else {
      t = {};
      for (e in A) e === "__proto__" ? Object.defineProperty(t, e, { value: ge(A[e]), configurable: !0, enumerable: !0, writable: !0 }) : t[e] = ge(A[e]);
    }
    return t;
  }
  if (n === "[object Array]") {
    for (e = A.length, t = Array(e); e--; ) t[e] = ge(A[e]);
    return t;
  }
  return n === "[object Set]" ? (t = /* @__PURE__ */ new Set(), A.forEach(function(r) {
    t.add(ge(r));
  }), t) : n === "[object Map]" ? (t = /* @__PURE__ */ new Map(), A.forEach(function(r, i) {
    t.set(ge(i), ge(r));
  }), t) : n === "[object Date]" ? /* @__PURE__ */ new Date(+A) : n === "[object RegExp]" ? (t = new RegExp(A.source, A.flags), t.lastIndex = A.lastIndex, t) : n === "[object DataView]" ? new A.constructor(ge(A.buffer)) : n === "[object ArrayBuffer]" ? A.slice(0) : n.slice(-6) === "Array]" ? new A.constructor(A) : A;
}
function AI(A) {
  let e = Object.entries(A);
  return e.length === 0 ? "" : (e.sort(([t], [n]) => t.localeCompare(n)), `/*${e.map(([t, n]) => {
    let r = encodeURIComponent(t), i = encodeURIComponent(n).replace(/'/g, "\\'");
    return `${r}='${i}'`;
  }).join(",")}*/`);
}
function Bg(A, e) {
  let t = {};
  for (let n of A) {
    let r = n(ge(e));
    for (let [i, a] of Object.entries(r)) a !== void 0 && (t[i] = a);
  }
  return t;
}
function eI(A, e) {
  let t = Bg(A, e);
  return AI(t);
}
function tI(A, e) {
  return e ? `${A} ${e}` : A;
}
var ya;
(function(A) {
  A[A.INTERNAL = 0] = "INTERNAL", A[A.SERVER = 1] = "SERVER", A[A.CLIENT = 2] = "CLIENT", A[A.PRODUCER = 3] = "PRODUCER", A[A.CONSUMER = 4] = "CONSUMER";
})(ya || (ya = {}));
function nI(A) {
  switch (A) {
    case "postgresql":
    case "postgres":
    case "prisma+postgres":
      return "postgresql";
    case "sqlserver":
      return "mssql";
    case "mysql":
    case "sqlite":
    case "cockroachdb":
    case "mongodb":
      return A;
    default:
      kA(A, `Unknown provider: ${A}`);
  }
}
async function Dg({ query: A, tracingHelper: e, provider: t, onQuery: n, execute: r }) {
  let i = n === void 0 ? r : async () => {
    let a = /* @__PURE__ */ new Date(), o = performance.now(), s = await r(), c = performance.now();
    return n({ timestamp: a, duration: c - o, query: A.sql, params: A.args }), s;
  };
  return e.isEnabled() ? await e.runInChildSpan({ name: "db_query", kind: ya.CLIENT, attributes: { "db.query.text": A.sql, "db.system.name": nI(t) } }, i) : i();
}
function Zr(A, e) {
  var t = "000000000" + A;
  return t.substr(t.length - e);
}
var rI = Qe(Zf, 1);
function iI() {
  try {
    return rI.default.hostname();
  } catch {
    return process.env._CLUSTER_NETWORK_NAME_ || process.env.COMPUTERNAME || "hostname";
  }
}
var Qg = 2, aI = Zr(process.pid.toString(36), Qg), Eg = iI(), oI = Eg.length, sI = Zr(Eg.split("").reduce(function(A, e) {
  return +A + e.charCodeAt(0);
}, +oI + 36).toString(36), Qg);
function cI() {
  return aI + sI;
}
function uI(A) {
  return typeof A == "string" && /^c[a-z0-9]{20,32}$/.test(A);
}
function lI(A) {
  let e = Math.pow(36, 4), t = 0;
  function n() {
    return Zr((Math.random() * e << 0).toString(36), 4);
  }
  function r() {
    return t = t < e ? t : 0, t++, t - 1;
  }
  function i() {
    var a = "c", o = (/* @__PURE__ */ new Date()).getTime().toString(36), s = Zr(r().toString(36), 4), c = A(), u = n() + n();
    return a + o + s + c + u;
  }
  return i.fingerprint = A, i.isCuid = uI, i;
}
var gI = lI(cI), dI = gI, Cr = BigInt(4294967295), ks = BigInt(32);
function fI(A, e = !1) {
  return e ? { h: Number(A & Cr), l: Number(A >> ks & Cr) } : { h: Number(A >> ks & Cr) | 0, l: Number(A & Cr) | 0 };
}
function wI(A, e = !1) {
  let t = A.length, n = new Uint32Array(t), r = new Uint32Array(t);
  for (let i = 0; i < t; i++) {
    let { h: a, l: o } = fI(A[i], e);
    [n[i], r[i]] = [a, o];
  }
  return [n, r];
}
var hI = (A, e, t) => A << t | e >>> 32 - t, CI = (A, e, t) => e << t | A >>> 32 - t, pI = (A, e, t) => e << t - 32 | A >>> 64 - t, mI = (A, e, t) => A << t - 32 | e >>> 64 - t;
function II(A) {
  return A instanceof Uint8Array || ArrayBuffer.isView(A) && A.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in A && A.BYTES_PER_ELEMENT === 1;
}
function Ma(A, e = "") {
  if (typeof A != "number") {
    let t = e && `"${e}" `;
    throw new TypeError(`${t}expected number, got ${typeof A}`);
  }
  if (!Number.isSafeInteger(A) || A < 0) {
    let t = e && `"${e}" `;
    throw new RangeError(`${t}expected integer >= 0, got ${A}`);
  }
}
function ba(A, e, t = "") {
  let n = II(A), r = A == null ? void 0 : A.length;
  if (!n || e !== void 0) {
    let a = t && `"${t}" `, o = "", s = n ? `length=${r}` : `type=${typeof A}`, c = a + "expected Uint8Array" + o + ", got " + s;
    throw n ? new RangeError(c) : new TypeError(c);
  }
  return A;
}
function _s(A, e = !0) {
  if (A.destroyed) throw new Error("Hash instance has been destroyed");
  if (e && A.finished) throw new Error("Hash#digest() has already been called");
}
function BI(A, e) {
  ba(A, void 0, "digestInto() output");
  let t = e.outputLen;
  if (A.length < t) throw new RangeError('"digestInto() output" expected to be of length >=' + t);
}
function DI(A) {
  return new Uint32Array(A.buffer, A.byteOffset, Math.floor(A.byteLength / 4));
}
function yg(...A) {
  for (let e = 0; e < A.length; e++) A[e].fill(0);
}
var QI = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function EI(A) {
  return A << 24 & 4278190080 | A << 8 & 16711680 | A >>> 8 & 65280 | A >>> 24 & 255;
}
function yI(A) {
  for (let e = 0; e < A.length; e++) A[e] = EI(A[e]);
  return A;
}
var vs = QI ? (A) => A : yI;
function MI(A, e = {}) {
  let t = (r, i) => A(i).update(r).digest(), n = A(void 0);
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.canXOF = n.canXOF, t.create = (r) => A(r), Object.assign(t, e), Object.freeze(t);
}
var bI = (A) => ({ oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, A]) }), NI = BigInt(0), dn = BigInt(1), kI = BigInt(2), _I = BigInt(7), vI = BigInt(256), OI = BigInt(113), Mg = [], bg = [], Ng = [];
for (let A = 0, e = dn, t = 1, n = 0; A < 24; A++) {
  [t, n] = [n, (2 * t + 3 * n) % 5], Mg.push(2 * (5 * n + t)), bg.push((A + 1) * (A + 2) / 2 % 64);
  let r = NI;
  for (let i = 0; i < 7; i++) e = (e << dn ^ (e >> _I) * OI) % vI, e & kI && (r ^= dn << (dn << BigInt(i)) - dn);
  Ng.push(r);
}
var kg = wI(Ng, !0), LI = kg[0], SI = kg[1], Os = (A, e, t) => t > 32 ? pI(A, e, t) : hI(A, e, t), Ls = (A, e, t) => t > 32 ? mI(A, e, t) : CI(A, e, t);
function UI(A, e = 24) {
  if (Ma(e, "rounds"), e < 1 || e > 24) throw new Error('"rounds" expected integer 1..24');
  let t = new Uint32Array(5 * 2);
  for (let n = 24 - e; n < 24; n++) {
    for (let a = 0; a < 10; a++) t[a] = A[a] ^ A[a + 10] ^ A[a + 20] ^ A[a + 30] ^ A[a + 40];
    for (let a = 0; a < 10; a += 2) {
      let o = (a + 8) % 10, s = (a + 2) % 10, c = t[s], u = t[s + 1], l = Os(c, u, 1) ^ t[o], d = Ls(c, u, 1) ^ t[o + 1];
      for (let w = 0; w < 50; w += 10) A[a + w] ^= l, A[a + w + 1] ^= d;
    }
    let r = A[2], i = A[3];
    for (let a = 0; a < 24; a++) {
      let o = bg[a], s = Os(r, i, o), c = Ls(r, i, o), u = Mg[a];
      r = A[u], i = A[u + 1], A[u] = s, A[u + 1] = c;
    }
    for (let a = 0; a < 50; a += 10) {
      let o = A[a], s = A[a + 1], c = A[a + 2], u = A[a + 3];
      A[a] ^= ~A[a + 2] & A[a + 4], A[a + 1] ^= ~A[a + 3] & A[a + 5], A[a + 2] ^= ~A[a + 4] & A[a + 6], A[a + 3] ^= ~A[a + 5] & A[a + 7], A[a + 4] ^= ~A[a + 6] & A[a + 8], A[a + 5] ^= ~A[a + 7] & A[a + 9], A[a + 6] ^= ~A[a + 8] & o, A[a + 7] ^= ~A[a + 9] & s, A[a + 8] ^= ~o & c, A[a + 9] ^= ~s & u;
    }
    A[0] ^= LI[n], A[1] ^= SI[n];
  }
  yg(t);
}
var RI = class _g {
  constructor(e, t, n, r = !1, i = 24) {
    v(this, "state");
    v(this, "pos", 0);
    v(this, "posOut", 0);
    v(this, "finished", !1);
    v(this, "state32");
    v(this, "destroyed", !1);
    v(this, "blockLen");
    v(this, "suffix");
    v(this, "outputLen");
    v(this, "canXOF");
    v(this, "enableXOF", !1);
    v(this, "rounds");
    if (this.blockLen = e, this.suffix = t, this.outputLen = n, this.enableXOF = r, this.canXOF = r, this.rounds = i, Ma(n, "outputLen"), !(0 < e && e < 200)) throw new Error("only keccak-f1600 function is supported");
    this.state = new Uint8Array(200), this.state32 = DI(this.state);
  }
  clone() {
    return this._cloneInto();
  }
  keccak() {
    vs(this.state32), UI(this.state32, this.rounds), vs(this.state32), this.posOut = 0, this.pos = 0;
  }
  update(e) {
    _s(this), ba(e);
    let { blockLen: t, state: n } = this, r = e.length;
    for (let i = 0; i < r; ) {
      let a = Math.min(t - this.pos, r - i);
      for (let o = 0; o < a; o++) n[this.pos++] ^= e[i++];
      this.pos === t && this.keccak();
    }
    return this;
  }
  finish() {
    if (this.finished) return;
    this.finished = !0;
    let { state: e, suffix: t, pos: n, blockLen: r } = this;
    e[n] ^= t, t & 128 && n === r - 1 && this.keccak(), e[r - 1] ^= 128, this.keccak();
  }
  writeInto(e) {
    _s(this, !1), ba(e), this.finish();
    let t = this.state, { blockLen: n } = this;
    for (let r = 0, i = e.length; r < i; ) {
      this.posOut >= n && this.keccak();
      let a = Math.min(n - this.posOut, i - r);
      e.set(t.subarray(this.posOut, this.posOut + a), r), this.posOut += a, r += a;
    }
    return e;
  }
  xofInto(e) {
    if (!this.enableXOF) throw new Error("XOF is not possible for this instance");
    return this.writeInto(e);
  }
  xof(e) {
    return Ma(e), this.xofInto(new Uint8Array(e));
  }
  digestInto(e) {
    if (BI(e, this), this.finished) throw new Error("digest() was already called");
    this.writeInto(e.subarray(0, this.outputLen)), this.destroy();
  }
  digest() {
    let e = new Uint8Array(this.outputLen);
    return this.digestInto(e), e;
  }
  destroy() {
    this.destroyed = !0, yg(this.state);
  }
  _cloneInto(e) {
    let { blockLen: t, suffix: n, outputLen: r, rounds: i, enableXOF: a } = this;
    return e || (e = new _g(t, n, r, a, i)), e.blockLen = t, e.state32.set(this.state32), e.pos = this.pos, e.posOut = this.posOut, e.finished = this.finished, e.rounds = i, e.suffix = n, e.outputLen = r, e.enableXOF = a, e.canXOF = this.canXOF, e.destroyed = this.destroyed, e;
  }
}, TI = (A, e, t, n = {}) => MI(() => new RI(e, A, t), n), PI = TI(6, 72, 64, bI(10)), GI = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i, Pi = Math.ceil, ee = Math.floor, xA = "[BigNumber Error] ", Ss = xA + "Number primitive has more than 15 significant digits: ", ae = 1e14, V = 14, Gi = 9007199254740991, Fi = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12, 1e13], Le = 1e7, LA = 1e9;
function vg(A) {
  var e, t, n, r = Q.prototype = { constructor: Q, toString: null, valueOf: null }, i = new Q(1), a = 20, o = 4, s = -7, c = 21, u = -1e7, l = 1e7, d = !1, w = 1, B = 0, C = { prefix: "", groupSize: 3, secondaryGroupSize: 0, groupSeparator: ",", decimalSeparator: ".", fractionGroupSize: 0, fractionGroupSeparator: " ", suffix: "" }, _ = "0123456789abcdefghijklmnopqrstuvwxyz", O = !0;
  function Q(g, f) {
    var h, D, I, E, N, p, m, k, y = this;
    if (!(y instanceof Q)) return new Q(g, f);
    if (f == null) {
      if (g && g._isBigNumber === !0) {
        y.s = g.s, !g.c || g.e > l ? y.c = y.e = null : g.e < u ? y.c = [y.e = 0] : (y.e = g.e, y.c = g.c.slice());
        return;
      }
      if ((p = typeof g == "number") && g * 0 == 0) {
        if (y.s = 1 / g < 0 ? (g = -g, -1) : 1, g === ~~g) {
          for (E = 0, N = g; N >= 10; N /= 10, E++) ;
          E > l ? y.c = y.e = null : (y.e = E, y.c = [g]);
          return;
        }
        k = String(g);
      } else {
        if (!GI.test(k = String(g))) return n(y, k, p);
        y.s = k.charCodeAt(0) == 45 ? (k = k.slice(1), -1) : 1;
      }
      (E = k.indexOf(".")) > -1 && (k = k.replace(".", "")), (N = k.search(/e/i)) > 0 ? (E < 0 && (E = N), E += +k.slice(N + 1), k = k.substring(0, N)) : E < 0 && (E = k.length);
    } else {
      if (pA(f, 2, _.length, "Base"), f == 10 && O) return y = new Q(g), Z(y, a + y.e + 1, o);
      if (k = String(g), p = typeof g == "number") {
        if (g * 0 != 0) return n(y, k, p, f);
        if (y.s = 1 / g < 0 ? (k = k.slice(1), -1) : 1, Q.DEBUG && k.replace(/^0\.0*|\./, "").length > 15) throw Error(Ss + g);
      } else y.s = k.charCodeAt(0) === 45 ? (k = k.slice(1), -1) : 1;
      for (h = _.slice(0, f), E = N = 0, m = k.length; N < m; N++) if (h.indexOf(D = k.charAt(N)) < 0) {
        if (D == ".") {
          if (N > E) {
            E = m;
            continue;
          }
        } else if (!I && (k == k.toUpperCase() && (k = k.toLowerCase()) || k == k.toLowerCase() && (k = k.toUpperCase()))) {
          I = !0, N = -1, E = 0;
          continue;
        }
        return n(y, String(g), p, f);
      }
      p = !1, k = t(k, f, 10, y.s), (E = k.indexOf(".")) > -1 ? k = k.replace(".", "") : E = k.length;
    }
    for (N = 0; k.charCodeAt(N) === 48; N++) ;
    for (m = k.length; k.charCodeAt(--m) === 48; ) ;
    if (k = k.slice(N, ++m)) {
      if (m -= N, p && Q.DEBUG && m > 15 && (g > Gi || g !== ee(g))) throw Error(Ss + y.s * g);
      if ((E = E - N - 1) > l) y.c = y.e = null;
      else if (E < u) y.c = [y.e = 0];
      else {
        if (y.e = E, y.c = [], N = (E + 1) % V, E < 0 && (N += V), N < m) {
          for (N && y.c.push(+k.slice(0, N)), m -= V; N < m; ) y.c.push(+k.slice(N, N += V));
          N = V - (k = k.slice(N)).length;
        } else N -= m;
        for (; N--; k += "0") ;
        y.c.push(+k);
      }
    } else y.c = [y.e = 0];
  }
  Q.clone = vg, Q.ROUND_UP = 0, Q.ROUND_DOWN = 1, Q.ROUND_CEIL = 2, Q.ROUND_FLOOR = 3, Q.ROUND_HALF_UP = 4, Q.ROUND_HALF_DOWN = 5, Q.ROUND_HALF_EVEN = 6, Q.ROUND_HALF_CEIL = 7, Q.ROUND_HALF_FLOOR = 8, Q.EUCLID = 9, Q.config = Q.set = function(g) {
    var f, h;
    if (g != null) if (typeof g == "object") {
      if (g.hasOwnProperty(f = "DECIMAL_PLACES") && (h = g[f], pA(h, 0, LA, f), a = h), g.hasOwnProperty(f = "ROUNDING_MODE") && (h = g[f], pA(h, 0, 8, f), o = h), g.hasOwnProperty(f = "EXPONENTIAL_AT") && (h = g[f], h && h.pop ? (pA(h[0], -LA, 0, f), pA(h[1], 0, LA, f), s = h[0], c = h[1]) : (pA(h, -LA, LA, f), s = -(c = h < 0 ? -h : h))), g.hasOwnProperty(f = "RANGE")) if (h = g[f], h && h.pop) pA(h[0], -LA, -1, f), pA(h[1], 1, LA, f), u = h[0], l = h[1];
      else if (pA(h, -LA, LA, f), h) u = -(l = h < 0 ? -h : h);
      else throw Error(xA + f + " cannot be zero: " + h);
      if (g.hasOwnProperty(f = "CRYPTO")) if (h = g[f], h === !!h) if (h) if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) d = h;
      else throw d = !h, Error(xA + "crypto unavailable");
      else d = h;
      else throw Error(xA + f + " not true or false: " + h);
      if (g.hasOwnProperty(f = "MODULO_MODE") && (h = g[f], pA(h, 0, 9, f), w = h), g.hasOwnProperty(f = "POW_PRECISION") && (h = g[f], pA(h, 0, LA, f), B = h), g.hasOwnProperty(f = "FORMAT")) if (h = g[f], typeof h == "object") C = h;
      else throw Error(xA + f + " not an object: " + h);
      if (g.hasOwnProperty(f = "ALPHABET")) if (h = g[f], typeof h == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(h)) O = h.slice(0, 10) == "0123456789", _ = h;
      else throw Error(xA + f + " invalid: " + h);
    } else throw Error(xA + "Object expected: " + g);
    return { DECIMAL_PLACES: a, ROUNDING_MODE: o, EXPONENTIAL_AT: [s, c], RANGE: [u, l], CRYPTO: d, MODULO_MODE: w, POW_PRECISION: B, FORMAT: C, ALPHABET: _ };
  }, Q.isBigNumber = function(g) {
    if (!g || g._isBigNumber !== !0) return !1;
    if (!Q.DEBUG) return !0;
    var f, h, D = g.c, I = g.e, E = g.s;
    A: if ({}.toString.call(D) == "[object Array]") {
      if ((E === 1 || E === -1) && I >= -LA && I <= LA && I === ee(I)) {
        if (D[0] === 0) {
          if (I === 0 && D.length === 1) return !0;
          break A;
        }
        if (f = (I + 1) % V, f < 1 && (f += V), String(D[0]).length == f) {
          for (f = 0; f < D.length; f++) if (h = D[f], h < 0 || h >= ae || h !== ee(h)) break A;
          if (h !== 0) return !0;
        }
      }
    } else if (D === null && I === null && (E === null || E === 1 || E === -1)) return !0;
    throw Error(xA + "Invalid BigNumber: " + g);
  }, Q.maximum = Q.max = function() {
    return $(arguments, -1);
  }, Q.minimum = Q.min = function() {
    return $(arguments, 1);
  }, Q.random = function() {
    var g = 9007199254740992, f = Math.random() * g & 2097151 ? function() {
      return ee(Math.random() * g);
    } : function() {
      return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0);
    };
    return function(h) {
      var D, I, E, N, p, m = 0, k = [], y = new Q(i);
      if (h == null ? h = a : pA(h, 0, LA), N = Pi(h / V), d) if (crypto.getRandomValues) {
        for (D = crypto.getRandomValues(new Uint32Array(N *= 2)); m < N; ) p = D[m] * 131072 + (D[m + 1] >>> 11), p >= 9e15 ? (I = crypto.getRandomValues(new Uint32Array(2)), D[m] = I[0], D[m + 1] = I[1]) : (k.push(p % 1e14), m += 2);
        m = N / 2;
      } else if (crypto.randomBytes) {
        for (D = crypto.randomBytes(N *= 7); m < N; ) p = (D[m] & 31) * 281474976710656 + D[m + 1] * 1099511627776 + D[m + 2] * 4294967296 + D[m + 3] * 16777216 + (D[m + 4] << 16) + (D[m + 5] << 8) + D[m + 6], p >= 9e15 ? crypto.randomBytes(7).copy(D, m) : (k.push(p % 1e14), m += 7);
        m = N / 7;
      } else throw d = !1, Error(xA + "crypto unavailable");
      if (!d) for (; m < N; ) p = f(), p < 9e15 && (k[m++] = p % 1e14);
      for (N = k[--m], h %= V, N && h && (p = Fi[V - h], k[m] = ee(N / p) * p); k[m] === 0; k.pop(), m--) ;
      if (m < 0) k = [E = 0];
      else {
        for (E = -1; k[0] === 0; k.splice(0, 1), E -= V) ;
        for (m = 1, p = k[0]; p >= 10; p /= 10, m++) ;
        m < V && (E -= V - m);
      }
      return y.e = E, y.c = k, y;
    };
  }(), Q.sum = function() {
    for (var g = 1, f = arguments, h = new Q(f[0]); g < f.length; ) h = h.plus(f[g++]);
    return h;
  }, t = /* @__PURE__ */ function() {
    var g = "0123456789";
    function f(h, D, I, E) {
      for (var N, p = [0], m, k = 0, y = h.length; k < y; ) {
        for (m = p.length; m--; p[m] *= D) ;
        for (p[0] += E.indexOf(h.charAt(k++)), N = 0; N < p.length; N++) p[N] > I - 1 && (p[N + 1] == null && (p[N + 1] = 0), p[N + 1] += p[N] / I | 0, p[N] %= I);
      }
      return p.reverse();
    }
    return function(h, D, I, E, N) {
      var p, m, k, y, U, H, q, rA, DA = h.indexOf("."), vA = a, nA = o;
      for (DA >= 0 && (y = B, B = 0, h = h.replace(".", ""), rA = new Q(D), H = rA.pow(h.length - DA), B = y, rA.c = f(Ee(Ae(H.c), H.e, "0"), 10, I, g), rA.e = rA.c.length), q = f(h, D, I, N ? (p = _, g) : (p = g, _)), k = y = q.length; q[--y] == 0; q.pop()) ;
      if (!q[0]) return p.charAt(0);
      if (DA < 0 ? --k : (H.c = q, H.e = k, H.s = E, H = e(H, rA, vA, nA, I), q = H.c, U = H.r, k = H.e), m = k + vA + 1, DA = q[m], y = I / 2, U = U || m < 0 || q[m + 1] != null, U = nA < 4 ? (DA != null || U) && (nA == 0 || nA == (H.s < 0 ? 3 : 2)) : DA > y || DA == y && (nA == 4 || U || nA == 6 && q[m - 1] & 1 || nA == (H.s < 0 ? 8 : 7)), m < 1 || !q[0]) h = U ? Ee(p.charAt(1), -vA, p.charAt(0)) : p.charAt(0);
      else {
        if (q.length = m, U) for (--I; ++q[--m] > I; ) q[m] = 0, m || (++k, q = [1].concat(q));
        for (y = q.length; !q[--y]; ) ;
        for (DA = 0, h = ""; DA <= y; h += p.charAt(q[DA++])) ;
        h = Ee(h, k, p.charAt(0));
      }
      return h;
    };
  }(), e = /* @__PURE__ */ function() {
    function g(D, I, E) {
      var N, p, m, k, y = 0, U = D.length, H = I % Le, q = I / Le | 0;
      for (D = D.slice(); U--; ) m = D[U] % Le, k = D[U] / Le | 0, N = q * m + k * H, p = H * m + N % Le * Le + y, y = (p / E | 0) + (N / Le | 0) + q * k, D[U] = p % E;
      return y && (D = [y].concat(D)), D;
    }
    function f(D, I, E, N) {
      var p, m;
      if (E != N) m = E > N ? 1 : -1;
      else for (p = m = 0; p < E; p++) if (D[p] != I[p]) {
        m = D[p] > I[p] ? 1 : -1;
        break;
      }
      return m;
    }
    function h(D, I, E, N) {
      for (var p = 0; E--; ) D[E] -= p, p = D[E] < I[E] ? 1 : 0, D[E] = p * N + D[E] - I[E];
      for (; !D[0] && D.length > 1; D.splice(0, 1)) ;
    }
    return function(D, I, E, N, p) {
      var m, k, y, U, H, q, rA, DA, vA, nA, cA, GA, dr, Ni, ki, ue, gn, WA = D.s == I.s ? 1 : -1, HA = D.c, QA = I.c;
      if (!HA || !HA[0] || !QA || !QA[0]) return new Q(!D.s || !I.s || (HA ? QA && HA[0] == QA[0] : !QA) ? NaN : HA && HA[0] == 0 || !QA ? WA * 0 : WA / 0);
      for (DA = new Q(WA), vA = DA.c = [], k = D.e - I.e, WA = E + k + 1, p || (p = ae, k = te(D.e / V) - te(I.e / V), WA = WA / V | 0), y = 0; QA[y] == (HA[y] || 0); y++) ;
      if (QA[y] > (HA[y] || 0) && k--, WA < 0) vA.push(1), U = !0;
      else {
        for (Ni = HA.length, ue = QA.length, y = 0, WA += 2, H = ee(p / (QA[0] + 1)), H > 1 && (QA = g(QA, H, p), HA = g(HA, H, p), ue = QA.length, Ni = HA.length), dr = ue, nA = HA.slice(0, ue), cA = nA.length; cA < ue; nA[cA++] = 0) ;
        gn = QA.slice(), gn = [0].concat(gn), ki = QA[0], QA[1] >= p / 2 && ki++;
        do {
          if (H = 0, m = f(QA, nA, ue, cA), m < 0) {
            if (GA = nA[0], ue != cA && (GA = GA * p + (nA[1] || 0)), H = ee(GA / ki), H > 1) for (H >= p && (H = p - 1), q = g(QA, H, p), rA = q.length, cA = nA.length; f(q, nA, rA, cA) == 1; ) H--, h(q, ue < rA ? gn : QA, rA, p), rA = q.length, m = 1;
            else H == 0 && (m = H = 1), q = QA.slice(), rA = q.length;
            if (rA < cA && (q = [0].concat(q)), h(nA, q, cA, p), cA = nA.length, m == -1) for (; f(QA, nA, ue, cA) < 1; ) H++, h(nA, ue < cA ? gn : QA, cA, p), cA = nA.length;
          } else m === 0 && (H++, nA = [0]);
          vA[y++] = H, nA[0] ? nA[cA++] = HA[dr] || 0 : (nA = [HA[dr]], cA = 1);
        } while ((dr++ < Ni || nA[0] != null) && WA--);
        U = nA[0] != null, vA[0] || vA.splice(0, 1);
      }
      if (p == ae) {
        for (y = 1, WA = vA[0]; WA >= 10; WA /= 10, y++) ;
        Z(DA, E + (DA.e = y + k * V - 1) + 1, N, U);
      } else DA.e = k, DA.r = +U;
      return DA;
    };
  }();
  function R(g, f, h, D) {
    var I, E, N, p, m;
    if (h == null ? h = o : pA(h, 0, 8), !g.c) return g.toString();
    if (I = g.c[0], N = g.e, f == null) m = Ae(g.c), m = D == 1 || D == 2 && (N <= s || N >= c) ? mr(m, N) : Ee(m, N, "0");
    else if (g = Z(new Q(g), f, h), E = g.e, m = Ae(g.c), p = m.length, D == 1 || D == 2 && (f <= E || E <= s)) {
      for (; p < f; m += "0", p++) ;
      m = mr(m, E);
    } else if (f -= N + (D === 2 && E > N), m = Ee(m, E, "0"), E + 1 > p) {
      if (--f > 0) for (m += "."; f--; m += "0") ;
    } else if (f += E - p, f > 0) for (E + 1 == p && (m += "."); f--; m += "0") ;
    return g.s < 0 && I ? "-" + m : m;
  }
  function $(g, f) {
    for (var h, D, I = 1, E = new Q(g[0]); I < g.length; I++) D = new Q(g[I]), (!D.s || (h = We(E, D)) === f || h === 0 && E.s === f) && (E = D);
    return E;
  }
  function fA(g, f, h) {
    for (var D = 1, I = f.length; !f[--I]; f.pop()) ;
    for (I = f[0]; I >= 10; I /= 10, D++) ;
    return (h = D + h * V - 1) > l ? g.c = g.e = null : h < u ? g.c = [g.e = 0] : (g.e = h, g.c = f), g;
  }
  n = /* @__PURE__ */ function() {
    var g = /^(-?)0([xbo])(?=\w[\w.]*$)/i, f = /^([^.]+)\.$/, h = /^\.([^.]+)$/, D = /^-?(Infinity|NaN)$/, I = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
    return function(E, N, p, m) {
      var k, y = p ? N : N.replace(I, "");
      if (D.test(y)) E.s = isNaN(y) ? null : y < 0 ? -1 : 1;
      else {
        if (!p && (y = y.replace(g, function(U, H, q) {
          return k = (q = q.toLowerCase()) == "x" ? 16 : q == "b" ? 2 : 8, !m || m == k ? H : U;
        }), m && (k = m, y = y.replace(f, "$1").replace(h, "0.$1")), N != y)) return new Q(y, k);
        if (Q.DEBUG) throw Error(xA + "Not a" + (m ? " base " + m : "") + " number: " + N);
        E.s = null;
      }
      E.c = E.e = null;
    };
  }();
  function Z(g, f, h, D) {
    var I, E, N, p, m, k, y, U = g.c, H = Fi;
    if (U) {
      A: {
        for (I = 1, p = U[0]; p >= 10; p /= 10, I++) ;
        if (E = f - I, E < 0) E += V, N = f, m = U[k = 0], y = ee(m / H[I - N - 1] % 10);
        else if (k = Pi((E + 1) / V), k >= U.length) if (D) {
          for (; U.length <= k; U.push(0)) ;
          m = y = 0, I = 1, E %= V, N = E - V + 1;
        } else break A;
        else {
          for (m = p = U[k], I = 1; p >= 10; p /= 10, I++) ;
          E %= V, N = E - V + I, y = N < 0 ? 0 : ee(m / H[I - N - 1] % 10);
        }
        if (D = D || f < 0 || U[k + 1] != null || (N < 0 ? m : m % H[I - N - 1]), D = h < 4 ? (y || D) && (h == 0 || h == (g.s < 0 ? 3 : 2)) : y > 5 || y == 5 && (h == 4 || D || h == 6 && (E > 0 ? N > 0 ? m / H[I - N] : 0 : U[k - 1]) % 10 & 1 || h == (g.s < 0 ? 8 : 7)), f < 1 || !U[0]) return U.length = 0, D ? (f -= g.e + 1, U[0] = H[(V - f % V) % V], g.e = -f || 0) : U[0] = g.e = 0, g;
        if (E == 0 ? (U.length = k, p = 1, k--) : (U.length = k + 1, p = H[V - E], U[k] = N > 0 ? ee(m / H[I - N] % H[N]) * p : 0), D) for (; ; ) if (k == 0) {
          for (E = 1, N = U[0]; N >= 10; N /= 10, E++) ;
          for (N = U[0] += p, p = 1; N >= 10; N /= 10, p++) ;
          E != p && (g.e++, U[0] == ae && (U[0] = 1));
          break;
        } else {
          if (U[k] += p, U[k] != ae) break;
          U[k--] = 0, p = 1;
        }
        for (E = U.length; U[--E] === 0; U.pop()) ;
      }
      g.e > l ? g.c = g.e = null : g.e < u && (g.c = [g.e = 0]);
    }
    return g;
  }
  function eA(g) {
    var f, h = g.e;
    return h === null ? g.toString() : (f = Ae(g.c), f = h <= s || h >= c ? mr(f, h) : Ee(f, h, "0"), g.s < 0 ? "-" + f : f);
  }
  return r.absoluteValue = r.abs = function() {
    var g = new Q(this);
    return g.s < 0 && (g.s = 1), g;
  }, r.comparedTo = function(g, f) {
    return We(this, new Q(g, f));
  }, r.decimalPlaces = r.dp = function(g, f) {
    var h, D, I, E = this;
    if (g != null) return pA(g, 0, LA), f == null ? f = o : pA(f, 0, 8), Z(new Q(E), g + E.e + 1, f);
    if (!(h = E.c)) return null;
    if (D = ((I = h.length - 1) - te(this.e / V)) * V, I = h[I]) for (; I % 10 == 0; I /= 10, D--) ;
    return D < 0 && (D = 0), D;
  }, r.dividedBy = r.div = function(g, f) {
    return e(this, new Q(g, f), a, o);
  }, r.dividedToIntegerBy = r.idiv = function(g, f) {
    return e(this, new Q(g, f), 0, 1);
  }, r.exponentiatedBy = r.pow = function(g, f) {
    var h, D, I, E, N, p, m, k, y, U = this;
    if (g = new Q(g), g.c && !g.isInteger()) throw Error(xA + "Exponent not an integer: " + eA(g));
    if (f != null && (f = new Q(f)), p = g.e > 14, !U.c || !U.c[0] || U.c[0] == 1 && !U.e && U.c.length == 1 || !g.c || !g.c[0]) return y = new Q(Math.pow(+eA(U), p ? g.s * (2 - pr(g)) : +eA(g))), f ? y.mod(f) : y;
    if (m = g.s < 0, f) {
      if (f.c ? !f.c[0] : !f.s) return new Q(NaN);
      D = !m && U.isInteger() && f.isInteger(), D && (U = U.mod(f));
    } else {
      if (g.e > 9 && (U.e > 0 || U.e < -1 || (U.e == 0 ? U.c[0] > 1 || p && U.c[1] >= 24e7 : U.c[0] < 8e13 || p && U.c[0] <= 9999975e7))) return E = U.s < 0 && pr(g) ? -0 : 0, U.e > -1 && (E = 1 / E), new Q(m ? 1 / E : E);
      B && (E = Pi(B / V + 2));
    }
    for (p ? (h = new Q(0.5), m && (g.s = 1), k = pr(g)) : (I = Math.abs(+eA(g)), k = I % 2), y = new Q(i); ; ) {
      if (k) {
        if (y = y.times(U), !y.c) break;
        E ? y.c.length > E && (y.c.length = E) : D && (y = y.mod(f));
      }
      if (I) {
        if (I = ee(I / 2), I === 0) break;
        k = I % 2;
      } else if (g = g.times(h), Z(g, g.e + 1, 1), g.e > 14) k = pr(g);
      else {
        if (I = +eA(g), I === 0) break;
        k = I % 2;
      }
      U = U.times(U), E ? U.c && U.c.length > E && (U.c.length = E) : D && (U = U.mod(f));
    }
    return D ? y : (m && (y = i.div(y)), f ? y.mod(f) : E ? Z(y, B, o, N) : y);
  }, r.integerValue = function(g) {
    var f = new Q(this);
    return g == null ? g = o : pA(g, 0, 8), Z(f, f.e + 1, g);
  }, r.isEqualTo = r.eq = function(g, f) {
    return We(this, new Q(g, f)) === 0;
  }, r.isFinite = function() {
    return !!this.c;
  }, r.isGreaterThan = r.gt = function(g, f) {
    return We(this, new Q(g, f)) > 0;
  }, r.isGreaterThanOrEqualTo = r.gte = function(g, f) {
    return (f = We(this, new Q(g, f))) === 1 || f === 0;
  }, r.isInteger = function() {
    return !!this.c && te(this.e / V) > this.c.length - 2;
  }, r.isLessThan = r.lt = function(g, f) {
    return We(this, new Q(g, f)) < 0;
  }, r.isLessThanOrEqualTo = r.lte = function(g, f) {
    return (f = We(this, new Q(g, f))) === -1 || f === 0;
  }, r.isNaN = function() {
    return !this.s;
  }, r.isNegative = function() {
    return this.s < 0;
  }, r.isPositive = function() {
    return this.s > 0;
  }, r.isZero = function() {
    return !!this.c && this.c[0] == 0;
  }, r.minus = function(g, f) {
    var h, D, I, E, N = this, p = N.s;
    if (g = new Q(g, f), f = g.s, !p || !f) return new Q(NaN);
    if (p != f) return g.s = -f, N.plus(g);
    var m = N.e / V, k = g.e / V, y = N.c, U = g.c;
    if (!m || !k) {
      if (!y || !U) return y ? (g.s = -f, g) : new Q(U ? N : NaN);
      if (!y[0] || !U[0]) return U[0] ? (g.s = -f, g) : new Q(y[0] ? N : o == 3 ? -0 : 0);
    }
    if (m = te(m), k = te(k), y = y.slice(), p = m - k) {
      for ((E = p < 0) ? (p = -p, I = y) : (k = m, I = U), I.reverse(), f = p; f--; I.push(0)) ;
      I.reverse();
    } else for (D = (E = (p = y.length) < (f = U.length)) ? p : f, p = f = 0; f < D; f++) if (y[f] != U[f]) {
      E = y[f] < U[f];
      break;
    }
    if (E && (I = y, y = U, U = I, g.s = -g.s), f = (D = U.length) - (h = y.length), f > 0) for (; f--; y[h++] = 0) ;
    for (f = ae - 1; D > p; ) {
      if (y[--D] < U[D]) {
        for (h = D; h && !y[--h]; y[h] = f) ;
        --y[h], y[D] += ae;
      }
      y[D] -= U[D];
    }
    for (; y[0] == 0; y.splice(0, 1), --k) ;
    return y[0] ? fA(g, y, k) : (g.s = o == 3 ? -1 : 1, g.c = [g.e = 0], g);
  }, r.modulo = r.mod = function(g, f) {
    var h, D, I = this;
    return g = new Q(g, f), !I.c || !g.s || g.c && !g.c[0] ? new Q(NaN) : !g.c || I.c && !I.c[0] ? new Q(I) : (w == 9 ? (D = g.s, g.s = 1, h = e(I, g, 0, 3), g.s = D, h.s *= D) : h = e(I, g, 0, w), g = I.minus(h.times(g)), !g.c[0] && w == 1 && (g.s = I.s), g);
  }, r.multipliedBy = r.times = function(g, f) {
    var h, D, I, E, N, p, m, k, y, U, H, q, rA, DA, vA, nA = this, cA = nA.c, GA = (g = new Q(g, f)).c;
    if (!cA || !GA || !cA[0] || !GA[0]) return !nA.s || !g.s || cA && !cA[0] && !GA || GA && !GA[0] && !cA ? g.c = g.e = g.s = null : (g.s *= nA.s, !cA || !GA ? g.c = g.e = null : (g.c = [0], g.e = 0)), g;
    for (D = te(nA.e / V) + te(g.e / V), g.s *= nA.s, m = cA.length, U = GA.length, m < U && (rA = cA, cA = GA, GA = rA, I = m, m = U, U = I), I = m + U, rA = []; I--; rA.push(0)) ;
    for (DA = ae, vA = Le, I = U; --I >= 0; ) {
      for (h = 0, H = GA[I] % vA, q = GA[I] / vA | 0, N = m, E = I + N; E > I; ) k = cA[--N] % vA, y = cA[N] / vA | 0, p = q * k + y * H, k = H * k + p % vA * vA + rA[E] + h, h = (k / DA | 0) + (p / vA | 0) + q * y, rA[E--] = k % DA;
      rA[E] = h;
    }
    return h ? ++D : rA.splice(0, 1), fA(g, rA, D);
  }, r.negated = function() {
    var g = new Q(this);
    return g.s = -g.s || null, g;
  }, r.plus = function(g, f) {
    var h, D = this, I = D.s;
    if (g = new Q(g, f), f = g.s, !I || !f) return new Q(NaN);
    if (I != f) return g.s = -f, D.minus(g);
    var E = D.e / V, N = g.e / V, p = D.c, m = g.c;
    if (!E || !N) {
      if (!p || !m) return new Q(I / 0);
      if (!p[0] || !m[0]) return m[0] ? g : new Q(p[0] ? D : I * 0);
    }
    if (E = te(E), N = te(N), p = p.slice(), I = E - N) {
      for (I > 0 ? (N = E, h = m) : (I = -I, h = p), h.reverse(); I--; h.push(0)) ;
      h.reverse();
    }
    for (I = p.length, f = m.length, I - f < 0 && (h = m, m = p, p = h, f = I), I = 0; f; ) I = (p[--f] = p[f] + m[f] + I) / ae | 0, p[f] = ae === p[f] ? 0 : p[f] % ae;
    return I && (p = [I].concat(p), ++N), fA(g, p, N);
  }, r.precision = r.sd = function(g, f) {
    var h, D, I, E = this;
    if (g != null && g !== !!g) return pA(g, 1, LA), f == null ? f = o : pA(f, 0, 8), Z(new Q(E), g, f);
    if (!(h = E.c)) return null;
    if (I = h.length - 1, D = I * V + 1, I = h[I]) {
      for (; I % 10 == 0; I /= 10, D--) ;
      for (I = h[0]; I >= 10; I /= 10, D++) ;
    }
    return g && E.e + 1 > D && (D = E.e + 1), D;
  }, r.shiftedBy = function(g) {
    return pA(g, -Gi, Gi), this.times("1e" + g);
  }, r.squareRoot = r.sqrt = function() {
    var g, f, h, D, I, E = this, N = E.c, p = E.s, m = E.e, k = a + 4, y = new Q("0.5");
    if (p !== 1 || !N || !N[0]) return new Q(!p || p < 0 && (!N || N[0]) ? NaN : N ? E : 1 / 0);
    if (p = Math.sqrt(+eA(E)), p == 0 || p == 1 / 0 ? (f = Ae(N), (f.length + m) % 2 == 0 && (f += "0"), p = Math.sqrt(+f), m = te((m + 1) / 2) - (m < 0 || m % 2), p == 1 / 0 ? f = "5e" + m : (f = p.toExponential(), f = f.slice(0, f.indexOf("e") + 1) + m), h = new Q(f)) : h = new Q(p + ""), h.c[0]) {
      for (m = h.e, p = m + k, p < 3 && (p = 0); ; ) if (I = h, h = y.times(I.plus(e(E, I, k, 1))), Ae(I.c).slice(0, p) === (f = Ae(h.c)).slice(0, p)) if (h.e < m && --p, f = f.slice(p - 3, p + 1), f == "9999" || !D && f == "4999") {
        if (!D && (Z(I, I.e + a + 2, 0), I.times(I).eq(E))) {
          h = I;
          break;
        }
        k += 4, p += 4, D = 1;
      } else {
        (!+f || !+f.slice(1) && f.charAt(0) == "5") && (Z(h, h.e + a + 2, 1), g = !h.times(h).eq(E));
        break;
      }
    }
    return Z(h, h.e + a + 1, o, g);
  }, r.toExponential = function(g, f) {
    return g != null && (pA(g, 0, LA), g++), R(this, g, f, 1);
  }, r.toFixed = function(g, f) {
    return g != null && (pA(g, 0, LA), g = g + this.e + 1), R(this, g, f);
  }, r.toFormat = function(g, f, h) {
    var D, I = this;
    if (h == null) g != null && f && typeof f == "object" ? (h = f, f = null) : g && typeof g == "object" ? (h = g, g = f = null) : h = C;
    else if (typeof h != "object") throw Error(xA + "Argument not an object: " + h);
    if (D = I.toFixed(g, f), I.c) {
      var E, N = D.split("."), p = +h.groupSize, m = +h.secondaryGroupSize, k = h.groupSeparator || "", y = N[0], U = N[1], H = I.s < 0, q = H ? y.slice(1) : y, rA = q.length;
      if (m && (E = p, p = m, m = E, rA -= E), p > 0 && rA > 0) {
        for (E = rA % p || p, y = q.substr(0, E); E < rA; E += p) y += k + q.substr(E, p);
        m > 0 && (y += k + q.slice(E)), H && (y = "-" + y);
      }
      D = U ? y + (h.decimalSeparator || "") + ((m = +h.fractionGroupSize) ? U.replace(new RegExp("\\d{" + m + "}\\B", "g"), "$&" + (h.fractionGroupSeparator || "")) : U) : y;
    }
    return (h.prefix || "") + D + (h.suffix || "");
  }, r.toFraction = function(g) {
    var f, h, D, I, E, N, p, m, k, y, U, H, q = this, rA = q.c;
    if (g != null && (p = new Q(g), !p.isInteger() && (p.c || p.s !== 1) || p.lt(i))) throw Error(xA + "Argument " + (p.isInteger() ? "out of range: " : "not an integer: ") + eA(p));
    if (!rA) return new Q(q);
    for (f = new Q(i), k = h = new Q(i), D = m = new Q(i), H = Ae(rA), E = f.e = H.length - q.e - 1, f.c[0] = Fi[(N = E % V) < 0 ? V + N : N], g = !g || p.comparedTo(f) > 0 ? E > 0 ? f : k : p, N = l, l = 1 / 0, p = new Q(H), m.c[0] = 0; y = e(p, f, 0, 1), I = h.plus(y.times(D)), I.comparedTo(g) != 1; ) h = D, D = I, k = m.plus(y.times(I = k)), m = I, f = p.minus(y.times(I = f)), p = I;
    return I = e(g.minus(h), D, 0, 1), m = m.plus(I.times(k)), h = h.plus(I.times(D)), m.s = k.s = q.s, E = E * 2, U = e(k, D, E, o).minus(q).abs().comparedTo(e(m, h, E, o).minus(q).abs()) < 1 ? [k, D] : [m, h], l = N, U;
  }, r.toNumber = function() {
    return +eA(this);
  }, r.toPrecision = function(g, f) {
    return g != null && pA(g, 1, LA), R(this, g, f, 2);
  }, r.toString = function(g) {
    var f, h = this, D = h.s, I = h.e;
    return I === null ? D ? (f = "Infinity", D < 0 && (f = "-" + f)) : f = "NaN" : (g == null ? f = I <= s || I >= c ? mr(Ae(h.c), I) : Ee(Ae(h.c), I, "0") : g === 10 && O ? (h = Z(new Q(h), a + I + 1, o), f = Ee(Ae(h.c), h.e, "0")) : (pA(g, 2, _.length, "Base"), f = t(Ee(Ae(h.c), I, "0"), 10, g, D, !0)), D < 0 && h.c[0] && (f = "-" + f)), f;
  }, r.valueOf = r.toJSON = function() {
    return eA(this);
  }, r._isBigNumber = !0, r[Symbol.toStringTag] = "BigNumber", r[Symbol.for("nodejs.util.inspect.custom")] = r.valueOf, A != null && Q.set(A), Q;
}
function te(A) {
  var e = A | 0;
  return A > 0 || A === e ? e : e - 1;
}
function Ae(A) {
  for (var e, t, n = 1, r = A.length, i = A[0] + ""; n < r; ) {
    for (e = A[n++] + "", t = V - e.length; t--; e = "0" + e) ;
    i += e;
  }
  for (r = i.length; i.charCodeAt(--r) === 48; ) ;
  return i.slice(0, r + 1 || 1);
}
function We(A, e) {
  var t, n, r = A.c, i = e.c, a = A.s, o = e.s, s = A.e, c = e.e;
  if (!a || !o) return null;
  if (t = r && !r[0], n = i && !i[0], t || n) return t ? n ? 0 : -o : a;
  if (a != o) return a;
  if (t = a < 0, n = s == c, !r || !i) return n ? 0 : !r ^ t ? 1 : -1;
  if (!n) return s > c ^ t ? 1 : -1;
  for (o = (s = r.length) < (c = i.length) ? s : c, a = 0; a < o; a++) if (r[a] != i[a]) return r[a] > i[a] ^ t ? 1 : -1;
  return s == c ? 0 : s > c ^ t ? 1 : -1;
}
function pA(A, e, t, n) {
  if (A < e || A > t || A !== ee(A)) throw Error(xA + (n || "Argument") + (typeof A == "number" ? A < e || A > t ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(A));
}
function pr(A) {
  var e = A.c.length - 1;
  return te(A.e / V) == e && A.c[e] % 2 != 0;
}
function mr(A, e) {
  return (A.length > 1 ? A.charAt(0) + "." + A.slice(1) : A) + (e < 0 ? "e" : "e+") + e;
}
function Ee(A, e, t) {
  var n, r;
  if (e < 0) {
    for (r = t + "."; ++e; r += t) ;
    A = r + A;
  } else if (n = A.length, ++e > n) {
    for (r = t, e -= n; --e; r += t) ;
    A += r;
  } else e < n && (A = A.slice(0, e) + "." + A.slice(e));
  return A;
}
var FI = vg(), YI = FI, HI = 24, Un = 32, KI = () => typeof globalThis < "u" && globalThis.crypto && typeof globalThis.crypto.getRandomValues == "function" ? () => {
  let A = new Uint32Array(1);
  return globalThis.crypto.getRandomValues(A), A[0] / 4294967296;
} : Math.random, Lo = KI(), Na = (A = 4, e = Lo) => {
  let t = "";
  for (; t.length < A; ) t = t + Math.floor(e() * 36).toString(36);
  return t;
};
function qI(A) {
  let e = new YI(0);
  for (let t of A.values()) e = e.multipliedBy(256).plus(t);
  return e;
}
var Og = (A = "") => {
  let e = new TextEncoder();
  return qI(PI(e.encode(A))).toString(36).slice(1);
}, Us = Array.from({ length: 26 }, (A, e) => String.fromCharCode(e + 97)), JI = (A) => Us[Math.floor(A() * Us.length)], $I = ({ globalObj: A = typeof Vt < "u" ? Vt : typeof window < "u" ? window : {}, random: e = Lo } = {}) => {
  let t = Object.keys(A).toString(), n = t.length ? t + Na(Un, e) : Na(Un, e);
  return Og(n).substring(0, Un);
}, xI = (A) => () => A++, jI = 476782367, zI = ({ random: A = Lo, counter: e = xI(Math.floor(A() * jI)), length: t = HI, fingerprint: n = $I({ random: A }) } = {}) => {
  if (t > Un) throw new Error(`Length must be between 2 and ${Un}. Received: ${t}`);
  return function() {
    let r = JI(A), i = Date.now().toString(36), a = e().toString(36), o = Na(t, A), s = `${i + o + a + n}`;
    return `${r + Og(s).substring(1, t)}`;
  };
}, VI = ZI(zI);
function ZI(A) {
  let e;
  return () => (e || (e = A()), e());
}
var Rs = Hu, XI = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", WI = 128, Te, kt;
function AB(A) {
  if (A < 0) throw new RangeError("Wrong ID size");
  try {
    !Te || Te.length < A ? (Te = Buffer.allocUnsafe(A * WI), Rs.webcrypto.getRandomValues(Te), kt = 0) : kt + A > Te.length && (Rs.webcrypto.getRandomValues(Te), kt = 0);
  } catch (e) {
    throw Te = void 0, e;
  }
  kt += A;
}
function Ts(A = 21) {
  AB(A |= 0);
  let e = "";
  for (let t = kt - A; t < kt; t++) e += XI[Te[t] & 63];
  return e;
}
var Ir = Qe(Hu, 1), Lg = "0123456789ABCDEFGHJKMNPQRSTVWXYZ", Rn = 32, eB = 16, Sg = 10, Ps = 281474976710655, at;
(function(A) {
  A.Base32IncorrectEncoding = "B32_ENC_INVALID", A.DecodeTimeInvalidCharacter = "DEC_TIME_CHAR", A.DecodeTimeValueMalformed = "DEC_TIME_MALFORMED", A.EncodeTimeNegative = "ENC_TIME_NEG", A.EncodeTimeSizeExceeded = "ENC_TIME_SIZE_EXCEED", A.EncodeTimeValueMalformed = "ENC_TIME_MALFORMED", A.PRNGDetectFailure = "PRNG_DETECT", A.ULIDInvalid = "ULID_INVALID", A.Unexpected = "UNEXPECTED", A.UUIDInvalid = "UUID_INVALID";
})(at || (at = {}));
var mn = class extends Error {
  constructor(A, e) {
    super(`${e} (${A})`), this.name = "ULIDError", this.code = A;
  }
};
function tB(A) {
  let e = Math.floor(A() * Rn);
  return e === Rn && (e = Rn - 1), Lg.charAt(e);
}
function nB(A) {
  var n;
  let e = rB(), t = e && (e.crypto || e.msCrypto) || (typeof Ir.default < "u" ? Ir.default : null);
  if (typeof (t == null ? void 0 : t.getRandomValues) == "function") return () => {
    let r = new Uint8Array(1);
    return t.getRandomValues(r), r[0] / 255;
  };
  if (typeof (t == null ? void 0 : t.randomBytes) == "function") return () => t.randomBytes(1).readUInt8() / 255;
  if ((n = Ir.default) != null && n.randomBytes) return () => Ir.default.randomBytes(1).readUInt8() / 255;
  throw new mn(at.PRNGDetectFailure, "Failed to find a reliable PRNG");
}
function rB() {
  return oB() ? self : typeof window < "u" ? window : typeof Vt < "u" ? Vt : typeof globalThis < "u" ? globalThis : null;
}
function iB(A, e) {
  let t = "";
  for (; A > 0; A--) t = tB(e) + t;
  return t;
}
function aB(A, e = Sg) {
  if (isNaN(A)) throw new mn(at.EncodeTimeValueMalformed, `Time must be a number: ${A}`);
  if (A > Ps) throw new mn(at.EncodeTimeSizeExceeded, `Cannot encode a time larger than ${Ps}: ${A}`);
  if (A < 0) throw new mn(at.EncodeTimeNegative, `Time must be positive: ${A}`);
  if (Number.isInteger(A) === !1) throw new mn(at.EncodeTimeValueMalformed, `Time must be an integer: ${A}`);
  let t, n = "";
  for (let r = e; r > 0; r--) t = A % Rn, n = Lg.charAt(t) + n, A = (A - t) / Rn;
  return n;
}
function oB() {
  return typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope;
}
function sB(A, e) {
  let t = nB(), n = Date.now();
  return aB(n, Sg) + iB(eB, t);
}
var SA = [];
for (let A = 0; A < 256; ++A) SA.push((A + 256).toString(16).slice(1));
function Ug(A, e = 0) {
  return (SA[A[e + 0]] + SA[A[e + 1]] + SA[A[e + 2]] + SA[A[e + 3]] + "-" + SA[A[e + 4]] + SA[A[e + 5]] + "-" + SA[A[e + 6]] + SA[A[e + 7]] + "-" + SA[A[e + 8]] + SA[A[e + 9]] + "-" + SA[A[e + 10]] + SA[A[e + 11]] + SA[A[e + 12]] + SA[A[e + 13]] + SA[A[e + 14]] + SA[A[e + 15]]).toLowerCase();
}
var cB = new Uint8Array(16);
function ka() {
  return crypto.getRandomValues(cB);
}
function uB(A, e, t) {
  return !e && !A && crypto.randomUUID ? crypto.randomUUID() : lB(A, e, t);
}
function lB(A, e, t) {
  var r;
  A = A || {};
  let n = A.random ?? ((r = A.rng) == null ? void 0 : r.call(A)) ?? ka();
  if (n.length < 16) throw new Error("Random bytes length must be >= 16");
  if (n[6] = n[6] & 15 | 64, n[8] = n[8] & 63 | 128, e) {
    if (t = t || 0, t < 0 || t + 16 > e.length) throw new RangeError(`UUID byte range ${t}:${t + 15} is out of buffer bounds`);
    for (let i = 0; i < 16; ++i) e[t + i] = n[i];
    return e;
  }
  return Ug(n);
}
var gB = uB, Yi = {};
function dB(A, e, t) {
  var r;
  let n;
  if (A) n = Gs(A.random ?? ((r = A.rng) == null ? void 0 : r.call(A)) ?? ka(), A.msecs, A.seq, e, t);
  else {
    let i = Date.now(), a = ka();
    fB(Yi, i, a), n = Gs(a, Yi.msecs, Yi.seq, e, t);
  }
  return e ?? Ug(n);
}
function fB(A, e, t) {
  return A.msecs ?? (A.msecs = -1 / 0), A.seq ?? (A.seq = 0), e > A.msecs ? (A.seq = t[6] << 23 | t[7] << 16 | t[8] << 8 | t[9], A.msecs = e) : (A.seq = A.seq + 1 | 0, A.seq === 0 && A.msecs++), A;
}
function Gs(A, e, t, n, r = 0) {
  if (A.length < 16) throw new Error("Random bytes length must be >= 16");
  if (!n) n = new Uint8Array(16), r = 0;
  else if (r < 0 || r + 16 > n.length) throw new RangeError(`UUID byte range ${r}:${r + 15} is out of buffer bounds`);
  return e ?? (e = Date.now()), t ?? (t = A[6] * 127 << 24 | A[7] << 16 | A[8] << 8 | A[9]), n[r++] = e / 1099511627776 & 255, n[r++] = e / 4294967296 & 255, n[r++] = e / 16777216 & 255, n[r++] = e / 65536 & 255, n[r++] = e / 256 & 255, n[r++] = e & 255, n[r++] = 112 | t >>> 28 & 15, n[r++] = t >>> 20 & 255, n[r++] = 128 | t >>> 14 & 63, n[r++] = t >>> 6 & 255, n[r++] = t << 2 & 255 | A[10] & 3, n[r++] = A[11], n[r++] = A[12], n[r++] = A[13], n[r++] = A[14], n[r++] = A[15], n;
}
var wB = dB, Jn, bu, hB = (bu = class {
  constructor() {
    P(this, Jn, {});
    this.register("uuid", new pB()), this.register("cuid", new mB()), this.register("ulid", new IB()), this.register("nanoid", new BB()), this.register("product", new DB());
  }
  snapshot() {
    return Object.create(M(this, Jn), { now: { value: new CB() } });
  }
  register(A, e) {
    M(this, Jn)[A] = e;
  }
}, Jn = new WeakMap(), bu), St, Nu, CB = (Nu = class {
  constructor() {
    P(this, St);
  }
  generate() {
    return M(this, St) === void 0 && K(this, St, /* @__PURE__ */ new Date()), M(this, St).toISOString();
  }
}, St = new WeakMap(), Nu), pB = class {
  generate(A) {
    if (A === 4) return gB();
    if (A === 7) return wB();
    throw new Error("Invalid UUID generator arguments");
  }
}, mB = class {
  generate(A) {
    if (A === 1) return dI();
    if (A === 2) return VI();
    throw new Error("Invalid CUID generator arguments");
  }
}, IB = class {
  generate() {
    return sB();
  }
}, BB = class {
  generate(A) {
    if (typeof A == "number") return Ts(A);
    if (A === void 0) return Ts();
    throw new Error("Invalid Nanoid generator arguments");
  }
}, DB = class {
  generate(A, e) {
    if (A === void 0 || e === void 0) throw new Error("Invalid Product generator arguments");
    return Array.isArray(A) && Array.isArray(e) ? A.flatMap((t) => e.map((n) => [t, n])) : Array.isArray(A) ? A.map((t) => [t, e]) : Array.isArray(e) ? e.map((t) => [A, t]) : [[A, e]];
  }
};
function Xr(A, e) {
  return A == null ? A : typeof A == "string" ? Xr(JSON.parse(A), e) : Array.isArray(A) ? EB(A, e) : QB(A, e);
}
function QB(A, e) {
  if (e.pagination) {
    let { skip: t, take: n, cursor: r } = e.pagination;
    if (t !== null && t > 0 || n === 0 || r !== null && !vo(A, r)) return null;
  }
  return Rg(A, e.nested);
}
function Rg(A, e) {
  for (let [t, n] of Object.entries(e)) A[t] = Xr(A[t], n);
  return A;
}
function EB(A, e) {
  if (e.distinct !== null) {
    let t = e.linkingFields !== null ? [...e.distinct, ...e.linkingFields] : e.distinct;
    A = yB(A, t);
  }
  return e.pagination && (A = MB(A, e.pagination, e.linkingFields)), e.reverse && A.reverse(), Object.keys(e.nested).length === 0 ? A : A.map((t) => Rg(t, e.nested));
}
function yB(A, e) {
  let t = /* @__PURE__ */ new Set(), n = [];
  for (let r of A) {
    let i = en(r, e);
    t.has(i) || (t.add(i), n.push(r));
  }
  return n;
}
function MB(A, e, t) {
  if (t === null) return Fs(A, e);
  let n = /* @__PURE__ */ new Map();
  for (let i of A) {
    let a = en(i, t);
    n.has(a) || n.set(a, []), n.get(a).push(i);
  }
  let r = Array.from(n.entries());
  return r.sort(([i], [a]) => i < a ? -1 : i > a ? 1 : 0), r.flatMap(([, i]) => Fs(i, e));
}
function Fs(A, { cursor: e, skip: t, take: n }) {
  let r = e !== null ? A.findIndex((o) => vo(o, e)) : 0;
  if (r === -1) return [];
  let i = r + (t ?? 0), a = n !== null ? i + n : A.length;
  return A.slice(i, a);
}
function en(A, e, t) {
  let n = e.map((r, i) => t != null && t[i] ? A[r] !== null ? t[i](A[r]) : null : A[r]);
  return JSON.stringify(n);
}
function Tg(A) {
  return typeof A == "object" && A !== null && A.prisma__type === "param";
}
function Pg(A) {
  return typeof A == "object" && A !== null && A.prisma__type === "generatorCall";
}
function Ys(A, e, t, n) {
  let r = A.args.map((i) => re(i, e, t));
  switch (A.type) {
    case "rawSql":
      return [kB(A.sql, r, A.argTypes)];
    case "templateSql":
      return (A.chunkable ? vB(A.fragments, r, n) : [r]).map((i) => {
        let a = bB(A.fragments, A.placeholderFormat, i, A.argTypes);
        if (n !== void 0 && a.args.length > n) throw new Oe("The query parameter limit supported by your database is exceeded.", "P2029");
        return a;
      });
    default:
      kA(A.type, "Invalid query type");
  }
}
function re(A, e, t) {
  for (; _B(A); ) if (Tg(A)) {
    let n = e[A.prisma__value.name];
    if (n === void 0) throw new Error(`Missing value for query variable ${A.prisma__value.name}`);
    A.prisma__value.type === "DateTime" && typeof n == "string" ? A = new Date(n) : A = n;
  } else if (Pg(A)) {
    let { name: n, args: r } = A.prisma__value, i = t[n];
    if (!i) throw new Error(`Encountered an unknown generator '${n}'`);
    A = i.generate(...r.map((a) => re(a, e, t)));
  } else kA(A, `Unexpected unevaluated value type: ${A}`);
  return Array.isArray(A) && (A = A.map((n) => re(n, e, t))), A;
}
function bB(A, e, t, n) {
  let r = "", i = { placeholderNumber: 1 }, a = [], o = [];
  for (let s of _a(A, t, n)) {
    if (r += NB(s, e, i), s.type === "stringChunk") continue;
    let c = Array.from(Gg(s)), u = c.length;
    if (Cg(a, c), s.argType.arity === "tuple") {
      if (u % s.argType.elements.length !== 0) throw new Error(`Malformed query template. Expected the number of parameters to match the tuple arity, but got ${u} parameters for a tuple of arity ${s.argType.elements.length}.`);
      for (let l = 0; l < u / s.argType.elements.length; l++) o.push(...s.argType.elements);
    } else for (let l = 0; l < u; l++) o.push(s.argType);
  }
  return { sql: r, args: a, argTypes: o };
}
function NB(A, e, t) {
  let n = A.type;
  switch (n) {
    case "parameter":
      return Hi(e, t.placeholderNumber++);
    case "stringChunk":
      return A.chunk;
    case "parameterTuple":
      return `(${A.value.length == 0 ? "NULL" : A.value.map(() => {
        let r = Hi(e, t.placeholderNumber++);
        return `${A.itemPrefix}${r}${A.itemSuffix}`;
      }).join(A.itemSeparator)})`;
    case "parameterTupleList":
      return A.value.map((r) => {
        let i = r.map(() => Hi(e, t.placeholderNumber++)).join(A.itemSeparator);
        return `${A.itemPrefix}${i}${A.itemSuffix}`;
      }).join(A.groupSeparator);
    default:
      kA(n, "Invalid fragment type");
  }
}
function Hi(A, e) {
  return A.hasNumbering ? `${A.prefix}${e}` : A.prefix;
}
function kB(A, e, t) {
  return { sql: A, args: e, argTypes: t };
}
function _B(A) {
  return Tg(A) || Pg(A);
}
function* _a(A, e, t) {
  let n = 0;
  for (let r of A) switch (r.type) {
    case "parameter": {
      if (n >= e.length) throw new Error(`Malformed query template. Fragments attempt to read over ${e.length} parameters.`);
      yield { ...r, value: e[n], argType: t == null ? void 0 : t[n] }, n++;
      break;
    }
    case "stringChunk": {
      yield r;
      break;
    }
    case "parameterTuple": {
      if (n >= e.length) throw new Error(`Malformed query template. Fragments attempt to read over ${e.length} parameters.`);
      let i = e[n];
      yield { ...r, value: Array.isArray(i) ? i : [i], argType: t == null ? void 0 : t[n] }, n++;
      break;
    }
    case "parameterTupleList": {
      if (n >= e.length) throw new Error(`Malformed query template. Fragments attempt to read over ${e.length} parameters.`);
      let i = e[n];
      if (!Array.isArray(i)) throw new Error("Malformed query template. Tuple list expected.");
      if (i.length === 0) throw new Error("Malformed query template. Tuple list cannot be empty.");
      for (let a of i) if (!Array.isArray(a)) throw new Error("Malformed query template. Tuple expected.");
      yield { ...r, value: i, argType: t == null ? void 0 : t[n] }, n++;
      break;
    }
  }
}
function* Gg(A) {
  switch (A.type) {
    case "parameter":
      yield A.value;
      break;
    case "stringChunk":
      break;
    case "parameterTuple":
      yield* A.value;
      break;
    case "parameterTupleList":
      for (let e of A.value) yield* e;
      break;
  }
}
function vB(A, e, t) {
  let n = 0, r = 0;
  for (let a of _a(A, e, void 0)) {
    let o = 0;
    for (let s of Gg(a)) o++;
    r = Math.max(r, o), n += o;
  }
  let i = [[]];
  for (let a of _a(A, e, void 0)) switch (a.type) {
    case "parameter": {
      for (let o of i) o.push(a.value);
      break;
    }
    case "stringChunk":
      break;
    case "parameterTuple": {
      let o = a.value.length, s = [];
      if (t && i.length === 1 && o === r && n > t && n - o < t) {
        let c = t - (n - o);
        s = OB(a.value, c);
      } else s = [a.value];
      i = i.flatMap((c) => s.map((u) => [...c, u]));
      break;
    }
    case "parameterTupleList": {
      let o = a.value.reduce((l, d) => l + d.length, 0), s = [], c = [], u = 0;
      for (let l of a.value) t && i.length === 1 && o === r && c.length > 0 && n - o + u + l.length > t && (s.push(c), c = [], u = 0), c.push(l), u += l.length;
      c.length > 0 && s.push(c), i = i.flatMap((l) => s.map((d) => [...l, d]));
      break;
    }
  }
  return i;
}
function OB(A, e) {
  let t = [];
  for (let n = 0; n < A.length; n += e) t.push(A.slice(n, n + e));
  return t;
}
function LB(A) {
  return A.rows.map((e) => e.reduce((t, n, r) => (t[A.columnNames[r]] = n, t), {}));
}
function SB(A) {
  return { columns: A.columnNames, types: A.columnTypes.map((e) => UB(e)), rows: A.rows.map((e) => e.map((t, n) => In(t, A.columnTypes[n]))) };
}
function In(A, e) {
  if (A === null) return null;
  switch (e) {
    case z.Int32:
      switch (typeof A) {
        case "number":
          return Math.trunc(A);
        case "string":
          return Math.trunc(Number(A));
        default:
          throw new Error(`Cannot serialize value of type ${typeof A} as Int32`);
      }
    case z.Int32Array:
      if (!Array.isArray(A)) throw new Error(`Cannot serialize value of type ${typeof A} as Int32Array`);
      return A.map((t) => In(t, z.Int32));
    case z.Int64:
      switch (typeof A) {
        case "number":
          return BigInt(Math.trunc(A));
        case "string":
          return A;
        default:
          throw new Error(`Cannot serialize value of type ${typeof A} as Int64`);
      }
    case z.Int64Array:
      if (!Array.isArray(A)) throw new Error(`Cannot serialize value of type ${typeof A} as Int64Array`);
      return A.map((t) => In(t, z.Int64));
    case z.Json:
      switch (typeof A) {
        case "string":
          return JSON.parse(A);
        default:
          throw new Error(`Cannot serialize value of type ${typeof A} as Json`);
      }
    case z.JsonArray:
      if (!Array.isArray(A)) throw new Error(`Cannot serialize value of type ${typeof A} as JsonArray`);
      return A.map((t) => In(t, z.Json));
    case z.Boolean:
      switch (typeof A) {
        case "boolean":
          return A;
        case "string":
          return A === "true" || A === "1";
        case "number":
          return A === 1;
        default:
          throw new Error(`Cannot serialize value of type ${typeof A} as Boolean`);
      }
    case z.BooleanArray:
      if (!Array.isArray(A)) throw new Error(`Cannot serialize value of type ${typeof A} as BooleanArray`);
      return A.map((t) => In(t, z.Boolean));
    default:
      return A;
  }
}
function UB(A) {
  switch (A) {
    case z.Int32:
      return "int";
    case z.Int64:
      return "bigint";
    case z.Float:
      return "float";
    case z.Double:
      return "double";
    case z.Text:
      return "string";
    case z.Enum:
      return "enum";
    case z.Bytes:
      return "bytes";
    case z.Boolean:
      return "bool";
    case z.Character:
      return "char";
    case z.Numeric:
      return "decimal";
    case z.Json:
      return "json";
    case z.Uuid:
      return "uuid";
    case z.DateTime:
      return "datetime";
    case z.Date:
      return "date";
    case z.Time:
      return "time";
    case z.Int32Array:
      return "int-array";
    case z.Int64Array:
      return "bigint-array";
    case z.FloatArray:
      return "float-array";
    case z.DoubleArray:
      return "double-array";
    case z.TextArray:
      return "string-array";
    case z.EnumArray:
      return "string-array";
    case z.BytesArray:
      return "bytes-array";
    case z.BooleanArray:
      return "bool-array";
    case z.CharacterArray:
      return "char-array";
    case z.NumericArray:
      return "decimal-array";
    case z.JsonArray:
      return "json-array";
    case z.UuidArray:
      return "uuid-array";
    case z.DateTimeArray:
      return "datetime-array";
    case z.DateArray:
      return "date-array";
    case z.TimeArray:
      return "time-array";
    case z.UnknownNumber:
      return "unknown";
    case z.Set:
      return "string";
    default:
      kA(A, `Unexpected column type: ${A}`);
  }
}
function Hs(A, e, t) {
  if (!e.every((n) => va(A, n))) {
    let n = RB(A, t), r = TB(t);
    throw new Oe(n, r, t.context);
  }
}
function va(A, e) {
  switch (e.type) {
    case "rowCountEq":
      return Array.isArray(A) ? A.length === e.args : A === null ? e.args === 0 : e.args === 1;
    case "rowCountNeq":
      return Array.isArray(A) ? A.length !== e.args : A === null ? e.args !== 0 : e.args !== 1;
    case "affectedRowCountEq":
      return A === e.args;
    case "never":
      return !1;
    default:
      kA(e, `Unknown rule type: ${e.type}`);
  }
}
function RB(A, e) {
  switch (e.errorIdentifier) {
    case "RELATION_VIOLATION":
      return `The change you are trying to make would violate the required relation '${e.context.relation}' between the \`${e.context.modelA}\` and \`${e.context.modelB}\` models.`;
    case "MISSING_RECORD":
      return `An operation failed because it depends on one or more records that were required but not found. No record was found for ${e.context.operation}.`;
    case "MISSING_RELATED_RECORD": {
      let t = e.context.neededFor ? ` (needed to ${e.context.neededFor})` : "";
      return `An operation failed because it depends on one or more records that were required but not found. No '${e.context.model}' record${t} was found for ${e.context.operation} on ${e.context.relationType} relation '${e.context.relation}'.`;
    }
    case "INCOMPLETE_CONNECT_INPUT":
      return `An operation failed because it depends on one or more records that were required but not found. Expected ${e.context.expectedRows} records to be connected, found only ${Array.isArray(A) ? A.length : A}.`;
    case "INCOMPLETE_CONNECT_OUTPUT":
      return `The required connected records were not found. Expected ${e.context.expectedRows} records to be connected after connect operation on ${e.context.relationType} relation '${e.context.relation}', found ${Array.isArray(A) ? A.length : A}.`;
    case "RECORDS_NOT_CONNECTED":
      return `The records for relation \`${e.context.relation}\` between the \`${e.context.parent}\` and \`${e.context.child}\` models are not connected.`;
    default:
      kA(e, `Unknown error identifier: ${e}`);
  }
}
function TB(A) {
  switch (A.errorIdentifier) {
    case "RELATION_VIOLATION":
      return "P2014";
    case "RECORDS_NOT_CONNECTED":
      return "P2017";
    case "INCOMPLETE_CONNECT_OUTPUT":
      return "P2018";
    case "MISSING_RECORD":
    case "MISSING_RELATED_RECORD":
    case "INCOMPLETE_CONNECT_INPUT":
      return "P2025";
    default:
      kA(A, `Unknown error identifier: ${A}`);
  }
}
var PB = me("prisma:client:queryInterpreter"), $n, ii, xn, jn, zn, be, Ut, W, wA, Oa, La, Sa, Fg, Ua, Rt, GB = (Rt = class {
  constructor({ onQuery: e, tracingHelper: t, serializer: n, rawSerializer: r, provider: i, connectionInfo: a }) {
    P(this, W);
    P(this, $n);
    P(this, ii, new hB());
    P(this, xn);
    P(this, jn);
    P(this, zn);
    P(this, be);
    P(this, Ut);
    K(this, $n, e), K(this, xn, t), K(this, jn, n), K(this, zn, r ?? n), K(this, be, i), K(this, Ut, a);
  }
  static forSql(e) {
    return new Rt({ onQuery: e.onQuery, tracingHelper: e.tracingHelper, serializer: LB, rawSerializer: SB, provider: e.provider, connectionInfo: e.connectionInfo });
  }
  async run(e, t) {
    var o;
    let n = M(this, ii).snapshot(), r = { ...t, generators: n }, i = (o = YB(e, (s) => this.interpretNode(s, r))) == null ? void 0 : o.catch((s) => Dt(s));
    if (i) try {
      return b(this, W, wA).call(this, await i, r.scope, n).value;
    } catch (s) {
      Dt(s);
    }
    let { value: a } = await this.interpretNode(e, r).catch((s) => Dt(s));
    return a;
  }
  async interpretNode(e, t) {
    switch (e.type) {
      case "value":
        return { value: re(e.args, t.scope, t.generators), lastInsertId: e.lastInsertId };
      case "seq": {
        let n;
        for (let r of e.args) n = await this.interpretNode(r, t);
        return n ?? { value: void 0 };
      }
      case "let": {
        let n = Object.create(t.scope);
        for (let r of e.args.bindings) {
          let { value: i } = await this.interpretNode(r.expr, { ...t, scope: n });
          n[r.name] = i;
        }
        return this.interpretNode(e.args.expr, { ...t, scope: n });
      }
      case "concat": {
        let n = await Promise.all(e.args.map((r) => this.interpretNode(r, t).then((i) => i.value)));
        return { value: n.length > 0 ? n.reduce((r, i) => r.concat(It(i)), []) : [] };
      }
      case "sum": {
        let n = await Promise.all(e.args.map((r) => this.interpretNode(r, t).then((i) => i.value)));
        return { value: n.length > 0 ? n.reduce((r, i) => ne(r) + ne(i)) : 0 };
      }
      case "execute": {
        let n = Ys(e.args, t.scope, t.generators, b(this, W, Sa).call(this));
        return b(this, W, Oa).call(this, n.length, t, async (r) => {
          let i = 0;
          for (let a of n) {
            let o = $s(a, r.sqlCommenter);
            i += await b(this, W, Ua).call(this, o, r.queryable, () => r.queryable.executeRaw(Br(o)).catch((s) => e.args.type === "rawSql" ? ys(s) : Dt(s)));
          }
          return { value: i };
        });
      }
      case "query": {
        let n = Ys(e.args, t.scope, t.generators, b(this, W, Sa).call(this));
        return b(this, W, Oa).call(this, n.length, t, async (r) => {
          let i;
          for (let a of n) {
            let o = $s(a, r.sqlCommenter), s = await b(this, W, Ua).call(this, o, r.queryable, () => r.queryable.queryRaw(Br(o)).catch((c) => e.args.type === "rawSql" ? ys(c) : Dt(c)));
            i === void 0 ? i = s : (Cg(i.rows, s.rows), i.lastInsertId = s.lastInsertId);
          }
          return { value: e.args.type === "rawSql" ? M(this, zn).call(this, i) : M(this, jn).call(this, i), lastInsertId: i == null ? void 0 : i.lastInsertId };
        });
      }
      case "reverse": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args, t);
        return { value: Array.isArray(n) ? n.reverse() : n, lastInsertId: r };
      }
      case "unique": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args, t);
        if (!Array.isArray(n)) return { value: n, lastInsertId: r };
        if (n.length > 1) throw new Error(`Expected zero or one element, got ${n.length}`);
        return { value: n[0] ?? null, lastInsertId: r };
      }
      case "required": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args, t);
        if (Ki(n)) throw new Error("Required value is empty");
        return { value: n, lastInsertId: r };
      }
      case "mapField": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args.records, t);
        return { value: Ra(n, e.args.field), lastInsertId: r };
      }
      case "join": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args.parent, t);
        if (n === null) return { value: null, lastInsertId: r };
        let i = await Promise.all(e.args.children.map(async (a) => ({ joinExpr: a, childRecords: (await this.interpretNode(a.child, t)).value })));
        return { value: Ks(n, i, e.args.canAssumeStrictEquality), lastInsertId: r };
      }
      case "transaction":
        return b(this, W, La).call(this, t, (n) => this.interpretNode(e.args, n));
      case "dataMap": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t);
        return { value: bs(n, e.args.structure, e.args.enums), lastInsertId: r };
      }
      case "validate": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t);
        return Hs(n, e.args.rules, e.args), { value: n, lastInsertId: r };
      }
      case "if": {
        let { value: n } = await this.interpretNode(e.args.value, t);
        return va(n, e.args.rule) ? await this.interpretNode(e.args.then, t) : await this.interpretNode(e.args.else, t);
      }
      case "diff": {
        let { value: n } = await this.interpretNode(e.args.from, t), { value: r } = await this.interpretNode(e.args.to, t), i = (o) => o !== null ? en(ot(o), e.args.fields) : null, a = new Set(It(r).map(i));
        return { value: It(n).filter((o) => !a.has(i(o))) };
      }
      case "process": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t), i = Br(e.args.operations);
        return Ta(i, t.scope, t.generators), { value: Xr(n, i), lastInsertId: r };
      }
      case "initializeRecord": {
        let { lastInsertId: n } = await this.interpretNode(e.args.expr, t), r = {};
        for (let [i, a] of Object.entries(e.args.fields)) r[i] = qs(a, n, t.scope, t.generators);
        return { value: r, lastInsertId: n };
      }
      case "mapRecord": {
        let { value: n, lastInsertId: r } = await this.interpretNode(e.args.expr, t), i = n === null ? {} : ot(n);
        for (let [a, o] of Object.entries(e.args.fields)) i[a] = Js(o, i[a], t.scope, t.generators);
        return { value: i, lastInsertId: r };
      }
      default:
        return b(this, W, wA).call(this, e, t.scope, t.generators);
    }
  }
}, $n = new WeakMap(), ii = new WeakMap(), xn = new WeakMap(), jn = new WeakMap(), zn = new WeakMap(), be = new WeakMap(), Ut = new WeakMap(), W = new WeakSet(), wA = function(e, t, n) {
  switch (e.type) {
    case "value":
      return { value: re(e.args, t, n), lastInsertId: e.lastInsertId };
    case "seq": {
      let r;
      for (let i of e.args) r = b(this, W, wA).call(this, i, t, n);
      return r ?? { value: void 0 };
    }
    case "get":
      return { value: t[e.args.name] };
    case "let": {
      let r = Object.create(t);
      for (let i of e.args.bindings) {
        let { value: a } = b(this, W, wA).call(this, i.expr, r, n);
        r[i.name] = a;
      }
      return b(this, W, wA).call(this, e.args.expr, r, n);
    }
    case "getFirstNonEmpty": {
      for (let r of e.args.names) {
        let i = t[r];
        if (!Ki(i)) return { value: i };
      }
      return { value: [] };
    }
    case "concat": {
      let r = e.args.map((i) => b(this, W, wA).call(this, i, t, n).value);
      return { value: r.length > 0 ? r.reduce((i, a) => i.concat(It(a)), []) : [] };
    }
    case "sum": {
      let r = e.args.map((i) => b(this, W, wA).call(this, i, t, n).value);
      return { value: r.length > 0 ? r.reduce((i, a) => ne(i) + ne(a)) : 0 };
    }
    case "reverse": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args, t, n);
      return { value: Array.isArray(r) ? r.reverse() : r, lastInsertId: i };
    }
    case "unique": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args, t, n);
      if (!Array.isArray(r)) return { value: r, lastInsertId: i };
      if (r.length > 1) throw new Error(`Expected zero or one element, got ${r.length}`);
      return { value: r[0] ?? null, lastInsertId: i };
    }
    case "required": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args, t, n);
      if (Ki(r)) throw new Error("Required value is empty");
      return { value: r, lastInsertId: i };
    }
    case "mapField": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args.records, t, n);
      return { value: Ra(r, e.args.field), lastInsertId: i };
    }
    case "join": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args.parent, t, n);
      if (r === null) return { value: null, lastInsertId: i };
      let a = e.args.children.map((o) => ({ joinExpr: o, childRecords: b(this, W, wA).call(this, o.child, t, n).value }));
      return { value: Ks(r, a, e.args.canAssumeStrictEquality), lastInsertId: i };
    }
    case "dataMap": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args.expr, t, n);
      return { value: bs(r, e.args.structure, e.args.enums), lastInsertId: i };
    }
    case "validate": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args.expr, t, n);
      return Hs(r, e.args.rules, e.args), { value: r, lastInsertId: i };
    }
    case "if": {
      let { value: r } = b(this, W, wA).call(this, e.args.value, t, n);
      return va(r, e.args.rule) ? b(this, W, wA).call(this, e.args.then, t, n) : b(this, W, wA).call(this, e.args.else, t, n);
    }
    case "unit":
      return { value: void 0 };
    case "diff": {
      let { value: r } = b(this, W, wA).call(this, e.args.from, t, n), { value: i } = b(this, W, wA).call(this, e.args.to, t, n), a = (s) => s !== null ? en(ot(s), e.args.fields) : null, o = new Set(It(i).map(a));
      return { value: It(r).filter((s) => !o.has(a(s))) };
    }
    case "process": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args.expr, t, n), a = Br(e.args.operations);
      return Ta(a, t, n), { value: Xr(r, a), lastInsertId: i };
    }
    case "initializeRecord": {
      let { lastInsertId: r } = b(this, W, wA).call(this, e.args.expr, t, n), i = {};
      for (let [a, o] of Object.entries(e.args.fields)) i[a] = qs(o, r, t, n);
      return { value: i, lastInsertId: r };
    }
    case "mapRecord": {
      let { value: r, lastInsertId: i } = b(this, W, wA).call(this, e.args.expr, t, n), a = r === null ? {} : ot(r);
      for (let [o, s] of Object.entries(e.args.fields)) a[o] = Js(s, a[o], t, n);
      return { value: a, lastInsertId: i };
    }
    default:
      kA(e, `Unexpected node type: ${e.type}`);
  }
}, Oa = function(e, t, n) {
  return e <= 1 ? n(t) : b(this, W, La).call(this, t, n);
}, La = async function(e, t) {
  if (!e.transactionManager.enabled) return t(e);
  let n = e.transactionManager.manager, r = await n.startInternalTransaction(), i = await n.getTransaction(r, "query");
  try {
    let a = await t({ ...e, queryable: i, transactionManager: { enabled: !1 } });
    return await n.commitTransaction(r.id), a;
  } catch (a) {
    try {
      await n.rollbackTransaction(r.id);
    } catch (o) {
      PB("failed to roll back an internal transaction", o);
    }
    throw a;
  }
}, Sa = function() {
  var e;
  return ((e = M(this, Ut)) == null ? void 0 : e.maxBindValues) !== void 0 ? M(this, Ut).maxBindValues : b(this, W, Fg).call(this);
}, Fg = function() {
  if (M(this, be) !== void 0) switch (M(this, be)) {
    case "cockroachdb":
    case "postgres":
    case "postgresql":
    case "prisma+postgres":
      return 32766;
    case "mysql":
      return 65535;
    case "sqlite":
      return 999;
    case "sqlserver":
      return 2098;
    case "mongodb":
      return;
    default:
      kA(M(this, be), `Unexpected provider: ${M(this, be)}`);
  }
}, Ua = function(e, t, n) {
  return Dg({ query: e, execute: n, provider: M(this, be) ?? t.provider, tracingHelper: M(this, xn), onQuery: M(this, $n) });
}, Rt);
function Ki(A) {
  return Array.isArray(A) ? A.length === 0 : A == null;
}
function It(A) {
  return Array.isArray(A) ? A : [A];
}
function ne(A) {
  if (typeof A == "number") return A;
  if (typeof A == "string") return Number(A);
  throw new Error(`Expected number, got ${typeof A}`);
}
function ot(A) {
  if (typeof A == "object" && A !== null) return A;
  throw new Error(`Expected object, got ${typeof A}`);
}
function Ra(A, e) {
  return Array.isArray(A) ? A.map((t) => Ra(t, e)) : typeof A == "object" && A !== null ? A[e] ?? null : A;
}
function Ks(A, e, t) {
  for (let { joinExpr: n, childRecords: r } of e) {
    let i = n.on.map(([u]) => u), a = n.on.map(([, u]) => u), o = {}, s = Array.isArray(A) ? A : [A];
    for (let u of s) {
      let l = ot(u), d = en(l, i);
      o[d] || (o[d] = []), o[d].push(l), n.isRelationUnique ? l[n.parentField] = null : l[n.parentField] = [];
    }
    let c = t ? void 0 : FB(s, i);
    for (let u of Array.isArray(r) ? r : [r]) {
      if (u === null) continue;
      let l = en(ot(u), a, c);
      for (let d of o[l] ?? []) n.isRelationUnique ? d[n.parentField] = u : d[n.parentField].push(u);
    }
  }
  return A;
}
function FB(A, e) {
  function t(i) {
    switch (i) {
      case "number":
        return Number;
      case "string":
        return String;
      case "boolean":
        return Boolean;
      case "bigint":
        return BigInt;
      default:
        return;
    }
  }
  let n = Array.from({ length: e.length }), r = 0;
  for (let i of A) {
    let a = ot(i);
    for (let [o, s] of e.entries()) if (a[s] !== null && n[o] === void 0) {
      let c = t(typeof a[s]);
      c !== void 0 && (n[o] = c), r++;
    }
    if (r === e.length) break;
  }
  return n;
}
function qs(A, e, t, n) {
  switch (A.type) {
    case "value":
      return re(A.value, t, n);
    case "lastInsertId":
      return e;
    default:
      kA(A, `Unexpected field initializer type: ${A.type}`);
  }
}
function Js(A, e, t, n) {
  switch (A.type) {
    case "set":
      return re(A.value, t, n);
    case "add":
      return ne(e) + ne(re(A.value, t, n));
    case "subtract":
      return ne(e) - ne(re(A.value, t, n));
    case "multiply":
      return ne(e) * ne(re(A.value, t, n));
    case "divide": {
      let r = ne(e), i = ne(re(A.value, t, n));
      return i === 0 ? null : r / i;
    }
    default:
      kA(A, `Unexpected field operation type: ${A.type}`);
  }
}
function YB(A, e) {
  let t = Dn(A);
  if (t) return e(t).then((n) => {
    let r = { type: "value", args: n.value, lastInsertId: n.lastInsertId }, i = Bn(A, t, r);
    if (!i) throw new Error("Could not substitute the evaluated impure node into the query plan");
    return i;
  });
}
function Bn(A, e, t) {
  if (A === e) return t;
  switch (A.type) {
    case "seq":
    case "sum":
    case "concat": {
      for (let n = 0; n < A.args.length; n++) {
        let r = Bn(A.args[n], e, t);
        if (r) return { ...A, args: A.args.map((i, a) => a === n ? r : i) };
      }
      return;
    }
    case "dataMap":
    case "validate":
    case "initializeRecord":
    case "mapRecord":
    case "process": {
      let n = Bn(A.args.expr, e, t);
      return n && { ...A, args: { ...A.args, expr: n } };
    }
    case "mapField": {
      let n = Bn(A.args.records, e, t);
      return n && { ...A, args: { ...A.args, records: n } };
    }
    case "reverse":
    case "unique":
    case "required": {
      let n = Bn(A.args, e, t);
      return n && { ...A, args: n };
    }
    default:
      return;
  }
}
function Dn(A) {
  switch (A.type) {
    case "query":
    case "execute":
      return A;
    case "seq":
    case "sum":
    case "concat": {
      let e;
      for (let t of A.args) {
        let n = Dn(t);
        if (n === null) return null;
        if (n) {
          if (e) return null;
          e = n;
        }
      }
      return e;
    }
    case "dataMap":
    case "validate":
    case "initializeRecord":
    case "mapRecord":
    case "process":
      return Dn(A.args.expr);
    case "mapField":
      return Dn(A.args.records);
    case "reverse":
    case "unique":
    case "required":
      return Dn(A.args);
    case "let":
    case "join":
    case "diff":
    case "if":
    case "transaction":
      return null;
    case "value":
    case "get":
    case "getFirstNonEmpty":
    case "unit":
      return;
    default:
      kA(A, `Unexpected node type: ${A.type}`);
  }
}
function $s(A, e) {
  if (!e || e.plugins.length === 0) return A;
  let t = eI(e.plugins, { query: e.queryInfo, sql: A.sql });
  return t ? { ...A, sql: tI(A.sql, t) } : A;
}
function Ta(A, e, t) {
  var r;
  let n = (r = A.pagination) == null ? void 0 : r.cursor;
  if (n) for (let [i, a] of Object.entries(n)) n[i] = re(a, e, t);
  for (let i of Object.values(A.nested)) Ta(i, e, t);
}
function Br(A) {
  return ge(A);
}
function HB(A) {
  return new qB(A).deserialize();
}
function KB(A) {
  return Buffer.from(A, "base64url");
}
var Tt, st, He, iA, le, tt, Yg, Hg, Kg, qg, Jg, $g, ku, qB = (ku = class {
  constructor(A) {
    P(this, iA);
    P(this, Tt);
    P(this, st);
    P(this, He, 0);
    K(this, Tt, A);
    let e = KB(A.graph);
    K(this, st, new DataView(e.buffer, e.byteOffset, e.byteLength));
  }
  deserialize() {
    let { inputNodeCount: A, outputNodeCount: e, rootCount: t } = b(this, iA, Kg).call(this), n = b(this, iA, qg).call(this, A), r = b(this, iA, Jg).call(this, e), i = b(this, iA, $g).call(this, t);
    return { strings: M(this, Tt).strings, inputNodes: n, outputNodes: r, roots: i };
  }
}, Tt = new WeakMap(), st = new WeakMap(), He = new WeakMap(), iA = new WeakSet(), le = function() {
  let A = 0, e = 0, t;
  do
    t = M(this, st).getUint8(vi(this, He)._++), A |= (t & 127) << e, e += 7;
  while (t >= 128);
  return A;
}, tt = function() {
  let A = b(this, iA, le).call(this);
  return A === 0 ? void 0 : A - 1;
}, Yg = function() {
  let A = M(this, st).getUint8(M(this, He));
  return K(this, He, M(this, He) + 1), A;
}, Hg = function() {
  let A = M(this, st).getUint16(M(this, He), !0);
  return K(this, He, M(this, He) + 2), A;
}, Kg = function() {
  let A = b(this, iA, le).call(this), e = b(this, iA, le).call(this), t = b(this, iA, le).call(this);
  return { inputNodeCount: A, outputNodeCount: e, rootCount: t };
}, qg = function(A) {
  let e = [];
  for (let t = 0; t < A; t++) {
    let n = b(this, iA, le).call(this), r = {};
    for (let i = 0; i < n; i++) {
      let a = b(this, iA, le).call(this), o = b(this, iA, Hg).call(this), s = b(this, iA, tt).call(this), c = b(this, iA, tt).call(this), u = { flags: b(this, iA, Yg).call(this) };
      o !== 0 && (u.scalarMask = o), s !== void 0 && (u.childNodeId = s), c !== void 0 && (u.enumNameIndex = c), r[a] = u;
    }
    e.push({ edges: r });
  }
  return e;
}, Jg = function(A) {
  let e = [];
  for (let t = 0; t < A; t++) {
    let n = b(this, iA, le).call(this), r = {};
    for (let i = 0; i < n; i++) {
      let a = b(this, iA, le).call(this), o = b(this, iA, tt).call(this), s = b(this, iA, tt).call(this), c = {};
      o !== void 0 && (c.argsNodeId = o), s !== void 0 && (c.outputNodeId = s), r[a] = c;
    }
    e.push({ edges: r });
  }
  return e;
}, $g = function(A) {
  let e = {};
  for (let t = 0; t < A; t++) {
    let n = b(this, iA, le).call(this), r = b(this, iA, tt).call(this), i = b(this, iA, tt).call(this), a = M(this, Tt).strings[n], o = {};
    r !== void 0 && (o.argsNodeId = r), i !== void 0 && (o.outputNodeId = i), e[a] = o;
  }
  return e;
}, ku), oe, ct, Vn, ht, JB = (ht = class {
  constructor(e, t) {
    P(this, oe);
    P(this, ct);
    P(this, Vn);
    K(this, oe, e), K(this, Vn, t), K(this, ct, /* @__PURE__ */ new Map());
    for (let n = 0; n < e.strings.length; n++) M(this, ct).set(e.strings[n], n);
  }
  static deserialize(e, t) {
    let n = HB(e);
    return new ht(n, t);
  }
  static fromData(e, t) {
    return new ht(e, t);
  }
  root(e) {
    let t = M(this, oe).roots[e];
    if (t) return { argsNodeId: t.argsNodeId, outputNodeId: t.outputNodeId };
  }
  inputNode(e) {
    if (!(e === void 0 || e < 0 || e >= M(this, oe).inputNodes.length)) return { id: e };
  }
  outputNode(e) {
    if (!(e === void 0 || e < 0 || e >= M(this, oe).outputNodes.length)) return { id: e };
  }
  inputEdge(e, t) {
    if (!e) return;
    let n = M(this, oe).inputNodes[e.id];
    if (!n) return;
    let r = M(this, ct).get(t);
    if (r === void 0) return;
    let i = n.edges[r];
    if (i) return { flags: i.flags, childNodeId: i.childNodeId, scalarMask: i.scalarMask ?? 0, enumNameIndex: i.enumNameIndex };
  }
  outputEdge(e, t) {
    if (!e) return;
    let n = M(this, oe).outputNodes[e.id];
    if (!n) return;
    let r = M(this, ct).get(t);
    if (r === void 0) return;
    let i = n.edges[r];
    if (i) return { argsNodeId: i.argsNodeId, outputNodeId: i.outputNodeId };
  }
  enumValues(e) {
    if ((e == null ? void 0 : e.enumNameIndex) === void 0) return;
    let t = M(this, oe).strings[e.enumNameIndex];
    if (t) return M(this, Vn).call(this, t);
  }
  getString(e) {
    return M(this, oe).strings[e];
  }
}, oe = new WeakMap(), ct = new WeakMap(), Vn = new WeakMap(), ht), Se = { ParamScalar: 1, ParamEnum: 2, ParamListScalar: 4, ListObject: 16, Object: 32 }, qA = { String: 1, Int: 2, BigInt: 4, Float: 8, Decimal: 16, Boolean: 32, DateTime: 64, Json: 128, Bytes: 256 };
function Ue(A, e) {
  return (A.flags & e) !== 0;
}
function _t(A) {
  return A.scalarMask;
}
var $B = /* @__PURE__ */ new Set(["DateTime", "Decimal", "BigInt", "Bytes", "Json", "Raw"]);
function So(A) {
  if (A == null) return { kind: "null" };
  if (typeof A == "string") return { kind: "primitive", value: A };
  if (typeof A == "number") return { kind: "primitive", value: A };
  if (typeof A == "boolean") return { kind: "primitive", value: A };
  if (Array.isArray(A)) return { kind: "array", items: A };
  if (typeof A == "object") {
    let e = A;
    if ("$type" in e && typeof e.$type == "string") {
      let t = e.$type;
      return $B.has(t) ? { kind: "taggedScalar", tag: t, value: e.value } : { kind: "structural", value: e.value };
    }
    return { kind: "object", entries: e };
  }
  return { kind: "structural", value: A };
}
function xB(A) {
  return typeof A == "object" && A !== null && !Array.isArray(A) && !("$type" in A);
}
function jB(A) {
  return typeof A == "object" && A !== null && "$type" in A && typeof A.$type == "string";
}
function zB(A, e) {
  let t = new xg(e), n = A.modelName ? `${A.modelName}.${A.action}` : A.action, r = e.root(n);
  return { parameterizedQuery: { ...A, query: t.parameterizeFieldSelection(A.query, r == null ? void 0 : r.argsNodeId, r == null ? void 0 : r.outputNodeId) }, placeholderValues: t.getPlaceholderValues() };
}
function VB(A, e) {
  let t = new xg(e), n = [];
  for (let r = 0; r < A.batch.length; r++) {
    let i = A.batch[r], a = i.modelName ? `${i.modelName}.${i.action}` : i.action, o = e.root(a);
    n.push({ ...i, query: t.parameterizeFieldSelection(i.query, o == null ? void 0 : o.argsNodeId, o == null ? void 0 : o.outputNodeId) });
  }
  return { parameterizedBatch: { ...A, batch: n }, placeholderValues: t.getPlaceholderValues() };
}
var jA, Zn, Xn, ai, uA, Pe, Qn, jg, zg, Vg, Zg, Xg, Pa, _u, xg = (_u = class {
  constructor(A) {
    P(this, uA);
    P(this, jA);
    P(this, Zn, /* @__PURE__ */ new Map());
    P(this, Xn, /* @__PURE__ */ new Map());
    P(this, ai, 1);
    K(this, jA, A);
  }
  getPlaceholderValues() {
    return Object.fromEntries(M(this, Zn));
  }
  parameterizeFieldSelection(A, e, t) {
    let n = M(this, jA).inputNode(e), r = M(this, jA).outputNode(t), i = { ...A };
    return A.arguments && A.arguments.$type !== "Raw" && (i.arguments = b(this, uA, Qn).call(this, A.arguments, n)), A.selection && (i.selection = b(this, uA, Pa).call(this, A.selection, r)), i;
  }
}, jA = new WeakMap(), Zn = new WeakMap(), Xn = new WeakMap(), ai = new WeakMap(), uA = new WeakSet(), Pe = function(A, e) {
  let t = XB(A, e), n = M(this, Xn).get(t);
  if (n !== void 0) return xs(n, e);
  let r = `%${vi(this, ai)._++}`;
  return M(this, Xn).set(t, r), M(this, Zn).set(r, A), xs(r, e);
}, Qn = function(A, e) {
  if (!e) return A;
  let t = {};
  for (let [n, r] of Object.entries(A)) {
    let i = M(this, jA).inputEdge(e, n);
    i ? t[n] = b(this, uA, jg).call(this, r, i) : t[n] = r;
  }
  return t;
}, jg = function(A, e) {
  let t = So(A);
  switch (t.kind) {
    case "null":
      return A;
    case "structural":
      return A;
    case "primitive":
      return b(this, uA, zg).call(this, t.value, e);
    case "taggedScalar":
      return b(this, uA, Vg).call(this, A, t.tag, e);
    case "array":
      return b(this, uA, Zg).call(this, t.items, A, e);
    case "object":
      return b(this, uA, Xg).call(this, t.entries, e);
    default:
      throw new Error(`Unknown value kind ${t.kind}`);
  }
}, zg = function(A, e) {
  if (Ue(e, Se.ParamEnum) && e.enumNameIndex !== void 0 && typeof A == "string") {
    let r = M(this, jA).enumValues(e);
    if (r && Object.hasOwn(r, A)) {
      let i = { type: "Enum" };
      return b(this, uA, Pe).call(this, r[A], i);
    }
  }
  if (!Ue(e, Se.ParamScalar)) return A;
  let t = _t(e);
  if (t === 0) return A;
  let n = Uo(A);
  return Ad(n, t) ? (t & qA.Json && (A = JSON.stringify(A)), b(this, uA, Pe).call(this, A, n)) : A;
}, Vg = function(A, e, t) {
  if (!Ue(t, Se.ParamScalar)) return A;
  let n = _t(t);
  if (n === 0 || !td(e, n)) return A;
  let r = ed(A.$type), i = nd(A);
  return b(this, uA, Pe).call(this, i, r);
}, Zg = function(A, e, t) {
  if (Ue(t, Se.ParamScalar) && _t(t) & qA.Json) {
    let n = An(Ct(A)), r = { type: "Json" };
    return b(this, uA, Pe).call(this, n, r);
  }
  if (Ue(t, Se.ParamEnum)) {
    let n = M(this, jA).enumValues(t);
    if (n && A.every((r) => typeof r == "string" && Object.hasOwn(n, r))) {
      let r = { type: "List", inner: { type: "Enum" } };
      return b(this, uA, Pe).call(this, A, r);
    }
  }
  if (Ue(t, Se.ParamListScalar) && A.every((n) => nD(n, t)) && A.length > 0) {
    let n = A.map((i) => rD(i)), r = { type: "List", inner: eD(A) };
    return b(this, uA, Pe).call(this, n, r);
  }
  if (Ue(t, Se.ListObject)) {
    let n = M(this, jA).inputNode(t.childNodeId);
    if (n) return A.map((r) => xB(r) ? b(this, uA, Qn).call(this, r, n) : r);
  }
  return e;
}, Xg = function(A, e) {
  if (Ue(e, Se.Object)) {
    let t = M(this, jA).inputNode(e.childNodeId);
    if (t) return b(this, uA, Qn).call(this, A, t);
  }
  if (_t(e) & qA.Json) {
    let t = An(Ct(A)), n = { type: "Json" };
    return b(this, uA, Pe).call(this, t, n);
  }
  return A;
}, Pa = function(A, e) {
  if (!A || !e) return A;
  let t = {};
  for (let [n, r] of Object.entries(A)) {
    if (n === "$scalars" || n === "$composites" || typeof r == "boolean") {
      t[n] = r;
      continue;
    }
    let i = M(this, jA).outputEdge(e, n);
    if (i) {
      let a = r, o = M(this, jA).inputNode(i.argsNodeId), s = M(this, jA).outputNode(i.outputNodeId), c = { selection: a.selection ? b(this, uA, Pa).call(this, a.selection, s) : {} };
      a.arguments && (c.arguments = b(this, uA, Qn).call(this, a.arguments, o)), t[n] = c;
    } else t[n] = r;
  }
  return t;
}, _u);
function xs(A, e) {
  return { $type: "Param", value: { name: A, ...e } };
}
function Wg(A) {
  return A.type === "List" ? `List<${Wg(A.inner)}>` : A.type;
}
function ZB(A) {
  return ArrayBuffer.isView(A) ? Buffer.from(A.buffer, A.byteOffset, A.byteLength).toString("base64") : JSON.stringify(A);
}
function XB(A, e) {
  let t = Wg(e), n = ZB(A);
  return `${t}:${n}`;
}
var WB = 2 ** 31 - 1, AD = -2147483648;
function Uo(A) {
  switch (typeof A) {
    case "boolean":
      return { type: "Boolean" };
    case "number":
      return Number.isInteger(A) ? AD <= A && A <= WB ? { type: "Int" } : { type: "BigInt" } : { type: "Float" };
    case "string":
      return { type: "String" };
    default:
      throw new Error("unreachable");
  }
}
function Ad({ type: A }, e) {
  switch (A) {
    case "Boolean":
      return (e & qA.Boolean) !== 0;
    case "Int":
      return (e & (qA.Int | qA.BigInt | qA.Float)) !== 0;
    case "BigInt":
      return (e & qA.BigInt) !== 0;
    case "Float":
      return (e & qA.Float) !== 0;
    case "String":
      return (e & qA.String) !== 0;
    default:
      return !1;
  }
}
function ed(A) {
  switch (A) {
    case "BigInt":
    case "Bytes":
    case "DateTime":
    case "Json":
      return { type: A };
    case "Decimal":
      return { type: "Float" };
    default:
      return;
  }
}
function eD(A) {
  let e = { type: "Any" };
  for (let t of A) {
    let n = So(t), r;
    switch (n.kind) {
      case "primitive":
        r = Uo(n.value);
        break;
      case "taggedScalar":
        r = ed(n.tag) ?? { type: "Any" };
        break;
      default:
        return { type: "Any" };
    }
    e = tD(e, r);
  }
  return e;
}
function tD(A, e) {
  if (A.type === "Any") return e;
  if (e.type === "Any" || A.type === e.type) return A;
  let t = { Int: 0, BigInt: 1, Float: 2 }, n = t[A.type], r = t[e.type];
  return n !== void 0 && r !== void 0 ? n >= r ? A : e : { type: "Any" };
}
function td(A, e) {
  switch (A) {
    case "DateTime":
      return (e & qA.DateTime) !== 0;
    case "Decimal":
      return (e & qA.Decimal) !== 0;
    case "BigInt":
      return (e & qA.BigInt) !== 0;
    case "Bytes":
      return (e & qA.Bytes) !== 0;
    case "Json":
      return (e & qA.Json) !== 0;
    default:
      return !1;
  }
}
function nD(A, e) {
  let t = So(A);
  switch (t.kind) {
    case "structural":
      return !1;
    case "null":
      return !1;
    case "primitive": {
      let n = Uo(t.value), r = _t(e);
      return r !== 0 && Ad(n, r);
    }
    case "taggedScalar": {
      let n = _t(e);
      return n !== 0 && td(t.tag, n);
    }
    default:
      return !1;
  }
}
function rD(A) {
  return jB(A) ? nd(A) : A;
}
function nd(A) {
  return A.value;
}
async function iD() {
  return globalThis.crypto ?? await import("node:crypto");
}
async function aD() {
  return (await iD()).randomUUID();
}
async function oD(A, e) {
  return new Promise((t) => {
    A.addEventListener(e, t, { once: !0 });
  });
}
var se = class extends Oe {
  constructor(e, t) {
    super("Transaction API error: " + e, "P2028", t);
    v(this, "name", "TransactionManagerError");
  }
}, Dr = class extends se {
  constructor() {
    super("Transaction not found. Transaction ID is invalid, refers to an old closed transaction Prisma doesn't have information about anymore, or was obtained before disconnecting.");
  }
}, sD = class extends se {
  constructor(A) {
    super(`Transaction already closed: A ${A} cannot be executed on a committed transaction.`);
  }
}, cD = class extends se {
  constructor(A) {
    super(`Transaction already closed: A ${A} cannot be executed on a transaction that was rolled back.`);
  }
}, js = class extends se {
  constructor() {
    super("Unable to start a transaction in the given time.");
  }
}, uD = class extends se {
  constructor(A, { timeout: e, timeTaken: t }) {
    super(`A ${A} cannot be executed on an expired transaction. The timeout for this transaction was ${e} ms, however ${t} ms passed since the start of the transaction. Consider increasing the interactive transaction timeout or doing less work in the transaction.`, { operation: A, timeout: e, timeTaken: t });
  }
}, At = class extends se {
  constructor(A) {
    super(`Internal Consistency Error: ${A}`);
  }
}, lD = class extends se {
  constructor(A) {
    super(`Invalid isolation level: ${A}`, { isolationLevel: A });
  }
}, gD = 100, dD = 2e3;
function fD() {
  let A, e = new Promise((t) => {
    A = t;
  });
  return { abortController: new AbortController(), settled: e, markSettled: A };
}
var et = me("prisma:client:transactionManager"), wD = () => ({ sql: "COMMIT", args: [], argTypes: [] }), zs = () => ({ sql: "ROLLBACK", args: [], argTypes: [] }), hD = () => ({ sql: '-- Implicit "COMMIT" query via underlying driver', args: [], argTypes: [] }), CD = () => ({ sql: '-- Implicit "ROLLBACK" query via underlying driver', args: [], argTypes: [] }), Pt, Wn, Ar, x, Ga, rd, Qt, id, ad, od, Fa, Ya, sd, Rr, Tr, Et, Ha, En, vu, pD = (vu = class {
  constructor({ driverAdapter: A, transactionOptions: e, tracingHelper: t, onQuery: n, provider: r }) {
    P(this, x);
    v(this, "transactions", /* @__PURE__ */ new Map());
    v(this, "closedTransactions", []);
    P(this, Pt, /* @__PURE__ */ new Set());
    v(this, "driverAdapter");
    v(this, "transactionOptions");
    v(this, "tracingHelper");
    P(this, Wn);
    P(this, Ar);
    this.driverAdapter = A, this.transactionOptions = e, this.tracingHelper = t, K(this, Wn, n), K(this, Ar, r);
  }
  async startInternalTransaction(A) {
    let e = A !== void 0 ? b(this, x, Ha).call(this, A) : {};
    return await this.tracingHelper.runInChildSpan("start_transaction", () => b(this, x, Ga).call(this, e));
  }
  async startTransaction(A) {
    let e = A !== void 0 ? b(this, x, Ha).call(this, A) : this.transactionOptions;
    return await this.tracingHelper.runInChildSpan("start_transaction", () => b(this, x, Ga).call(this, e));
  }
  async commitTransaction(A) {
    return await this.tracingHelper.runInChildSpan("commit_transaction", async () => {
      await b(this, x, Rr).call(this, A, "commit", async (e) => {
        if (e.depth > 1) {
          if (!e.transaction) throw new Dr();
          let t = e.savepoints.at(-1);
          if (!t) throw new At(`Missing savepoint for nested commit. Depth: ${e.depth}, transactionId: ${e.id}`);
          try {
            await b(this, x, Fa).call(this, e.transaction, t);
          } finally {
            e.savepoints.pop(), e.depth -= 1;
          }
          return;
        }
        await b(this, x, Et).call(this, e, "committed");
      });
    });
  }
  async rollbackTransaction(A) {
    return await this.tracingHelper.runInChildSpan("rollback_transaction", async () => {
      await b(this, x, Rr).call(this, A, "rollback", async (e) => {
        if (e.depth > 1) {
          if (!e.transaction) throw new Dr();
          let t = e.savepoints.at(-1);
          if (!t) throw new At(`Missing savepoint for nested rollback. Depth: ${e.depth}, transactionId: ${e.id}`);
          try {
            await b(this, x, od).call(this, e.transaction)(t), await b(this, x, Fa).call(this, e.transaction, t);
          } finally {
            e.savepoints.pop(), e.depth -= 1;
          }
          return;
        }
        await b(this, x, Et).call(this, e, "rolled_back");
      });
    });
  }
  async getTransaction(A, e) {
    let t = b(this, x, Qt).call(this, A.id, e);
    if (t.status === "closing" && (await t.closing, t = b(this, x, Qt).call(this, A.id, e)), !t.transaction) throw new Dr();
    return t.transaction;
  }
  async cancelAllTransactions() {
    let A = [...M(this, Pt)];
    for (let { abortController: e } of A) e.abort();
    await Promise.allSettled([...[...this.transactions.values()].map((e) => b(this, x, Tr).call(this, e, async () => {
      let t = this.transactions.get(e.id);
      t && await b(this, x, Et).call(this, t, "rolled_back");
    })), ...A.map(({ settled: e }) => mD(e, dD))]);
  }
}, Pt = new WeakMap(), Wn = new WeakMap(), Ar = new WeakMap(), x = new WeakSet(), Ga = async function(A) {
  var r;
  if (A.newTxId) return await b(this, x, Rr).call(this, A.newTxId, "start", async (i) => {
    if (i.status !== "running") throw new At(`Transaction in invalid state ${i.status} when starting a nested transaction.`);
    if (!i.transaction) throw new At("Transaction missing underlying driver transaction when starting a nested transaction.");
    i.depth += 1;
    let a = b(this, x, id).call(this, i);
    i.savepoints.push(a);
    try {
      await b(this, x, ad).call(this, i.transaction)(a);
    } catch (o) {
      throw i.depth -= 1, i.savepoints.pop(), o;
    }
    return { id: i.id };
  });
  let e = fD(), { abortController: t } = e;
  M(this, Pt).add(e);
  let n;
  try {
    let i = { id: await aD(), status: "waiting", timer: void 0, timeout: A.timeout, startedAt: Date.now(), transaction: void 0, operationQueue: Promise.resolve(), depth: 1, savepoints: [], savepointCounter: 0 };
    if (t.signal.aborted) throw new js();
    let a = Vs(() => t.abort(), A.maxWait);
    (r = a == null ? void 0 : a.unref) == null || r.call(a);
    let o = this.driverAdapter.startTransaction(A.isolationLevel).catch(Dt);
    switch (i.transaction = await Promise.race([o.finally(() => clearTimeout(a)), oD(t.signal, "abort").then(() => {
    })]), this.transactions.set(i.id, i), i.status) {
      case "waiting":
        if (t.signal.aborted) throw i.transaction = void 0, n = b(this, x, rd).call(this, o), await b(this, x, Et).call(this, i, "timed_out"), new js();
        return i.status = "running", i.startedAt = Date.now(), i.timer = b(this, x, sd).call(this, i.id, A.timeout), { id: i.id };
      case "timed_out":
      case "running":
      case "committed":
      case "rolled_back":
        throw new At(`Transaction in invalid state ${i.status} although it just finished startup.`);
      default:
        return kA(i.status, "Unknown transaction status.");
    }
  } finally {
    M(this, Pt).delete(e), n ? n.finally(e.markSettled) : e.markSettled();
  }
}, rd = async function(A) {
  try {
    let e = await A;
    if (e.options.usePhantomQuery) await e.rollback();
    else try {
      await e.executeRaw(zs());
    } finally {
      await e.rollback();
    }
  } catch (e) {
    et("error in discarded transaction:", e);
  }
}, Qt = function(A, e) {
  let t = this.transactions.get(A);
  if (!t) {
    let n = this.closedTransactions.find((r) => r.id === A);
    if (n) switch (et("Transaction already closed.", { transactionId: A, status: n.status }), n.status) {
      case "closing":
      case "waiting":
      case "running":
        throw new At("Active transaction found in closed transactions list.");
      case "committed":
        throw new sD(e);
      case "rolled_back":
        throw new cD(e);
      case "timed_out":
        throw new uD(e, { timeout: n.timeout, timeTaken: Date.now() - n.startedAt });
    }
    else throw et("Transaction not found.", A), new Dr();
  }
  if (["committed", "rolled_back", "timed_out"].includes(t.status)) throw new At("Closed transaction found in active transactions map.");
  return t;
}, id = function(A) {
  return `prisma_sp_${A.savepointCounter++}`;
}, ad = function(A) {
  if (A.createSavepoint) return A.createSavepoint.bind(A);
  throw new se(`Nested transactions are not supported by adapter "${A.adapterName}" (${A.provider}): createSavepoint is not implemented.`);
}, od = function(A) {
  if (A.rollbackToSavepoint) return A.rollbackToSavepoint.bind(A);
  throw new se(`Nested transactions are not supported by adapter "${A.adapterName}" (${A.provider}): rollbackToSavepoint is not implemented.`);
}, Fa = async function(A, e) {
  A.releaseSavepoint && await A.releaseSavepoint(e);
}, Ya = function(A) {
  et("Transaction already committed or rolled back when timeout happened.", A);
}, sd = function(A, e) {
  var r;
  let t = Date.now(), n = Vs(async () => {
    try {
      et("Transaction timed out.", { transactionId: A, timeoutStartedAt: t, timeout: e });
      let i = this.transactions.get(A);
      if (!i) {
        b(this, x, Ya).call(this, A);
        return;
      }
      await b(this, x, Tr).call(this, i, async () => {
        let a = this.transactions.get(A);
        a && ["running", "waiting"].includes(a.status) ? await b(this, x, Et).call(this, a, "timed_out") : b(this, x, Ya).call(this, A);
      });
    } catch (i) {
      et("Error while closing timed-out transaction.", { transactionId: A, error: i });
    }
  }, e);
  return (r = n == null ? void 0 : n.unref) == null || r.call(n), n;
}, Rr = async function(A, e, t) {
  let n = b(this, x, Qt).call(this, A, e);
  return await b(this, x, Tr).call(this, n, async () => {
    let r = b(this, x, Qt).call(this, A, e);
    return await t(r);
  });
}, Tr = async function(A, e) {
  let t = A.operationQueue, n;
  A.operationQueue = new Promise((r) => {
    n = r;
  }), await t;
  try {
    return await e();
  } finally {
    n();
  }
}, Et = async function(A, e) {
  let t = async () => {
    et("Closing transaction.", { transactionId: A.id, status: e });
    try {
      if (A.transaction && e === "committed") if (A.transaction.options.usePhantomQuery) await b(this, x, En).call(this, hD(), A.transaction, () => A.transaction.commit());
      else {
        let n = wD();
        await b(this, x, En).call(this, n, A.transaction, () => A.transaction.executeRaw(n)).then(() => A.transaction.commit(), (r) => {
          let i = () => Promise.reject(r);
          return A.transaction.rollback().then(i, i);
        });
      }
      else if (A.transaction) if (A.transaction.options.usePhantomQuery) await b(this, x, En).call(this, CD(), A.transaction, () => A.transaction.rollback());
      else {
        let n = zs();
        try {
          await b(this, x, En).call(this, n, A.transaction, () => A.transaction.executeRaw(n));
        } finally {
          await A.transaction.rollback();
        }
      }
    } finally {
      A.status = e, clearTimeout(A.timer), A.timer = void 0, this.transactions.delete(A.id), this.closedTransactions.push(A), this.closedTransactions.length > gD && this.closedTransactions.shift();
    }
  };
  A.status === "closing" ? (await A.closing, b(this, x, Qt).call(this, A.id, e === "committed" ? "commit" : "rollback")) : await Object.assign(A, { status: "closing", reason: e, closing: t() }).closing;
}, Ha = function(A) {
  if (!A.timeout) throw new se("timeout is required");
  if (!A.maxWait) throw new se("maxWait is required");
  if (A.isolationLevel === "SNAPSHOT") throw new lD(A.isolationLevel);
  return { ...A, timeout: A.timeout, maxWait: A.maxWait };
}, En = function(A, e, t) {
  return Dg({ query: A, execute: t, provider: M(this, Ar) ?? e.provider, tracingHelper: this.tracingHelper, onQuery: M(this, Wn) });
}, vu);
function Vs(A, e) {
  return e !== void 0 ? setTimeout(A, e) : void 0;
}
function mD(A, e) {
  let t, n = new Promise((r) => {
    var i;
    t = setTimeout(r, e), (i = t == null ? void 0 : t.unref) == null || i.call(t);
  });
  return Promise.race([A, n]).finally(() => clearTimeout(t));
}
var ZA = _A, cd = "7.10.1", Zs = { bigint: "bigint", date: "datetime", decimal: "decimal", bytes: "bytes" };
function ID(A) {
  let e;
  try {
    e = JSON.parse(A);
  } catch (r) {
    throw new Error(`Received invalid serialized parameters: ${r.message}`);
  }
  if (!Array.isArray(e)) throw new Error("Received invalid serialized parameters: expected an array");
  let t = e.map((r) => ud(r)), n = e.map((r) => BD(r));
  return { args: t, argTypes: n };
}
function ud(A) {
  if (Array.isArray(A)) return A.map((e) => ud(e));
  if (typeof A == "object" && A !== null && "prisma__value" in A) {
    if (!("prisma__type" in A)) throw new Error("Invalid serialized parameter, prisma__type should be present when prisma__value is present");
    return `${A.prisma__value}`;
  }
  return typeof A == "object" && A !== null ? JSON.stringify(A) : A;
}
function BD(A) {
  return Array.isArray(A) ? { scalarType: A.length > 0 ? Xs(A[0]) : "unknown", arity: "list" } : { scalarType: Xs(A), arity: "scalar" };
}
function Xs(A) {
  return typeof A == "object" && A !== null && "prisma__type" in A && typeof A.prisma__type == "string" && A.prisma__type in Zs ? Zs[A.prisma__type] : typeof A == "number" ? "decimal" : typeof A == "string" ? "string" : "unknown";
}
function DD(A, e) {
  return { batch: A, transaction: (e == null ? void 0 : e.kind) === "batch" ? { isolationLevel: e.options.isolationLevel } : void 0 };
}
function QD(A) {
  return A ? A.replace(/"(?:[^"\\]|\\.)*"/g, '"X"').replace(/[\s:\[]([+-]?([0-9]*[.])?[0-9]+)/g, (e) => `${e[0]}5`) : "";
}
function ED(A) {
  return A.split(`
`).map((e) => e.replace(/^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z)\s*/, "").replace(/\+\d+\s*ms$/, "")).join(`
`);
}
var yD = Qe(Ih());
function MD({ title: A, user: e = "prisma", repo: t = "prisma", template: n = "bug_report.yml", body: r }) {
  return (0, yD.default)({ user: e, repo: t, template: n, title: A, body: r });
}
function bD({ version: A, binaryTarget: e, title: t, description: n, engineVersion: r, database: i, query: a }) {
  var d;
  let o = Vh(6e3 - ((a == null ? void 0 : a.length) ?? 0)), s = ED(Ca(o)), c = n ? `# Description
\`\`\`
${n}
\`\`\`` : "", u = Ca(`Hi Prisma Team! My Prisma Client just crashed. This is the report:
## Versions

| Name            | Version            |
|-----------------|--------------------|
| Node            | ${(d = process.version) == null ? void 0 : d.padEnd(19)}| 
| OS              | ${e == null ? void 0 : e.padEnd(19)}|
| Prisma Client   | ${A == null ? void 0 : A.padEnd(19)}|
| Query Engine    | ${r == null ? void 0 : r.padEnd(19)}|
| Database        | ${i == null ? void 0 : i.padEnd(19)}|

${c}

## Logs
\`\`\`
${s}
\`\`\`

## Client Snippet
\`\`\`ts
// PLEASE FILL YOUR CODE SNIPPET HERE
\`\`\`

## Schema
\`\`\`prisma
// PLEASE ADD YOUR SCHEMA HERE IF POSSIBLE
\`\`\`

## Prisma Engine Query
\`\`\`
${a ? QD(a) : ""}
\`\`\`
`), l = MD({ title: t, body: u });
  return `${t}

This is a non-recoverable error which probably happens when the Prisma Query Engine has a panic.

${Co(l)}

If you want the Prisma team to look into it, please open the link above 🙏
To increase the chance of success, please post your schema and a snippet of
how you used Prisma Client in the issue. 
`;
}
var Ne, ut, fe, Gt, er, Ft, ND = (Ft = class {
  constructor(e, t, n) {
    P(this, Ne);
    P(this, ut);
    P(this, fe);
    P(this, Gt);
    P(this, er);
    var r;
    K(this, Ne, e), K(this, ut, t), K(this, fe, n), K(this, Gt, (r = t.getConnectionInfo) == null ? void 0 : r.call(t)), K(this, er, GB.forSql({ onQuery: M(this, Ne).onQuery, tracingHelper: M(this, Ne).tracingHelper, provider: M(this, Ne).provider, connectionInfo: M(this, Gt) }));
  }
  static async connect(e) {
    let t, n;
    try {
      t = await e.driverAdapterFactory.connect(), n = new pD({ driverAdapter: t, transactionOptions: e.transactionOptions, tracingHelper: e.tracingHelper, onQuery: e.onQuery, provider: e.provider });
    } catch (r) {
      throw await (t == null ? void 0 : t.dispose()), r;
    }
    return new Ft(e, t, n);
  }
  getConnectionInfo() {
    let e = M(this, Gt) ?? { supportsRelationJoins: !1 };
    return Promise.resolve({ provider: M(this, ut).provider, connectionInfo: e });
  }
  async execute({ plan: e, placeholderValues: t, transaction: n, batchIndex: r, queryInfo: i }) {
    let a = n ? await M(this, fe).getTransaction(n, r !== void 0 ? "batch query" : "query") : M(this, ut);
    return await M(this, er).run(e, { queryable: a, transactionManager: n ? { enabled: !1 } : { enabled: !0, manager: M(this, fe) }, scope: t, sqlCommenter: M(this, Ne).sqlCommenters && { plugins: M(this, Ne).sqlCommenters, queryInfo: i } });
  }
  async startTransaction(e) {
    return { ...await M(this, fe).startTransaction(e), payload: void 0 };
  }
  async commitTransaction(e) {
    await M(this, fe).commitTransaction(e.id);
  }
  async rollbackTransaction(e) {
    await M(this, fe).rollbackTransaction(e.id);
  }
  async disconnect() {
    try {
      await M(this, fe).cancelAllTransactions();
    } finally {
      await M(this, ut).dispose();
    }
  }
  apiKey() {
    return null;
  }
}, Ne = new WeakMap(), ut = new WeakMap(), fe = new WeakMap(), Gt = new WeakMap(), er = new WeakMap(), Ft), UA, RA, Yt, Ou, kD = (Ou = class {
  constructor(A = 1e3) {
    P(this, UA);
    P(this, RA);
    P(this, Yt);
    K(this, UA, /* @__PURE__ */ new Map()), K(this, RA, /* @__PURE__ */ new Map()), K(this, Yt, A);
  }
  getSingle(A) {
    let e = M(this, UA).get(A);
    return e && (M(this, UA).delete(A), M(this, UA).set(A, e)), e;
  }
  setSingle(A, e) {
    if (M(this, UA).has(A)) {
      M(this, UA).delete(A), M(this, UA).set(A, e);
      return;
    }
    if (M(this, UA).size >= M(this, Yt)) {
      let t = M(this, UA).keys().next().value;
      t !== void 0 && M(this, UA).delete(t);
    }
    M(this, UA).set(A, e);
  }
  getBatch(A) {
    let e = M(this, RA).get(A);
    return e && (M(this, RA).delete(A), M(this, RA).set(A, e)), e;
  }
  setBatch(A, e) {
    if (M(this, RA).has(A)) {
      M(this, RA).delete(A), M(this, RA).set(A, e);
      return;
    }
    if (M(this, RA).size >= M(this, Yt)) {
      let t = M(this, RA).keys().next().value;
      t !== void 0 && M(this, RA).delete(t);
    }
    M(this, RA).set(A, e);
  }
  clear() {
    M(this, UA).clear(), M(this, RA).clear();
  }
  get size() {
    return M(this, UA).size + M(this, RA).size;
  }
  get singleCacheSize() {
    return M(this, UA).size;
  }
  get batchCacheSize() {
    return M(this, RA).size;
  }
}, UA = new WeakMap(), RA = new WeakMap(), Yt = new WeakMap(), Ou), _D = _A, Qr = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
function vD(A, e, t) {
  let n = {}, r = n.encode || encodeURIComponent;
  if (typeof r != "function") throw new TypeError("option encode is invalid");
  if (!Qr.test(A)) throw new TypeError("argument name is invalid");
  let i = r(e);
  if (i && !Qr.test(i)) throw new TypeError("argument val is invalid");
  let a = A + "=" + i;
  if (n.maxAge !== void 0 && n.maxAge !== null) {
    let o = n.maxAge - 0;
    if (Number.isNaN(o) || !Number.isFinite(o)) throw new TypeError("option maxAge is invalid");
    a += "; Max-Age=" + Math.floor(o);
  }
  if (n.domain) {
    if (!Qr.test(n.domain)) throw new TypeError("option domain is invalid");
    a += "; Domain=" + n.domain;
  }
  if (n.path) {
    if (!Qr.test(n.path)) throw new TypeError("option path is invalid");
    a += "; Path=" + n.path;
  }
  if (n.expires) {
    if (!OD(n.expires) || Number.isNaN(n.expires.valueOf())) throw new TypeError("option expires is invalid");
    a += "; Expires=" + n.expires.toUTCString();
  }
  if (n.httpOnly && (a += "; HttpOnly"), n.secure && (a += "; Secure"), n.priority) switch (typeof n.priority == "string" ? n.priority.toLowerCase() : n.priority) {
    case "low": {
      a += "; Priority=Low";
      break;
    }
    case "medium": {
      a += "; Priority=Medium";
      break;
    }
    case "high": {
      a += "; Priority=High";
      break;
    }
    default:
      throw new TypeError("option priority is invalid");
  }
  if (n.sameSite) switch (typeof n.sameSite == "string" ? n.sameSite.toLowerCase() : n.sameSite) {
    case !0: {
      a += "; SameSite=Strict";
      break;
    }
    case "lax": {
      a += "; SameSite=Lax";
      break;
    }
    case "strict": {
      a += "; SameSite=Strict";
      break;
    }
    case "none": {
      a += "; SameSite=None";
      break;
    }
    default:
      throw new TypeError("option sameSite is invalid");
  }
  return n.partitioned && (a += "; Partitioned"), a;
}
function OD(A) {
  return Object.prototype.toString.call(A) === "[object Date]" || A instanceof Date;
}
function LD(A, e) {
  let t = (A || "").split(";").filter((s) => typeof s == "string" && !!s.trim()), n = t.shift() || "", r = SD(n), i = r.name, a = r.value;
  try {
    a = (e == null ? void 0 : e.decode) === !1 ? a : ((e == null ? void 0 : e.decode) || decodeURIComponent)(a);
  } catch {
  }
  let o = { name: i, value: a };
  for (let s of t) {
    let c = s.split("="), u = (c.shift() || "").trimStart().toLowerCase(), l = c.join("=");
    switch (u) {
      case "expires": {
        o.expires = new Date(l);
        break;
      }
      case "max-age": {
        o.maxAge = Number.parseInt(l, 10);
        break;
      }
      case "secure": {
        o.secure = !0;
        break;
      }
      case "httponly": {
        o.httpOnly = !0;
        break;
      }
      case "samesite": {
        o.sameSite = l;
        break;
      }
      default:
        o[u] = l;
    }
  }
  return o;
}
function SD(A) {
  let e = "", t = "", n = A.split("=");
  return n.length > 1 ? (e = n.shift(), t = n.join("=")) : t = A, { name: e, value: t };
}
var UD = class extends Error {
  constructor(e, t) {
    super(e);
    v(this, "clientVersion");
    v(this, "cause");
    this.clientVersion = t.clientVersion, this.cause = t.cause;
  }
  get [Symbol.toStringTag]() {
    return this.name;
  }
}, RD = class extends UD {
  constructor(e, t) {
    super(e, t);
    v(this, "isRetryable");
    this.isRetryable = t.isRetryable ?? !0;
  }
};
function TD(A, e) {
  return { ...A, isRetryable: e };
}
var Pr = class extends RD {
  constructor(e, t) {
    super(e, TD(t, !1));
    v(this, "name", "InvalidDatasourceError");
    v(this, "code", "P6001");
  }
};
vl(Pr, "InvalidDatasourceError");
function PD(A) {
  let e = { clientVersion: A.clientVersion }, t;
  try {
    t = new URL(A.accelerateUrl);
  } catch (s) {
    let c = s.message;
    throw new Pr(`Error validating \`accelerateUrl\`, the URL cannot be parsed, reason: ${c}`, e);
  }
  let { protocol: n, searchParams: r } = t;
  if (n !== "prisma:" && n !== bl) throw new Pr("Error validating `accelerateUrl`: the URL must start with the protocol `prisma://` or `prisma+postgres://`", e);
  let i = r.get("api_key");
  if (i === null || i.length < 1) throw new Pr("Error validating `accelerateUrl`: the URL must contain a valid API key", e);
  let a = tC(t) ? "http:" : "https:";
  process.env.TEST_CLIENT_ENGINE_REMOTE_EXECUTOR && t.searchParams.has("use_http") && (a = "http:");
  let o = new URL(t.href.replace(n, a));
  return { apiKey: i, url: o };
}
var GD = Qe(Ch()), oi, ld, Lu, FD = (Lu = class {
  constructor({ apiKey: A, tracingHelper: e, logLevel: t, logQueries: n, engineHash: r }) {
    P(this, oi);
    v(this, "apiKey");
    v(this, "tracingHelper");
    v(this, "logLevel");
    v(this, "logQueries");
    v(this, "engineHash");
    this.apiKey = A, this.tracingHelper = e, this.logLevel = t, this.logQueries = n, this.engineHash = r;
  }
  build({ traceparent: A, transactionId: e } = {}) {
    let t = { Accept: "application/json", Authorization: `Bearer ${this.apiKey}`, "Content-Type": "application/json", "Prisma-Engine-Hash": this.engineHash, "Prisma-Engine-Version": GD.enginesVersion };
    this.tracingHelper.isEnabled() && (t.traceparent = A ?? this.tracingHelper.getTraceParent()), e && (t["X-Transaction-Id"] = e);
    let n = b(this, oi, ld).call(this);
    return n.length > 0 && (t["X-Capture-Telemetry"] = n.join(", ")), t;
  }
}, oi = new WeakSet(), ld = function() {
  let A = [];
  return this.tracingHelper.isEnabled() && A.push("tracing"), this.logLevel && A.push(this.logLevel), this.logQueries && A.push("query"), A;
}, Lu);
function YD(A) {
  return A[0] * 1e3 + A[1] / 1e6;
}
function Ws(A) {
  return new Date(YD(A));
}
var gd = me("prisma:client:clientEngine:remoteExecutor"), tr, Ht, nr, Kt, rr, qt, JA, yt, dd, fd, Ka, Su, HD = (Su = class {
  constructor(A) {
    P(this, JA);
    P(this, tr);
    P(this, Ht);
    P(this, nr);
    P(this, Kt);
    P(this, rr);
    P(this, qt);
    K(this, tr, A.clientVersion), K(this, Kt, A.logEmitter), K(this, rr, A.tracingHelper), K(this, qt, A.sqlCommenters);
    let { url: e, apiKey: t } = PD({ clientVersion: A.clientVersion, accelerateUrl: A.accelerateUrl });
    K(this, nr, new KD(e)), K(this, Ht, new FD({ apiKey: t, engineHash: A.clientVersion, logLevel: A.logLevel, logQueries: A.logQueries, tracingHelper: A.tracingHelper }));
  }
  async getConnectionInfo() {
    return await b(this, JA, yt).call(this, { path: "/connection-info", method: "GET" });
  }
  async execute({ plan: A, placeholderValues: e, batchIndex: t, model: n, operation: r, transaction: i, customFetch: a, queryInfo: o }) {
    var c;
    let s = o && ((c = M(this, qt)) != null && c.length) ? Bg(M(this, qt), { query: o }) : void 0;
    return (await b(this, JA, yt).call(this, { path: i ? `/transaction/${i.id}/query` : "/query", method: "POST", body: { model: n, operation: r, plan: A, params: e, comments: s && Object.keys(s).length > 0 ? s : void 0 }, batchRequestIdx: t, fetch: a })).data;
  }
  async startTransaction(A) {
    return { ...await b(this, JA, yt).call(this, { path: "/transaction/start", method: "POST", body: A }), payload: void 0 };
  }
  async commitTransaction(A) {
    await b(this, JA, yt).call(this, { path: `/transaction/${A.id}/commit`, method: "POST" });
  }
  async rollbackTransaction(A) {
    await b(this, JA, yt).call(this, { path: `/transaction/${A.id}/rollback`, method: "POST" });
  }
  disconnect() {
    return Promise.resolve();
  }
  apiKey() {
    return M(this, Ht).apiKey;
  }
}, tr = new WeakMap(), Ht = new WeakMap(), nr = new WeakMap(), Kt = new WeakMap(), rr = new WeakMap(), qt = new WeakMap(), JA = new WeakSet(), yt = async function({ path: A, method: e, body: t, fetch: n = globalThis.fetch, batchRequestIdx: r }) {
  let i = await M(this, nr).request({ method: e, path: A, headers: M(this, Ht).build(), body: t, fetch: n });
  i.ok || await b(this, JA, dd).call(this, i, r);
  let a = await i.json();
  return typeof a.extensions == "object" && a.extensions !== null && b(this, JA, fd).call(this, a.extensions), a;
}, dd = async function(A, e) {
  let t = A.headers.get("Prisma-Error-Code"), n = await A.text(), r, i = n;
  try {
    r = JSON.parse(n);
  } catch {
    r = {};
  }
  typeof r.code == "string" && (t = r.code), typeof r.error == "string" ? i = r.error : typeof r.message == "string" ? i = r.message : typeof r.InvalidRequestError == "object" && r.InvalidRequestError !== null && typeof r.InvalidRequestError.reason == "string" && (i = r.InvalidRequestError.reason), i = i || `HTTP ${A.status}: ${A.statusText}`;
  let a = typeof r.meta == "object" && r.meta !== null ? r.meta : r;
  throw new _D.PrismaClientKnownRequestError(i, { clientVersion: M(this, tr), code: t ?? "P6000", batchRequestIdx: e, meta: a });
}, fd = function(A) {
  let e = A.logs ?? [];
  if (A.spans) M(this, rr).dispatchEngineSpans(A.spans, e, (t) => b(this, JA, Ka).call(this, t));
  else for (let t of e) b(this, JA, Ka).call(this, t);
}, Ka = function(A) {
  switch (A.level) {
    case "debug":
    case "trace":
      gd(A);
      break;
    case "error":
    case "warn":
    case "info": {
      M(this, Kt).emit(A.level, { timestamp: Ws(A.timestamp), message: A.attributes.message ?? "", target: A.target ?? "RemoteExecutor" });
      break;
    }
    case "query": {
      M(this, Kt).emit("query", { query: A.attributes.query ?? "", timestamp: Ws(A.timestamp), duration: A.attributes.duration_ms ?? 0, params: A.attributes.params ?? "", target: A.target ?? "RemoteExecutor" });
      break;
    }
    default:
      throw new Error(`Unexpected log level: ${A.level}`);
  }
}, Su), ir, lt, Jt, an, wd, hd, Uu, KD = (Uu = class {
  constructor(A) {
    P(this, an);
    P(this, ir);
    P(this, lt);
    P(this, Jt);
    K(this, ir, A), K(this, lt, /* @__PURE__ */ new Map());
  }
  async request({ method: A, path: e, headers: t, body: n, fetch: r }) {
    let i = new URL(e, M(this, ir)), a = b(this, an, wd).call(this, i);
    a && (t.Cookie = a), M(this, Jt) && (t["Accelerate-Query-Engine-Jwt"] = M(this, Jt));
    let o = await r(i.href, { method: A, body: n !== void 0 ? JSON.stringify(n) : void 0, headers: t });
    return gd(A, i, o.status, o.statusText), K(this, Jt, o.headers.get("Accelerate-Query-Engine-Jwt") ?? void 0), b(this, an, hd).call(this, i, o), o;
  }
}, ir = new WeakMap(), lt = new WeakMap(), Jt = new WeakMap(), an = new WeakSet(), wd = function(A) {
  let e = [], t = /* @__PURE__ */ new Date();
  for (let [n, r] of M(this, lt)) {
    if (r.expires && r.expires < t) {
      M(this, lt).delete(n);
      continue;
    }
    let i = r.domain ?? A.hostname, a = r.path ?? "/";
    A.hostname.endsWith(i) && A.pathname.startsWith(a) && e.push(vD(r.name, r.value));
  }
  return e.length > 0 ? e.join("; ") : void 0;
}, hd = function(A, e) {
  var n, r;
  let t = ((r = (n = e.headers).getSetCookie) == null ? void 0 : r.call(n)) || [];
  if (t.length === 0) {
    let i = e.headers.get("Set-Cookie");
    i && t.push(i);
  }
  for (let i of t) {
    let a = LD(i), o = a.domain ?? A.hostname, s = a.path ?? "/", c = `${o}:${s}:${a.name}`;
    M(this, lt).set(c, { name: a.name, value: a.value, domain: o, path: s, expires: a.expires });
  }
}, Uu), Ac = _A, qi = {}, qD = { async loadQueryCompiler(A) {
  let { clientVersion: e, compilerWasm: t } = A;
  if (t === void 0) throw new Ac.PrismaClientInitializationError("WASM query compiler was unexpectedly `undefined`", e);
  let n;
  return A.activeProvider === void 0 || qi[A.activeProvider] === void 0 ? (n = (async () => {
    let r = await t.getRuntime(), i = await t.getQueryCompilerWasmModule();
    if (i == null) throw new Ac.PrismaClientInitializationError("The loaded wasm module was unexpectedly `undefined` or `null` once loaded", e);
    let a = { [t.importName]: r }, o = new WebAssembly.Instance(i, a), s = o.exports.__wbindgen_start;
    return r.__wbg_set_wasm(o.exports), s(), r.QueryCompiler;
  })(), A.activeProvider !== void 0 && (qi[A.activeProvider] = n)) : n = qi[A.activeProvider], await n;
} }, JD = "P2038", ye = me("prisma:client:clientEngine"), Cd = globalThis;
Cd.PRISMA_WASM_PANIC_REGISTRY = { set_message(A) {
  throw new ZA.PrismaClientRustPanicError(A, cd);
} };
var $t, FA, ar, Ke, qe, xt, or, AA, nt, pd, md, Id, Mt, Gr, Fr, Bd, qa, Ja, $a, Ru, $D = (Ru = class {
  constructor(A, e) {
    P(this, AA);
    v(this, "name", "ClientEngine");
    P(this, $t);
    P(this, FA, { type: "disconnected" });
    P(this, ar);
    P(this, Ke);
    P(this, qe);
    P(this, xt);
    v(this, "config");
    v(this, "datamodel");
    v(this, "logEmitter");
    v(this, "logQueries");
    v(this, "logLevel");
    v(this, "tracingHelper");
    P(this, or);
    if (A.accelerateUrl !== void 0) K(this, Ke, { remote: !0, accelerateUrl: A.accelerateUrl });
    else if (A.adapter) K(this, Ke, { remote: !1, driverAdapterFactory: A.adapter }), ye("Using driver adapter: %O", A.adapter);
    else throw new ZA.PrismaClientInitializationError("PrismaClient requires a driver adapter to connect to your database, but none was provided. Pass one to the PrismaClient constructor, e.g. `new PrismaClient({ adapter })`. Learn more: https://pris.ly/d/driver-adapters", A.clientVersion, JD);
    K(this, ar, e ?? qD), this.config = A, this.logQueries = A.logQueries ?? !1, this.logLevel = A.logLevel ?? "error", this.logEmitter = A.logEmitter, this.datamodel = A.inlineSchema, this.tracingHelper = A.tracingHelper, K(this, qe, A.queryPlanCacheMaxSize === 0 ? void 0 : new kD(A.queryPlanCacheMaxSize)), K(this, xt, JB.deserialize(A.parameterizationSchema, (t) => {
      if (!Object.hasOwn(A.runtimeDataModel.enums, t)) return;
      let n = {};
      for (let r of A.runtimeDataModel.enums[t].values) n[r.name] = r.dbName ?? r.name;
      return n;
    })), A.enableDebugLogs && (this.logLevel = "debug"), this.logQueries && K(this, or, (t) => {
      this.logEmitter.emit("query", { ...t, params: An(t.params), target: "ClientEngine" });
    });
  }
  onBeforeExit() {
    throw new Error('"beforeExit" hook is not applicable to the client engine, it is only relevant and implemented for the binary engine. Please add your event listener to the `process` object directly instead.');
  }
  async start() {
    await b(this, AA, nt).call(this);
  }
  async stop() {
    switch (M(this, FA).type) {
      case "disconnected":
        return;
      case "connecting":
        return await M(this, FA).promise, await this.stop();
      case "connected": {
        let A = M(this, FA).engine, e = this.tracingHelper.runInChildSpan("disconnect", async () => {
          try {
            await A.executor.disconnect(), A.queryCompiler.free();
          } finally {
            K(this, FA, { type: "disconnected" });
          }
        });
        return K(this, FA, { type: "disconnecting", promise: e }), await e;
      }
      case "disconnecting":
        return await M(this, FA).promise;
    }
  }
  version() {
    return "unknown";
  }
  async transaction(A, e, t) {
    let n, { executor: r } = await b(this, AA, nt).call(this);
    try {
      if (A === "start") {
        let i = t;
        n = await r.startTransaction({ ...i, isolationLevel: b(this, AA, Ja).call(this, i.isolationLevel) });
      } else if (A === "commit") {
        let i = t;
        await r.commitTransaction(i);
      } else if (A === "rollback") {
        let i = t;
        await r.rollbackTransaction(i);
      } else Ii(A, "Invalid transaction action.");
    } catch (i) {
      throw b(this, AA, Mt).call(this, i);
    }
    return n ? { id: n.id, payload: void 0 } : void 0;
  }
  async request(A, { interactiveTransaction: e, customDataProxyFetch: t }) {
    var s, c;
    ye("sending request");
    let { executor: n, queryCompiler: r } = await b(this, AA, nt).call(this).catch((u) => {
      throw b(this, AA, Mt).call(this, u, JSON.stringify(A));
    }), i, a = {}, o = A.query;
    if (tc(A)) i = nc(A);
    else {
      let { parameterizedQuery: u, placeholderValues: l } = zB(A, M(this, xt)), d = JSON.stringify(u);
      a = l, o = u.query;
      let w = A.action !== "createMany" && A.action !== "createManyAndReturn", B = w ? (s = M(this, qe)) == null ? void 0 : s.getSingle(d) : void 0;
      B ? (ye("query plan cache hit"), i = B) : (ye("query plan cache miss"), i = b(this, AA, Bd).call(this, u, d, r), w && ((c = M(this, qe)) == null || c.setSingle(d, i)));
    }
    try {
      ye("query plan created", i);
      let u = await n.execute({ plan: i, model: A.modelName, operation: A.action, placeholderValues: a, transaction: e, batchIndex: void 0, customFetch: t == null ? void 0 : t(globalThis.fetch), queryInfo: { type: "single", modelName: A.modelName, action: A.action, query: o } });
      return ye("query plan executed"), { data: { [A.action]: u } };
    } catch (u) {
      throw b(this, AA, Mt).call(this, u, JSON.stringify(A));
    }
  }
  async requestBatch(A, { transaction: e, customDataProxyFetch: t }) {
    var w, B;
    if (A.length === 0) return [];
    let n = A[0].action, r = A[0].modelName, i = DD(A, e), a = JSON.stringify(i), { executor: o, queryCompiler: s } = await b(this, AA, nt).call(this).catch((C) => {
      throw b(this, AA, Mt).call(this, C, a);
    }), c = r === void 0, u, l = {}, d = A.map((C) => C.query);
    if (c) u = b(this, AA, qa).call(this, A, a, s);
    else {
      let { parameterizedBatch: C, placeholderValues: _ } = VB(i, M(this, xt)), O = JSON.stringify(C);
      l = _, d = C.batch.map((R) => R.query);
      let Q = (w = M(this, qe)) == null ? void 0 : w.getBatch(O);
      if (Q) ye("batch query plan cache hit"), u = Q;
      else {
        ye("batch query plan cache miss");
        try {
          u = b(this, AA, qa).call(this, C.batch, O, s), (B = M(this, qe)) == null || B.setBatch(O, u);
        } catch (R) {
          throw b(this, AA, Gr).call(this, R);
        }
      }
    }
    try {
      let C;
      switch ((e == null ? void 0 : e.kind) === "itx" && (C = e.options), u.type) {
        case "multi": {
          if ((e == null ? void 0 : e.kind) !== "itx") {
            let R = e == null ? void 0 : e.options, $ = { maxWait: (R == null ? void 0 : R.maxWait) ?? this.config.transactionOptions.maxWait, timeout: (R == null ? void 0 : R.timeout) ?? this.config.transactionOptions.timeout, isolationLevel: (R == null ? void 0 : R.isolationLevel) ?? this.config.transactionOptions.isolationLevel };
            C = await this.transaction("start", {}, $);
          }
          let _ = [], O = !1, Q;
          for (let [R, $] of u.plans.entries()) try {
            let fA = await o.execute({ plan: $, placeholderValues: l, model: A[R].modelName, operation: A[R].action, batchIndex: R, transaction: C, customFetch: t == null ? void 0 : t(globalThis.fetch), queryInfo: { type: "single", modelName: A[R].modelName, action: A[R].action, query: d[R] } });
            _.push({ data: { [A[R].action]: fA } });
          } catch (fA) {
            if (Q ?? (Q = (e == null ? void 0 : e.kind) !== "batch" && A.every((Z) => Z.action === "findUnique" || Z.action === "findUniqueOrThrow")), _.push(fA), O = !0, !Q) break;
          }
          return C !== void 0 && (e == null ? void 0 : e.kind) !== "itx" && (O ? await this.transaction("rollback", {}, C) : await this.transaction("commit", {}, C)), _;
        }
        case "compacted": {
          if (!A.every((O) => O.action === n && O.modelName === r)) {
            let O = A.map((R) => R.action).join(", "), Q = A.map((R) => R.modelName).join(", ");
            throw new Error(`Internal error: All queries in a compacted batch must have the same action and model name, but received actions: [${O}] and model names: [${Q}]. This indicates a bug in the client. Please report this issue to the Prisma team with your query details.`);
          }
          if (r === void 0) throw new Error("Internal error: A compacted batch cannot contain raw queries. This indicates a bug in the client. Please report this issue to the Prisma team with your query details.");
          let _ = await o.execute({ plan: u.plan, placeholderValues: l, model: r, operation: n, batchIndex: void 0, transaction: C, customFetch: t == null ? void 0 : t(globalThis.fetch), queryInfo: { type: "compacted", action: n, modelName: r, queries: d } });
          return jm(_, u, l).map((O) => ({ data: { [n]: O } }));
        }
      }
    } catch (C) {
      throw b(this, AA, Mt).call(this, C, a);
    }
  }
  async apiKey() {
    let { executor: A } = await b(this, AA, nt).call(this);
    return A.apiKey();
  }
}, $t = new WeakMap(), FA = new WeakMap(), ar = new WeakMap(), Ke = new WeakMap(), qe = new WeakMap(), xt = new WeakMap(), or = new WeakMap(), AA = new WeakSet(), nt = async function() {
  switch (M(this, FA).type) {
    case "disconnected": {
      let A = this.tracingHelper.runInChildSpan("connect", async () => {
        let e, t;
        try {
          e = await b(this, AA, pd).call(this), t = await b(this, AA, md).call(this, e);
        } catch (r) {
          throw K(this, FA, { type: "disconnected" }), t == null || t.free(), await (e == null ? void 0 : e.disconnect()), r;
        }
        let n = { executor: e, queryCompiler: t };
        return K(this, FA, { type: "connected", engine: n }), n;
      });
      return K(this, FA, { type: "connecting", promise: A }), await A;
    }
    case "connecting":
      return await M(this, FA).promise;
    case "connected":
      return M(this, FA).engine;
    case "disconnecting":
      return await M(this, FA).promise, await b(this, AA, nt).call(this);
  }
}, pd = async function() {
  return M(this, Ke).remote ? new HD({ clientVersion: this.config.clientVersion, accelerateUrl: M(this, Ke).accelerateUrl, logEmitter: this.logEmitter, logLevel: this.logLevel, logQueries: this.logQueries, tracingHelper: this.tracingHelper, sqlCommenters: this.config.sqlCommenters }) : await ND.connect({ driverAdapterFactory: M(this, Ke).driverAdapterFactory, tracingHelper: this.tracingHelper, transactionOptions: { ...this.config.transactionOptions, isolationLevel: b(this, AA, Ja).call(this, this.config.transactionOptions.isolationLevel) }, onQuery: M(this, or), provider: this.config.activeProvider, sqlCommenters: this.config.sqlCommenters });
}, md = async function(A) {
  let e = M(this, $t);
  e === void 0 && (e = await M(this, ar).loadQueryCompiler(this.config), K(this, $t, e));
  let { provider: t, connectionInfo: n } = await A.getConnectionInfo();
  try {
    return b(this, AA, Fr).call(this, () => new e({ datamodel: this.datamodel, provider: t, connectionInfo: n }), void 0, !1);
  } catch (r) {
    throw b(this, AA, Id).call(this, r);
  }
}, Id = function(A) {
  if (A instanceof ZA.PrismaClientRustPanicError) return A;
  try {
    let e = JSON.parse(A.message);
    return new ZA.PrismaClientInitializationError(e.message, this.config.clientVersion, e.error_code);
  } catch {
    return A;
  }
}, Mt = function(A, e) {
  var t;
  if (A instanceof ZA.PrismaClientInitializationError) return A;
  if (A.code === "GenericFailure" && ((t = A.message) != null && t.startsWith("PANIC:"))) return new ZA.PrismaClientRustPanicError(ec(this, A.message, e), this.config.clientVersion);
  if (A instanceof Oe) return new ZA.PrismaClientKnownRequestError(A.message, { code: A.code, meta: A.meta, clientVersion: this.config.clientVersion });
  try {
    let n = JSON.parse(A);
    return new ZA.PrismaClientUnknownRequestError(`${n.message}
${n.backtrace}`, { clientVersion: this.config.clientVersion });
  } catch {
    return A;
  }
}, Gr = function(A) {
  return A instanceof ZA.PrismaClientRustPanicError ? A : typeof A.message == "string" && typeof A.code == "string" ? new ZA.PrismaClientKnownRequestError(A.message, { code: A.code, meta: A.meta, clientVersion: this.config.clientVersion }) : typeof A.message == "string" ? new ZA.PrismaClientUnknownRequestError(A.message, { clientVersion: this.config.clientVersion }) : A;
}, Fr = function(A, e, t = !0) {
  let n = Cd.PRISMA_WASM_PANIC_REGISTRY.set_message, r;
  Vt.PRISMA_WASM_PANIC_REGISTRY.set_message = (i) => {
    r = i;
  };
  try {
    return A();
  } finally {
    if (Vt.PRISMA_WASM_PANIC_REGISTRY.set_message = n, r) throw K(this, $t, void 0), t && this.stop().catch((i) => ye("failed to disconnect:", i)), new ZA.PrismaClientRustPanicError(ec(this, r, e), this.config.clientVersion);
  }
}, Bd = function(A, e, t) {
  try {
    return b(this, AA, Fr).call(this, () => b(this, AA, $a).call(this, { queries: [A], execute: () => t.compile(e) }));
  } catch (n) {
    throw b(this, AA, Gr).call(this, n);
  }
}, qa = function(A, e, t) {
  if (A.every(tc)) return { type: "multi", plans: A.map((n) => nc(n)) };
  try {
    return b(this, AA, Fr).call(this, () => b(this, AA, $a).call(this, { queries: A, execute: () => t.compileBatch(e) }));
  } catch (n) {
    throw b(this, AA, Gr).call(this, n);
  }
}, Ja = function(A) {
  switch (A) {
    case void 0:
      return;
    case "ReadUncommitted":
      return "READ UNCOMMITTED";
    case "ReadCommitted":
      return "READ COMMITTED";
    case "RepeatableRead":
      return "REPEATABLE READ";
    case "Serializable":
      return "SERIALIZABLE";
    case "Snapshot":
      return "SNAPSHOT";
    default:
      throw new ZA.PrismaClientKnownRequestError(`Inconsistent column data: Conversion failed: Invalid isolation level \`${A}\``, { code: "P2023", clientVersion: this.config.clientVersion, meta: { providedIsolationLevel: A } });
  }
}, $a = function({ queries: A, execute: e }) {
  return this.tracingHelper.runInChildSpan({ name: "compile", attributes: { models: A.map((t) => t.modelName).filter((t) => t !== void 0), actions: A.map((t) => t.action) } }, e);
}, Ru);
function ec(A, e, t) {
  return bD({ binaryTarget: void 0, title: e, version: A.config.clientVersion, engineVersion: "unknown", database: A.config.activeProvider, query: t });
}
function tc(A) {
  return A.action === "queryRaw" || A.action === "executeRaw";
}
function nc(A) {
  let e = A.query.arguments.query, { args: t, argTypes: n } = ID(A.query.arguments.parameters);
  return { type: A.action === "queryRaw" ? "query" : "execute", args: { type: "rawSql", sql: e, args: t, argTypes: n } };
}
function xD(A) {
  return new $D(A);
}
var jD = (A) => ({ command: A }), zD = _A, VD = (A) => A.strings.reduce((e, t, n) => `${e}@P${n}${t}`), rc = _A;
function fn(A, e) {
  try {
    return ic(A, "fast", e);
  } catch (t) {
    if (t instanceof TypeError) return ic(A, "slow", e);
    throw t;
  }
}
function ic(A, e, t) {
  return JSON.stringify(A.map((n) => Dd(n, e, t)));
}
function Dd(A, e, t) {
  if (Array.isArray(A)) return A.map((n) => Dd(n, e, t));
  if (typeof A == "bigint") return { prisma__type: "bigint", prisma__value: A.toString() };
  if (Bo(A)) {
    if (!Do(A)) throw new rc.PrismaClientValidationError("Provided Date object is invalid", { clientVersion: t });
    return { prisma__type: "date", prisma__value: A.toJSON() };
  }
  if (rc.Decimal.isDecimal(A)) return { prisma__type: "decimal", prisma__value: A.toJSON() };
  if (Buffer.isBuffer(A)) return { prisma__type: "bytes", prisma__value: A.toString("base64") };
  if (ZD(A)) return { prisma__type: "bytes", prisma__value: Buffer.from(A).toString("base64") };
  if (ArrayBuffer.isView(A)) {
    let { buffer: n, byteOffset: r, byteLength: i } = A;
    return { prisma__type: "bytes", prisma__value: Buffer.from(n, r, i).toString("base64") };
  }
  return typeof A == "object" && e === "slow" ? Qd(A) : A;
}
function ZD(A) {
  return A instanceof ArrayBuffer || A instanceof SharedArrayBuffer ? !0 : typeof A == "object" && A !== null ? A[Symbol.toStringTag] === "ArrayBuffer" || A[Symbol.toStringTag] === "SharedArrayBuffer" : !1;
}
function Qd(A) {
  if (typeof A != "object" || A === null) return A;
  if (typeof A.toJSON == "function") return A.toJSON();
  if (Array.isArray(A)) return A.map(ac);
  let e = {};
  for (let t of Object.keys(A)) e[t] = ac(A[t]);
  return e;
}
function ac(A) {
  return typeof A == "bigint" ? A.toString() : Qd(A);
}
var XD = /^(\s*alter\s)/i, oc = me("prisma:client");
function sc(A, e, t, n) {
  if (!(A !== "postgresql" && A !== "cockroachdb") && t.length > 0 && XD.exec(e)) throw new Error(`Running ALTER using ${n} is not supported
Using the example below you can still execute your query with Prisma, but please note that it is vulnerable to SQL injection attacks and requires you to take care of input sanitization.

Example:
  await prisma.$executeRawUnsafe(\`ALTER USER prisma WITH PASSWORD '\${password}'\`)

More Information: https://pris.ly/d/execute-raw
`);
}
var cc = ({ clientMethod: A, activeProvider: e, clientVersion: t }) => (n) => {
  let r = "", i;
  if (og(n)) r = n.sql, i = { values: fn(n.values, t), __prismaRawParameters__: !0 };
  else if (Array.isArray(n)) {
    let [a, ...o] = n;
    r = a, i = { values: fn(o || [], t), __prismaRawParameters__: !0 };
  } else switch (e) {
    case "sqlite":
    case "mysql": {
      r = n.sql, i = { values: fn(n.values, t), __prismaRawParameters__: !0 };
      break;
    }
    case "cockroachdb":
    case "postgresql":
    case "postgres": {
      r = n.text, i = { values: fn(n.values, t), __prismaRawParameters__: !0 };
      break;
    }
    case "sqlserver": {
      r = VD(n), i = { values: fn(n.values, t), __prismaRawParameters__: !0 };
      break;
    }
    default:
      throw new Error(`The ${e} provider does not support ${A}`);
  }
  return i != null && i.values ? oc(`prisma.${A}(${r}, ${i.values})`) : oc(`prisma.${A}(${r})`), { query: r, parameters: i };
}, WD = { requestArgsToMiddlewareArgs(A) {
  return [A.strings, ...A.values];
}, middlewareArgsToRequestArgs(A) {
  let [e, ...t] = A;
  return new zD.Sql(e, t);
} }, AQ = { requestArgsToMiddlewareArgs(A) {
  return [A];
}, middlewareArgsToRequestArgs(A) {
  return A[0];
} };
function uc(A) {
  return function(e, t) {
    let n, r = (i = A) => {
      try {
        return i === void 0 || (i == null ? void 0 : i.kind) === "itx" ? n ?? (n = lc(e(i))) : lc(e(i));
      } catch (a) {
        return Promise.reject(a);
      }
    };
    return { get spec() {
      return t;
    }, then(i, a) {
      return r().then(i, a);
    }, catch(i) {
      return r().catch(i);
    }, finally(i) {
      return r().finally(i);
    }, requestTransaction(i) {
      let a = r(i);
      return a.requestTransaction ? a.requestTransaction(i) : a;
    }, [Symbol.toStringTag]: "PrismaPromise" };
  };
}
function lc(A) {
  return typeof A.then == "function" ? A : Promise.resolve(A);
}
var eQ = { version: "7.10.1" }, tQ = eQ.version.split(".")[0], nQ = "PRISMA_INSTRUMENTATION", rQ = `V${tQ}_PRISMA_INSTRUMENTATION`, gc = globalThis;
function iQ() {
  var e;
  let A = gc[rQ];
  return A != null && A.helper ? A.helper : (e = gc[nQ]) == null ? void 0 : e.helper;
}
var aQ = { isEnabled() {
  return !1;
}, getTraceParent() {
  return "00-10-10-00";
}, dispatchEngineSpans(A, e, t) {
  for (let n of e) t(n);
}, getActiveContext() {
}, runInChildSpan(A, e) {
  return e();
} }, oQ = class {
  isEnabled() {
    return this.getTracingHelper().isEnabled();
  }
  getTraceParent(A) {
    return this.getTracingHelper().getTraceParent(A);
  }
  dispatchEngineSpans(A, e, t) {
    return this.getTracingHelper().dispatchEngineSpans(A, e, t);
  }
  getActiveContext() {
    return this.getTracingHelper().getActiveContext();
  }
  runInChildSpan(A, e) {
    return this.getTracingHelper().runInChildSpan(A, e);
  }
  getTracingHelper() {
    return iQ() ?? aQ;
  }
};
function sQ() {
  return new oQ();
}
function cQ(A, e = () => {
}) {
  let t, n = new Promise((r) => t = r);
  return { then(r) {
    return --A === 0 && t(e()), r == null ? void 0 : r(n);
  } };
}
function uQ(A) {
  return typeof A == "string" ? A : A.reduce((e, t) => {
    let n = typeof t == "string" ? t : t.level;
    return n === "query" ? e : e && (t === "info" || e === "info") ? "info" : n;
  }, void 0);
}
var lQ = _A;
function dc(A) {
  if (A.action !== "findUnique" && A.action !== "findUniqueOrThrow") return;
  let e = [];
  return A.modelName && e.push(A.modelName), A.query.arguments && e.push(xa(A.query.arguments)), e.push(xa(A.query.selection)), e.join("");
}
function xa(A) {
  return `(${Object.keys(A).sort().map((e) => {
    let t = A[e];
    return typeof t == "object" && t !== null ? `(${e} ${xa(t)})` : e;
  }).join(" ")})`;
}
var gQ = { aggregate: !1, aggregateRaw: !1, createMany: !0, createManyAndReturn: !0, createOne: !0, deleteMany: !0, deleteOne: !0, executeRaw: !0, findFirst: !1, findFirstOrThrow: !1, findMany: !1, findRaw: !1, findUnique: !1, findUniqueOrThrow: !1, groupBy: !1, queryRaw: !1, runCommandRaw: !0, updateMany: !0, updateManyAndReturn: !0, updateOne: !0, upsertOne: !0 };
function fc(A) {
  return gQ[A];
}
var dQ = class {
  constructor(A) {
    v(this, "batches");
    v(this, "tickActive", !1);
    this.options = A, this.batches = {};
  }
  request(A) {
    let e = this.options.batchBy(A);
    return e ? (this.batches[e] || (this.batches[e] = [], this.tickActive || (this.tickActive = !0, process.nextTick(() => {
      this.dispatchBatches(), this.tickActive = !1;
    }))), new Promise((t, n) => {
      this.batches[e].push({ request: A, resolve: t, reject: n });
    })) : this.options.singleLoader(A);
  }
  dispatchBatches() {
    for (let A in this.batches) {
      let e = this.batches[A];
      delete this.batches[A], e.length === 1 ? this.options.singleLoader(e[0].request).then((t) => {
        t instanceof Error ? e[0].reject(t) : e[0].resolve(t);
      }).catch((t) => {
        e[0].reject(t);
      }) : (e.sort((t, n) => this.options.batchOrder(t.request, n.request)), this.options.batchLoader(e.map((t) => t.request)).then((t) => {
        if (t instanceof Error) for (let n = 0; n < e.length; n++) e[n].reject(t);
        else for (let n = 0; n < e.length; n++) {
          let r = t[n];
          r instanceof Error ? e[n].reject(r) : e[n].resolve(r);
        }
      }).catch((t) => {
        for (let n = 0; n < e.length; n++) e[n].reject(t);
      }));
    }
  }
  get [Symbol.toStringTag]() {
    return "DataLoader";
  }
}, fQ = _A;
function rt(A, e) {
  if (e === null) return e;
  switch (A) {
    case "bigint":
      return BigInt(e);
    case "bytes":
      return new Uint8Array(Buffer.from(e, "base64"));
    case "decimal":
      return new fQ.Decimal(e);
    case "datetime":
    case "date":
      return new Date(e);
    case "time":
      return /* @__PURE__ */ new Date(`1970-01-01T${e}Z`);
    case "bigint-array":
      return e.map((t) => rt("bigint", t));
    case "bytes-array":
      return e.map((t) => rt("bytes", t));
    case "decimal-array":
      return e.map((t) => rt("decimal", t));
    case "datetime-array":
      return e.map((t) => rt("datetime", t));
    case "date-array":
      return e.map((t) => rt("date", t));
    case "time-array":
      return e.map((t) => rt("time", t));
    default:
      return e;
  }
}
function Ed(A) {
  let e = [], t = wQ(A);
  for (let n = 0; n < A.rows.length; n++) {
    let r = A.rows[n], i = { ...t };
    for (let a = 0; a < r.length; a++) i[A.columns[a]] = rt(A.types[a], r[a]);
    e.push(i);
  }
  return e;
}
function wQ(A) {
  let e = {};
  for (let t = 0; t < A.columns.length; t++) e[A.columns[t]] = null;
  return e;
}
function hQ(A, e) {
  var i;
  let { schema: t, name: n } = CQ(e), r = Object.entries(A.models).filter(([a, o]) => (o.dbName ?? a) === n);
  if (r.length <= 1) return (i = r[0]) == null ? void 0 : i[0];
  if (t !== void 0) {
    let a = r.filter(([, o]) => o.schema === t);
    if (a.length === 1) return a[0][0];
  }
}
function CQ(A) {
  let e = A.lastIndexOf(".");
  return e === -1 ? { schema: void 0, name: A } : { schema: A.slice(0, e), name: A.slice(e + 1) };
}
var pQ = me("prisma:client:request_handler"), mQ = class {
  constructor(A, e) {
    v(this, "client");
    v(this, "dataloader");
    v(this, "logEmitter");
    this.logEmitter = e, this.client = A, this.dataloader = new dQ({ batchLoader: Lm(async ({ requests: t, customDataProxyFetch: n }) => {
      let { transaction: r, otelParentCtx: i } = t[0], a = t.map((c) => c.protocolQuery), o = this.client._tracingHelper.getTraceParent(i), s = t.some((c) => fc(c.protocolQuery.action));
      return (await this.client._engine.requestBatch(a, { traceparent: o, transaction: IQ(r), containsWrite: s, customDataProxyFetch: n })).map((c, u) => {
        if (c instanceof Error) return c;
        try {
          return this.mapQueryEngineResult(t[u], c);
        } catch (l) {
          return l;
        }
      });
    }), singleLoader: async (t) => {
      var i;
      let n = ((i = t.transaction) == null ? void 0 : i.kind) === "itx" ? yd(t.transaction) : void 0, r = await this.client._engine.request(t.protocolQuery, { traceparent: this.client._tracingHelper.getTraceParent(), interactiveTransaction: n, isWrite: fc(t.protocolQuery.action), customDataProxyFetch: t.customDataProxyFetch });
      return this.mapQueryEngineResult(t, r);
    }, batchBy: (t) => {
      var n, r;
      if (((n = t.transaction) == null ? void 0 : n.kind) === "itx") {
        let i = dc(t.protocolQuery);
        return `itx-${t.transaction.id}${i ? `-${i}` : ""}`;
      }
      return (r = t.transaction) != null && r.id ? `transaction-${t.transaction.id}` : dc(t.protocolQuery);
    }, batchOrder(t, n) {
      var r, i;
      return ((r = t.transaction) == null ? void 0 : r.kind) === "batch" && ((i = n.transaction) == null ? void 0 : i.kind) === "batch" ? t.transaction.index - n.transaction.index : 0;
    } });
  }
  async request(A) {
    try {
      return await this.dataloader.request(A);
    } catch (e) {
      let { clientMethod: t, callsite: n, transaction: r, args: i, modelName: a } = A;
      this.handleAndLogRequestError({ error: e, clientMethod: t, callsite: n, transaction: r, args: i, modelName: a, globalOmit: A.globalOmit });
    }
  }
  mapQueryEngineResult({ dataPath: A, unpacker: e }, t) {
    let n = t == null ? void 0 : t.data, r = this.unpack(n, A, e);
    return process.env.PRISMA_CLIENT_GET_TIME ? { data: r } : r;
  }
  handleAndLogRequestError(A) {
    try {
      this.handleRequestError(A);
    } catch (e) {
      throw this.logEmitter && this.logEmitter.emit("error", { message: e.message, target: A.clientMethod, timestamp: /* @__PURE__ */ new Date() }), e;
    }
  }
  handleRequestError({ error: A, clientMethod: e, callsite: t, transaction: n, args: r, modelName: i, globalOmit: a }) {
    if (pQ(A), BQ(A, n)) throw A;
    if (A instanceof EA.PrismaClientKnownRequestError && DQ(A)) {
      let s = Md(A.meta);
      Vl({ args: r, errors: [s], callsite: t, errorFormat: this.client._errorFormat, originalMethod: e, clientVersion: this.client._clientVersion, globalOmit: a });
    }
    let o = A.message;
    if (t && (o = Ll({ callsite: t, originalMethod: e, isPanic: A.isPanic, showColors: this.client._errorFormat === "pretty", message: o })), o = this.sanitizeMessage(o), A.code) {
      let s = this.resolveErrorMeta(A.meta, A.code, i);
      throw new EA.PrismaClientKnownRequestError(o, { code: A.code, clientVersion: this.client._clientVersion, meta: s, batchRequestIdx: A.batchRequestIdx });
    } else {
      if (A.isPanic) throw new EA.PrismaClientRustPanicError(o, this.client._clientVersion);
      if (A instanceof EA.PrismaClientUnknownRequestError) throw new EA.PrismaClientUnknownRequestError(o, { clientVersion: this.client._clientVersion, batchRequestIdx: A.batchRequestIdx });
      if (A instanceof EA.PrismaClientInitializationError) throw new EA.PrismaClientInitializationError(o, this.client._clientVersion);
      if (A instanceof EA.PrismaClientRustPanicError) throw new EA.PrismaClientRustPanicError(o, this.client._clientVersion);
    }
    throw A.clientVersion = this.client._clientVersion, A;
  }
  resolveErrorMeta(A, e, t) {
    if (e !== "P2002" || typeof (A == null ? void 0 : A.table) != "string") return t ? { modelName: t, ...A } : A;
    let n = { ...A };
    delete n.table;
    let r = hQ(this.client._runtimeDataModel, A.table) ?? (typeof n.modelName == "string" ? n.modelName : t);
    return r !== void 0 ? { ...n, modelName: r } : n;
  }
  sanitizeMessage(A) {
    return this.client._errorFormat && this.client._errorFormat !== "pretty" ? Ca(A) : A;
  }
  unpack(A, e, t) {
    if (!A || (A.data && (A = A.data), !A)) return A;
    let n = Object.keys(A)[0], r = Object.values(A)[0], i = QQ(e), a = lg(r, i), o = n === "queryRaw" ? Ed(a) : Ct(a);
    return t ? t(o) : o;
  }
  get [Symbol.toStringTag]() {
    return "RequestHandler";
  }
};
function IQ(A) {
  if (A) {
    if (A.kind === "batch") return { kind: "batch", options: { isolationLevel: A.isolationLevel, maxWait: A.maxWait, timeout: A.timeout } };
    if (A.kind === "itx") return { kind: "itx", options: yd(A) };
    Ii(A, "Unknown transaction kind");
  }
}
function yd(A) {
  return { id: A.id, payload: A.payload };
}
function BQ(A, e) {
  return (0, lQ.hasBatchIndex)(A) && (e == null ? void 0 : e.kind) === "batch" && A.batchRequestIdx !== e.index;
}
function DQ(A) {
  return A.code === "P2009" || A.code === "P2012";
}
function Md(A) {
  if (A.kind === "Union") return { kind: "Union", errors: A.errors.map(Md) };
  if (Array.isArray(A.selectionPath)) {
    let [, ...e] = A.selectionPath;
    return { ...A, selectionPath: e };
  }
  return A;
}
function QQ(A) {
  let e = [];
  for (let t = 1; t < A.length; t += 2) e.push(A[t]);
  return e;
}
var wc = cd, EQ = Qe(pl()), hA = class extends Error {
  constructor(A) {
    super(A + `
Read more at https://pris.ly/d/client-constructor`), this.name = "PrismaClientConstructorValidationError";
  }
  get [Symbol.toStringTag]() {
    return "PrismaClientConstructorValidationError";
  }
};
vl(hA, "PrismaClientConstructorValidationError");
var hc = ["errorFormat", "adapter", "accelerateUrl", "log", "transactionOptions", "omit", "comments", "queryPlanCacheMaxSize", "__internal"], Cc = ["pretty", "colorless", "minimal"], pc = ["info", "query", "warn", "error"], yQ = { adapter: () => {
}, accelerateUrl: (A) => {
  if (A !== void 0) {
    if (typeof A != "string") throw new hA(`Invalid value ${JSON.stringify(A)} for "accelerateUrl" provided to PrismaClient constructor.`);
    if (A.trim().length === 0) throw new hA('"accelerateUrl" provided to PrismaClient constructor must be a non-empty string.');
  }
}, errorFormat: (A) => {
  if (A) {
    if (typeof A != "string") throw new hA(`Invalid value ${JSON.stringify(A)} for "errorFormat" provided to PrismaClient constructor.`);
    if (!Cc.includes(A)) {
      let e = yn(A, Cc);
      throw new hA(`Invalid errorFormat ${A} provided to PrismaClient constructor.${e}`);
    }
  }
}, log: (A) => {
  if (!A) return;
  if (!Array.isArray(A)) throw new hA(`Invalid value ${JSON.stringify(A)} for "log" provided to PrismaClient constructor.`);
  function e(t) {
    if (typeof t == "string" && !pc.includes(t)) {
      let n = yn(t, pc);
      throw new hA(`Invalid log level "${t}" provided to PrismaClient constructor.${n}`);
    }
  }
  for (let t of A) {
    e(t);
    let n = { level: e, emit: (r) => {
      let i = ["stdout", "event"];
      if (!i.includes(r)) {
        let a = yn(r, i);
        throw new hA(`Invalid value ${JSON.stringify(r)} for "emit" in logLevel provided to PrismaClient constructor.${a}`);
      }
    } };
    if (t && typeof t == "object") for (let [r, i] of Object.entries(t)) if (n[r]) n[r](i);
    else throw new hA(`Invalid property ${r} for "log" provided to PrismaClient constructor`);
  }
}, transactionOptions: (A) => {
  if (!A) return;
  let e = A.maxWait;
  if (e != null && e <= 0) throw new hA(`Invalid value ${e} for maxWait in "transactionOptions" provided to PrismaClient constructor. maxWait needs to be greater than 0`);
  let t = A.timeout;
  if (t != null && t <= 0) throw new hA(`Invalid value ${t} for timeout in "transactionOptions" provided to PrismaClient constructor. timeout needs to be greater than 0`);
}, omit: (A, e) => {
  if (typeof A != "object") throw new hA('"omit" option is expected to be an object.');
  if (A === null) throw new hA('"omit" option can not be `null`');
  let t = [];
  for (let [n, r] of Object.entries(A)) {
    let i = kQ(n, e.runtimeDataModel);
    if (!i) {
      t.push({ kind: "UnknownModel", modelKey: n });
      continue;
    }
    for (let [a, o] of Object.entries(r)) {
      let s = i.fields.find((c) => c.name === a);
      if (!s) {
        t.push({ kind: "UnknownField", modelKey: n, fieldName: a });
        continue;
      }
      if (s.relationName) {
        t.push({ kind: "RelationInOmit", modelKey: n, fieldName: a });
        continue;
      }
      typeof o != "boolean" && t.push({ kind: "InvalidFieldValue", modelKey: n, fieldName: a });
    }
  }
  if (t.length > 0) throw new hA(_Q(A, t));
}, queryPlanCacheMaxSize: (A) => {
  if (A !== void 0) {
    if (typeof A != "number") throw new hA(`Invalid value ${JSON.stringify(A)} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Expected a number.`);
    if (!Number.isInteger(A)) throw new hA(`Invalid value ${A} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Expected an integer.`);
    if (A < 0) throw new hA(`Invalid value ${A} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Cache size needs to be greater or equal to 0.`);
  }
}, comments: (A) => {
  if (A !== void 0) {
    if (!Array.isArray(A)) throw new hA(`Invalid value ${JSON.stringify(A)} for "comments" provided to PrismaClient constructor. Expected an array of SQL commenter plugins.`);
    for (let e = 0; e < A.length; e++) if (typeof A[e] != "function") throw new hA(`Invalid value at index ${e} for "comments" provided to PrismaClient constructor. Each plugin must be a function.`);
  }
}, __internal: (A) => {
  if (!A) return;
  let e = ["debug", "engine", "configOverride"];
  if (typeof A != "object") throw new hA(`Invalid value ${JSON.stringify(A)} for "__internal" to PrismaClient constructor`);
  for (let [t] of Object.entries(A)) if (!e.includes(t)) {
    let n = yn(t, e);
    throw new hA(`Invalid property ${JSON.stringify(t)} for "__internal" provided to PrismaClient constructor.${n}`);
  }
} };
function MQ(A) {
  let e = A.adapter !== void 0, t = A.accelerateUrl !== void 0;
  if (e && t) throw new hA('The "adapter" and "accelerateUrl" options are mutually exclusive. Please provide only one of them.');
  if (!e && !t) throw new hA(`PrismaClient requires a driver adapter to connect to your database, but none was provided.

Pass a driver adapter to the PrismaClient constructor, for example:

  import { PrismaPg } from '@prisma/adapter-pg'
  import { PrismaClient } from './generated/prisma/client'

  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
  const prisma = new PrismaClient({ adapter })

Learn more about driver adapters: https://pris.ly/d/driver-adapters

If you use Prisma Accelerate instead of connecting to your database directly, pass \`accelerateUrl\` to the PrismaClient constructor instead of \`adapter\`.`);
}
function bQ(A, e) {
  for (let [t, n] of Object.entries(A)) {
    if (!hc.includes(t)) {
      let r = yn(t, hc);
      throw new hA(`Unknown property ${t} provided to PrismaClient constructor.${r}`);
    }
    yQ[t](n, e);
  }
  MQ(A);
}
function yn(A, e) {
  if (e.length === 0 || typeof A != "string") return "";
  let t = NQ(A, e);
  return t ? ` Did you mean "${t}"?` : "";
}
function NQ(A, e) {
  if (e.length === 0) return null;
  let t = e.map((r) => ({ value: r, distance: (0, EQ.default)(A, r) }));
  t.sort((r, i) => r.distance < i.distance ? -1 : 1);
  let n = t[0];
  return n.distance < 3 ? n.value : null;
}
function kQ(A, e) {
  return mc(e.models, A) ?? mc(e.types, A);
}
function mc(A, e) {
  let t = Object.keys(A).find((n) => pi(n) === e);
  if (t) return A[t];
}
function _Q(A, e) {
  var i, a, o, s;
  let t = bo(A);
  for (let c of e) switch (c.kind) {
    case "UnknownModel":
      (i = t.arguments.getField(c.modelKey)) == null || i.markAsError(), t.addErrorMessage(() => `Unknown model name: ${c.modelKey}.`);
      break;
    case "UnknownField":
      (a = t.arguments.getDeepField([c.modelKey, c.fieldName])) == null || a.markAsError(), t.addErrorMessage(() => `Model "${c.modelKey}" does not have a field named "${c.fieldName}".`);
      break;
    case "RelationInOmit":
      (o = t.arguments.getDeepField([c.modelKey, c.fieldName])) == null || o.markAsError(), t.addErrorMessage(() => 'Relations are already excluded by default and can not be specified in "omit".');
      break;
    case "InvalidFieldValue":
      (s = t.arguments.getDeepFieldValue([c.modelKey, c.fieldName])) == null || s.markAsError(), t.addErrorMessage(() => "Omit field option value must be a boolean.");
      break;
  }
  let { message: n, args: r } = zl(t, "colorless");
  return `Error validating "omit" option:

${r}

${n}`;
}
var vQ = _A;
function OQ(A) {
  return A.length === 0 ? Promise.resolve([]) : new Promise((e, t) => {
    let n = new Array(A.length), r = null, i = !1, a = 0, o = () => {
      i || (a++, a === A.length && (i = !0, r ? t(r) : e(n)));
    }, s = (c) => {
      i || (i = !0, t(c));
    };
    for (let c = 0; c < A.length; c++) A[c].then((u) => {
      n[c] = u, o();
    }, (u) => {
      if (!(0, vQ.hasBatchIndex)(u)) {
        s(u);
        return;
      }
      u.batchRequestIdx === c ? s(u) : (r || (r = u), o());
    });
  });
}
var Bt = me("prisma:client");
typeof globalThis == "object" && (globalThis.NODE_CLIENT = !0);
var LQ = { requestArgsToMiddlewareArgs: (A) => A, middlewareArgsToRequestArgs: (A) => A }, bd = Symbol.for("prisma.client.transaction.scope_context");
function Ic(A) {
  let e = A[bd];
  if (e === void 0) return { kind: "top-level" };
  if (SQ(e)) return e;
  throw new Error("Internal error: inconsistent transaction scope context.");
}
function SQ(A) {
  if (typeof A != "object" || A === null) return !1;
  let e = A;
  return e.kind === "nested" && typeof e.txId == "string" && typeof e.scopeId == "string" && UQ(e.scopeState);
}
function UQ(A) {
  return typeof A != "object" || A === null ? !1 : Array.isArray(A.stack);
}
function RQ() {
  var A;
  return typeof ((A = globalThis.crypto) == null ? void 0 : A.randomUUID) == "function" ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
var TQ = { id: 0, nextId() {
  return ++this.id;
} };
function PQ(A) {
  class e {
    constructor(n) {
      v(this, "_originalClient", this);
      v(this, "_runtimeDataModel");
      v(this, "_requestHandler");
      v(this, "_connectionPromise");
      v(this, "_disconnectionPromise");
      v(this, "_engineConfig");
      v(this, "_accelerateEngineConfig");
      v(this, "_clientVersion");
      v(this, "_errorFormat");
      v(this, "_tracingHelper");
      v(this, "_previewFeatures");
      v(this, "_activeProvider");
      v(this, "_globalOmit");
      v(this, "_extensions");
      v(this, "_engine");
      v(this, "_appliedParent");
      v(this, "_createPrismaPromise", uc());
      v(this, "$extends", Dm);
      var a, o, s, c, u;
      if (!n) throw new EA.PrismaClientInitializationError(`PrismaClient was instantiated without any options. A driver adapter is required to connect to your database.

Pass a driver adapter to the PrismaClient constructor, for example:

  import { PrismaPg } from '@prisma/adapter-pg'
  import { PrismaClient } from './generated/prisma/client'

  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
  const prisma = new PrismaClient({ adapter })

Learn more about driver adapters: https://pris.ly/d/driver-adapters

If you use Prisma Accelerate instead of connecting to your database directly, pass \`accelerateUrl\` to the PrismaClient constructor instead of \`adapter\`.`, wc);
      A = ((o = (a = n.__internal) == null ? void 0 : a.configOverride) == null ? void 0 : o.call(a, A)) ?? A, bQ(n, A);
      let r = new Sp.EventEmitter().on("error", () => {
      });
      this._extensions = Zl.empty(), this._previewFeatures = A.previewFeatures, this._clientVersion = A.clientVersion ?? wc, this._activeProvider = A.activeProvider, this._globalOmit = n == null ? void 0 : n.omit, this._tracingHelper = sQ();
      let i;
      if (n.adapter) {
        i = n.adapter;
        let l = A.activeProvider === "postgresql" || A.activeProvider === "cockroachdb" ? "postgres" : A.activeProvider;
        if (i.provider !== l) throw new EA.PrismaClientInitializationError(`The Driver Adapter \`${i.adapterName}\`, based on \`${i.provider}\`, is not compatible with the provider \`${l}\` specified in the Prisma schema.`, this._clientVersion);
      }
      try {
        let l = n ?? {}, d = (l.__internal ?? {}).debug === !0;
        if (d && me.enable("prisma:client"), l.errorFormat ? this._errorFormat = l.errorFormat : process.env.NODE_ENV === "production" ? this._errorFormat = "minimal" : process.env.NO_COLOR ? this._errorFormat = "colorless" : this._errorFormat = "colorless", this._runtimeDataModel = A.runtimeDataModel, this._engineConfig = { enableDebugLogs: d, logLevel: l.log && uQ(l.log), logQueries: l.log && !!(typeof l.log == "string" ? l.log === "query" : l.log.find((w) => typeof w == "string" ? w === "query" : w.level === "query")), compilerWasm: A.compilerWasm, clientVersion: A.clientVersion, previewFeatures: this._previewFeatures, activeProvider: A.activeProvider, inlineSchema: A.inlineSchema, tracingHelper: this._tracingHelper, transactionOptions: { maxWait: ((s = l.transactionOptions) == null ? void 0 : s.maxWait) ?? 2e3, timeout: ((c = l.transactionOptions) == null ? void 0 : c.timeout) ?? 5e3, isolationLevel: (u = l.transactionOptions) == null ? void 0 : u.isolationLevel }, logEmitter: r, adapter: i, accelerateUrl: l.accelerateUrl, sqlCommenters: l.comments, parameterizationSchema: A.parameterizationSchema, runtimeDataModel: A.runtimeDataModel, queryPlanCacheMaxSize: n.queryPlanCacheMaxSize }, this._accelerateEngineConfig = Object.create(this._engineConfig), this._accelerateEngineConfig.accelerateUtils = { resolveDatasourceUrl: () => {
          if (l.accelerateUrl) return l.accelerateUrl;
          throw new EA.PrismaClientInitializationError(`\`accelerateUrl\` is required when using \`@prisma/extension-accelerate\`:

new PrismaClient({
  accelerateUrl: "prisma://...",
}).$extends(withAccelerate())
`, A.clientVersion);
        } }, Bt("clientVersion", A.clientVersion), this._engine = xD(this._engineConfig), this._requestHandler = new mQ(this, r), l.log) for (let w of l.log) {
          let B = typeof w == "string" ? w : w.emit === "stdout" ? w.level : null;
          B && this.$on(B, (C) => {
            ha.log(`${ha.tags[B] ?? ""}`, C.message || C.query);
          });
        }
      } catch (l) {
        throw l.clientVersion = this._clientVersion, l;
      }
      return this._appliedParent = Qa(this);
    }
    get [Symbol.toStringTag]() {
      return "PrismaClient";
    }
    $on(n, r) {
      return n === "beforeExit" ? this._engine.onBeforeExit(r) : n && this._engineConfig.logEmitter.on(n, r), this;
    }
    $connect() {
      try {
        return this._engine.start();
      } catch (n) {
        throw n.clientVersion = this._clientVersion, n;
      }
    }
    async $disconnect() {
      try {
        await this._engine.stop();
      } catch (n) {
        throw n.clientVersion = this._clientVersion, n;
      } finally {
        Zh();
      }
    }
    $executeRawInternal(n, r, i, a) {
      let o = this._activeProvider;
      return this._request({ action: "executeRaw", args: i, transaction: n, clientMethod: r, argsMapper: cc({ clientMethod: r, activeProvider: o, clientVersion: this._clientVersion }), callsite: Ln(this._errorFormat), dataPath: [], middlewareArgsMapper: a });
    }
    $executeRaw(n, ...r) {
      return this._createPrismaPromise((i) => {
        if (n.raw !== void 0 || n.sql !== void 0) {
          let [a, o] = Bc(n, r);
          return sc(this._activeProvider, a.text, a.values, Array.isArray(n) ? "prisma.$executeRaw`<SQL>`" : "prisma.$executeRaw(sql`<SQL>`)"), this.$executeRawInternal(i, "$executeRaw", a, o);
        }
        throw new EA.PrismaClientValidationError("`$executeRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#executeraw\n", { clientVersion: this._clientVersion });
      });
    }
    $executeRawUnsafe(n, ...r) {
      return this._createPrismaPromise((i) => (sc(this._activeProvider, n, r, "prisma.$executeRawUnsafe(<SQL>, [...values])"), this.$executeRawInternal(i, "$executeRawUnsafe", [n, ...r])));
    }
    $runCommandRaw(n) {
      if (A.activeProvider !== "mongodb") throw new EA.PrismaClientValidationError(`The ${A.activeProvider} provider does not support $runCommandRaw. Use the mongodb provider.`, { clientVersion: this._clientVersion });
      return this._createPrismaPromise((r) => this._request({ args: n, clientMethod: "$runCommandRaw", dataPath: [], action: "runCommandRaw", argsMapper: jD, callsite: Ln(this._errorFormat), transaction: r }));
    }
    async $queryRawInternal(n, r, i, a) {
      let o = this._activeProvider;
      return this._request({ action: "queryRaw", args: i, transaction: n, clientMethod: r, argsMapper: cc({ clientMethod: r, activeProvider: o, clientVersion: this._clientVersion }), callsite: Ln(this._errorFormat), dataPath: [], middlewareArgsMapper: a });
    }
    $queryRaw(n, ...r) {
      return this._createPrismaPromise((i) => {
        if (n.raw !== void 0 || n.sql !== void 0) return this.$queryRawInternal(i, "$queryRaw", ...Bc(n, r));
        throw new EA.PrismaClientValidationError("`$queryRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#queryraw\n", { clientVersion: this._clientVersion });
      });
    }
    $queryRawTyped(n) {
      return this._createPrismaPromise((r) => {
        if (!this._hasPreviewFlag("typedSql")) throw new EA.PrismaClientValidationError("`typedSql` preview feature must be enabled in order to access $queryRawTyped API", { clientVersion: this._clientVersion });
        return this.$queryRawInternal(r, "$queryRawTyped", n);
      });
    }
    $queryRawUnsafe(n, ...r) {
      return this._createPrismaPromise((i) => this.$queryRawInternal(i, "$queryRawUnsafe", [n, ...r]));
    }
    _transactionWithArray({ promises: n, options: r }) {
      let i = TQ.nextId(), a = cQ(n.length), o = n.map((s, c) => {
        var d;
        if ((s == null ? void 0 : s[Symbol.toStringTag]) !== "PrismaPromise") throw new Error("All elements of the array need to be Prisma Client promises. Hint: Please make sure you are not awaiting the Prisma client calls you intended to pass in the $transaction function.");
        let u = (r == null ? void 0 : r.isolationLevel) ?? this._engineConfig.transactionOptions.isolationLevel, l = { kind: "batch", id: i, index: c, isolationLevel: u, maxWait: (r == null ? void 0 : r.maxWait) ?? this._engineConfig.transactionOptions.maxWait, timeout: (r == null ? void 0 : r.timeout) ?? this._engineConfig.transactionOptions.timeout, lock: a };
        return ((d = s.requestTransaction) == null ? void 0 : d.call(s, l)) ?? s;
      });
      return OQ(o);
    }
    async _transactionWithCallback({ callback: n, options: r = {} }) {
      let i = Ic(this), a = i.kind === "nested", o = a ? i.scopeState : { stack: [] }, s = o.stack, c = RQ();
      if (a && s.at(-1) !== i.scopeId) throw new Error("Concurrent nested transactions are not supported");
      s.push(c);
      let u = { traceparent: this._tracingHelper.getTraceParent() }, l = { maxWait: (r == null ? void 0 : r.maxWait) ?? this._engineConfig.transactionOptions.maxWait, timeout: (r == null ? void 0 : r.timeout) ?? this._engineConfig.transactionOptions.timeout, isolationLevel: (r == null ? void 0 : r.isolationLevel) ?? this._engineConfig.transactionOptions.isolationLevel, newTxId: a ? i.txId : void 0 }, d;
      try {
        d = await this._engine.transaction("start", u, l);
      } catch (B) {
        throw s.at(-1) === c && s.pop(), B;
      }
      let w;
      try {
        let B = { kind: "itx", ...d };
        if (w = await n(this._createItxClient(B, c, o)), a) {
          if (s.at(-1) !== c) throw new Error("Nested transactions must be closed in reverse order of creation.");
        } else if (s.length !== 1) throw new Error("Cannot close transaction while a nested transaction is still active.");
        await this._engine.transaction("commit", u, d);
      } catch (B) {
        let C = s.at(-1) !== c ? Math.max(1, s.length) : 1;
        for (let _ = 0; _ < C; _++) await this._engine.transaction("rollback", u, d).catch((O) => {
          Bt("rollback attempt %d/%d failed: %O", _ + 1, C, O);
        });
        throw B;
      } finally {
        s.at(-1) === c ? s.pop() : s.length = 0;
      }
      return w;
    }
    _createItxClient(n, r, i) {
      let a = { kind: "nested", txId: n.id, scopeId: r, scopeState: i };
      return Wt(Qa(Wt(Bm(this), [Ce("_appliedParent", () => this._appliedParent._createItxClient(n, r, i)), Ce("_createPrismaPromise", () => uc(n)), Ce(bd, () => a)])), [Ia(Nm)]);
    }
    $transaction(n, r) {
      var o;
      let i;
      typeof n == "function" ? ((o = this._engineConfig.adapter) == null ? void 0 : o.adapterName) === "@prisma/adapter-d1" ? i = () => {
        throw new Error("Cloudflare D1 does not support interactive transactions. We recommend you to refactor your queries with that limitation in mind, and use batch transactions with `prisma.$transactions([])` where applicable.");
      } : A.activeProvider === "mongodb" && Ic(this).kind === "nested" ? i = () => {
        throw new EA.PrismaClientValidationError(`The ${A.activeProvider} provider does not support nested transactions`, { clientVersion: this._clientVersion });
      } : i = () => this._transactionWithCallback({ callback: n, options: r }) : i = () => this._transactionWithArray({ promises: n, options: r });
      let a = { name: "transaction", attributes: { method: "$transaction" } };
      return this._tracingHelper.runInChildSpan(a, i);
    }
    _request(n) {
      n.otelParentCtx = this._tracingHelper.getActiveContext();
      let r = n.middlewareArgsMapper ?? LQ, i = { args: r.requestArgsToMiddlewareArgs(n.args), dataPath: n.dataPath, runInTransaction: !!n.transaction, action: n.action, model: n.model }, a = { operation: { name: "operation", attributes: { method: i.action, model: i.model, name: i.model ? `${i.model}.${i.action}` : i.action } } }, o = async (s) => {
        let { runInTransaction: c, args: u, ...l } = s, d = { ...n, ...l };
        u && (d.args = r.middlewareArgsToRequestArgs(u)), n.transaction !== void 0 && c === !1 && delete d.transaction;
        let w = await Om(this, d);
        if (!d.model) return w;
        let B = Sm({ dataPath: d.dataPath, modelName: d.model, args: d.args, runtimeDataModel: this._runtimeDataModel });
        return Mm({ result: w, modelName: B.modelName, args: B.args, extensions: this._extensions, runtimeDataModel: this._runtimeDataModel, globalOmit: this._globalOmit });
      };
      return this._tracingHelper.runInChildSpan(a.operation, () => new Lp.AsyncResource("prisma-client-request").runInAsyncScope(() => o(i)));
    }
    async _executeRequest({ args: n, clientMethod: r, dataPath: i, callsite: a, action: o, model: s, argsMapper: c, transaction: u, unpacker: l, otelParentCtx: d, customDataProxyFetch: w }) {
      try {
        n = c ? c(n) : n;
        let B = { name: "serialize" }, C = this._tracingHelper.runInChildSpan(B, () => ng({ modelName: s, runtimeDataModel: this._runtimeDataModel, action: o, args: n, clientMethod: r, callsite: a, extensions: this._extensions, errorFormat: this._errorFormat, clientVersion: this._clientVersion, previewFeatures: this._previewFeatures, globalOmit: this._globalOmit }));
        return me.enabled("prisma:client") && (Bt("Prisma Client call:"), Bt(`prisma.${r}(${Rp(n)})`), Bt("Generated request:"), Bt(JSON.stringify(C, null, 2) + `
`)), (u == null ? void 0 : u.kind) === "batch" && await u.lock, this._requestHandler.request({ protocolQuery: C, modelName: s, action: o, clientMethod: r, dataPath: i, callsite: a, args: n, extensions: this._extensions, transaction: u, unpacker: l, otelParentCtx: d, otelChildCtx: this._tracingHelper.getActiveContext(), globalOmit: this._globalOmit, customDataProxyFetch: w });
      } catch (B) {
        throw B.clientVersion = this._clientVersion, B;
      }
    }
    _hasPreviewFlag(n) {
      var r;
      return !!((r = this._engineConfig.previewFeatures) != null && r.includes(n));
    }
  }
  return e;
}
function Bc(A, e) {
  return GQ(A) ? [new Op.Sql(A, e), WD] : [A, AQ];
}
function GQ(A) {
  return Array.isArray(A) && Array.isArray(A.raw);
}
var FQ = /* @__PURE__ */ new Set(["toJSON", "$$typeof", "asymmetricMatch", Symbol.iterator, Symbol.toStringTag, Symbol.isConcatSpreadable, Symbol.toPrimitive]);
function YQ(A) {
  return new Proxy(A, { get(e, t) {
    if (t in e) return e[t];
    if (!FQ.has(t)) throw new TypeError(`Invalid enum value: ${String(t)}`);
  } });
}
var HQ = () => {
  var A, e;
  return ((e = (A = globalThis.process) == null ? void 0 : A.release) == null ? void 0 : e.name) === "node";
}, KQ = () => {
  var A, e;
  return !!globalThis.Bun || !!((e = (A = globalThis.process) == null ? void 0 : A.versions) != null && e.bun);
}, qQ = () => !!globalThis.Deno, JQ = () => typeof globalThis.Netlify == "object", $Q = () => typeof globalThis.EdgeRuntime == "object", xQ = () => {
  var A;
  return ((A = globalThis.navigator) == null ? void 0 : A.userAgent) === "Cloudflare-Workers";
};
function jQ() {
  return [[JQ, "netlify"], [$Q, "edge-light"], [xQ, "workerd"], [qQ, "deno"], [KQ, "bun"], [HQ, "node"]].flatMap((A) => A[0]() ? [A[1]] : []).at(0) ?? "";
}
var zQ = { node: "Node.js", workerd: "Cloudflare Workers", deno: "Deno and Deno Deploy", netlify: "Netlify Edge Functions", "edge-light": "Edge Runtime (Vercel Edge Functions, Vercel Edge Middleware, Next.js (Pages Router) Edge API Routes, Next.js (App Router) Edge Route Handlers or Next.js Middleware)" };
function VQ() {
  let A = jQ();
  return { id: A, prettyName: zQ[A] || A, isEdge: ["workerd", "deno", "netlify", "edge-light"].includes(A) };
}
var EA = _A, wn = _A, Me = _A, ZQ = _A;
const Ei = {
  previewFeatures: [],
  clientVersion: "7.10.1",
  engineVersion: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
  activeProvider: "sqlite",
  inlineSchema: `generator client {
  provider = "prisma-client"
  output   = "../electron/generated/prisma"
}

datasource db {
  provider = "sqlite"
}

model Person {
  id        String   @id @default(uuid())
  cpf       String   @unique
  name      String
  email     String   @unique
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  librarian Librarian?
  student   Student?
  professor Professor?

  registrationLogs RegistrationLog[]

  @@map("people")
}

model Librarian {
  id                  String    @id @default(uuid())
  personId            String    @unique @map("person_id")
  accessCode          String    @unique @map("access_code")
  passwordHash        String    @map("password_hash")
  isActive            Boolean   @default(true) @map("is_active")
  mustChangePassword  Boolean   @default(true) @map("must_change_password")
  failedLoginAttempts Int       @default(0) @map("failed_login_attempts")
  lastFailedLoginAt   DateTime? @map("last_failed_login_at")
  lockedUntil         DateTime? @map("locked_until")
  createdAt           DateTime  @default(now()) @map("created_at")
  updatedAt           DateTime  @updatedAt @map("updated_at")

  person                  Person                  @relation(fields: [personId], references: [id], onDelete: Restrict)
  accessLogs              AccessLog[]
  registrationsMade       RegistrationLog[]       @relation("RegistrationCreatedBy")
  authorRegistrationsMade RegistrationAuthorLog[] @relation("AuthorRegistrationCreatedBy")
  genreRegistrationsMade  RegistrationGenreLog[]  @relation("GenreRegistrationCreatedBy")
  bookRegistrationsMade   RegistrationBookLog[]   @relation("BookRegistrationCreatedBy")
  copyRegistrationsMade   CopyRegistrationLog[]   @relation("CopyRegistrationCreatedBy")
  loanRuleChangeLogs      LoanRuleChangeLog[]
  loansMade               Loan[]                  @relation("LoanCreatedBy")
  loanDueDateChanges      LoanDueDateChange[]
  readerBlocksCreated     ReaderBlock[]           @relation("ReaderBlockCreatedBy")
  readerBlocksEnded       ReaderBlock[]           @relation("ReaderBlockEndedBy")

  @@map("librarians")
}

model Student {
  id                 String   @id @default(uuid())
  personId           String   @unique @map("person_id")
  registrationNumber String   @unique @map("registration_number")
  course             String
  isActive           Boolean  @default(true) @map("is_active")
  createdAt          DateTime @default(now()) @map("created_at")
  updatedAt          DateTime @updatedAt @map("updated_at")

  person       Person        @relation(fields: [personId], references: [id], onDelete: Restrict)
  loans        Loan[]
  readerBlocks ReaderBlock[]

  @@map("students")
}

model Professor {
  id                 String   @id @default(uuid())
  personId           String   @unique @map("person_id")
  department         String
  registrationNumber String   @unique @map("registration_number")
  isActive           Boolean  @default(true) @map("is_active")
  createdAt          DateTime @default(now()) @map("created_at")
  updatedAt          DateTime @updatedAt @map("updated_at")

  person       Person        @relation(fields: [personId], references: [id], onDelete: Restrict)
  loans        Loan[]
  readerBlocks ReaderBlock[]

  @@map("professors")
}

model AccessLog {
  id                  String   @id @default(uuid())
  librarianId         String?  @map("librarian_id")
  attemptedAccessCode String   @map("attempted_access_code")
  success             Boolean
  failureReason       String?  @map("failure_reason")
  createdAt           DateTime @default(now()) @map("created_at")

  librarian Librarian? @relation(fields: [librarianId], references: [id], onDelete: SetNull)

  @@map("access_logs")
}

model RegistrationLog {
  id                   String   @id @default(uuid())
  personId             String   @map("person_id")
  createdByLibrarianId String?  @map("created_by_librarian_id")
  createdAt            DateTime @default(now()) @map("created_at")

  person             Person     @relation(fields: [personId], references: [id], onDelete: Restrict)
  createdByLibrarian Librarian? @relation("RegistrationCreatedBy", fields: [createdByLibrarianId], references: [id], onDelete: Restrict)

  @@index([personId])
  @@index([createdByLibrarianId, createdAt])
  @@map("registration_logs")
}

model Author {
  id          String    @id @default(uuid())
  name        String
  nationality String
  pseudonym   String?
  dateOfBirth DateTime? @map("date_of_birth")
  dateOfDeath DateTime? @map("date_of_death")
  biography   String?
  isActive    Boolean   @default(true) @map("is_active")

  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  registrationLogs RegistrationAuthorLog[]
  books            BookAuthor[]

  @@map("authors")
}

model RegistrationAuthorLog {
  id                   String   @id @default(uuid())
  authorId             String   @map("author_id")
  createdByLibrarianId String   @map("created_by_librarian_id")
  createdAt            DateTime @default(now()) @map("created_at")

  author             Author    @relation(fields: [authorId], references: [id], onDelete: Restrict)
  createdByLibrarian Librarian @relation("AuthorRegistrationCreatedBy", fields: [createdByLibrarianId], references: [id], onDelete: Restrict)

  @@index([authorId])
  @@index([createdByLibrarianId, createdAt])
  @@map("registration_author_logs")
}

model Genre {
  id          String  @id @default(uuid())
  name        String  @unique
  description String?
  isActive    Boolean @default(true) @map("is_active")

  createdAt             DateTime               @default(now()) @map("created_at")
  updatedAt             DateTime               @updatedAt @map("updated_at")
  registrationGenreLogs RegistrationGenreLog[]
  books                 BookGenre[]

  @@map("genres")
}

model RegistrationGenreLog {
  id                   String   @id @default(uuid())
  genreId              String   @map("genre_id")
  createdByLibrarianId String   @map("created_by_librarian_id")
  createdAt            DateTime @default(now()) @map("created_at")

  genre              Genre     @relation(fields: [genreId], references: [id], onDelete: Restrict)
  createdByLibrarian Librarian @relation("GenreRegistrationCreatedBy", fields: [createdByLibrarianId], references: [id], onDelete: Restrict)

  @@index([genreId])
  @@index([createdByLibrarianId, createdAt])
  @@map("registration_genre_logs")
}

model Book {
  id                String @id @default(uuid())
  title             String
  isbn              String @unique
  publisher         String
  yearOfPublication Int    @map("year_of_publication")

  subTitle      String?
  edition       String?
  numberOfPages Int?    @map("number_of_pages")
  language      String?
  synopsis      String?
  coverPath     String? @map("cover_path")

  isActive  Boolean  @default(true) @map("is_active")
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  registrationLogs     RegistrationBookLog[]
  authors              BookAuthor[]
  genres               BookGenre[]
  copies               Copy[]
  copyRegistrationLogs CopyRegistrationLog[]

  @@map("books")
}

model RegistrationBookLog {
  id                   String   @id @default(uuid())
  bookId               String   @map("book_id")
  createdByLibrarianId String   @map("created_by_librarian_id")
  createdAt            DateTime @default(now()) @map("created_at")

  book               Book      @relation(fields: [bookId], references: [id], onDelete: Restrict)
  createdByLibrarian Librarian @relation("BookRegistrationCreatedBy", fields: [createdByLibrarianId], references: [id], onDelete: Restrict)

  @@index([bookId])
  @@index([createdByLibrarianId, createdAt])
  @@map("registration_book_logs")
}

model Copy {
  id                    String    @id @default(uuid())
  inventoryCode         String    @unique @map("inventory_code")
  bookId                String    @map("book_id")
  status                String    @default("AVAILABLE")
  shelfLocation         String?   @map("shelf_location")
  conservationCondition String?   @map("conservation_condition")
  observation           String?
  acquisitionDate       DateTime? @map("acquisition_date")
  acquisitionMethod     String?   @map("acquisition_method")
  registrationLogId     String    @map("registration_log_id")
  createdAt             DateTime  @default(now()) @map("created_at")

  book            Book                @relation(fields: [bookId], references: [id], onDelete: Restrict)
  registrationLog CopyRegistrationLog @relation(fields: [registrationLogId], references: [id], onDelete: Restrict)
  loans           Loan[]

  @@index([bookId, status])
  @@index([registrationLogId])
  @@map("copies")
}

model CopyRegistrationLog {
  id                   String   @id @default(uuid())
  bookId               String   @map("book_id")
  createdByLibrarianId String   @map("created_by_librarian_id")
  quantity             Int
  createdAt            DateTime @default(now()) @map("created_at")

  book               Book      @relation(fields: [bookId], references: [id], onDelete: Restrict)
  createdByLibrarian Librarian @relation("CopyRegistrationCreatedBy", fields: [createdByLibrarianId], references: [id], onDelete: Restrict)
  copies             Copy[]

  @@index([bookId, createdAt])
  @@index([createdByLibrarianId, createdAt])
  @@map("copy_registration_logs")
}

model CopyCodeSequence {
  id        Int @id @default(1)
  lastValue Int @default(0) @map("last_value")

  @@map("copy_code_sequences")
}

model BookAuthor {
  bookId   String @map("book_id")
  authorId String @map("author_id")

  book   Book   @relation(fields: [bookId], references: [id], onDelete: Cascade)
  author Author @relation(fields: [authorId], references: [id], onDelete: Restrict)

  @@id([bookId, authorId])
  @@index([authorId])
  @@map("book_authors")
}

model BookGenre {
  bookId  String @map("book_id")
  genreId String @map("genre_id")

  book  Book  @relation(fields: [bookId], references: [id], onDelete: Cascade)
  genre Genre @relation(fields: [genreId], references: [id], onDelete: Restrict)

  @@id([bookId, genreId])
  @@index([genreId])
  @@map("book_genres")
}

enum LoanProfile {
  STUDENT
  PROFESSOR

  @@map("loan_profiles")
}

enum LoanStatus {
  IN_PROGRESS
  RETURNED
  CANCELLED

  @@map("loan_status")
}

model Loan {
  id                   String     @id @default(uuid())
  studentId            String?    @map("student_id")
  professorId          String?    @map("professor_id")
  copyId               String     @map("copy_id")
  librarianId          String     @map("librarian_id")
  loanDate             DateTime   @map("loan_date")
  dueDate              DateTime   @map("due_date")
  returnedAt           DateTime?  @map("returned_at")
  status               LoanStatus @default(IN_PROGRESS)
  renewalCount         Int        @default(0) @map("renewal_count")
  loanPeriodDaysAtLoan Int        @map("loan_period_days_at_loan")
  createdAt            DateTime   @default(now()) @map("created_at")

  student        Student?            @relation(fields: [studentId], references: [id], onDelete: Restrict)
  professor      Professor?          @relation(fields: [professorId], references: [id], onDelete: Restrict)
  copy           Copy                @relation(fields: [copyId], references: [id], onDelete: Restrict)
  librarian      Librarian           @relation("LoanCreatedBy", fields: [librarianId], references: [id], onDelete: Restrict)
  dueDateChanges LoanDueDateChange[]
  notifications  LoanNotification[]

  @@index([studentId, status])
  @@index([professorId, status])
  @@index([copyId, status])
  @@index([librarianId, createdAt])
  @@map("loans")
}

enum LoanNotificationType {
  DUE_SOON
  OVERDUE

  @@map("loan_notification_type")
}

enum LoanNotificationStatus {
  SENT
  PENDING
  UNDELIVERED

  @@map("loan_notification_status")
}

model LoanNotification {
  id            String                 @id @default(uuid())
  loanId        String                 @map("loan_id")
  dueDate       DateTime               @map("due_date")
  type          LoanNotificationType
  recipient     String
  status        LoanNotificationStatus @default(PENDING)
  attempts      Int                    @default(0)
  lastAttemptAt DateTime?              @map("last_attempt_at")
  sentAt        DateTime?              @map("sent_at")
  failureReason String?                @map("failure_reason")
  createdAt     DateTime               @default(now()) @map("created_at")
  updatedAt     DateTime               @updatedAt @map("updated_at")

  loan Loan @relation(fields: [loanId], references: [id], onDelete: Restrict)

  @@unique([loanId, dueDate, type])
  @@index([status, createdAt])
  @@map("loan_notifications")
}

model LoanDueDateChange {
  id              String   @id @default(uuid())
  loanId          String   @map("loan_id")
  librarianId     String   @map("librarian_id")
  previousDueDate DateTime @map("previous_due_date")
  newDueDate      DateTime @map("new_due_date")
  reason          String
  changedAt       DateTime @default(now()) @map("changed_at")

  loan      Loan      @relation(fields: [loanId], references: [id], onDelete: Restrict)
  librarian Librarian @relation(fields: [librarianId], references: [id], onDelete: Restrict)

  @@index([loanId, changedAt])
  @@index([librarianId, changedAt])
  @@map("loan_due_date_changes")
}

enum ReaderBlockSource {
  OVERDUE
  MANUAL

  @@map("reader_block_source")
}

model ReaderBlock {
  id                   String            @id @default(uuid())
  studentId            String?           @map("student_id")
  professorId          String?           @map("professor_id")
  source               ReaderBlockSource
  createdByLibrarianId String?           @map("created_by_librarian_id")
  endedByLibrarianId   String?           @map("ended_by_librarian_id")
  blockedAt            DateTime          @map("blocked_at")
  unblockedAt          DateTime?         @map("unblocked_at")
  reason               String

  student   Student?   @relation(fields: [studentId], references: [id], onDelete: Restrict)
  professor Professor? @relation(fields: [professorId], references: [id], onDelete: Restrict)
  createdBy Librarian? @relation("ReaderBlockCreatedBy", fields: [createdByLibrarianId], references: [id], onDelete: Restrict)
  endedBy   Librarian? @relation("ReaderBlockEndedBy", fields: [endedByLibrarianId], references: [id], onDelete: Restrict)

  @@index([studentId, blockedAt])
  @@index([professorId, blockedAt])
  @@index([createdByLibrarianId, blockedAt])
  @@index([endedByLibrarianId, unblockedAt])
  @@map("reader_blocks")
}

model LoanRule {
  id                        String      @id @default(uuid())
  profile                   LoanProfile @unique
  loanPeriodDays            Int         @map("loan_period_days")
  maxSimultaneousLoans      Int         @map("max_simultaneous_loans")
  maxRenewals               Int         @map("max_renewals")
  renewalPeriodDays         Int         @map("renewal_period_days")
  blockingDaysPerOverdueDay Int         @default(2) @map("blocking_days_per_overdue_day")
  createdAt                 DateTime    @default(now()) @map("created_at")
  updatedAt                 DateTime    @updatedAt @map("updated_at")

  changeLogs LoanRuleChangeLog[]

  @@map("loan_rules")
}

model LoanRuleChangeLog {
  id          String @id @default(uuid())
  loanRuleId  String @map("loan_rule_id")
  librarianId String @map("librarian_id")

  previousValues String   @map("previous_values")
  newValues      String   @map("new_values")
  createdAt      DateTime @default(now()) @map("created_at")

  loanRule  LoanRule  @relation(fields: [loanRuleId], references: [id], onDelete: Restrict)
  librarian Librarian @relation(fields: [librarianId], references: [id], onDelete: Restrict)

  @@index([loanRuleId, createdAt])
  @@index([librarianId, createdAt])
  @@map("loan_rule_change_logs")
}
`,
  runtimeDataModel: {
    models: {},
    enums: {},
    types: {}
  },
  parameterizationSchema: {
    strings: [],
    graph: ""
  }
};
Ei.runtimeDataModel = JSON.parse('{"models":{"Person":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"cpf","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"librarian","kind":"object","type":"Librarian","relationName":"LibrarianToPerson"},{"name":"student","kind":"object","type":"Student","relationName":"PersonToStudent"},{"name":"professor","kind":"object","type":"Professor","relationName":"PersonToProfessor"},{"name":"registrationLogs","kind":"object","type":"RegistrationLog","relationName":"PersonToRegistrationLog"}],"dbName":"people","schema":null},"Librarian":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"personId","kind":"scalar","type":"String","dbName":"person_id"},{"name":"accessCode","kind":"scalar","type":"String","dbName":"access_code"},{"name":"passwordHash","kind":"scalar","type":"String","dbName":"password_hash"},{"name":"isActive","kind":"scalar","type":"Boolean","dbName":"is_active"},{"name":"mustChangePassword","kind":"scalar","type":"Boolean","dbName":"must_change_password"},{"name":"failedLoginAttempts","kind":"scalar","type":"Int","dbName":"failed_login_attempts"},{"name":"lastFailedLoginAt","kind":"scalar","type":"DateTime","dbName":"last_failed_login_at"},{"name":"lockedUntil","kind":"scalar","type":"DateTime","dbName":"locked_until"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"person","kind":"object","type":"Person","relationName":"LibrarianToPerson"},{"name":"accessLogs","kind":"object","type":"AccessLog","relationName":"AccessLogToLibrarian"},{"name":"registrationsMade","kind":"object","type":"RegistrationLog","relationName":"RegistrationCreatedBy"},{"name":"authorRegistrationsMade","kind":"object","type":"RegistrationAuthorLog","relationName":"AuthorRegistrationCreatedBy"},{"name":"genreRegistrationsMade","kind":"object","type":"RegistrationGenreLog","relationName":"GenreRegistrationCreatedBy"},{"name":"bookRegistrationsMade","kind":"object","type":"RegistrationBookLog","relationName":"BookRegistrationCreatedBy"},{"name":"copyRegistrationsMade","kind":"object","type":"CopyRegistrationLog","relationName":"CopyRegistrationCreatedBy"},{"name":"loanRuleChangeLogs","kind":"object","type":"LoanRuleChangeLog","relationName":"LibrarianToLoanRuleChangeLog"},{"name":"loansMade","kind":"object","type":"Loan","relationName":"LoanCreatedBy"},{"name":"loanDueDateChanges","kind":"object","type":"LoanDueDateChange","relationName":"LibrarianToLoanDueDateChange"},{"name":"readerBlocksCreated","kind":"object","type":"ReaderBlock","relationName":"ReaderBlockCreatedBy"},{"name":"readerBlocksEnded","kind":"object","type":"ReaderBlock","relationName":"ReaderBlockEndedBy"}],"dbName":"librarians","schema":null},"Student":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"personId","kind":"scalar","type":"String","dbName":"person_id"},{"name":"registrationNumber","kind":"scalar","type":"String","dbName":"registration_number"},{"name":"course","kind":"scalar","type":"String"},{"name":"isActive","kind":"scalar","type":"Boolean","dbName":"is_active"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"person","kind":"object","type":"Person","relationName":"PersonToStudent"},{"name":"loans","kind":"object","type":"Loan","relationName":"LoanToStudent"},{"name":"readerBlocks","kind":"object","type":"ReaderBlock","relationName":"ReaderBlockToStudent"}],"dbName":"students","schema":null},"Professor":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"personId","kind":"scalar","type":"String","dbName":"person_id"},{"name":"department","kind":"scalar","type":"String"},{"name":"registrationNumber","kind":"scalar","type":"String","dbName":"registration_number"},{"name":"isActive","kind":"scalar","type":"Boolean","dbName":"is_active"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"person","kind":"object","type":"Person","relationName":"PersonToProfessor"},{"name":"loans","kind":"object","type":"Loan","relationName":"LoanToProfessor"},{"name":"readerBlocks","kind":"object","type":"ReaderBlock","relationName":"ProfessorToReaderBlock"}],"dbName":"professors","schema":null},"AccessLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"librarianId","kind":"scalar","type":"String","dbName":"librarian_id"},{"name":"attemptedAccessCode","kind":"scalar","type":"String","dbName":"attempted_access_code"},{"name":"success","kind":"scalar","type":"Boolean"},{"name":"failureReason","kind":"scalar","type":"String","dbName":"failure_reason"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"librarian","kind":"object","type":"Librarian","relationName":"AccessLogToLibrarian"}],"dbName":"access_logs","schema":null},"RegistrationLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"personId","kind":"scalar","type":"String","dbName":"person_id"},{"name":"createdByLibrarianId","kind":"scalar","type":"String","dbName":"created_by_librarian_id"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"person","kind":"object","type":"Person","relationName":"PersonToRegistrationLog"},{"name":"createdByLibrarian","kind":"object","type":"Librarian","relationName":"RegistrationCreatedBy"}],"dbName":"registration_logs","schema":null},"Author":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"nationality","kind":"scalar","type":"String"},{"name":"pseudonym","kind":"scalar","type":"String"},{"name":"dateOfBirth","kind":"scalar","type":"DateTime","dbName":"date_of_birth"},{"name":"dateOfDeath","kind":"scalar","type":"DateTime","dbName":"date_of_death"},{"name":"biography","kind":"scalar","type":"String"},{"name":"isActive","kind":"scalar","type":"Boolean","dbName":"is_active"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"registrationLogs","kind":"object","type":"RegistrationAuthorLog","relationName":"AuthorToRegistrationAuthorLog"},{"name":"books","kind":"object","type":"BookAuthor","relationName":"AuthorToBookAuthor"}],"dbName":"authors","schema":null},"RegistrationAuthorLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"authorId","kind":"scalar","type":"String","dbName":"author_id"},{"name":"createdByLibrarianId","kind":"scalar","type":"String","dbName":"created_by_librarian_id"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"author","kind":"object","type":"Author","relationName":"AuthorToRegistrationAuthorLog"},{"name":"createdByLibrarian","kind":"object","type":"Librarian","relationName":"AuthorRegistrationCreatedBy"}],"dbName":"registration_author_logs","schema":null},"Genre":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"isActive","kind":"scalar","type":"Boolean","dbName":"is_active"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"registrationGenreLogs","kind":"object","type":"RegistrationGenreLog","relationName":"GenreToRegistrationGenreLog"},{"name":"books","kind":"object","type":"BookGenre","relationName":"BookGenreToGenre"}],"dbName":"genres","schema":null},"RegistrationGenreLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"genreId","kind":"scalar","type":"String","dbName":"genre_id"},{"name":"createdByLibrarianId","kind":"scalar","type":"String","dbName":"created_by_librarian_id"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"genre","kind":"object","type":"Genre","relationName":"GenreToRegistrationGenreLog"},{"name":"createdByLibrarian","kind":"object","type":"Librarian","relationName":"GenreRegistrationCreatedBy"}],"dbName":"registration_genre_logs","schema":null},"Book":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"isbn","kind":"scalar","type":"String"},{"name":"publisher","kind":"scalar","type":"String"},{"name":"yearOfPublication","kind":"scalar","type":"Int","dbName":"year_of_publication"},{"name":"subTitle","kind":"scalar","type":"String"},{"name":"edition","kind":"scalar","type":"String"},{"name":"numberOfPages","kind":"scalar","type":"Int","dbName":"number_of_pages"},{"name":"language","kind":"scalar","type":"String"},{"name":"synopsis","kind":"scalar","type":"String"},{"name":"coverPath","kind":"scalar","type":"String","dbName":"cover_path"},{"name":"isActive","kind":"scalar","type":"Boolean","dbName":"is_active"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"registrationLogs","kind":"object","type":"RegistrationBookLog","relationName":"BookToRegistrationBookLog"},{"name":"authors","kind":"object","type":"BookAuthor","relationName":"BookToBookAuthor"},{"name":"genres","kind":"object","type":"BookGenre","relationName":"BookToBookGenre"},{"name":"copies","kind":"object","type":"Copy","relationName":"BookToCopy"},{"name":"copyRegistrationLogs","kind":"object","type":"CopyRegistrationLog","relationName":"BookToCopyRegistrationLog"}],"dbName":"books","schema":null},"RegistrationBookLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"bookId","kind":"scalar","type":"String","dbName":"book_id"},{"name":"createdByLibrarianId","kind":"scalar","type":"String","dbName":"created_by_librarian_id"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"book","kind":"object","type":"Book","relationName":"BookToRegistrationBookLog"},{"name":"createdByLibrarian","kind":"object","type":"Librarian","relationName":"BookRegistrationCreatedBy"}],"dbName":"registration_book_logs","schema":null},"Copy":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"inventoryCode","kind":"scalar","type":"String","dbName":"inventory_code"},{"name":"bookId","kind":"scalar","type":"String","dbName":"book_id"},{"name":"status","kind":"scalar","type":"String"},{"name":"shelfLocation","kind":"scalar","type":"String","dbName":"shelf_location"},{"name":"conservationCondition","kind":"scalar","type":"String","dbName":"conservation_condition"},{"name":"observation","kind":"scalar","type":"String"},{"name":"acquisitionDate","kind":"scalar","type":"DateTime","dbName":"acquisition_date"},{"name":"acquisitionMethod","kind":"scalar","type":"String","dbName":"acquisition_method"},{"name":"registrationLogId","kind":"scalar","type":"String","dbName":"registration_log_id"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"book","kind":"object","type":"Book","relationName":"BookToCopy"},{"name":"registrationLog","kind":"object","type":"CopyRegistrationLog","relationName":"CopyToCopyRegistrationLog"},{"name":"loans","kind":"object","type":"Loan","relationName":"CopyToLoan"}],"dbName":"copies","schema":null},"CopyRegistrationLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"bookId","kind":"scalar","type":"String","dbName":"book_id"},{"name":"createdByLibrarianId","kind":"scalar","type":"String","dbName":"created_by_librarian_id"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"book","kind":"object","type":"Book","relationName":"BookToCopyRegistrationLog"},{"name":"createdByLibrarian","kind":"object","type":"Librarian","relationName":"CopyRegistrationCreatedBy"},{"name":"copies","kind":"object","type":"Copy","relationName":"CopyToCopyRegistrationLog"}],"dbName":"copy_registration_logs","schema":null},"CopyCodeSequence":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"lastValue","kind":"scalar","type":"Int","dbName":"last_value"}],"dbName":"copy_code_sequences","schema":null},"BookAuthor":{"fields":[{"name":"bookId","kind":"scalar","type":"String","dbName":"book_id"},{"name":"authorId","kind":"scalar","type":"String","dbName":"author_id"},{"name":"book","kind":"object","type":"Book","relationName":"BookToBookAuthor"},{"name":"author","kind":"object","type":"Author","relationName":"AuthorToBookAuthor"}],"dbName":"book_authors","schema":null},"BookGenre":{"fields":[{"name":"bookId","kind":"scalar","type":"String","dbName":"book_id"},{"name":"genreId","kind":"scalar","type":"String","dbName":"genre_id"},{"name":"book","kind":"object","type":"Book","relationName":"BookToBookGenre"},{"name":"genre","kind":"object","type":"Genre","relationName":"BookGenreToGenre"}],"dbName":"book_genres","schema":null},"Loan":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"studentId","kind":"scalar","type":"String","dbName":"student_id"},{"name":"professorId","kind":"scalar","type":"String","dbName":"professor_id"},{"name":"copyId","kind":"scalar","type":"String","dbName":"copy_id"},{"name":"librarianId","kind":"scalar","type":"String","dbName":"librarian_id"},{"name":"loanDate","kind":"scalar","type":"DateTime","dbName":"loan_date"},{"name":"dueDate","kind":"scalar","type":"DateTime","dbName":"due_date"},{"name":"returnedAt","kind":"scalar","type":"DateTime","dbName":"returned_at"},{"name":"status","kind":"enum","type":"LoanStatus"},{"name":"renewalCount","kind":"scalar","type":"Int","dbName":"renewal_count"},{"name":"loanPeriodDaysAtLoan","kind":"scalar","type":"Int","dbName":"loan_period_days_at_loan"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"student","kind":"object","type":"Student","relationName":"LoanToStudent"},{"name":"professor","kind":"object","type":"Professor","relationName":"LoanToProfessor"},{"name":"copy","kind":"object","type":"Copy","relationName":"CopyToLoan"},{"name":"librarian","kind":"object","type":"Librarian","relationName":"LoanCreatedBy"},{"name":"dueDateChanges","kind":"object","type":"LoanDueDateChange","relationName":"LoanToLoanDueDateChange"},{"name":"notifications","kind":"object","type":"LoanNotification","relationName":"LoanToLoanNotification"}],"dbName":"loans","schema":null},"LoanNotification":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"loanId","kind":"scalar","type":"String","dbName":"loan_id"},{"name":"dueDate","kind":"scalar","type":"DateTime","dbName":"due_date"},{"name":"type","kind":"enum","type":"LoanNotificationType"},{"name":"recipient","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"LoanNotificationStatus"},{"name":"attempts","kind":"scalar","type":"Int"},{"name":"lastAttemptAt","kind":"scalar","type":"DateTime","dbName":"last_attempt_at"},{"name":"sentAt","kind":"scalar","type":"DateTime","dbName":"sent_at"},{"name":"failureReason","kind":"scalar","type":"String","dbName":"failure_reason"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"loan","kind":"object","type":"Loan","relationName":"LoanToLoanNotification"}],"dbName":"loan_notifications","schema":null},"LoanDueDateChange":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"loanId","kind":"scalar","type":"String","dbName":"loan_id"},{"name":"librarianId","kind":"scalar","type":"String","dbName":"librarian_id"},{"name":"previousDueDate","kind":"scalar","type":"DateTime","dbName":"previous_due_date"},{"name":"newDueDate","kind":"scalar","type":"DateTime","dbName":"new_due_date"},{"name":"reason","kind":"scalar","type":"String"},{"name":"changedAt","kind":"scalar","type":"DateTime","dbName":"changed_at"},{"name":"loan","kind":"object","type":"Loan","relationName":"LoanToLoanDueDateChange"},{"name":"librarian","kind":"object","type":"Librarian","relationName":"LibrarianToLoanDueDateChange"}],"dbName":"loan_due_date_changes","schema":null},"ReaderBlock":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"studentId","kind":"scalar","type":"String","dbName":"student_id"},{"name":"professorId","kind":"scalar","type":"String","dbName":"professor_id"},{"name":"source","kind":"enum","type":"ReaderBlockSource"},{"name":"createdByLibrarianId","kind":"scalar","type":"String","dbName":"created_by_librarian_id"},{"name":"endedByLibrarianId","kind":"scalar","type":"String","dbName":"ended_by_librarian_id"},{"name":"blockedAt","kind":"scalar","type":"DateTime","dbName":"blocked_at"},{"name":"unblockedAt","kind":"scalar","type":"DateTime","dbName":"unblocked_at"},{"name":"reason","kind":"scalar","type":"String"},{"name":"student","kind":"object","type":"Student","relationName":"ReaderBlockToStudent"},{"name":"professor","kind":"object","type":"Professor","relationName":"ProfessorToReaderBlock"},{"name":"createdBy","kind":"object","type":"Librarian","relationName":"ReaderBlockCreatedBy"},{"name":"endedBy","kind":"object","type":"Librarian","relationName":"ReaderBlockEndedBy"}],"dbName":"reader_blocks","schema":null},"LoanRule":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"profile","kind":"enum","type":"LoanProfile"},{"name":"loanPeriodDays","kind":"scalar","type":"Int","dbName":"loan_period_days"},{"name":"maxSimultaneousLoans","kind":"scalar","type":"Int","dbName":"max_simultaneous_loans"},{"name":"maxRenewals","kind":"scalar","type":"Int","dbName":"max_renewals"},{"name":"renewalPeriodDays","kind":"scalar","type":"Int","dbName":"renewal_period_days"},{"name":"blockingDaysPerOverdueDay","kind":"scalar","type":"Int","dbName":"blocking_days_per_overdue_day"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"updatedAt","kind":"scalar","type":"DateTime","dbName":"updated_at"},{"name":"changeLogs","kind":"object","type":"LoanRuleChangeLog","relationName":"LoanRuleToLoanRuleChangeLog"}],"dbName":"loan_rules","schema":null},"LoanRuleChangeLog":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"loanRuleId","kind":"scalar","type":"String","dbName":"loan_rule_id"},{"name":"librarianId","kind":"scalar","type":"String","dbName":"librarian_id"},{"name":"previousValues","kind":"scalar","type":"String","dbName":"previous_values"},{"name":"newValues","kind":"scalar","type":"String","dbName":"new_values"},{"name":"createdAt","kind":"scalar","type":"DateTime","dbName":"created_at"},{"name":"loanRule","kind":"object","type":"LoanRule","relationName":"LoanRuleToLoanRuleChangeLog"},{"name":"librarian","kind":"object","type":"Librarian","relationName":"LibrarianToLoanRuleChangeLog"}],"dbName":"loan_rule_change_logs","schema":null}},"enums":{},"types":{}}');
Ei.parameterizationSchema = {
  strings: JSON.parse('["where","person","orderBy","cursor","librarian","accessLogs","createdByLibrarian","registrationsMade","registrationLogs","book","authors","genre","registrationGenreLogs","books","_count","genres","copies","registrationLog","loans","student","readerBlocks","professor","createdBy","endedBy","copy","loan","dueDateChanges","notifications","copyRegistrationLogs","author","authorRegistrationsMade","genreRegistrationsMade","bookRegistrationsMade","copyRegistrationsMade","changeLogs","loanRule","loanRuleChangeLogs","loansMade","loanDueDateChanges","readerBlocksCreated","readerBlocksEnded","Person.findUnique","Person.findUniqueOrThrow","Person.findFirst","Person.findFirstOrThrow","Person.findMany","data","Person.createOne","Person.createMany","Person.createManyAndReturn","Person.updateOne","Person.updateMany","Person.updateManyAndReturn","create","update","Person.upsertOne","Person.deleteOne","Person.deleteMany","having","_min","_max","Person.groupBy","Person.aggregate","Librarian.findUnique","Librarian.findUniqueOrThrow","Librarian.findFirst","Librarian.findFirstOrThrow","Librarian.findMany","Librarian.createOne","Librarian.createMany","Librarian.createManyAndReturn","Librarian.updateOne","Librarian.updateMany","Librarian.updateManyAndReturn","Librarian.upsertOne","Librarian.deleteOne","Librarian.deleteMany","_avg","_sum","Librarian.groupBy","Librarian.aggregate","Student.findUnique","Student.findUniqueOrThrow","Student.findFirst","Student.findFirstOrThrow","Student.findMany","Student.createOne","Student.createMany","Student.createManyAndReturn","Student.updateOne","Student.updateMany","Student.updateManyAndReturn","Student.upsertOne","Student.deleteOne","Student.deleteMany","Student.groupBy","Student.aggregate","Professor.findUnique","Professor.findUniqueOrThrow","Professor.findFirst","Professor.findFirstOrThrow","Professor.findMany","Professor.createOne","Professor.createMany","Professor.createManyAndReturn","Professor.updateOne","Professor.updateMany","Professor.updateManyAndReturn","Professor.upsertOne","Professor.deleteOne","Professor.deleteMany","Professor.groupBy","Professor.aggregate","AccessLog.findUnique","AccessLog.findUniqueOrThrow","AccessLog.findFirst","AccessLog.findFirstOrThrow","AccessLog.findMany","AccessLog.createOne","AccessLog.createMany","AccessLog.createManyAndReturn","AccessLog.updateOne","AccessLog.updateMany","AccessLog.updateManyAndReturn","AccessLog.upsertOne","AccessLog.deleteOne","AccessLog.deleteMany","AccessLog.groupBy","AccessLog.aggregate","RegistrationLog.findUnique","RegistrationLog.findUniqueOrThrow","RegistrationLog.findFirst","RegistrationLog.findFirstOrThrow","RegistrationLog.findMany","RegistrationLog.createOne","RegistrationLog.createMany","RegistrationLog.createManyAndReturn","RegistrationLog.updateOne","RegistrationLog.updateMany","RegistrationLog.updateManyAndReturn","RegistrationLog.upsertOne","RegistrationLog.deleteOne","RegistrationLog.deleteMany","RegistrationLog.groupBy","RegistrationLog.aggregate","Author.findUnique","Author.findUniqueOrThrow","Author.findFirst","Author.findFirstOrThrow","Author.findMany","Author.createOne","Author.createMany","Author.createManyAndReturn","Author.updateOne","Author.updateMany","Author.updateManyAndReturn","Author.upsertOne","Author.deleteOne","Author.deleteMany","Author.groupBy","Author.aggregate","RegistrationAuthorLog.findUnique","RegistrationAuthorLog.findUniqueOrThrow","RegistrationAuthorLog.findFirst","RegistrationAuthorLog.findFirstOrThrow","RegistrationAuthorLog.findMany","RegistrationAuthorLog.createOne","RegistrationAuthorLog.createMany","RegistrationAuthorLog.createManyAndReturn","RegistrationAuthorLog.updateOne","RegistrationAuthorLog.updateMany","RegistrationAuthorLog.updateManyAndReturn","RegistrationAuthorLog.upsertOne","RegistrationAuthorLog.deleteOne","RegistrationAuthorLog.deleteMany","RegistrationAuthorLog.groupBy","RegistrationAuthorLog.aggregate","Genre.findUnique","Genre.findUniqueOrThrow","Genre.findFirst","Genre.findFirstOrThrow","Genre.findMany","Genre.createOne","Genre.createMany","Genre.createManyAndReturn","Genre.updateOne","Genre.updateMany","Genre.updateManyAndReturn","Genre.upsertOne","Genre.deleteOne","Genre.deleteMany","Genre.groupBy","Genre.aggregate","RegistrationGenreLog.findUnique","RegistrationGenreLog.findUniqueOrThrow","RegistrationGenreLog.findFirst","RegistrationGenreLog.findFirstOrThrow","RegistrationGenreLog.findMany","RegistrationGenreLog.createOne","RegistrationGenreLog.createMany","RegistrationGenreLog.createManyAndReturn","RegistrationGenreLog.updateOne","RegistrationGenreLog.updateMany","RegistrationGenreLog.updateManyAndReturn","RegistrationGenreLog.upsertOne","RegistrationGenreLog.deleteOne","RegistrationGenreLog.deleteMany","RegistrationGenreLog.groupBy","RegistrationGenreLog.aggregate","Book.findUnique","Book.findUniqueOrThrow","Book.findFirst","Book.findFirstOrThrow","Book.findMany","Book.createOne","Book.createMany","Book.createManyAndReturn","Book.updateOne","Book.updateMany","Book.updateManyAndReturn","Book.upsertOne","Book.deleteOne","Book.deleteMany","Book.groupBy","Book.aggregate","RegistrationBookLog.findUnique","RegistrationBookLog.findUniqueOrThrow","RegistrationBookLog.findFirst","RegistrationBookLog.findFirstOrThrow","RegistrationBookLog.findMany","RegistrationBookLog.createOne","RegistrationBookLog.createMany","RegistrationBookLog.createManyAndReturn","RegistrationBookLog.updateOne","RegistrationBookLog.updateMany","RegistrationBookLog.updateManyAndReturn","RegistrationBookLog.upsertOne","RegistrationBookLog.deleteOne","RegistrationBookLog.deleteMany","RegistrationBookLog.groupBy","RegistrationBookLog.aggregate","Copy.findUnique","Copy.findUniqueOrThrow","Copy.findFirst","Copy.findFirstOrThrow","Copy.findMany","Copy.createOne","Copy.createMany","Copy.createManyAndReturn","Copy.updateOne","Copy.updateMany","Copy.updateManyAndReturn","Copy.upsertOne","Copy.deleteOne","Copy.deleteMany","Copy.groupBy","Copy.aggregate","CopyRegistrationLog.findUnique","CopyRegistrationLog.findUniqueOrThrow","CopyRegistrationLog.findFirst","CopyRegistrationLog.findFirstOrThrow","CopyRegistrationLog.findMany","CopyRegistrationLog.createOne","CopyRegistrationLog.createMany","CopyRegistrationLog.createManyAndReturn","CopyRegistrationLog.updateOne","CopyRegistrationLog.updateMany","CopyRegistrationLog.updateManyAndReturn","CopyRegistrationLog.upsertOne","CopyRegistrationLog.deleteOne","CopyRegistrationLog.deleteMany","CopyRegistrationLog.groupBy","CopyRegistrationLog.aggregate","CopyCodeSequence.findUnique","CopyCodeSequence.findUniqueOrThrow","CopyCodeSequence.findFirst","CopyCodeSequence.findFirstOrThrow","CopyCodeSequence.findMany","CopyCodeSequence.createOne","CopyCodeSequence.createMany","CopyCodeSequence.createManyAndReturn","CopyCodeSequence.updateOne","CopyCodeSequence.updateMany","CopyCodeSequence.updateManyAndReturn","CopyCodeSequence.upsertOne","CopyCodeSequence.deleteOne","CopyCodeSequence.deleteMany","CopyCodeSequence.groupBy","CopyCodeSequence.aggregate","BookAuthor.findUnique","BookAuthor.findUniqueOrThrow","BookAuthor.findFirst","BookAuthor.findFirstOrThrow","BookAuthor.findMany","BookAuthor.createOne","BookAuthor.createMany","BookAuthor.createManyAndReturn","BookAuthor.updateOne","BookAuthor.updateMany","BookAuthor.updateManyAndReturn","BookAuthor.upsertOne","BookAuthor.deleteOne","BookAuthor.deleteMany","BookAuthor.groupBy","BookAuthor.aggregate","BookGenre.findUnique","BookGenre.findUniqueOrThrow","BookGenre.findFirst","BookGenre.findFirstOrThrow","BookGenre.findMany","BookGenre.createOne","BookGenre.createMany","BookGenre.createManyAndReturn","BookGenre.updateOne","BookGenre.updateMany","BookGenre.updateManyAndReturn","BookGenre.upsertOne","BookGenre.deleteOne","BookGenre.deleteMany","BookGenre.groupBy","BookGenre.aggregate","Loan.findUnique","Loan.findUniqueOrThrow","Loan.findFirst","Loan.findFirstOrThrow","Loan.findMany","Loan.createOne","Loan.createMany","Loan.createManyAndReturn","Loan.updateOne","Loan.updateMany","Loan.updateManyAndReturn","Loan.upsertOne","Loan.deleteOne","Loan.deleteMany","Loan.groupBy","Loan.aggregate","LoanNotification.findUnique","LoanNotification.findUniqueOrThrow","LoanNotification.findFirst","LoanNotification.findFirstOrThrow","LoanNotification.findMany","LoanNotification.createOne","LoanNotification.createMany","LoanNotification.createManyAndReturn","LoanNotification.updateOne","LoanNotification.updateMany","LoanNotification.updateManyAndReturn","LoanNotification.upsertOne","LoanNotification.deleteOne","LoanNotification.deleteMany","LoanNotification.groupBy","LoanNotification.aggregate","LoanDueDateChange.findUnique","LoanDueDateChange.findUniqueOrThrow","LoanDueDateChange.findFirst","LoanDueDateChange.findFirstOrThrow","LoanDueDateChange.findMany","LoanDueDateChange.createOne","LoanDueDateChange.createMany","LoanDueDateChange.createManyAndReturn","LoanDueDateChange.updateOne","LoanDueDateChange.updateMany","LoanDueDateChange.updateManyAndReturn","LoanDueDateChange.upsertOne","LoanDueDateChange.deleteOne","LoanDueDateChange.deleteMany","LoanDueDateChange.groupBy","LoanDueDateChange.aggregate","ReaderBlock.findUnique","ReaderBlock.findUniqueOrThrow","ReaderBlock.findFirst","ReaderBlock.findFirstOrThrow","ReaderBlock.findMany","ReaderBlock.createOne","ReaderBlock.createMany","ReaderBlock.createManyAndReturn","ReaderBlock.updateOne","ReaderBlock.updateMany","ReaderBlock.updateManyAndReturn","ReaderBlock.upsertOne","ReaderBlock.deleteOne","ReaderBlock.deleteMany","ReaderBlock.groupBy","ReaderBlock.aggregate","LoanRule.findUnique","LoanRule.findUniqueOrThrow","LoanRule.findFirst","LoanRule.findFirstOrThrow","LoanRule.findMany","LoanRule.createOne","LoanRule.createMany","LoanRule.createManyAndReturn","LoanRule.updateOne","LoanRule.updateMany","LoanRule.updateManyAndReturn","LoanRule.upsertOne","LoanRule.deleteOne","LoanRule.deleteMany","LoanRule.groupBy","LoanRule.aggregate","LoanRuleChangeLog.findUnique","LoanRuleChangeLog.findUniqueOrThrow","LoanRuleChangeLog.findFirst","LoanRuleChangeLog.findFirstOrThrow","LoanRuleChangeLog.findMany","LoanRuleChangeLog.createOne","LoanRuleChangeLog.createMany","LoanRuleChangeLog.createManyAndReturn","LoanRuleChangeLog.updateOne","LoanRuleChangeLog.updateMany","LoanRuleChangeLog.updateManyAndReturn","LoanRuleChangeLog.upsertOne","LoanRuleChangeLog.deleteOne","LoanRuleChangeLog.deleteMany","LoanRuleChangeLog.groupBy","LoanRuleChangeLog.aggregate","AND","OR","NOT","id","loanRuleId","librarianId","previousValues","newValues","createdAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","LoanProfile","profile","loanPeriodDays","maxSimultaneousLoans","maxRenewals","renewalPeriodDays","blockingDaysPerOverdueDay","updatedAt","every","some","none","studentId","professorId","ReaderBlockSource","source","createdByLibrarianId","endedByLibrarianId","blockedAt","unblockedAt","reason","loanId","previousDueDate","newDueDate","changedAt","dueDate","LoanNotificationType","type","recipient","LoanNotificationStatus","status","attempts","lastAttemptAt","sentAt","failureReason","copyId","loanDate","returnedAt","LoanStatus","renewalCount","loanPeriodDaysAtLoan","bookId","genreId","authorId","lastValue","quantity","inventoryCode","shelfLocation","conservationCondition","observation","acquisitionDate","acquisitionMethod","registrationLogId","title","isbn","publisher","yearOfPublication","subTitle","edition","numberOfPages","language","synopsis","coverPath","isActive","name","description","nationality","pseudonym","dateOfBirth","dateOfDeath","biography","personId","attemptedAccessCode","success","department","registrationNumber","course","accessCode","passwordHash","mustChangePassword","failedLoginAttempts","lastFailedLoginAt","lockedUntil","cpf","email","loanId_dueDate_type","bookId_genreId","bookId_authorId","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "mgzSAfACDQQAAPMFACAIAADvBQAgEwAA9AUAIBUAAPUFACChAwAA8gUAMKIDAAB4ABCjAwAA8gUAMKQDAQAAAAGpA0AAqgUAIbwDQACqBQAh9AMBAKcFACGHBAEAAAABiAQBAAAAAQEAAAABACAaAQAA5wUAIAUAAO4FACAHAADvBQAgHgAA4gUAIB8AAN0FACAgAADVBQAgIQAA2QUAICQAAKsFACAlAADoBQAgJgAA8AUAICcAAOkFACAoAADpBQAgoQMAAO0FADCiAwAAAwAQowMAAO0FADCkAwEApwUAIakDQACqBQAhvANAAKoFACHzAyAA1AUAIfsDAQCnBQAhgQQBAKcFACGCBAEApwUAIYMEIADUBQAhhAQCAKkFACGFBEAA4QUAIYYEQADhBQAhAQAAAAMAIAoEAADzBQAgoQMAAJMGADCiAwAABQAQowMAAJMGADCkAwEApwUAIaYDAQDSBQAhqQNAAKoFACHWAwEA0gUAIfwDAQCnBQAh_QMgANQFACEDBAAAzQoAIKYDAACzBgAg1gMAALMGACAKBAAA8wUAIKEDAACTBgAwogMAAAUAEKMDAACTBgAwpAMBAAAAAaYDAQDSBQAhqQNAAKoFACHWAwEA0gUAIfwDAQCnBQAh_QMgANQFACEDAAAABQAgAgAABgAwAwAABwAgAQAAAAMAIAkBAADnBQAgBgAA8wUAIKEDAACSBgAwogMAAAoAEKMDAACSBgAwpAMBAKcFACGpA0AAqgUAIcQDAQDSBQAh-wMBAKcFACEDAQAAgwkAIAYAAM0KACDEAwAAswYAIAkBAADnBQAgBgAA8wUAIKEDAACSBgAwogMAAAoAEKMDAACSBgAwpAMBAAAAAakDQACqBQAhxAMBANIFACH7AwEApwUAIQMAAAAKACACAAALADADAAAMACABAAAAAwAgCQYAAPgFACAdAACQBgAgoQMAAJEGADCiAwAADwAQowMAAJEGADCkAwEApwUAIakDQACqBQAhxAMBAKcFACHfAwEApwUAIQIGAADNCgAgHQAA1woAIAkGAAD4BQAgHQAAkAYAIKEDAACRBgAwogMAAA8AEKMDAACRBgAwpAMBAAAAAakDQACqBQAhxAMBAKcFACHfAwEApwUAIQMAAAAPACACAAAQADADAAARACADAAAADwAgAgAAEAAwAwAAEQAgBwkAAPoFACAdAACQBgAgoQMAAI8GADCiAwAAFAAQowMAAI8GADDdAwEApwUAId8DAQCnBQAhAgkAANEKACAdAADXCgAgCAkAAPoFACAdAACQBgAgoQMAAI8GADCiAwAAFAAQowMAAI8GADDdAwEApwUAId8DAQCnBQAhiwQAAI4GACADAAAAFAAgAgAAFQAwAwAAFgAgCQYAAPgFACAJAAD6BQAgoQMAAI0GADCiAwAAGAAQowMAAI0GADCkAwEApwUAIakDQACqBQAhxAMBAKcFACHdAwEApwUAIQIGAADNCgAgCQAA0QoAIAkGAAD4BQAgCQAA-gUAIKEDAACNBgAwogMAABgAEKMDAACNBgAwpAMBAAAAAakDQACqBQAhxAMBAKcFACHdAwEApwUAIQMAAAAYACACAAAZADADAAAaACADAAAAFAAgAgAAFQAwAwAAFgAgBwkAAPoFACALAACKBgAgoQMAAIwGADCiAwAAHQAQowMAAIwGADDdAwEApwUAId4DAQCnBQAhAgkAANEKACALAADWCgAgCAkAAPoFACALAACKBgAgoQMAAIwGADCiAwAAHQAQowMAAIwGADDdAwEApwUAId4DAQCnBQAhigQAAIsGACADAAAAHQAgAgAAHgAwAwAAHwAgCQYAAPgFACALAACKBgAgoQMAAIkGADCiAwAAIQAQowMAAIkGADCkAwEApwUAIakDQACqBQAhxAMBAKcFACHeAwEApwUAIQIGAADNCgAgCwAA1goAIAkGAAD4BQAgCwAAigYAIKEDAACJBgAwogMAACEAEKMDAACJBgAwpAMBAAAAAakDQACqBQAhxAMBAKcFACHeAwEApwUAIQMAAAAhACACAAAiADADAAAjACADAAAAHQAgAgAAHgAwAwAAHwAgAQAAACEAIAEAAAAdACARCQAA-gUAIBEAAIgGACASAADoBQAgoQMAAIcGADCiAwAAKAAQowMAAIcGADCkAwEApwUAIakDQACqBQAh0gMBAKcFACHdAwEApwUAIeIDAQCnBQAh4wMBANIFACHkAwEA0gUAIeUDAQDSBQAh5gNAAOEFACHnAwEA0gUAIegDAQCnBQAhCAkAANEKACARAADVCgAgEgAAhAkAIOMDAACzBgAg5AMAALMGACDlAwAAswYAIOYDAACzBgAg5wMAALMGACARCQAA-gUAIBEAAIgGACASAADoBQAgoQMAAIcGADCiAwAAKAAQowMAAIcGADCkAwEAAAABqQNAAKoFACHSAwEApwUAId0DAQCnBQAh4gMBAAAAAeMDAQDSBQAh5AMBANIFACHlAwEA0gUAIeYDQADhBQAh5wMBANIFACHoAwEApwUAIQMAAAAoACACAAApADADAAAqACADAAAAKAAgAgAAKQAwAwAAKgAgAQAAACgAIBUEAAD4BQAgEwAA9AUAIBUAAPUFACAYAACFBgAgGgAA8AUAIBsAAIYGACChAwAAgwYAMKIDAAAuABCjAwAAgwYAMKQDAQCnBQAhpgMBAKcFACGpA0AAqgUAIcADAQDSBQAhwQMBANIFACHNA0AAqgUAIdIDAACEBtsDItcDAQCnBQAh2ANAAKoFACHZA0AA4QUAIdsDAgCpBQAh3AMCAKkFACEJBAAAzQoAIBMAAM4KACAVAADPCgAgGAAA0woAIBoAAKkKACAbAADUCgAgwAMAALMGACDBAwAAswYAINkDAACzBgAgFQQAAPgFACATAAD0BQAgFQAA9QUAIBgAAIUGACAaAADwBQAgGwAAhgYAIKEDAACDBgAwogMAAC4AEKMDAACDBgAwpAMBAAAAAaYDAQCnBQAhqQNAAKoFACHAAwEA0gUAIcEDAQDSBQAhzQNAAKoFACHSAwAAhAbbAyLXAwEApwUAIdgDQACqBQAh2QNAAOEFACHbAwIAqQUAIdwDAgCpBQAhAwAAAC4AIAIAAC8AMAMAADAAIA0BAADnBQAgEgAA6AUAIBQAAOkFACChAwAA6wUAMKIDAAAyABCjAwAA6wUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh-wMBAKcFACH_AwEApwUAIYAEAQCnBQAhAQAAADIAIAMAAAAuACACAAAvADADAAAwACAQEwAA9AUAIBUAAPUFACAWAADzBQAgFwAA8wUAIKEDAACBBgAwogMAADUAEKMDAACBBgAwpAMBAKcFACHAAwEA0gUAIcEDAQDSBQAhwwMAAIIGwwMixAMBANIFACHFAwEA0gUAIcYDQACqBQAhxwNAAOEFACHIAwEApwUAIQkTAADOCgAgFQAAzwoAIBYAAM0KACAXAADNCgAgwAMAALMGACDBAwAAswYAIMQDAACzBgAgxQMAALMGACDHAwAAswYAIBATAAD0BQAgFQAA9QUAIBYAAPMFACAXAADzBQAgoQMAAIEGADCiAwAANQAQowMAAIEGADCkAwEAAAABwAMBANIFACHBAwEA0gUAIcMDAACCBsMDIsQDAQDSBQAhxQMBANIFACHGA0AAqgUAIccDQADhBQAhyAMBAKcFACEDAAAANQAgAgAANgAwAwAANwAgAQAAADIAIA0BAADnBQAgEgAA6AUAIBQAAOkFACChAwAA5gUAMKIDAAA6ABCjAwAA5gUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh-wMBAKcFACH-AwEApwUAIf8DAQCnBQAhAQAAADoAIAMAAAAuACACAAAvADADAAAwACADAAAANQAgAgAANgAwAwAANwAgAQAAAC4AIAEAAAA1ACABAAAAAwAgAQAAAAMAIAEAAAAuACABAAAANQAgAQAAADoAIAwEAAD4BQAgGQAA_wUAIKEDAACABgAwogMAAEUAEKMDAACABgAwpAMBAKcFACGmAwEApwUAIcgDAQCnBQAhyQMBAKcFACHKA0AAqgUAIcsDQACqBQAhzANAAKoFACECBAAAzQoAIBkAANIKACAMBAAA-AUAIBkAAP8FACChAwAAgAYAMKIDAABFABCjAwAAgAYAMKQDAQAAAAGmAwEApwUAIcgDAQCnBQAhyQMBAKcFACHKA0AAqgUAIcsDQACqBQAhzANAAKoFACEDAAAARQAgAgAARgAwAwAARwAgEBkAAP8FACChAwAA_AUAMKIDAABJABCjAwAA_AUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIckDAQCnBQAhzQNAAKoFACHPAwAA_QXPAyLQAwEApwUAIdIDAAD-BdIDItMDAgCpBQAh1ANAAOEFACHVA0AA4QUAIdYDAQDSBQAhBBkAANIKACDUAwAAswYAINUDAACzBgAg1gMAALMGACARGQAA_wUAIKEDAAD8BQAwogMAAEkAEKMDAAD8BQAwpAMBAAAAAakDQACqBQAhvANAAKoFACHJAwEApwUAIc0DQACqBQAhzwMAAP0FzwMi0AMBAKcFACHSAwAA_gXSAyLTAwIAqQUAIdQDQADhBQAh1QNAAOEFACHWAwEA0gUAIYkEAAD7BQAgAwAAAEkAIAIAAEoAMAMAAEsAIAEAAABFACABAAAASQAgAQAAAC4AIAsGAAD4BQAgCQAA-gUAIBAAANgFACChAwAA-QUAMKIDAABQABCjAwAA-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_AwEAAAABgAQBAKcFACEBAAAApgEAIAEAAACmAQAgAwEAAIMJACASAACECQAgFAAAhQkAIAMAAAAyACACAACpAQAwAwAApgEAIAMAAAAyACACAACpAQAwAwAApgEAIAMAAAAyACACAACpAQAwAwAApgEAIAoBAACeCQAgEgAAnwkAIBQAAKAJACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB-wMBAAAAAf8DAQAAAAGABAEAAAABAS4AAK0BACAHpAMBAAAAAakDQAAAAAG8A0AAAAAB8wMgAAAAAfsDAQAAAAH_AwEAAAABgAQBAAAAAQEuAACvAQAwAS4AAK8BADAKAQAAiQkAIBIAAIoJACAUAACLCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIf8DAQCXBgAhgAQBAJcGACECAAAApgEAIC4AALIBACAHpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIf8DAQCXBgAhgAQBAJcGACECAAAAMgAgLgAAtAEAIAIAAAAyACAuAAC0AQAgAwAAAKYBACA1AACtAQAgNgAAsgEAIAEAAACmAQAgAQAAADIAIAMOAACGCQAgOwAAiAkAIDwAAIcJACAKoQMAAOoFADCiAwAAuwEAEKMDAADqBQAwpAMBAJgFACGpA0AAmQUAIbwDQACZBQAh8wMgAMwFACH7AwEAmAUAIf8DAQCYBQAhgAQBAJgFACEDAAAAMgAgAgAAugEAMDoAALsBACADAAAAMgAgAgAAqQEAMAMAAKYBACANAQAA5wUAIBIAAOgFACAUAADpBQAgoQMAAOYFADCiAwAAOgAQowMAAOYFADCkAwEAAAABqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh-wMBAAAAAf4DAQCnBQAh_wMBAAAAAQEAAAC-AQAgAQAAAL4BACADAQAAgwkAIBIAAIQJACAUAACFCQAgAwAAADoAIAIAAMEBADADAAC-AQAgAwAAADoAIAIAAMEBADADAAC-AQAgAwAAADoAIAIAAMEBADADAAC-AQAgCgEAAIAJACASAACBCQAgFAAAggkAIKQDAQAAAAGpA0AAAAABvANAAAAAAfMDIAAAAAH7AwEAAAAB_gMBAAAAAf8DAQAAAAEBLgAAxQEAIAekAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB-wMBAAAAAf4DAQAAAAH_AwEAAAABAS4AAMcBADABLgAAxwEAMAoBAADoCAAgEgAA6QgAIBQAAOoIACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAh_gMBAJcGACH_AwEAlwYAIQIAAAC-AQAgLgAAygEAIAekAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAh_gMBAJcGACH_AwEAlwYAIQIAAAA6ACAuAADMAQAgAgAAADoAIC4AAMwBACADAAAAvgEAIDUAAMUBACA2AADKAQAgAQAAAL4BACABAAAAOgAgAw4AAOUIACA7AADnCAAgPAAA5ggAIAqhAwAA5QUAMKIDAADTAQAQowMAAOUFADCkAwEAmAUAIakDQACZBQAhvANAAJkFACHzAyAAzAUAIfsDAQCYBQAh_gMBAJgFACH_AwEAmAUAIQMAAAA6ACACAADSAQAwOgAA0wEAIAMAAAA6ACACAADBAQAwAwAAvgEAIAEAAAAHACABAAAABwAgAwAAAAUAIAIAAAYAMAMAAAcAIAMAAAAFACACAAAGADADAAAHACADAAAABQAgAgAABgAwAwAABwAgBwQAAOQIACCkAwEAAAABpgMBAAAAAakDQAAAAAHWAwEAAAAB_AMBAAAAAf0DIAAAAAEBLgAA2wEAIAakAwEAAAABpgMBAAAAAakDQAAAAAHWAwEAAAAB_AMBAAAAAf0DIAAAAAEBLgAA3QEAMAEuAADdAQAwAQAAAAMAIAcEAADjCAAgpAMBAJcGACGmAwEAuQYAIakDQACYBgAh1gMBALkGACH8AwEAlwYAIf0DIADIBwAhAgAAAAcAIC4AAOEBACAGpAMBAJcGACGmAwEAuQYAIakDQACYBgAh1gMBALkGACH8AwEAlwYAIf0DIADIBwAhAgAAAAUAIC4AAOMBACACAAAABQAgLgAA4wEAIAEAAAADACADAAAABwAgNQAA2wEAIDYAAOEBACABAAAABwAgAQAAAAUAIAUOAADgCAAgOwAA4ggAIDwAAOEIACCmAwAAswYAINYDAACzBgAgCaEDAADkBQAwogMAAOsBABCjAwAA5AUAMKQDAQCYBQAhpgMBAK0FACGpA0AAmQUAIdYDAQCtBQAh_AMBAJgFACH9AyAAzAUAIQMAAAAFACACAADqAQAwOgAA6wEAIAMAAAAFACACAAAGADADAAAHACABAAAADAAgAQAAAAwAIAMAAAAKACACAAALADADAAAMACADAAAACgAgAgAACwAwAwAADAAgAwAAAAoAIAIAAAsAMAMAAAwAIAYBAADeCAAgBgAA3wgAIKQDAQAAAAGpA0AAAAABxAMBAAAAAfsDAQAAAAEBLgAA8wEAIASkAwEAAAABqQNAAAAAAcQDAQAAAAH7AwEAAAABAS4AAPUBADABLgAA9QEAMAEAAAADACAGAQAA3AgAIAYAAN0IACCkAwEAlwYAIakDQACYBgAhxAMBALkGACH7AwEAlwYAIQIAAAAMACAuAAD5AQAgBKQDAQCXBgAhqQNAAJgGACHEAwEAuQYAIfsDAQCXBgAhAgAAAAoAIC4AAPsBACACAAAACgAgLgAA-wEAIAEAAAADACADAAAADAAgNQAA8wEAIDYAAPkBACABAAAADAAgAQAAAAoAIAQOAADZCAAgOwAA2wgAIDwAANoIACDEAwAAswYAIAehAwAA4wUAMKIDAACDAgAQowMAAOMFADCkAwEAmAUAIakDQACZBQAhxAMBAK0FACH7AwEAmAUAIQMAAAAKACACAACCAgAwOgAAgwIAIAMAAAAKACACAAALADADAAAMACAPCAAA4gUAIA0AANYFACChAwAA4AUAMKIDAACJAgAQowMAAOAFADCkAwEAAAABqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh9AMBAKcFACH2AwEApwUAIfcDAQDSBQAh-ANAAOEFACH5A0AA4QUAIfoDAQDSBQAhAQAAAIYCACABAAAAhgIAIA8IAADiBQAgDQAA1gUAIKEDAADgBQAwogMAAIkCABCjAwAA4AUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh9AMBAKcFACH2AwEApwUAIfcDAQDSBQAh-ANAAOEFACH5A0AA4QUAIfoDAQDSBQAhBggAANgIACANAACNCAAg9wMAALMGACD4AwAAswYAIPkDAACzBgAg-gMAALMGACADAAAAiQIAIAIAAIoCADADAACGAgAgAwAAAIkCACACAACKAgAwAwAAhgIAIAMAAACJAgAgAgAAigIAMAMAAIYCACAMCAAA1ggAIA0AANcIACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB9AMBAAAAAfYDAQAAAAH3AwEAAAAB-ANAAAAAAfkDQAAAAAH6AwEAAAABAS4AAI4CACAKpAMBAAAAAakDQAAAAAG8A0AAAAAB8wMgAAAAAfQDAQAAAAH2AwEAAAAB9wMBAAAAAfgDQAAAAAH5A0AAAAAB-gMBAAAAAQEuAACQAgAwAS4AAJACADAMCAAAvwgAIA0AAMAIACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfQDAQCXBgAh9gMBAJcGACH3AwEAuQYAIfgDQAC4BgAh-QNAALgGACH6AwEAuQYAIQIAAACGAgAgLgAAkwIAIAqkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfQDAQCXBgAh9gMBAJcGACH3AwEAuQYAIfgDQAC4BgAh-QNAALgGACH6AwEAuQYAIQIAAACJAgAgLgAAlQIAIAIAAACJAgAgLgAAlQIAIAMAAACGAgAgNQAAjgIAIDYAAJMCACABAAAAhgIAIAEAAACJAgAgBw4AALwIACA7AAC-CAAgPAAAvQgAIPcDAACzBgAg-AMAALMGACD5AwAAswYAIPoDAACzBgAgDaEDAADfBQAwogMAAJwCABCjAwAA3wUAMKQDAQCYBQAhqQNAAJkFACG8A0AAmQUAIfMDIADMBQAh9AMBAJgFACH2AwEAmAUAIfcDAQCtBQAh-ANAAK8FACH5A0AArwUAIfoDAQCtBQAhAwAAAIkCACACAACbAgAwOgAAnAIAIAMAAACJAgAgAgAAigIAMAMAAIYCACABAAAAEQAgAQAAABEAIAMAAAAPACACAAAQADADAAARACADAAAADwAgAgAAEAAwAwAAEQAgAwAAAA8AIAIAABAAMAMAABEAIAYGAAC7CAAgHQAAuggAIKQDAQAAAAGpA0AAAAABxAMBAAAAAd8DAQAAAAEBLgAApAIAIASkAwEAAAABqQNAAAAAAcQDAQAAAAHfAwEAAAABAS4AAKYCADABLgAApgIAMAYGAAC5CAAgHQAAuAgAIKQDAQCXBgAhqQNAAJgGACHEAwEAlwYAId8DAQCXBgAhAgAAABEAIC4AAKkCACAEpAMBAJcGACGpA0AAmAYAIcQDAQCXBgAh3wMBAJcGACECAAAADwAgLgAAqwIAIAIAAAAPACAuAACrAgAgAwAAABEAIDUAAKQCACA2AACpAgAgAQAAABEAIAEAAAAPACADDgAAtQgAIDsAALcIACA8AAC2CAAgB6EDAADeBQAwogMAALICABCjAwAA3gUAMKQDAQCYBQAhqQNAAJkFACHEAwEAmAUAId8DAQCYBQAhAwAAAA8AIAIAALECADA6AACyAgAgAwAAAA8AIAIAABAAMAMAABEAIAsMAADdBQAgDQAA1wUAIKEDAADcBQAwogMAALgCABCjAwAA3AUAMKQDAQAAAAGpA0AAqgUAIbwDQACqBQAh8wMgANQFACH0AwEAAAAB9QMBANIFACEBAAAAtQIAIAEAAAC1AgAgCwwAAN0FACANAADXBQAgoQMAANwFADCiAwAAuAIAEKMDAADcBQAwpAMBAKcFACGpA0AAqgUAIbwDQACqBQAh8wMgANQFACH0AwEApwUAIfUDAQDSBQAhAwwAALQIACANAACOCAAg9QMAALMGACADAAAAuAIAIAIAALkCADADAAC1AgAgAwAAALgCACACAAC5AgAwAwAAtQIAIAMAAAC4AgAgAgAAuQIAMAMAALUCACAIDAAAsggAIA0AALMIACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB9AMBAAAAAfUDAQAAAAEBLgAAvQIAIAakAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB9AMBAAAAAfUDAQAAAAEBLgAAvwIAMAEuAAC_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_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_AwAgBaEDAADGBQAwogMAAMIDABCjAwAAxgUAMKQDAgCpBQAh4AMCAKkFACEAAwAAAMIDACACAADDAwAwAwAAvwMAIAMAAADCAwAgAgAAwwMAMAMAAL8DACADAAAAwgMAIAIAAMMDADADAAC_AwAgAqQDAgAAAAHgAwIAAAABAS4AAMcDACACpAMCAAAAAeADAgAAAAEBLgAAyQMAMAEuAADJAwAwAqQDAgCjBgAh4AMCAKMGACECAAAAvwMAIC4AAMwDACACpAMCAKMGACHgAwIAowYAIQIAAADCAwAgLgAAzgMAIAIAAADCAwAgLgAAzgMAIAMAAAC_AwAgNQAAxwMAIDYAAMwDACABAAAAvwMAIAEAAADCAwAgBQ4AAIoHACA7AACNBwAgPAAAjAcAIE0AAIsHACBOAACOBwAgBaEDAADFBQAwogMAANUDABCjAwAAxQUAMKQDAgChBQAh4AMCAKEFACEDAAAAwgMAIAIAANQDADA6AADVAwAgAwAAAMIDACACAADDAwAwAwAAvwMAIAEAAAAWACABAAAAFgAgAwAAABQAIAIAABUAMAMAABYAIAMAAAAUACACAAAVADADAAAWACADAAAAFAAgAgAAFQAwAwAAFgAgBAkAAIgHACAdAACJBwAg3QMBAAAAAd8DAQAAAAEBLgAA3QMAIALdAwEAAAAB3wMBAAAAAQEuAADfAwAwAS4AAN8DADAECQAAhgcAIB0AAIcHACDdAwEAlwYAId8DAQCXBgAhAgAAABYAIC4AAOIDACAC3QMBAJcGACHfAwEAlwYAIQIAAAAUACAuAADkAwAgAgAAABQAIC4AAOQDACADAAAAFgAgNQAA3QMAIDYAAOIDACABAAAAFgAgAQAAABQAIAMOAACDBwAgOwAAhQcAIDwAAIQHACAFoQMAAMQFADCiAwAA6wMAEKMDAADEBQAw3QMBAJgFACHfAwEAmAUAIQMAAAAUACACAADqAwAwOgAA6wMAIAMAAAAUACACAAAVADADAAAWACABAAAAHwAgAQAAAB8AIAMAAAAdACACAAAeADADAAAfACADAAAAHQAgAgAAHgAwAwAAHwAgAwAAAB0AIAIAAB4AMAMAAB8AIAQJAACBBwAgCwAAggcAIN0DAQAAAAHeAwEAAAABAS4AAPMDACAC3QMBAAAAAd4DAQAAAAEBLgAA9QMAMAEuAAD1AwAwBAkAAP8GACALAACABwAg3QMBAJcGACHeAwEAlwYAIQIAAAAfACAuAAD4AwAgAt0DAQCXBgAh3gMBAJcGACECAAAAHQAgLgAA-gMAIAIAAAAdACAuAAD6AwAgAwAAAB8AIDUAAPMDACA2AAD4AwAgAQAAAB8AIAEAAAAdACADDgAA_AYAIDsAAP4GACA8AAD9BgAgBaEDAADDBQAwogMAAIEEABCjAwAAwwUAMN0DAQCYBQAh3gMBAJgFACEDAAAAHQAgAgAAgAQAMDoAAIEEACADAAAAHQAgAgAAHgAwAwAAHwAgAQAAADAAIAEAAAAwACADAAAALgAgAgAALwAwAwAAMAAgAwAAAC4AIAIAAC8AMAMAADAAIAMAAAAuACACAAAvADADAAAwACASBAAA-QYAIBMAAPYGACAVAAD3BgAgGAAA-AYAIBoAAPoGACAbAAD7BgAgpAMBAAAAAaYDAQAAAAGpA0AAAAABwAMBAAAAAcEDAQAAAAHNA0AAAAAB0gMAAADbAwLXAwEAAAAB2ANAAAAAAdkDQAAAAAHbAwIAAAAB3AMCAAAAAQEuAACJBAAgDKQDAQAAAAGmAwEAAAABqQNAAAAAAcADAQAAAAHBAwEAAAABzQNAAAAAAdIDAAAA2wMC1wMBAAAAAdgDQAAAAAHZA0AAAAAB2wMCAAAAAdwDAgAAAAEBLgAAiwQAMAEuAACLBAAwAQAAADIAIAEAAAA6ACASBAAA2wYAIBMAANgGACAVAADZBgAgGAAA2gYAIBoAANwGACAbAADdBgAgpAMBAJcGACGmAwEAlwYAIakDQACYBgAhwAMBALkGACHBAwEAuQYAIc0DQACYBgAh0gMAANcG2wMi1wMBAJcGACHYA0AAmAYAIdkDQAC4BgAh2wMCAKMGACHcAwIAowYAIQIAAAAwACAuAACQBAAgDKQDAQCXBgAhpgMBAJcGACGpA0AAmAYAIcADAQC5BgAhwQMBALkGACHNA0AAmAYAIdIDAADXBtsDItcDAQCXBgAh2ANAAJgGACHZA0AAuAYAIdsDAgCjBgAh3AMCAKMGACECAAAALgAgLgAAkgQAIAIAAAAuACAuAACSBAAgAQAAADIAIAEAAAA6ACADAAAAMAAgNQAAiQQAIDYAAJAEACABAAAAMAAgAQAAAC4AIAgOAADSBgAgOwAA1QYAIDwAANQGACBNAADTBgAgTgAA1gYAIMADAACzBgAgwQMAALMGACDZAwAAswYAIA-hAwAAvwUAMKIDAACbBAAQowMAAL8FADCkAwEAmAUAIaYDAQCYBQAhqQNAAJkFACHAAwEArQUAIcEDAQCtBQAhzQNAAJkFACHSAwAAwAXbAyLXAwEAmAUAIdgDQACZBQAh2QNAAK8FACHbAwIAoQUAIdwDAgChBQAhAwAAAC4AIAIAAJoEADA6AACbBAAgAwAAAC4AIAIAAC8AMAMAADAAIAEAAABLACABAAAASwAgAwAAAEkAIAIAAEoAMAMAAEsAIAMAAABJACACAABKADADAABLACADAAAASQAgAgAASgAwAwAASwAgDRkAANEGACCkAwEAAAABqQNAAAAAAbwDQAAAAAHJAwEAAAABzQNAAAAAAc8DAAAAzwMC0AMBAAAAAdIDAAAA0gMC0wMCAAAAAdQDQAAAAAHVA0AAAAAB1gMBAAAAAQEuAACjBAAgDKQDAQAAAAGpA0AAAAABvANAAAAAAckDAQAAAAHNA0AAAAABzwMAAADPAwLQAwEAAAAB0gMAAADSAwLTAwIAAAAB1ANAAAAAAdUDQAAAAAHWAwEAAAABAS4AAKUEADABLgAApQQAMA0ZAADQBgAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAhyQMBAJcGACHNA0AAmAYAIc8DAADOBs8DItADAQCXBgAh0gMAAM8G0gMi0wMCAKMGACHUA0AAuAYAIdUDQAC4BgAh1gMBALkGACECAAAASwAgLgAAqAQAIAykAwEAlwYAIakDQACYBgAhvANAAJgGACHJAwEAlwYAIc0DQACYBgAhzwMAAM4GzwMi0AMBAJcGACHSAwAAzwbSAyLTAwIAowYAIdQDQAC4BgAh1QNAALgGACHWAwEAuQYAIQIAAABJACAuAACqBAAgAgAAAEkAIC4AAKoEACADAAAASwAgNQAAowQAIDYAAKgEACABAAAASwAgAQAAAEkAIAgOAADJBgAgOwAAzAYAIDwAAMsGACBNAADKBgAgTgAAzQYAINQDAACzBgAg1QMAALMGACDWAwAAswYAIA-hAwAAuAUAMKIDAACxBAAQowMAALgFADCkAwEAmAUAIakDQACZBQAhvANAAJkFACHJAwEAmAUAIc0DQACZBQAhzwMAALkFzwMi0AMBAJgFACHSAwAAugXSAyLTAwIAoQUAIdQDQACvBQAh1QNAAK8FACHWAwEArQUAIQMAAABJACACAACwBAAwOgAAsQQAIAMAAABJACACAABKADADAABLACABAAAARwAgAQAAAEcAIAMAAABFACACAABGADADAABHACADAAAARQAgAgAARgAwAwAARwAgAwAAAEUAIAIAAEYAMAMAAEcAIAkEAADIBgAgGQAAxwYAIKQDAQAAAAGmAwEAAAAByAMBAAAAAckDAQAAAAHKA0AAAAABywNAAAAAAcwDQAAAAAEBLgAAuQQAIAekAwEAAAABpgMBAAAAAcgDAQAAAAHJAwEAAAABygNAAAAAAcsDQAAAAAHMA0AAAAABAS4AALsEADABLgAAuwQAMAkEAADGBgAgGQAAxQYAIKQDAQCXBgAhpgMBAJcGACHIAwEAlwYAIckDAQCXBgAhygNAAJgGACHLA0AAmAYAIcwDQACYBgAhAgAAAEcAIC4AAL4EACAHpAMBAJcGACGmAwEAlwYAIcgDAQCXBgAhyQMBAJcGACHKA0AAmAYAIcsDQACYBgAhzANAAJgGACECAAAARQAgLgAAwAQAIAIAAABFACAuAADABAAgAwAAAEcAIDUAALkEACA2AAC-BAAgAQAAAEcAIAEAAABFACADDgAAwgYAIDsAAMQGACA8AADDBgAgCqEDAAC3BQAwogMAAMcEABCjAwAAtwUAMKQDAQCYBQAhpgMBAJgFACHIAwEAmAUAIckDAQCYBQAhygNAAJkFACHLA0AAmQUAIcwDQACZBQAhAwAAAEUAIAIAAMYEADA6AADHBAAgAwAAAEUAIAIAAEYAMAMAAEcAIAEAAAA3ACABAAAANwAgAwAAADUAIAIAADYAMAMAADcAIAMAAAA1ACACAAA2ADADAAA3ACADAAAANQAgAgAANgAwAwAANwAgDRMAAL4GACAVAAC_BgAgFgAAwAYAIBcAAMEGACCkAwEAAAABwAMBAAAAAcEDAQAAAAHDAwAAAMMDAsQDAQAAAAHFAwEAAAABxgNAAAAAAccDQAAAAAHIAwEAAAABAS4AAM8EACAJpAMBAAAAAcADAQAAAAHBAwEAAAABwwMAAADDAwLEAwEAAAABxQMBAAAAAcYDQAAAAAHHA0AAAAAByAMBAAAAAQEuAADRBAAwAS4AANEEADABAAAAMgAgAQAAADoAIAEAAAADACABAAAAAwAgDRMAALoGACAVAAC7BgAgFgAAvAYAIBcAAL0GACCkAwEAlwYAIcADAQC5BgAhwQMBALkGACHDAwAAtwbDAyLEAwEAuQYAIcUDAQC5BgAhxgNAAJgGACHHA0AAuAYAIcgDAQCXBgAhAgAAADcAIC4AANgEACAJpAMBAJcGACHAAwEAuQYAIcEDAQC5BgAhwwMAALcGwwMixAMBALkGACHFAwEAuQYAIcYDQACYBgAhxwNAALgGACHIAwEAlwYAIQIAAAA1ACAuAADaBAAgAgAAADUAIC4AANoEACABAAAAMgAgAQAAADoAIAEAAAADACABAAAAAwAgAwAAADcAIDUAAM8EACA2AADYBAAgAQAAADcAIAEAAAA1ACAIDgAAtAYAIDsAALYGACA8AAC1BgAgwAMAALMGACDBAwAAswYAIMQDAACzBgAgxQMAALMGACDHAwAAswYAIAyhAwAArAUAMKIDAADlBAAQowMAAKwFADCkAwEAmAUAIcADAQCtBQAhwQMBAK0FACHDAwAArgXDAyLEAwEArQUAIcUDAQCtBQAhxgNAAJkFACHHA0AArwUAIcgDAQCYBQAhAwAAADUAIAIAAOQEADA6AADlBAAgAwAAADUAIAIAADYAMAMAADcAIA0iAACrBQAgoQMAAKYFADCiAwAA6wQAEKMDAACmBQAwpAMBAAAAAakDQACqBQAhtgMAAAC2AwK3AwIAqQUAIbgDAgCpBQAhuQMCAKkFACG6AwIAqQUAIbsDAgCpBQAhvANAAKoFACEBAAAA6AQAIAEAAADoBAAgDSIAAKsFACChAwAApgUAMKIDAADrBAAQowMAAKYFADCkAwEApwUAIakDQACqBQAhtgMAAKgFtgMitwMCAKkFACG4AwIAqQUAIbkDAgCpBQAhugMCAKkFACG7AwIAqQUAIbwDQACqBQAhASIAALIGACADAAAA6wQAIAIAAOwEADADAADoBAAgAwAAAOsEACACAADsBAAwAwAA6AQAIAMAAADrBAAgAgAA7AQAMAMAAOgEACAKIgAAsQYAIKQDAQAAAAGpA0AAAAABtgMAAAC2AwK3AwIAAAABuAMCAAAAAbkDAgAAAAG6AwIAAAABuwMCAAAAAbwDQAAAAAEBLgAA8AQAIAmkAwEAAAABqQNAAAAAAbYDAAAAtgMCtwMCAAAAAbgDAgAAAAG5AwIAAAABugMCAAAAAbsDAgAAAAG8A0AAAAABAS4AAPIEADABLgAA8gQAMAoiAACkBgAgpAMBAJcGACGpA0AAmAYAIbYDAACiBrYDIrcDAgCjBgAhuAMCAKMGACG5AwIAowYAIboDAgCjBgAhuwMCAKMGACG8A0AAmAYAIQIAAADoBAAgLgAA9QQAIAmkAwEAlwYAIakDQACYBgAhtgMAAKIGtgMitwMCAKMGACG4AwIAowYAIbkDAgCjBgAhugMCAKMGACG7AwIAowYAIbwDQACYBgAhAgAAAOsEACAuAAD3BAAgAgAAAOsEACAuAAD3BAAgAwAAAOgEACA1AADwBAAgNgAA9QQAIAEAAADoBAAgAQAAAOsEACAFDgAAnQYAIDsAAKAGACA8AACfBgAgTQAAngYAIE4AAKEGACAMoQMAAJ8FADCiAwAA_gQAEKMDAACfBQAwpAMBAJgFACGpA0AAmQUAIbYDAACgBbYDIrcDAgChBQAhuAMCAKEFACG5AwIAoQUAIboDAgChBQAhuwMCAKEFACG8A0AAmQUAIQMAAADrBAAgAgAA_QQAMDoAAP4EACADAAAA6wQAIAIAAOwEADADAADoBAAgAQAAAGAAIAEAAABgACADAAAAXgAgAgAAXwAwAwAAYAAgAwAAAF4AIAIAAF8AMAMAAGAAIAMAAABeACACAABfADADAABgACAIBAAAnAYAICMAAJsGACCkAwEAAAABpQMBAAAAAaYDAQAAAAGnAwEAAAABqAMBAAAAAakDQAAAAAEBLgAAhgUAIAakAwEAAAABpQMBAAAAAaYDAQAAAAGnAwEAAAABqAMBAAAAAakDQAAAAAEBLgAAiAUAMAEuAACIBQAwCAQAAJoGACAjAACZBgAgpAMBAJcGACGlAwEAlwYAIaYDAQCXBgAhpwMBAJcGACGoAwEAlwYAIakDQACYBgAhAgAAAGAAIC4AAIsFACAGpAMBAJcGACGlAwEAlwYAIaYDAQCXBgAhpwMBAJcGACGoAwEAlwYAIakDQACYBgAhAgAAAF4AIC4AAI0FACACAAAAXgAgLgAAjQUAIAMAAABgACA1AACGBQAgNgAAiwUAIAEAAABgACABAAAAXgAgAw4AAJQGACA7AACWBgAgPAAAlQYAIAmhAwAAlwUAMKIDAACUBQAQowMAAJcFADCkAwEAmAUAIaUDAQCYBQAhpgMBAJgFACGnAwEAmAUAIagDAQCYBQAhqQNAAJkFACEDAAAAXgAgAgAAkwUAMDoAAJQFACADAAAAXgAgAgAAXwAwAwAAYAAgCaEDAACXBQAwogMAAJQFABCjAwAAlwUAMKQDAQCYBQAhpQMBAJgFACGmAwEAmAUAIacDAQCYBQAhqAMBAJgFACGpA0AAmQUAIQ4OAACbBQAgOwAAngUAIDwAAJ4FACCqAwEAAAABqwMBAAAABKwDAQAAAAStAwEAAAABrgMBAAAAAa8DAQAAAAGwAwEAAAABsQMBAJ0FACGyAwEAAAABswMBAAAAAbQDAQAAAAELDgAAmwUAIDsAAJwFACA8AACcBQAgqgNAAAAAAasDQAAAAASsA0AAAAAErQNAAAAAAa4DQAAAAAGvA0AAAAABsANAAAAAAbEDQACaBQAhCw4AAJsFACA7AACcBQAgPAAAnAUAIKoDQAAAAAGrA0AAAAAErANAAAAABK0DQAAAAAGuA0AAAAABrwNAAAAAAbADQAAAAAGxA0AAmgUAIQiqAwIAAAABqwMCAAAABKwDAgAAAAStAwIAAAABrgMCAAAAAa8DAgAAAAGwAwIAAAABsQMCAJsFACEIqgNAAAAAAasDQAAAAASsA0AAAAAErQNAAAAAAa4DQAAAAAGvA0AAAAABsANAAAAAAbEDQACcBQAhDg4AAJsFACA7AACeBQAgPAAAngUAIKoDAQAAAAGrAwEAAAAErAMBAAAABK0DAQAAAAGuAwEAAAABrwMBAAAAAbADAQAAAAGxAwEAnQUAIbIDAQAAAAGzAwEAAAABtAMBAAAAAQuqAwEAAAABqwMBAAAABKwDAQAAAAStAwEAAAABrgMBAAAAAa8DAQAAAAGwAwEAAAABsQMBAJ4FACGyAwEAAAABswMBAAAAAbQDAQAAAAEMoQMAAJ8FADCiAwAA_gQAEKMDAACfBQAwpAMBAJgFACGpA0AAmQUAIbYDAACgBbYDIrcDAgChBQAhuAMCAKEFACG5AwIAoQUAIboDAgChBQAhuwMCAKEFACG8A0AAmQUAIQcOAACbBQAgOwAApQUAIDwAAKUFACCqAwAAALYDAqsDAAAAtgMIrAMAAAC2AwixAwAApAW2AyINDgAAmwUAIDsAAJsFACA8AACbBQAgTQAAowUAIE4AAJsFACCqAwIAAAABqwMCAAAABKwDAgAAAAStAwIAAAABrgMCAAAAAa8DAgAAAAGwAwIAAAABsQMCAKIFACENDgAAmwUAIDsAAJsFACA8AACbBQAgTQAAowUAIE4AAJsFACCqAwIAAAABqwMCAAAABKwDAgAAAAStAwIAAAABrgMCAAAAAa8DAgAAAAGwAwIAAAABsQMCAKIFACEIqgMIAAAAAasDCAAAAASsAwgAAAAErQMIAAAAAa4DCAAAAAGvAwgAAAABsAMIAAAAAbEDCACjBQAhBw4AAJsFACA7AAClBQAgPAAApQUAIKoDAAAAtgMCqwMAAAC2AwisAwAAALYDCLEDAACkBbYDIgSqAwAAALYDAqsDAAAAtgMIrAMAAAC2AwixAwAApQW2AyINIgAAqwUAIKEDAACmBQAwogMAAOsEABCjAwAApgUAMKQDAQCnBQAhqQNAAKoFACG2AwAAqAW2AyK3AwIAqQUAIbgDAgCpBQAhuQMCAKkFACG6AwIAqQUAIbsDAgCpBQAhvANAAKoFACELqgMBAAAAAasDAQAAAASsAwEAAAAErQMBAAAAAa4DAQAAAAGvAwEAAAABsAMBAAAAAbEDAQCeBQAhsgMBAAAAAbMDAQAAAAG0AwEAAAABBKoDAAAAtgMCqwMAAAC2AwisAwAAALYDCLEDAAClBbYDIgiqAwIAAAABqwMCAAAABKwDAgAAAAStAwIAAAABrgMCAAAAAa8DAgAAAAGwAwIAAAABsQMCAJsFACEIqgNAAAAAAasDQAAAAASsA0AAAAAErQNAAAAAAa4DQAAAAAGvA0AAAAABsANAAAAAAbEDQACcBQAhA70DAABeACC-AwAAXgAgvwMAAF4AIAyhAwAArAUAMKIDAADlBAAQowMAAKwFADCkAwEAmAUAIcADAQCtBQAhwQMBAK0FACHDAwAArgXDAyLEAwEArQUAIcUDAQCtBQAhxgNAAJkFACHHA0AArwUAIcgDAQCYBQAhDg4AALEFACA7AAC2BQAgPAAAtgUAIKoDAQAAAAGrAwEAAAAFrAMBAAAABa0DAQAAAAGuAwEAAAABrwMBAAAAAbADAQAAAAGxAwEAtQUAIbIDAQAAAAGzAwEAAAABtAMBAAAAAQcOAACbBQAgOwAAtAUAIDwAALQFACCqAwAAAMMDAqsDAAAAwwMIrAMAAADDAwixAwAAswXDAyILDgAAsQUAIDsAALIFACA8AACyBQAgqgNAAAAAAasDQAAAAAWsA0AAAAAFrQNAAAAAAa4DQAAAAAGvA0AAAAABsANAAAAAAbEDQACwBQAhCw4AALEFACA7AACyBQAgPAAAsgUAIKoDQAAAAAGrA0AAAAAFrANAAAAABa0DQAAAAAGuA0AAAAABrwNAAAAAAbADQAAAAAGxA0AAsAUAIQiqAwIAAAABqwMCAAAABawDAgAAAAWtAwIAAAABrgMCAAAAAa8DAgAAAAGwAwIAAAABsQMCALEFACEIqgNAAAAAAasDQAAAAAWsA0AAAAAFrQNAAAAAAa4DQAAAAAGvA0AAAAABsANAAAAAAbEDQACyBQAhBw4AAJsFACA7AAC0BQAgPAAAtAUAIKoDAAAAwwMCqwMAAADDAwisAwAAAMMDCLEDAACzBcMDIgSqAwAAAMMDAqsDAAAAwwMIrAMAAADDAwixAwAAtAXDAyIODgAAsQUAIDsAALYFACA8AAC2BQAgqgMBAAAAAasDAQAAAAWsAwEAAAAFrQMBAAAAAa4DAQAAAAGvAwEAAAABsAMBAAAAAbEDAQC1BQAhsgMBAAAAAbMDAQAAAAG0AwEAAAABC6oDAQAAAAGrAwEAAAAFrAMBAAAABa0DAQAAAAGuAwEAAAABrwMBAAAAAbADAQAAAAGxAwEAtgUAIbIDAQAAAAGzAwEAAAABtAMBAAAAAQqhAwAAtwUAMKIDAADHBAAQowMAALcFADCkAwEAmAUAIaYDAQCYBQAhyAMBAJgFACHJAwEAmAUAIcoDQACZBQAhywNAAJkFACHMA0AAmQUAIQ-hAwAAuAUAMKIDAACxBAAQowMAALgFADCkAwEAmAUAIakDQACZBQAhvANAAJkFACHJAwEAmAUAIc0DQACZBQAhzwMAALkFzwMi0AMBAJgFACHSAwAAugXSAyLTAwIAoQUAIdQDQACvBQAh1QNAAK8FACHWAwEArQUAIQcOAACbBQAgOwAAvgUAIDwAAL4FACCqAwAAAM8DAqsDAAAAzwMIrAMAAADPAwixAwAAvQXPAyIHDgAAmwUAIDsAALwFACA8AAC8BQAgqgMAAADSAwKrAwAAANIDCKwDAAAA0gMIsQMAALsF0gMiBw4AAJsFACA7AAC8BQAgPAAAvAUAIKoDAAAA0gMCqwMAAADSAwisAwAAANIDCLEDAAC7BdIDIgSqAwAAANIDAqsDAAAA0gMIrAMAAADSAwixAwAAvAXSAyIHDgAAmwUAIDsAAL4FACA8AAC-BQAgqgMAAADPAwKrAwAAAM8DCKwDAAAAzwMIsQMAAL0FzwMiBKoDAAAAzwMCqwMAAADPAwisAwAAAM8DCLEDAAC-Bc8DIg-hAwAAvwUAMKIDAACbBAAQowMAAL8FADCkAwEAmAUAIaYDAQCYBQAhqQNAAJkFACHAAwEArQUAIcEDAQCtBQAhzQNAAJkFACHSAwAAwAXbAyLXAwEAmAUAIdgDQACZBQAh2QNAAK8FACHbAwIAoQUAIdwDAgChBQAhBw4AAJsFACA7AADCBQAgPAAAwgUAIKoDAAAA2wMCqwMAAADbAwisAwAAANsDCLEDAADBBdsDIgcOAACbBQAgOwAAwgUAIDwAAMIFACCqAwAAANsDAqsDAAAA2wMIrAMAAADbAwixAwAAwQXbAyIEqgMAAADbAwKrAwAAANsDCKwDAAAA2wMIsQMAAMIF2wMiBaEDAADDBQAwogMAAIEEABCjAwAAwwUAMN0DAQCYBQAh3gMBAJgFACEFoQMAAMQFADCiAwAA6wMAEKMDAADEBQAw3QMBAJgFACHfAwEAmAUAIQWhAwAAxQUAMKIDAADVAwAQowMAAMUFADCkAwIAoQUAIeADAgChBQAhBaEDAADGBQAwogMAAMIDABCjAwAAxgUAMKQDAgCpBQAh4AMCAKkFACEIoQMAAMcFADCiAwAAvAMAEKMDAADHBQAwpAMBAJgFACGpA0AAmQUAIcQDAQCYBQAh3QMBAJgFACHhAwIAoQUAIQ6hAwAAyAUAMKIDAACmAwAQowMAAMgFADCkAwEAmAUAIakDQACZBQAh0gMBAJgFACHdAwEAmAUAIeIDAQCYBQAh4wMBAK0FACHkAwEArQUAIeUDAQCtBQAh5gNAAK8FACHnAwEArQUAIegDAQCYBQAhB6EDAADJBQAwogMAAJADABCjAwAAyQUAMKQDAQCYBQAhqQNAAJkFACHEAwEAmAUAId0DAQCYBQAhEaEDAADKBQAwogMAAPoCABCjAwAAygUAMKQDAQCYBQAhqQNAAJkFACG8A0AAmQUAIekDAQCYBQAh6gMBAJgFACHrAwEAmAUAIewDAgChBQAh7QMBAK0FACHuAwEArQUAIe8DAgDLBQAh8AMBAK0FACHxAwEArQUAIfIDAQCtBQAh8wMgAMwFACENDgAAsQUAIDsAALEFACA8AACxBQAgTQAA0AUAIE4AALEFACCqAwIAAAABqwMCAAAABawDAgAAAAWtAwIAAAABrgMCAAAAAa8DAgAAAAGwAwIAAAABsQMCAM8FACEFDgAAmwUAIDsAAM4FACA8AADOBQAgqgMgAAAAAbEDIADNBQAhBQ4AAJsFACA7AADOBQAgPAAAzgUAIKoDIAAAAAGxAyAAzQUAIQKqAyAAAAABsQMgAM4FACENDgAAsQUAIDsAALEFACA8AACxBQAgTQAA0AUAIE4AALEFACCqAwIAAAABqwMCAAAABawDAgAAAAWtAwIAAAABrgMCAAAAAa8DAgAAAAGwAwIAAAABsQMCAM8FACEIqgMIAAAAAasDCAAAAAWsAwgAAAAFrQMIAAAAAa4DCAAAAAGvAwgAAAABsAMIAAAAAbEDCADQBQAhFggAANUFACAKAADWBQAgDwAA1wUAIBAAANgFACAcAADZBQAgoQMAANEFADCiAwAA5wIAEKMDAADRBQAwpAMBAKcFACGpA0AAqgUAIbwDQACqBQAh6QMBAKcFACHqAwEApwUAIesDAQCnBQAh7AMCAKkFACHtAwEA0gUAIe4DAQDSBQAh7wMCANMFACHwAwEA0gUAIfEDAQDSBQAh8gMBANIFACHzAyAA1AUAIQuqAwEAAAABqwMBAAAABawDAQAAAAWtAwEAAAABrgMBAAAAAa8DAQAAAAGwAwEAAAABsQMBALYFACGyAwEAAAABswMBAAAAAbQDAQAAAAEIqgMCAAAAAasDAgAAAAWsAwIAAAAFrQMCAAAAAa4DAgAAAAGvAwIAAAABsAMCAAAAAbEDAgCxBQAhAqoDIAAAAAGxAyAAzgUAIQO9AwAAGAAgvgMAABgAIL8DAAAYACADvQMAABQAIL4DAAAUACC_AwAAFAAgA70DAAAdACC-AwAAHQAgvwMAAB0AIAO9AwAAKAAgvgMAACgAIL8DAAAoACADvQMAAFAAIL4DAABQACC_AwAAUAAgB6EDAADaBQAwogMAAOECABCjAwAA2gUAMKQDAQCYBQAhqQNAAJkFACHEAwEAmAUAId4DAQCYBQAhCaEDAADbBQAwogMAAMsCABCjAwAA2wUAMKQDAQCYBQAhqQNAAJkFACG8A0AAmQUAIfMDIADMBQAh9AMBAJgFACH1AwEArQUAIQsMAADdBQAgDQAA1wUAIKEDAADcBQAwogMAALgCABCjAwAA3AUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh9AMBAKcFACH1AwEA0gUAIQO9AwAAIQAgvgMAACEAIL8DAAAhACAHoQMAAN4FADCiAwAAsgIAEKMDAADeBQAwpAMBAJgFACGpA0AAmQUAIcQDAQCYBQAh3wMBAJgFACENoQMAAN8FADCiAwAAnAIAEKMDAADfBQAwpAMBAJgFACGpA0AAmQUAIbwDQACZBQAh8wMgAMwFACH0AwEAmAUAIfYDAQCYBQAh9wMBAK0FACH4A0AArwUAIfkDQACvBQAh-gMBAK0FACEPCAAA4gUAIA0AANYFACChAwAA4AUAMKIDAACJAgAQowMAAOAFADCkAwEApwUAIakDQACqBQAhvANAAKoFACHzAyAA1AUAIfQDAQCnBQAh9gMBAKcFACH3AwEA0gUAIfgDQADhBQAh-QNAAOEFACH6AwEA0gUAIQiqA0AAAAABqwNAAAAABawDQAAAAAWtA0AAAAABrgNAAAAAAa8DQAAAAAGwA0AAAAABsQNAALIFACEDvQMAAA8AIL4DAAAPACC_AwAADwAgB6EDAADjBQAwogMAAIMCABCjAwAA4wUAMKQDAQCYBQAhqQNAAJkFACHEAwEArQUAIfsDAQCYBQAhCaEDAADkBQAwogMAAOsBABCjAwAA5AUAMKQDAQCYBQAhpgMBAK0FACGpA0AAmQUAIdYDAQCtBQAh_AMBAJgFACH9AyAAzAUAIQqhAwAA5QUAMKIDAADTAQAQowMAAOUFADCkAwEAmAUAIakDQACZBQAhvANAAJkFACHzAyAAzAUAIfsDAQCYBQAh_gMBAJgFACH_AwEAmAUAIQ0BAADnBQAgEgAA6AUAIBQAAOkFACChAwAA5gUAMKIDAAA6ABCjAwAA5gUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh-wMBAKcFACH-AwEApwUAIf8DAQCnBQAhDwQAAPMFACAIAADvBQAgEwAA9AUAIBUAAPUFACChAwAA8gUAMKIDAAB4ABCjAwAA8gUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIfQDAQCnBQAhhwQBAKcFACGIBAEApwUAIYwEAAB4ACCNBAAAeAAgA70DAAAuACC-AwAALgAgvwMAAC4AIAO9AwAANQAgvgMAADUAIL8DAAA1ACAKoQMAAOoFADCiAwAAuwEAEKMDAADqBQAwpAMBAJgFACGpA0AAmQUAIbwDQACZBQAh8wMgAMwFACH7AwEAmAUAIf8DAQCYBQAhgAQBAJgFACENAQAA5wUAIBIAAOgFACAUAADpBQAgoQMAAOsFADCiAwAAMgAQowMAAOsFADCkAwEApwUAIakDQACqBQAhvANAAKoFACHzAyAA1AUAIfsDAQCnBQAh_wMBAKcFACGABAEApwUAIQ6hAwAA7AUAMKIDAACjAQAQowMAAOwFADCkAwEAmAUAIakDQACZBQAhvANAAJkFACHzAyAAzAUAIfsDAQCYBQAhgQQBAJgFACGCBAEAmAUAIYMEIADMBQAhhAQCAKEFACGFBEAArwUAIYYEQACvBQAhGgEAAOcFACAFAADuBQAgBwAA7wUAIB4AAOIFACAfAADdBQAgIAAA1QUAICEAANkFACAkAACrBQAgJQAA6AUAICYAAPAFACAnAADpBQAgKAAA6QUAIKEDAADtBQAwogMAAAMAEKMDAADtBQAwpAMBAKcFACGpA0AAqgUAIbwDQACqBQAh8wMgANQFACH7AwEApwUAIYEEAQCnBQAhggQBAKcFACGDBCAA1AUAIYQEAgCpBQAhhQRAAOEFACGGBEAA4QUAIQO9AwAABQAgvgMAAAUAIL8DAAAFACADvQMAAAoAIL4DAAAKACC_AwAACgAgA70DAABFACC-AwAARQAgvwMAAEUAIAmhAwAA8QUAMKIDAACLAQAQowMAAPEFADCkAwEAmAUAIakDQACZBQAhvANAAJkFACH0AwEAmAUAIYcEAQCYBQAhiAQBAJgFACENBAAA8wUAIAgAAO8FACATAAD0BQAgFQAA9QUAIKEDAADyBQAwogMAAHgAEKMDAADyBQAwpAMBAKcFACGpA0AAqgUAIbwDQACqBQAh9AMBAKcFACGHBAEApwUAIYgEAQCnBQAhHAEAAOcFACAFAADuBQAgBwAA7wUAIB4AAOIFACAfAADdBQAgIAAA1QUAICEAANkFACAkAACrBQAgJQAA6AUAICYAAPAFACAnAADpBQAgKAAA6QUAIKEDAADtBQAwogMAAAMAEKMDAADtBQAwpAMBAKcFACGpA0AAqgUAIbwDQACqBQAh8wMgANQFACH7AwEApwUAIYEEAQCnBQAhggQBAKcFACGDBCAA1AUAIYQEAgCpBQAhhQRAAOEFACGGBEAA4QUAIYwEAAADACCNBAAAAwAgDwEAAOcFACASAADoBQAgFAAA6QUAIKEDAADrBQAwogMAADIAEKMDAADrBQAwpAMBAKcFACGpA0AAqgUAIbwDQACqBQAh8wMgANQFACH7AwEApwUAIf8DAQCnBQAhgAQBAKcFACGMBAAAMgAgjQQAADIAIA8BAADnBQAgEgAA6AUAIBQAAOkFACChAwAA5gUAMKIDAAA6ABCjAwAA5gUAMKQDAQCnBQAhqQNAAKoFACG8A0AAqgUAIfMDIADUBQAh-wMBAKcFACH-AwEApwUAIf8DAQCnBQAhjAQAADoAII0EAAA6ACALBAAA-AUAICMAAPcFACChAwAA9gUAMKIDAABeABCjAwAA9gUAMKQDAQCnBQAhpQMBAKcFACGmAwEApwUAIacDAQCnBQAhqAMBAKcFACGpA0AAqgUAIQ8iAACrBQAgoQMAAKYFADCiAwAA6wQAEKMDAACmBQAwpAMBAKcFACGpA0AAqgUAIbYDAACoBbYDIrcDAgCpBQAhuAMCAKkFACG5AwIAqQUAIboDAgCpBQAhuwMCAKkFACG8A0AAqgUAIYwEAADrBAAgjQQAAOsEACAcAQAA5wUAIAUAAO4FACAHAADvBQAgHgAA4gUAIB8AAN0FACAgAADVBQAgIQAA2QUAICQAAKsFACAlAADoBQAgJgAA8AUAICcAAOkFACAoAADpBQAgoQMAAO0FADCiAwAAAwAQowMAAO0FADCkAwEApwUAIakDQACqBQAhvANAAKoFACHzAyAA1AUAIfsDAQCnBQAhgQQBAKcFACGCBAEApwUAIYMEIADUBQAhhAQCAKkFACGFBEAA4QUAIYYEQADhBQAhjAQAAAMAII0EAAADACALBgAA-AUAIAkAAPoFACAQAADYBQAgoQMAAPkFADCiAwAAUAAQowMAAPkFADCkAwEApwUAIakDQACqBQAhxAMBAKcFACHdAwEApwUAIeEDAgCpBQAhGAgAANUFACAKAADWBQAgDwAA1wUAIBAAANgFACAcAADZBQAgoQMAANEFADCiAwAA5wIAEKMDAADRBQAwpAMBAKcFACGpA0AAqgUAIbwDQACqBQAh6QMBAKcFACHqAwEApwUAIesDAQCnBQAh7AMCAKkFACHtAwEA0gUAIe4DAQDSBQAh7wMCANMFACHwAwEA0gUAIfEDAQDSBQAh8gMBANIFACHzAyAA1AUAIYwEAADnAgAgjQQAAOcCACADyQMBAAAAAc0DQAAAAAHPAwAAAM8DAhAZAAD_BQAgoQMAAPwFADCiAwAASQAQowMAAPwFADCkAwEApwUAIakDQACqBQAhvANAAKoFACHJAwEApwUAIc0DQACqBQAhzwMAAP0FzwMi0AMBAKcFACHSAwAA_gXSAyLTAwIAqQUAIdQDQADhBQAh1QNAAOEFACHWAwEA0gUAIQSqAwAAAM8DAqsDAAAAzwMIrAMAAADPAwixAwAAvgXPAyIEqgMAAADSAwKrAwAAANIDCKwDAAAA0gMIsQMAALwF0gMiFwQAAPgFACATAAD0BQAgFQAA9QUAIBgAAIUGACAaAADwBQAgGwAAhgYAIKEDAACDBgAwogMAAC4AEKMDAACDBgAwpAMBAKcFACGmAwEApwUAIakDQACqBQAhwAMBANIFACHBAwEA0gUAIc0DQACqBQAh0gMAAIQG2wMi1wMBAKcFACHYA0AAqgUAIdkDQADhBQAh2wMCAKkFACHcAwIAqQUAIYwEAAAuACCNBAAALgAgDAQAAPgFACAZAAD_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_QMgANQFACEAAAABkQQBAAAAAQGRBEAAAAABBTUAAJMMACA2AACZDAAgjgQAAJQMACCPBAAAmAwAIJQEAADoBAAgBTUAAJEMACA2AACWDAAgjgQAAJIMACCPBAAAlQwAIJQEAACOAQAgAzUAAJMMACCOBAAAlAwAIJQEAADoBAAgAzUAAJEMACCOBAAAkgwAIJQEAACOAQAgAAAAAAABkQQAAAC2AwIFkQQCAAAAAZcEAgAAAAGYBAIAAAABmQQCAAAAAZoEAgAAAAELNQAApQYAMDYAAKoGADCOBAAApgYAMI8EAACnBgAwkAQAAKgGACCRBAAAqQYAMJIEAACpBgAwkwQAAKkGADCUBAAAqQYAMJUEAACrBgAwlgQAAKwGADAGBAAAnAYAIKQDAQAAAAGmAwEAAAABpwMBAAAAAagDAQAAAAGpA0AAAAABAgAAAGAAIDUAALAGACADAAAAYAAgNQAAsAYAIDYAAK8GACABLgAAkAwAMAsEAAD4BQAgIwAA9wUAIKEDAAD2BQAwogMAAF4AEKMDAAD2BQAwpAMBAAAAAaUDAQCnBQAhpgMBAKcFACGnAwEApwUAIagDAQCnBQAhqQNAAKoFACECAAAAYAAgLgAArwYAIAIAAACtBgAgLgAArgYAIAmhAwAArAYAMKIDAACtBgAQowMAAKwGADCkAwEApwUAIaUDAQCnBQAhpgMBAKcFACGnAwEApwUAIagDAQCnBQAhqQNAAKoFACEJoQMAAKwGADCiAwAArQYAEKMDAACsBgAwpAMBAKcFACGlAwEApwUAIaYDAQCnBQAhpwMBAKcFACGoAwEApwUAIakDQACqBQAhBaQDAQCXBgAhpgMBAJcGACGnAwEAlwYAIagDAQCXBgAhqQNAAJgGACEGBAAAmgYAIKQDAQCXBgAhpgMBAJcGACGnAwEAlwYAIagDAQCXBgAhqQNAAJgGACEGBAAAnAYAIKQDAQAAAAGmAwEAAAABpwMBAAAAAagDAQAAAAGpA0AAAAABBDUAAKUGADCOBAAApgYAMJAEAACoBgAglAQAAKkGADAAAAAAAAGRBAAAAMMDAgGRBEAAAAABAZEEAQAAAAEHNQAAggwAIDYAAI4MACCOBAAAgwwAII8EAACNDAAgkgQAADIAIJMEAAAyACCUBAAApgEAIAc1AACADAAgNgAAiwwAII4EAACBDAAgjwQAAIoMACCSBAAAOgAgkwQAADoAIJQEAAC-AQAgBzUAAP4LACA2AACIDAAgjgQAAP8LACCPBAAAhwwAIJIEAAADACCTBAAAAwAglAQAAI4BACAHNQAA_AsAIDYAAIUMACCOBAAA_QsAII8EAACEDAAgkgQAAAMAIJMEAAADACCUBAAAjgEAIAM1AACCDAAgjgQAAIMMACCUBAAApgEAIAM1AACADAAgjgQAAIEMACCUBAAAvgEAIAM1AAD-CwAgjgQAAP8LACCUBAAAjgEAIAM1AAD8CwAgjgQAAP0LACCUBAAAjgEAIAAAAAU1AAD0CwAgNgAA-gsAII4EAAD1CwAgjwQAAPkLACCUBAAAMAAgBTUAAPILACA2AAD3CwAgjgQAAPMLACCPBAAA9gsAIJQEAACOAQAgAzUAAPQLACCOBAAA9QsAIJQEAAAwACADNQAA8gsAII4EAADzCwAglAQAAI4BACAAAAAAAAGRBAAAAM8DAgGRBAAAANIDAgU1AADtCwAgNgAA8AsAII4EAADuCwAgjwQAAO8LACCUBAAAMAAgAzUAAO0LACCOBAAA7gsAIJQEAAAwACAAAAAAAAGRBAAAANsDAgc1AADdCwAgNgAA6wsAII4EAADeCwAgjwQAAOoLACCSBAAAMgAgkwQAADIAIJQEAACmAQAgBzUAANsLACA2AADoCwAgjgQAANwLACCPBAAA5wsAIJIEAAA6ACCTBAAAOgAglAQAAL4BACAFNQAA2QsAIDYAAOULACCOBAAA2gsAII8EAADkCwAglAQAACoAIAU1AADXCwAgNgAA4gsAII4EAADYCwAgjwQAAOELACCUBAAAjgEAIAs1AADqBgAwNgAA7wYAMI4EAADrBgAwjwQAAOwGADCQBAAA7QYAIJEEAADuBgAwkgQAAO4GADCTBAAA7gYAMJQEAADuBgAwlQQAAPAGADCWBAAA8QYAMAs1AADeBgAwNgAA4wYAMI4EAADfBgAwjwQAAOAGADCQBAAA4QYAIJEEAADiBgAwkgQAAOIGADCTBAAA4gYAMJQEAADiBgAwlQQAAOQGADCWBAAA5QYAMAukAwEAAAABqQNAAAAAAbwDQAAAAAHNA0AAAAABzwMAAADPAwLQAwEAAAAB0gMAAADSAwLTAwIAAAAB1ANAAAAAAdUDQAAAAAHWAwEAAAABAgAAAEsAIDUAAOkGACADAAAASwAgNQAA6QYAIDYAAOgGACABLgAA4AsAMBEZAAD_BQAgoQMAAPwFADCiAwAASQAQowMAAPwFADCkAwEAAAABqQNAAKoFACG8A0AAqgUAIckDAQCnBQAhzQNAAKoFACHPAwAA_QXPAyLQAwEApwUAIdIDAAD-BdIDItMDAgCpBQAh1ANAAOEFACHVA0AA4QUAIdYDAQDSBQAhiQQAAPsFACACAAAASwAgLgAA6AYAIAIAAADmBgAgLgAA5wYAIA-hAwAA5QYAMKIDAADmBgAQowMAAOUGADCkAwEApwUAIakDQACqBQAhvANAAKoFACHJAwEApwUAIc0DQACqBQAhzwMAAP0FzwMi0AMBAKcFACHSAwAA_gXSAyLTAwIAqQUAIdQDQADhBQAh1QNAAOEFACHWAwEA0gUAIQ-hAwAA5QYAMKIDAADmBgAQowMAAOUGADCkAwEApwUAIakDQACqBQAhvANAAKoFACHJAwEApwUAIc0DQACqBQAhzwMAAP0FzwMi0AMBAKcFACHSAwAA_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-wcAMDYAAIAIADCOBAAA_AcAMI8EAAD9BwAwkAQAAP4HACCRBAAA_wcAMJIEAAD_BwAwkwQAAP8HADCUBAAA_wcAMJUEAACBCAAwlgQAAIIIADALNQAA7wcAMDYAAPQHADCOBAAA8AcAMI8EAADxBwAwkAQAAPIHACCRBAAA8wcAMJIEAADzBwAwkwQAAPMHADCUBAAA8wcAMJUEAAD1BwAwlgQAAPYHADALNQAA4wcAMDYAAOgHADCOBAAA5AcAMI8EAADlBwAwkAQAAOYHACCRBAAA5wcAMJIEAADnBwAwkwQAAOcHADCUBAAA5wcAMJUEAADpBwAwlgQAAOoHADALNQAA2gcAMDYAAN4HADCOBAAA2wcAMI8EAADcBwAwkAQAAN0HACCRBAAAmwcAMJIEAACbBwAwkwQAAJsHADCUBAAAmwcAMJUEAADfBwAwlgQAAJ4HADALNQAAzgcAMDYAANMHADCOBAAAzwcAMI8EAADQBwAwkAQAANEHACCRBAAA0gcAMJIEAADSBwAwkwQAANIHADCUBAAA0gcAMJUEAADUBwAwlgQAANUHADAGBgAAtAcAIBAAALUHACCkAwEAAAABqQNAAAAAAcQDAQAAAAHhAwIAAAABAgAAAFIAIDUAANkHACADAAAAUgAgNQAA2QcAIDYAANgHACABLgAAogsAMAsGAAD4BQAgCQAA-gUAIBAAANgFACChAwAA-QUAMKIDAABQABCjAwAA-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_BwAgpAMBAJcGACGpA0AAmAYAIcQDAQCXBgAhBAYAAMEHACCkAwEAAAABqQNAAAAAAcQDAQAAAAEENQAA-wcAMI4EAAD8BwAwkAQAAP4HACCUBAAA_wcAMAQ1AADvBwAwjgQAAPAHADCQBAAA8gcAIJQEAADzBwAwBDUAAOMHADCOBAAA5AcAMJAEAADmBwAglAQAAOcHADAENQAA2gcAMI4EAADbBwAwkAQAAN0HACCUBAAAmwcAMAQ1AADOBwAwjgQAAM8HADCQBAAA0QcAIJQEAADSBwAwAAAAAAAAAAAFNQAAlgsAIDYAAJwLACCOBAAAlwsAII8EAACbCwAglAQAALUCACAFNQAAlAsAIDYAAJkLACCOBAAAlQsAII8EAACYCwAglAQAAI4BACADNQAAlgsAII4EAACXCwAglAQAALUCACADNQAAlAsAII4EAACVCwAglAQAAI4BACAAAAALNQAApggAMDYAAKsIADCOBAAApwgAMI8EAACoCAAwkAQAAKkIACCRBAAAqggAMJIEAACqCAAwkwQAAKoIADCUBAAAqggAMJUEAACsCAAwlgQAAK0IADALNQAAnQgAMDYAAKEIADCOBAAAnggAMI8EAACfCAAwkAQAAKAIACCRBAAA5wcAMJIEAADnBwAwkwQAAOcHADCUBAAA5wcAMJUEAACiCAAwlgQAAOoHADACCQAAgQcAIN0DAQAAAAECAAAAHwAgNQAApQgAIAMAAAAfACA1AAClCAAgNgAApAgAIAEuAACTCwAwAgAAAB8AIC4AAKQIACACAAAA6wcAIC4AAKMIACAB3QMBAJcGACECCQAA_wYAIN0DAQCXBgAhAgkAAIEHACDdAwEAAAABBAYAAJcIACCkAwEAAAABqQNAAAAAAcQDAQAAAAECAAAAIwAgNQAAsQgAIAMAAAAjACA1AACxCAAgNgAAsAgAIAEuAACSCwAwCQYAAPgFACALAACKBgAgoQMAAIkGADCiAwAAIQAQowMAAIkGADCkAwEAAAABqQNAAKoFACHEAwEApwUAId4DAQCnBQAhAgAAACMAIC4AALAIACACAAAArggAIC4AAK8IACAHoQMAAK0IADCiAwAArggAEKMDAACtCAAwpAMBAKcFACGpA0AAqgUAIcQDAQCnBQAh3gMBAKcFACEHoQMAAK0IADCiAwAArggAEKMDAACtCAAwpAMBAKcFACGpA0AAqgUAIcQDAQCnBQAh3gMBAKcFACEDpAMBAJcGACGpA0AAmAYAIcQDAQCXBgAhBAYAAJUIACCkAwEAlwYAIakDQACYBgAhxAMBAJcGACEEBgAAlwgAIKQDAQAAAAGpA0AAAAABxAMBAAAAAQQ1AACmCAAwjgQAAKcIADCQBAAAqQgAIJQEAACqCAAwBDUAAJ0IADCOBAAAnggAMJAEAACgCAAglAQAAOcHADAAAAAABTUAAIoLACA2AACQCwAgjgQAAIsLACCPBAAAjwsAIJQEAACGAgAgBTUAAIgLACA2AACNCwAgjgQAAIkLACCPBAAAjAsAIJQEAACOAQAgAzUAAIoLACCOBAAAiwsAIJQEAACGAgAgAzUAAIgLACCOBAAAiQsAIJQEAACOAQAgAAAACzUAAMoIADA2AADPCAAwjgQAAMsIADCPBAAAzAgAMJAEAADNCAAgkQQAAM4IADCSBAAAzggAMJMEAADOCAAwlAQAAM4IADCVBAAA0AgAMJYEAADRCAAwCzUAAMEIADA2AADFCAAwjgQAAMIIADCPBAAAwwgAMJAEAADECAAgkQQAAPMHADCSBAAA8wcAMJMEAADzBwAwlAQAAPMHADCVBAAAxggAMJYEAAD2BwAwAgkAAIgHACDdAwEAAAABAgAAABYAIDUAAMkIACADAAAAFgAgNQAAyQgAIDYAAMgIACABLgAAhwsAMAIAAAAWACAuAADICAAgAgAAAPcHACAuAADHCAAgAd0DAQCXBgAhAgkAAIYHACDdAwEAlwYAIQIJAACIBwAg3QMBAAAAAQQGAAC7CAAgpAMBAAAAAakDQAAAAAHEAwEAAAABAgAAABEAIDUAANUIACADAAAAEQAgNQAA1QgAIDYAANQIACABLgAAhgsAMAkGAAD4BQAgHQAAkAYAIKEDAACRBgAwogMAAA8AEKMDAACRBgAwpAMBAAAAAakDQACqBQAhxAMBAKcFACHfAwEApwUAIQIAAAARACAuAADUCAAgAgAAANIIACAuAADTCAAgB6EDAADRCAAwogMAANIIABCjAwAA0QgAMKQDAQCnBQAhqQNAAKoFACHEAwEApwUAId8DAQCnBQAhB6EDAADRCAAwogMAANIIABCjAwAA0QgAMKQDAQCnBQAhqQNAAKoFACHEAwEApwUAId8DAQCnBQAhA6QDAQCXBgAhqQNAAJgGACHEAwEAlwYAIQQGAAC5CAAgpAMBAJcGACGpA0AAmAYAIcQDAQCXBgAhBAYAALsIACCkAwEAAAABqQNAAAAAAcQDAQAAAAEENQAAyggAMI4EAADLCAAwkAQAAM0IACCUBAAAzggAMAQ1AADBCAAwjgQAAMIIADCQBAAAxAgAIJQEAADzBwAwAAAAAAU1AAD-CgAgNgAAhAsAII4EAAD_CgAgjwQAAIMLACCUBAAAAQAgBzUAAPwKACA2AACBCwAgjgQAAP0KACCPBAAAgAsAIJIEAAADACCTBAAAAwAglAQAAI4BACADNQAA_goAII4EAAD_CgAglAQAAAEAIAM1AAD8CgAgjgQAAP0KACCUBAAAjgEAIAAAAAc1AAD3CgAgNgAA-goAII4EAAD4CgAgjwQAAPkKACCSBAAAAwAgkwQAAAMAIJQEAACOAQAgAzUAAPcKACCOBAAA-AoAIJQEAACOAQAgAAAABTUAAPAKACA2AAD1CgAgjgQAAPEKACCPBAAA9AoAIJQEAAABACALNQAA9wgAMDYAAPsIADCOBAAA-AgAMI8EAAD5CAAwkAQAAPoIACCRBAAAqAcAMJIEAACoBwAwkwQAAKgHADCUBAAAqAcAMJUEAAD8CAAwlgQAAKsHADALNQAA6wgAMDYAAPAIADCOBAAA7AgAMI8EAADtCAAwkAQAAO4IACCRBAAA7wgAMJIEAADvCAAwkwQAAO8IADCUBAAA7wgAMJUEAADxCAAwlgQAAPIIADALEwAAvgYAIBYAAMAGACAXAADBBgAgpAMBAAAAAcADAQAAAAHDAwAAAMMDAsQDAQAAAAHFAwEAAAABxgNAAAAAAccDQAAAAAHIAwEAAAABAgAAADcAIDUAAPYIACADAAAANwAgNQAA9ggAIDYAAPUIACABLgAA8woAMBATAAD0BQAgFQAA9QUAIBYAAPMFACAXAADzBQAgoQMAAIEGADCiAwAANQAQowMAAIEGADCkAwEAAAABwAMBANIFACHBAwEA0gUAIcMDAACCBsMDIsQDAQDSBQAhxQMBANIFACHGA0AAqgUAIccDQADhBQAhyAMBAKcFACECAAAANwAgLgAA9QgAIAIAAADzCAAgLgAA9AgAIAyhAwAA8ggAMKIDAADzCAAQowMAAPIIADCkAwEApwUAIcADAQDSBQAhwQMBANIFACHDAwAAggbDAyLEAwEA0gUAIcUDAQDSBQAhxgNAAKoFACHHA0AA4QUAIcgDAQCnBQAhDKEDAADyCAAwogMAAPMIABCjAwAA8ggAMKQDAQCnBQAhwAMBANIFACHBAwEA0gUAIcMDAACCBsMDIsQDAQDSBQAhxQMBANIFACHGA0AAqgUAIccDQADhBQAhyAMBAKcFACEIpAMBAJcGACHAAwEAuQYAIcMDAAC3BsMDIsQDAQC5BgAhxQMBALkGACHGA0AAmAYAIccDQAC4BgAhyAMBAJcGACELEwAAugYAIBYAALwGACAXAAC9BgAgpAMBAJcGACHAAwEAuQYAIcMDAAC3BsMDIsQDAQC5BgAhxQMBALkGACHGA0AAmAYAIccDQAC4BgAhyAMBAJcGACELEwAAvgYAIBYAAMAGACAXAADBBgAgpAMBAAAAAcADAQAAAAHDAwAAAMMDAsQDAQAAAAHFAwEAAAABxgNAAAAAAccDQAAAAAHIAwEAAAABEAQAAPkGACATAAD2BgAgGAAA-AYAIBoAAPoGACAbAAD7BgAgpAMBAAAAAaYDAQAAAAGpA0AAAAABwAMBAAAAAc0DQAAAAAHSAwAAANsDAtcDAQAAAAHYA0AAAAAB2QNAAAAAAdsDAgAAAAHcAwIAAAABAgAAADAAIDUAAP8IACADAAAAMAAgNQAA_wgAIDYAAP4IACABLgAA8goAMAIAAAAwACAuAAD-CAAgAgAAAKwHACAuAAD9CAAgC6QDAQCXBgAhpgMBAJcGACGpA0AAmAYAIcADAQC5BgAhzQNAAJgGACHSAwAA1wbbAyLXAwEAlwYAIdgDQACYBgAh2QNAALgGACHbAwIAowYAIdwDAgCjBgAhEAQAANsGACATAADYBgAgGAAA2gYAIBoAANwGACAbAADdBgAgpAMBAJcGACGmAwEAlwYAIakDQACYBgAhwAMBALkGACHNA0AAmAYAIdIDAADXBtsDItcDAQCXBgAh2ANAAJgGACHZA0AAuAYAIdsDAgCjBgAh3AMCAKMGACEQBAAA-QYAIBMAAPYGACAYAAD4BgAgGgAA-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_gkAMI4EAAD7CQAwjwQAAPwJADCQBAAA_QkAIJEEAADOCAAwkgQAAM4IADCTBAAAzggAMJQEAADOCAAwlQQAAP8JADCWBAAA0QgAMAs1AADxCQAwNgAA9QkAMI4EAADyCQAwjwQAAPMJADCQBAAA9AkAIJEEAACqCAAwkgQAAKoIADCTBAAAqggAMJQEAACqCAAwlQQAAPYJADCWBAAArQgAMAs1AADoCQAwNgAA7AkAMI4EAADpCQAwjwQAAOoJADCQBAAA6wkAIJEEAAD_BwAwkgQAAP8HADCTBAAA_wcAMJQEAAD_BwAwlQQAAO0JADCWBAAAgggAMAs1AADfCQAwNgAA4wkAMI4EAADgCQAwjwQAAOEJADCQBAAA4gkAIJEEAADSBwAwkgQAANIHADCTBAAA0gcAMJQEAADSBwAwlQQAAOQJADCWBAAA1QcAMAs1AADWCQAwNgAA2gkAMI4EAADXCQAwjwQAANgJADCQBAAA2QkAIJEEAACpBgAwkgQAAKkGADCTBAAAqQYAMJQEAACpBgAwlQQAANsJADCWBAAArAYAMAs1AADNCQAwNgAA0QkAMI4EAADOCQAwjwQAAM8JADCQBAAA0AkAIJEEAACoBwAwkgQAAKgHADCTBAAAqAcAMJQEAACoBwAwlQQAANIJADCWBAAAqwcAMAs1AADECQAwNgAAyAkAMI4EAADFCQAwjwQAAMYJADCQBAAAxwkAIJEEAADuBgAwkgQAAO4GADCTBAAA7gYAMJQEAADuBgAwlQQAAMkJADCWBAAA8QYAMAs1AAC7CQAwNgAAvwkAMI4EAAC8CQAwjwQAAL0JADCQBAAAvgkAIJEEAADvCAAwkgQAAO8IADCTBAAA7wgAMJQEAADvCAAwlQQAAMAJADCWBAAA8ggAMAs1AACyCQAwNgAAtgkAMI4EAACzCQAwjwQAALQJADCQBAAAtQkAIJEEAADvCAAwkgQAAO8IADCTBAAA7wgAMJQEAADvCAAwlQQAALcJADCWBAAA8ggAMAsTAAC-BgAgFQAAvwYAIBYAAMAGACCkAwEAAAABwAMBAAAAAcEDAQAAAAHDAwAAAMMDAsQDAQAAAAHGA0AAAAABxwNAAAAAAcgDAQAAAAECAAAANwAgNQAAugkAIAMAAAA3ACA1AAC6CQAgNgAAuQkAIAEuAADlCgAwAgAAADcAIC4AALkJACACAAAA8wgAIC4AALgJACAIpAMBAJcGACHAAwEAuQYAIcEDAQC5BgAhwwMAALcGwwMixAMBALkGACHGA0AAmAYAIccDQAC4BgAhyAMBAJcGACELEwAAugYAIBUAALsGACAWAAC8BgAgpAMBAJcGACHAAwEAuQYAIcEDAQC5BgAhwwMAALcGwwMixAMBALkGACHGA0AAmAYAIccDQAC4BgAhyAMBAJcGACELEwAAvgYAIBUAAL8GACAWAADABgAgpAMBAAAAAcADAQAAAAHBAwEAAAABwwMAAADDAwLEAwEAAAABxgNAAAAAAccDQAAAAAHIAwEAAAABCxMAAL4GACAVAAC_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_AMBAAAAAf0DIAAAAAECAAAABwAgNQAAmgoAIAMAAAAHACA1AACaCgAgNgAAmQoAIAEuAADbCgAwCgQAAPMFACChAwAAkwYAMKIDAAAFABCjAwAAkwYAMKQDAQAAAAGmAwEA0gUAIakDQACqBQAh1gMBANIFACH8AwEApwUAIf0DIADUBQAhAgAAAAcAIC4AAJkKACACAAAAlwoAIC4AAJgKACAJoQMAAJYKADCiAwAAlwoAEKMDAACWCgAwpAMBAKcFACGmAwEA0gUAIakDQACqBQAh1gMBANIFACH8AwEApwUAIf0DIADUBQAhCaEDAACWCgAwogMAAJcKABCjAwAAlgoAMKQDAQCnBQAhpgMBANIFACGpA0AAqgUAIdYDAQDSBQAh_AMBAKcFACH9AyAA1AUAIQWkAwEAlwYAIakDQACYBgAh1gMBALkGACH8AwEAlwYAIf0DIADIBwAhBaQDAQCXBgAhqQNAAJgGACHWAwEAuQYAIfwDAQCXBgAh_QMgAMgHACEFpAMBAAAAAakDQAAAAAHWAwEAAAAB_AMBAAAAAf0DIAAAAAEDNQAA2QoAII4EAADaCgAglAQAAAEAIAQ1AACPCgAwjgQAAJAKADCQBAAAkgoAIJQEAACTCgAwBDUAAIMKADCOBAAAhAoAMJAEAACGCgAglAQAAIcKADAENQAA-gkAMI4EAAD7CQAwkAQAAP0JACCUBAAAzggAMAQ1AADxCQAwjgQAAPIJADCQBAAA9AkAIJQEAACqCAAwBDUAAOgJADCOBAAA6QkAMJAEAADrCQAglAQAAP8HADAENQAA3wkAMI4EAADgCQAwkAQAAOIJACCUBAAA0gcAMAQ1AADWCQAwjgQAANcJADCQBAAA2QkAIJQEAACpBgAwBDUAAM0JADCOBAAAzgkAMJAEAADQCQAglAQAAKgHADAENQAAxAkAMI4EAADFCQAwkAQAAMcJACCUBAAA7gYAMAQ1AAC7CQAwjgQAALwJADCQBAAAvgkAIJQEAADvCAAwBDUAALIJADCOBAAAswkAMJAEAAC1CQAglAQAAO8IADAAAAAAAAAHNQAAxAoAIDYAAMcKACCOBAAAxQoAII8EAADGCgAgkgQAAAMAIJMEAAADACCUBAAAjgEAIAc1AAC_CgAgNgAAwgoAII4EAADACgAgjwQAAMEKACCSBAAAMgAgkwQAADIAIJQEAACmAQAgBzUAALoKACA2AAC9CgAgjgQAALsKACCPBAAAvAoAIJIEAAA6ACCTBAAAOgAglAQAAL4BACALNQAAsQoAMDYAALUKADCOBAAAsgoAMI8EAACzCgAwkAQAALQKACCRBAAAhwoAMJIEAACHCgAwkwQAAIcKADCUBAAAhwoAMJUEAAC2CgAwlgQAAIoKADAEBgAA3wgAIKQDAQAAAAGpA0AAAAABxAMBAAAAAQIAAAAMACA1AAC5CgAgAwAAAAwAIDUAALkKACA2AAC4CgAgAS4AANgKADACAAAADAAgLgAAuAoAIAIAAACLCgAgLgAAtwoAIAOkAwEAlwYAIakDQACYBgAhxAMBALkGACEEBgAA3QgAIKQDAQCXBgAhqQNAAJgGACHEAwEAuQYAIQQGAADfCAAgpAMBAAAAAakDQAAAAAHEAwEAAAABCBIAAIEJACAUAACCCQAgpAMBAAAAAakDQAAAAAG8A0AAAAAB8wMgAAAAAf4DAQAAAAH_AwEAAAABAgAAAL4BACA1AAC6CgAgAwAAADoAIDUAALoKACA2AAC-CgAgCgAAADoAIBIAAOkIACAUAADqCAAgLgAAvgoAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh_gMBAJcGACH_AwEAlwYAIQgSAADpCAAgFAAA6ggAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh_gMBAJcGACH_AwEAlwYAIQgSAACfCQAgFAAAoAkAIKQDAQAAAAGpA0AAAAABvANAAAAAAfMDIAAAAAH_AwEAAAABgAQBAAAAAQIAAACmAQAgNQAAvwoAIAMAAAAyACA1AAC_CgAgNgAAwwoAIAoAAAAyACASAACKCQAgFAAAiwkAIC4AAMMKACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIf8DAQCXBgAhgAQBAJcGACEIEgAAigkAIBQAAIsJACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIf8DAQCXBgAhgAQBAJcGACEVBQAAnAoAIAcAAJ0KACAeAACeCgAgHwAAnwoAICAAAKAKACAhAAChCgAgJAAAogoAICUAAKMKACAmAACkCgAgJwAApQoAICgAAKYKACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAABgQQBAAAAAYIEAQAAAAGDBCAAAAABhAQCAAAAAYUEQAAAAAGGBEAAAAABAgAAAI4BACA1AADECgAgAwAAAAMAIDUAAMQKACA2AADICgAgFwAAAAMAIAUAAKcJACAHAACoCQAgHgAAqQkAIB8AAKoJACAgAACrCQAgIQAArAkAICQAAK0JACAlAACuCQAgJgAArwkAICcAALAJACAoAACxCQAgLgAAyAoAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAhgQQBAJcGACGCBAEAlwYAIYMEIADIBwAhhAQCAKMGACGFBEAAuAYAIYYEQAC4BgAhFQUAAKcJACAHAACoCQAgHgAAqQkAIB8AAKoJACAgAACrCQAgIQAArAkAICQAAK0JACAlAACuCQAgJgAArwkAICcAALAJACAoAACxCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACGBBAEAlwYAIYIEAQCXBgAhgwQgAMgHACGEBAIAowYAIYUEQAC4BgAhhgRAALgGACEDNQAAxAoAII4EAADFCgAglAQAAI4BACADNQAAvwoAII4EAADACgAglAQAAKYBACADNQAAugoAII4EAAC7CgAglAQAAL4BACAENQAAsQoAMI4EAACyCgAwkAQAALQKACCUBAAAhwoAMA4BAACDCQAgBQAApwoAIAcAAKgKACAeAADYCAAgHwAAtAgAICAAAIwIACAhAACQCAAgJAAAsgYAICUAAIQJACAmAACpCgAgJwAAhQkAICgAAIUJACCFBAAAswYAIIYEAACzBgAgAwEAAIMJACASAACECQAgFAAAhQkAIAMBAACDCQAgEgAAhAkAIBQAAIUJACABIgAAsgYAIAsIAACMCAAgCgAAjQgAIA8AAI4IACAQAACPCAAgHAAAkAgAIO0DAACzBgAg7gMAALMGACDvAwAAswYAIPADAACzBgAg8QMAALMGACDyAwAAswYAIAkEAADNCgAgEwAAzgoAIBUAAM8KACAYAADTCgAgGgAAqQoAIBsAANQKACDAAwAAswYAIMEDAACzBgAg2QMAALMGACAICQAA0QoAIBEAANUKACASAACECQAg4wMAALMGACDkAwAAswYAIOUDAACzBgAg5gMAALMGACDnAwAAswYAIAADBgAAzQoAIAkAANEKACAQAACPCAAgAwwAALQIACANAACOCAAg9QMAALMGACAGCAAA2AgAIA0AAI0IACD3AwAAswYAIPgDAACzBgAg-QMAALMGACD6AwAAswYAIAOkAwEAAAABqQNAAAAAAcQDAQAAAAEJCAAAzAoAIBMAAMoKACAVAADLCgAgpAMBAAAAAakDQAAAAAG8A0AAAAAB9AMBAAAAAYcEAQAAAAGIBAEAAAABAgAAAAEAIDUAANkKACAFpAMBAAAAAakDQAAAAAHWAwEAAAAB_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_AoAIDYAAIILACAYAAAAAwAgAQAApgkAIAUAAKcJACAeAACpCQAgHwAAqgkAICAAAKsJACAhAACsCQAgJAAArQkAICUAAK4JACAmAACvCQAgJwAAsAkAICgAALEJACAuAACCCwAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIYEEAQCXBgAhggQBAJcGACGDBCAAyAcAIYQEAgCjBgAhhQRAALgGACGGBEAAuAYAIRYBAACmCQAgBQAApwkAIB4AAKkJACAfAACqCQAgIAAAqwkAICEAAKwJACAkAACtCQAgJQAArgkAICYAAK8JACAnAACwCQAgKAAAsQkAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh-wMBAJcGACGBBAEAlwYAIYIEAQCXBgAhgwQgAMgHACGEBAIAowYAIYUEQAC4BgAhhgRAALgGACEDAAAAeAAgNQAA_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_CAAgLgAAyQsAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh9AMBAJcGACH2AwEAlwYAIfcDAQC5BgAh-ANAALgGACH5A0AAuAYAIfoDAQC5BgAhCwgAAL8IACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfQDAQCXBgAh9gMBAJcGACH3AwEAuQYAIfgDQAC4BgAh-QNAALgGACH6AwEAuQYAIQMAAADnAgAgNQAAxQsAIDYAAMwLACAUAAAA5wIAIAgAAMkHACAPAADLBwAgEAAAzAcAIBwAAM0HACAuAADMCwAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh6QMBAJcGACHqAwEAlwYAIesDAQCXBgAh7AMCAKMGACHtAwEAuQYAIe4DAQC5BgAh7wMCAMcHACHwAwEAuQYAIfEDAQC5BgAh8gMBALkGACHzAyAAyAcAIRIIAADJBwAgDwAAywcAIBAAAMwHACAcAADNBwAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh6QMBAJcGACHqAwEAlwYAIesDAQCXBgAh7AMCAKMGACHtAwEAuQYAIe4DAQC5BgAh7wMCAMcHACHwAwEAuQYAIfEDAQC5BgAh8gMBALkGACHzAyAAyAcAIQcMAACyCAAgpAMBAAAAAakDQAAAAAG8A0AAAAAB8wMgAAAAAfQDAQAAAAH1AwEAAAABAgAAALUCACA1AADNCwAgEggAAIcIACAKAACICAAgEAAAiggAIBwAAIsIACCkAwEAAAABqQNAAAAAAbwDQAAAAAHpAwEAAAAB6gMBAAAAAesDAQAAAAHsAwIAAAAB7QMBAAAAAe4DAQAAAAHvAwIAAAAB8AMBAAAAAfEDAQAAAAHyAwEAAAAB8wMgAAAAAQIAAADkAgAgNQAAzwsAIAMAAAC4AgAgNQAAzQsAIDYAANMLACAJAAAAuAIAIAwAAJsIACAuAADTCwAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH0AwEAlwYAIfUDAQC5BgAhBwwAAJsIACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfQDAQCXBgAh9QMBALkGACEDAAAA5wIAIDUAAM8LACA2AADWCwAgFAAAAOcCACAIAADJBwAgCgAAygcAIBAAAMwHACAcAADNBwAgLgAA1gsAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIekDAQCXBgAh6gMBAJcGACHrAwEAlwYAIewDAgCjBgAh7QMBALkGACHuAwEAuQYAIe8DAgDHBwAh8AMBALkGACHxAwEAuQYAIfIDAQC5BgAh8wMgAMgHACESCAAAyQcAIAoAAMoHACAQAADMBwAgHAAAzQcAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIekDAQCXBgAh6gMBAJcGACHrAwEAlwYAIewDAgCjBgAh7QMBALkGACHuAwEAuQYAIe8DAgDHBwAh8AMBALkGACHxAwEAuQYAIfIDAQC5BgAh8wMgAMgHACEWAQAAmwoAIAUAAJwKACAHAACdCgAgHgAAngoAIB8AAJ8KACAgAACgCgAgIQAAoQoAICQAAKIKACAmAACkCgAgJwAApQoAICgAAKYKACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB-wMBAAAAAYEEAQAAAAGCBAEAAAABgwQgAAAAAYQEAgAAAAGFBEAAAAABhgRAAAAAAQIAAACOAQAgNQAA1wsAIA0JAACxBwAgEQAAugcAIKQDAQAAAAGpA0AAAAAB0gMBAAAAAd0DAQAAAAHiAwEAAAAB4wMBAAAAAeQDAQAAAAHlAwEAAAAB5gNAAAAAAecDAQAAAAHoAwEAAAABAgAAACoAIDUAANkLACAJAQAAgAkAIBQAAIIJACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB-wMBAAAAAf4DAQAAAAH_AwEAAAABAgAAAL4BACA1AADbCwAgCQEAAJ4JACAUAACgCQAgpAMBAAAAAakDQAAAAAG8A0AAAAAB8wMgAAAAAfsDAQAAAAH_AwEAAAABgAQBAAAAAQIAAACmAQAgNQAA3QsAIAakAwEAAAABpgMBAAAAAcgDAQAAAAHKA0AAAAABywNAAAAAAcwDQAAAAAELpAMBAAAAAakDQAAAAAG8A0AAAAABzQNAAAAAAc8DAAAAzwMC0AMBAAAAAdIDAAAA0gMC0wMCAAAAAdQDQAAAAAHVA0AAAAAB1gMBAAAAAQMAAAADACA1AADXCwAgNgAA4wsAIBgAAAADACABAACmCQAgBQAApwkAIAcAAKgJACAeAACpCQAgHwAAqgkAICAAAKsJACAhAACsCQAgJAAArQkAICYAAK8JACAnAACwCQAgKAAAsQkAIC4AAOMLACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAhgQQBAJcGACGCBAEAlwYAIYMEIADIBwAhhAQCAKMGACGFBEAAuAYAIYYEQAC4BgAhFgEAAKYJACAFAACnCQAgBwAAqAkAIB4AAKkJACAfAACqCQAgIAAAqwkAICEAAKwJACAkAACtCQAgJgAArwkAICcAALAJACAoAACxCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIYEEAQCXBgAhggQBAJcGACGDBCAAyAcAIYQEAgCjBgAhhQRAALgGACGGBEAAuAYAIQMAAAAoACA1AADZCwAgNgAA5gsAIA8AAAAoACAJAACiBwAgEQAAuQcAIC4AAOYLACCkAwEAlwYAIakDQACYBgAh0gMBAJcGACHdAwEAlwYAIeIDAQCXBgAh4wMBALkGACHkAwEAuQYAIeUDAQC5BgAh5gNAALgGACHnAwEAuQYAIegDAQCXBgAhDQkAAKIHACARAAC5BwAgpAMBAJcGACGpA0AAmAYAIdIDAQCXBgAh3QMBAJcGACHiAwEAlwYAIeMDAQC5BgAh5AMBALkGACHlAwEAuQYAIeYDQAC4BgAh5wMBALkGACHoAwEAlwYAIQMAAAA6ACA1AADbCwAgNgAA6QsAIAsAAAA6ACABAADoCAAgFAAA6ggAIC4AAOkLACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAh_gMBAJcGACH_AwEAlwYAIQkBAADoCAAgFAAA6ggAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh-wMBAJcGACH-AwEAlwYAIf8DAQCXBgAhAwAAADIAIDUAAN0LACA2AADsCwAgCwAAADIAIAEAAIkJACAUAACLCQAgLgAA7AsAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh-wMBAJcGACH_AwEAlwYAIYAEAQCXBgAhCQEAAIkJACAUAACLCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIf8DAQCXBgAhgAQBAJcGACERBAAA-QYAIBMAAPYGACAVAAD3BgAgGAAA-AYAIBoAAPoGACCkAwEAAAABpgMBAAAAAakDQAAAAAHAAwEAAAABwQMBAAAAAc0DQAAAAAHSAwAAANsDAtcDAQAAAAHYA0AAAAAB2QNAAAAAAdsDAgAAAAHcAwIAAAABAgAAADAAIDUAAO0LACADAAAALgAgNQAA7QsAIDYAAPELACATAAAALgAgBAAA2wYAIBMAANgGACAVAADZBgAgGAAA2gYAIBoAANwGACAuAADxCwAgpAMBAJcGACGmAwEAlwYAIakDQACYBgAhwAMBALkGACHBAwEAuQYAIc0DQACYBgAh0gMAANcG2wMi1wMBAJcGACHYA0AAmAYAIdkDQAC4BgAh2wMCAKMGACHcAwIAowYAIREEAADbBgAgEwAA2AYAIBUAANkGACAYAADaBgAgGgAA3AYAIKQDAQCXBgAhpgMBAJcGACGpA0AAmAYAIcADAQC5BgAhwQMBALkGACHNA0AAmAYAIdIDAADXBtsDItcDAQCXBgAh2ANAAJgGACHZA0AAuAYAIdsDAgCjBgAh3AMCAKMGACEWAQAAmwoAIAUAAJwKACAHAACdCgAgHgAAngoAIB8AAJ8KACAgAACgCgAgIQAAoQoAICQAAKIKACAlAACjCgAgJwAApQoAICgAAKYKACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB-wMBAAAAAYEEAQAAAAGCBAEAAAABgwQgAAAAAYQEAgAAAAGFBEAAAAABhgRAAAAAAQIAAACOAQAgNQAA8gsAIBEEAAD5BgAgEwAA9gYAIBUAAPcGACAYAAD4BgAgGwAA-wYAIKQDAQAAAAGmAwEAAAABqQNAAAAAAcADAQAAAAHBAwEAAAABzQNAAAAAAdIDAAAA2wMC1wMBAAAAAdgDQAAAAAHZA0AAAAAB2wMCAAAAAdwDAgAAAAECAAAAMAAgNQAA9AsAIAMAAAADACA1AADyCwAgNgAA-AsAIBgAAAADACABAACmCQAgBQAApwkAIAcAAKgJACAeAACpCQAgHwAAqgkAICAAAKsJACAhAACsCQAgJAAArQkAICUAAK4JACAnAACwCQAgKAAAsQkAIC4AAPgLACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAhgQQBAJcGACGCBAEAlwYAIYMEIADIBwAhhAQCAKMGACGFBEAAuAYAIYYEQAC4BgAhFgEAAKYJACAFAACnCQAgBwAAqAkAIB4AAKkJACAfAACqCQAgIAAAqwkAICEAAKwJACAkAACtCQAgJQAArgkAICcAALAJACAoAACxCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIYEEAQCXBgAhggQBAJcGACGDBCAAyAcAIYQEAgCjBgAhhQRAALgGACGGBEAAuAYAIQMAAAAuACA1AAD0CwAgNgAA-wsAIBMAAAAuACAEAADbBgAgEwAA2AYAIBUAANkGACAYAADaBgAgGwAA3QYAIC4AAPsLACCkAwEAlwYAIaYDAQCXBgAhqQNAAJgGACHAAwEAuQYAIcEDAQC5BgAhzQNAAJgGACHSAwAA1wbbAyLXAwEAlwYAIdgDQACYBgAh2QNAALgGACHbAwIAowYAIdwDAgCjBgAhEQQAANsGACATAADYBgAgFQAA2QYAIBgAANoGACAbAADdBgAgpAMBAJcGACGmAwEAlwYAIakDQACYBgAhwAMBALkGACHBAwEAuQYAIc0DQACYBgAh0gMAANcG2wMi1wMBAJcGACHYA0AAmAYAIdkDQAC4BgAh2wMCAKMGACHcAwIAowYAIRYBAACbCgAgBQAAnAoAIAcAAJ0KACAeAACeCgAgHwAAnwoAICAAAKAKACAhAAChCgAgJAAAogoAICUAAKMKACAmAACkCgAgJwAApQoAIKQDAQAAAAGpA0AAAAABvANAAAAAAfMDIAAAAAH7AwEAAAABgQQBAAAAAYIEAQAAAAGDBCAAAAABhAQCAAAAAYUEQAAAAAGGBEAAAAABAgAAAI4BACA1AAD8CwAgFgEAAJsKACAFAACcCgAgBwAAnQoAIB4AAJ4KACAfAACfCgAgIAAAoAoAICEAAKEKACAkAACiCgAgJQAAowoAICYAAKQKACAoAACmCgAgpAMBAAAAAakDQAAAAAG8A0AAAAAB8wMgAAAAAfsDAQAAAAGBBAEAAAABggQBAAAAAYMEIAAAAAGEBAIAAAABhQRAAAAAAYYEQAAAAAECAAAAjgEAIDUAAP4LACAJAQAAgAkAIBIAAIEJACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB-wMBAAAAAf4DAQAAAAH_AwEAAAABAgAAAL4BACA1AACADAAgCQEAAJ4JACASAACfCQAgpAMBAAAAAakDQAAAAAG8A0AAAAAB8wMgAAAAAfsDAQAAAAH_AwEAAAABgAQBAAAAAQIAAACmAQAgNQAAggwAIAMAAAADACA1AAD8CwAgNgAAhgwAIBgAAAADACABAACmCQAgBQAApwkAIAcAAKgJACAeAACpCQAgHwAAqgkAICAAAKsJACAhAACsCQAgJAAArQkAICUAAK4JACAmAACvCQAgJwAAsAkAIC4AAIYMACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAhgQQBAJcGACGCBAEAlwYAIYMEIADIBwAhhAQCAKMGACGFBEAAuAYAIYYEQAC4BgAhFgEAAKYJACAFAACnCQAgBwAAqAkAIB4AAKkJACAfAACqCQAgIAAAqwkAICEAAKwJACAkAACtCQAgJQAArgkAICYAAK8JACAnAACwCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIYEEAQCXBgAhggQBAJcGACGDBCAAyAcAIYQEAgCjBgAhhQRAALgGACGGBEAAuAYAIQMAAAADACA1AAD-CwAgNgAAiQwAIBgAAAADACABAACmCQAgBQAApwkAIAcAAKgJACAeAACpCQAgHwAAqgkAICAAAKsJACAhAACsCQAgJAAArQkAICUAAK4JACAmAACvCQAgKAAAsQkAIC4AAIkMACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAhgQQBAJcGACGCBAEAlwYAIYMEIADIBwAhhAQCAKMGACGFBEAAuAYAIYYEQAC4BgAhFgEAAKYJACAFAACnCQAgBwAAqAkAIB4AAKkJACAfAACqCQAgIAAAqwkAICEAAKwJACAkAACtCQAgJQAArgkAICYAAK8JACAoAACxCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIYEEAQCXBgAhggQBAJcGACGDBCAAyAcAIYQEAgCjBgAhhQRAALgGACGGBEAAuAYAIQMAAAA6ACA1AACADAAgNgAAjAwAIAsAAAA6ACABAADoCAAgEgAA6QgAIC4AAIwMACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAh_gMBAJcGACH_AwEAlwYAIQkBAADoCAAgEgAA6QgAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh-wMBAJcGACH-AwEAlwYAIf8DAQCXBgAhAwAAADIAIDUAAIIMACA2AACPDAAgCwAAADIAIAEAAIkJACASAACKCQAgLgAAjwwAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh-wMBAJcGACH_AwEAlwYAIYAEAQCXBgAhCQEAAIkJACASAACKCQAgpAMBAJcGACGpA0AAmAYAIbwDQACYBgAh8wMgAMgHACH7AwEAlwYAIf8DAQCXBgAhgAQBAJcGACEFpAMBAAAAAaYDAQAAAAGnAwEAAAABqAMBAAAAAakDQAAAAAEWAQAAmwoAIAUAAJwKACAHAACdCgAgHgAAngoAIB8AAJ8KACAgAACgCgAgIQAAoQoAICUAAKMKACAmAACkCgAgJwAApQoAICgAAKYKACCkAwEAAAABqQNAAAAAAbwDQAAAAAHzAyAAAAAB-wMBAAAAAYEEAQAAAAGCBAEAAAABgwQgAAAAAYQEAgAAAAGFBEAAAAABhgRAAAAAAQIAAACOAQAgNQAAkQwAIAmkAwEAAAABqQNAAAAAAbYDAAAAtgMCtwMCAAAAAbgDAgAAAAG5AwIAAAABugMCAAAAAbsDAgAAAAG8A0AAAAABAgAAAOgEACA1AACTDAAgAwAAAAMAIDUAAJEMACA2AACXDAAgGAAAAAMAIAEAAKYJACAFAACnCQAgBwAAqAkAIB4AAKkJACAfAACqCQAgIAAAqwkAICEAAKwJACAlAACuCQAgJgAArwkAICcAALAJACAoAACxCQAgLgAAlwwAIKQDAQCXBgAhqQNAAJgGACG8A0AAmAYAIfMDIADIBwAh-wMBAJcGACGBBAEAlwYAIYIEAQCXBgAhgwQgAMgHACGEBAIAowYAIYUEQAC4BgAhhgRAALgGACEWAQAApgkAIAUAAKcJACAHAACoCQAgHgAAqQkAIB8AAKoJACAgAACrCQAgIQAArAkAICUAAK4JACAmAACvCQAgJwAAsAkAICgAALEJACCkAwEAlwYAIakDQACYBgAhvANAAJgGACHzAyAAyAcAIfsDAQCXBgAhgQQBAJcGACGCBAEAlwYAIYMEIADIBwAhhAQCAKMGACGFBEAAuAYAIYYEQAC4BgAhAwAAAOsEACA1AACTDAAgNgAAmgwAIAsAAADrBAAgLgAAmgwAIKQDAQCXBgAhqQNAAJgGACG2AwAAoga2AyK3AwIAowYAIbgDAgCjBgAhuQMCAKMGACG6AwIAowYAIbsDAgCjBgAhvANAAJgGACEJpAMBAJcGACGpA0AAmAYAIbYDAACiBrYDIrcDAgCjBgAhuAMCAKMGACG5AwIAowYAIboDAgCjBgAhuwMCAKMGACG8A0AAmAYAIQUEBAIIdQQOACETcxIVdBQNAQABBQgDBw0EDgAgHhIFH1sMIFwJIV0PJGEdJWQRJmUXJ2YTKGcTAQQJAgIBAAEGDgICBgACHQAGAwgTBQ0XBw4AHAIJAAgdAAYGCBsJChwHDgAbDyAKECsOHFMPAgYAAgkACAIJAAgLAAsDDCQMDSUKDgANAgYAAgsACwIMJgANJwAECQAIDgAaEQAPEjERBAYAAgkACA4AEBAsDgEQLQAHBAACDgAZEzMSFUQUGAAOGkgXG0wYBAEAAQ4AFhI0ERQ4EwQTORIVOxQWQAIXQQIEAQABDgAVEjwRFD0TAhI-ABQ_AAISQgAUQwACBAACGQARARkAEQIaTQAbTgABEk8ABQhUAApVAA9WABBXABxYAAIIWQANWgACBAACIwAeAg4AHyJiHQEiYwALBWgAB2kAHmoAH2sAIGwAIW0AJG4AJW8AJnAAJ3EAKHIAAQh2AAAAAAMOACY7ACc8ACgAAAADDgAmOwAnPAAoAQEAAQEBAAEFDgAtOwAwPAAxTQAuTgAvAAAAAAAFDgAtOwAwPAAxTQAuTgAvAQEAAQEBAAEDDgA2OwA3PAA4AAAAAw4ANjsANzwAOAEBAAEBAQABAw4APTsAPjwAPwAAAAMOAD07AD48AD8BBOABAgEE5gECAw4ARDsARTwARgAAAAMOAEQ7AEU8AEYCAQABBvgBAgIBAAEG_gECAw4ASzsATDwATQAAAAMOAEs7AEw8AE0AAAMOAFI7AFM8AFQAAAADDgBSOwBTPABUAgYAAh0ABgIGAAIdAAYDDgBZOwBaPABbAAAAAw4AWTsAWjwAWwAAAw4AYDsAYTwAYgAAAAMOAGA7AGE8AGICBgACCwALAgYAAgsACwMOAGc7AGg8AGkAAAADDgBnOwBoPABpAAAFDgBuOwBxPAByTQBvTgBwAAAAAAAFDgBuOwBxPAByTQBvTgBwAgYAAgkACAIGAAIJAAgDDgB3OwB4PAB5AAAAAw4AdzsAeDwAeQIJAAgRAA8CCQAIEQAPAw4AfjsAfzwAgAEAAAADDgB-OwB_PACAAQIGAAIJAAgCBgACCQAIBQ4AhQE7AIgBPACJAU0AhgFOAIcBAAAAAAAFDgCFATsAiAE8AIkBTQCGAU4AhwEAAAAFDgCPATsAkgE8AJMBTQCQAU4AkQEAAAAAAAUOAI8BOwCSATwAkwFNAJABTgCRAQIJAAgdAAYCCQAIHQAGAw4AmAE7AJkBPACaAQAAAAMOAJgBOwCZATwAmgECCQAICwALAgkACAsACwMOAJ8BOwCgATwAoQEAAAADDgCfATsAoAE8AKEBBAQAAhOOBBIVjwQUGAAOBAQAAhOVBBIVlgQUGAAOBQ4ApgE7AKkBPACqAU0ApwFOAKgBAAAAAAAFDgCmATsAqQE8AKoBTQCnAU4AqAEBGQARARkAEQUOAK8BOwCyATwAswFNALABTgCxAQAAAAAABQ4ArwE7ALIBPACzAU0AsAFOALEBAgQAAhkAEQIEAAIZABEDDgC4ATsAuQE8ALoBAAAAAw4AuAE7ALkBPAC6AQQT1AQSFdUEFBbWBAIX1wQCBBPdBBIV3gQUFt8EAhfgBAIDDgC_ATsAwAE8AMEBAAAAAw4AvwE7AMABPADBAQAABQ4AxgE7AMkBPADKAU0AxwFOAMgBAAAAAAAFDgDGATsAyQE8AMoBTQDHAU4AyAECBAACIwAeAgQAAiMAHgMOAM8BOwDQATwA0QEAAAADDgDPATsA0AE8ANEBKQIBKncBK3oBLHsBLXwBL34BMIABIjGBASMygwEBM4UBIjSGASQ3hwEBOIgBATmJASI9jAElPo0BKT-PAQJAkAECQZIBAkKTAQJDlAECRJYBAkWYASJGmQEqR5sBAkidASJJngErSp8BAkugAQJMoQEiT6QBLFClATJRpwESUqgBElOqARJUqwESVawBElauARJXsAEiWLEBM1mzARJatQEiW7YBNFy3ARJduAESXrkBIl-8ATVgvQE5Yb8BFGLAARRjwgEUZMMBFGXEARRmxgEUZ8gBImjJATppywEUas0BImvOATtszwEUbdABFG7RASJv1AE8cNUBQHHWAQNy1wEDc9gBA3TZAQN12gEDdtwBA3feASJ43wFBeeIBA3rkASJ75QFCfOcBA33oAQN-6QEif-wBQ4AB7QFHgQHuAQSCAe8BBIMB8AEEhAHxAQSFAfIBBIYB9AEEhwH2ASKIAfcBSIkB-gEEigH8ASKLAf0BSYwB_wEEjQGAAgSOAYECIo8BhAJKkAGFAk6RAYcCBpIBiAIGkwGLAgaUAYwCBpUBjQIGlgGPAgaXAZECIpgBkgJPmQGUAgaaAZYCIpsBlwJQnAGYAgadAZkCBp4BmgIinwGdAlGgAZ4CVaEBnwIFogGgAgWjAaECBaQBogIFpQGjAgWmAaUCBacBpwIiqAGoAlapAaoCBaoBrAIiqwGtAlesAa4CBa0BrwIFrgGwAiKvAbMCWLABtAJcsQG2AguyAbcCC7MBugILtAG7Agu1AbwCC7YBvgILtwHAAiK4AcECXbkBwwILugHFAiK7AcYCXrwBxwILvQHIAgu-AckCIr8BzAJfwAHNAmPBAc4CDMIBzwIMwwHQAgzEAdECDMUB0gIMxgHUAgzHAdYCIsgB1wJkyQHZAgzKAdsCIssB3AJlzAHdAgzNAd4CDM4B3wIizwHiAmbQAeMCatEB5QII0gHmAgjTAekCCNQB6gII1QHrAgjWAe0CCNcB7wIi2AHwAmvZAfICCNoB9AIi2wH1AmzcAfYCCN0B9wII3gH4AiLfAfsCbeAB_AJz4QH9AgniAf4CCeMB_wIJ5AGAAwnlAYEDCeYBgwMJ5wGFAyLoAYYDdOkBiAMJ6gGKAyLrAYsDdewBjAMJ7QGNAwnuAY4DIu8BkQN28AGSA3rxAZMDDvIBlAMO8wGVAw70AZYDDvUBlwMO9gGZAw73AZsDIvgBnAN7-QGeAw76AaADIvsBoQN8_AGiAw79AaMDDv4BpAMi_wGnA32AAqgDgQGBAqkDD4ICqgMPgwKrAw-EAqwDD4UCrQMPhgKvAw-HArEDIogCsgOCAYkCtAMPigK2AyKLArcDgwGMArgDD40CuQMPjgK6AyKPAr0DhAGQAr4DigGRAsADiwGSAsEDiwGTAsQDiwGUAsUDiwGVAsYDiwGWAsgDiwGXAsoDIpgCywOMAZkCzQOLAZoCzwMimwLQA40BnALRA4sBnQLSA4sBngLTAyKfAtYDjgGgAtcDlAGhAtgDB6IC2QMHowLaAwekAtsDB6UC3AMHpgLeAwenAuADIqgC4QOVAakC4wMHqgLlAyKrAuYDlgGsAucDB60C6AMHrgLpAyKvAuwDlwGwAu0DmwGxAu4DCrIC7wMKswLwAwq0AvEDCrUC8gMKtgL0Awq3AvYDIrgC9wOcAbkC-QMKugL7AyK7AvwDnQG8Av0DCr0C_gMKvgL_AyK_AoIEngHAAoMEogHBAoQEEcIChQQRwwKGBBHEAocEEcUCiAQRxgKKBBHHAowEIsgCjQSjAckCkQQRygKTBCLLApQEpAHMApcEEc0CmAQRzgKZBCLPApwEpQHQAp0EqwHRAp4EGNICnwQY0wKgBBjUAqEEGNUCogQY1gKkBBjXAqYEItgCpwSsAdkCqQQY2gKrBCLbAqwErQHcAq0EGN0CrgQY3gKvBCLfArIErgHgArMEtAHhArQEF-ICtQQX4wK2BBfkArcEF-UCuAQX5gK6BBfnArwEIugCvQS1AekCvwQX6gLBBCLrAsIEtgHsAsMEF-0CxAQX7gLFBCLvAsgEtwHwAskEuwHxAsoEE_ICywQT8wLMBBP0As0EE_UCzgQT9gLQBBP3AtIEIvgC0wS8AfkC2QQT-gLbBCL7AtwEvQH8AuEEE_0C4gQT_gLjBCL_AuYEvgGAA-cEwgGBA-kEHoID6gQegwPtBB6EA-4EHoUD7wQehgPxBB6HA_MEIogD9ATDAYkD9gQeigP4BCKLA_kExAGMA_oEHo0D-wQejgP8BCKPA_8ExQGQA4AFywGRA4EFHZIDggUdkwODBR2UA4QFHZUDhQUdlgOHBR2XA4kFIpgDigXMAZkDjAUdmgOOBSKbA48FzQGcA5AFHZ0DkQUdngOSBSKfA5UFzgGgA5YF0gE"
};
async function XQ(A) {
  const { Buffer: e } = await import("node:buffer"), t = e.from(A, "base64");
  return new WebAssembly.Module(t);
}
Ei.compilerWasm = {
  getRuntime: async () => await import("./query_compiler_fast_bg.sqlite-BRopjAcp.js"),
  getQueryCompilerWasmModule: async () => {
    const { wasm: A } = await import("./query_compiler_fast_bg.sqlite.wasm-base64-DkOnc3fv.js");
    return await XQ(A);
  },
  importName: "./query_compiler_fast_bg.js"
};
function WQ() {
  return dt.getPrismaClient(Ei);
}
dt.Extensions.getExtensionContext;
dt.NullTypes.DbNull, dt.NullTypes.JsonNull, dt.NullTypes.AnyNull;
const Ro = dt.makeStrictEnum({
  Serializable: "Serializable"
});
dt.Extensions.defineExtension;
const Dc = {
  STUDENT: "STUDENT",
  PROFESSOR: "PROFESSOR"
};
globalThis.__dirname = xf.dirname(Ku(import.meta.url));
const AE = WQ();
var eE = Object.defineProperty, tE = (A, e) => {
  for (var t in e)
    eE(A, t, { get: e[t], enumerable: !0 });
}, ja = {};
tE(ja, {
  $: () => Od,
  bgBlack: () => IE,
  bgBlue: () => EE,
  bgCyan: () => ME,
  bgGreen: () => DE,
  bgMagenta: () => yE,
  bgRed: () => BE,
  bgWhite: () => bE,
  bgYellow: () => QE,
  black: () => uE,
  blue: () => fE,
  bold: () => Ld,
  cyan: () => hE,
  dim: () => rE,
  gray: () => pE,
  green: () => gE,
  grey: () => mE,
  hidden: () => sE,
  inverse: () => oE,
  italic: () => iE,
  magenta: () => wE,
  red: () => lE,
  reset: () => nE,
  strikethrough: () => cE,
  underline: () => aE,
  white: () => CE,
  yellow: () => dE
});
var za, Nd, kd, _d, vd = !0;
typeof process < "u" && ({ FORCE_COLOR: za, NODE_DISABLE_COLORS: Nd, NO_COLOR: kd, TERM: _d } = process.env || {}, vd = process.stdout && process.stdout.isTTY);
var Od = {
  enabled: !Nd && kd == null && _d !== "dumb" && (za != null && za !== "0" || vd)
};
function dA(A, e) {
  let t = new RegExp(`\\x1b\\[${e}m`, "g"), n = `\x1B[${A}m`, r = `\x1B[${e}m`;
  return function(i) {
    return !Od.enabled || i == null ? i : n + (~("" + i).indexOf(r) ? i.replace(t, r + n) : i) + r;
  };
}
var nE = dA(0, 0), Ld = dA(1, 22), rE = dA(2, 22), iE = dA(3, 23), aE = dA(4, 24), oE = dA(7, 27), sE = dA(8, 28), cE = dA(9, 29), uE = dA(30, 39), lE = dA(31, 39), gE = dA(32, 39), dE = dA(33, 39), fE = dA(34, 39), wE = dA(35, 39), hE = dA(36, 39), CE = dA(37, 39), pE = dA(90, 39), mE = dA(90, 39), IE = dA(40, 49), BE = dA(41, 49), DE = dA(42, 49), QE = dA(43, 49), EE = dA(44, 49), yE = dA(45, 49), ME = dA(46, 49), bE = dA(47, 49), NE = 100, Qc = ["green", "yellow", "blue", "magenta", "cyan", "red"], Ji = [], Ec = Date.now(), kE = 0, Va = typeof process < "u" ? process.env : {};
globalThis.DEBUG ?? (globalThis.DEBUG = Va.DEBUG ?? "");
globalThis.DEBUG_COLORS ?? (globalThis.DEBUG_COLORS = Va.DEBUG_COLORS ? Va.DEBUG_COLORS === "true" : !0);
var Tn = {
  enable(A) {
    typeof A == "string" && (globalThis.DEBUG = A);
  },
  disable() {
    const A = globalThis.DEBUG;
    return globalThis.DEBUG = "", A;
  },
  // this is the core logic to check if logging should happen or not
  enabled(A) {
    const e = globalThis.DEBUG.split(",").map((r) => r.replace(/[.+?^${}()|[\]\\]/g, "\\$&")), t = e.some((r) => r === "" || r[0] === "-" ? !1 : A.match(RegExp(r.split("*").join(".*") + "$"))), n = e.some((r) => r === "" || r[0] !== "-" ? !1 : A.match(RegExp(r.slice(1).split("*").join(".*") + "$")));
    return t && !n;
  },
  log: (...A) => {
    const [e, t, ...n] = A;
    (console.warn ?? console.log)(`${e} ${t}`, ...n);
  },
  formatters: {}
  // not implemented
};
function _E(A) {
  const e = {
    color: Qc[kE++ % Qc.length],
    enabled: Tn.enabled(A),
    namespace: A,
    log: Tn.log,
    extend: () => {
    }
    // not implemented
  }, t = (...n) => {
    const { enabled: r, namespace: i, color: a, log: o } = e;
    if (n.length !== 0 && Ji.push([i, ...n]), Ji.length > NE && Ji.shift(), Tn.enabled(i) || r) {
      const s = n.map((u) => typeof u == "string" ? u : vE(u)), c = `+${Date.now() - Ec}ms`;
      Ec = Date.now(), globalThis.DEBUG_COLORS ? o(ja[a](Ld(i)), ...s, ja[a](c)) : o(i, ...s, c);
    }
  };
  return new Proxy(t, {
    get: (n, r) => e[r],
    set: (n, r, i) => e[r] = i
  });
}
var To = new Proxy(_E, {
  get: (A, e) => Tn[e],
  set: (A, e, t) => Tn[e] = t
});
function vE(A, e = 2) {
  const t = /* @__PURE__ */ new Set();
  return JSON.stringify(
    A,
    (n, r) => {
      if (typeof r == "object" && r !== null) {
        if (t.has(r))
          return "[Circular *]";
        t.add(r);
      } else if (typeof r == "bigint")
        return r.toString();
      return r;
    },
    e
  );
}
var Sd = class extends Error {
  constructor(e) {
    super(typeof e.message == "string" ? e.message : e.kind);
    v(this, "name", "DriverAdapterError");
    v(this, "cause");
    this.cause = e;
  }
};
To("driver-adapter-utils");
var NA = {
  // Scalars
  Int32: 0,
  Int64: 1,
  Float: 2,
  Double: 3,
  Numeric: 4,
  Boolean: 5,
  Text: 7,
  Date: 8,
  Time: 9,
  DateTime: 10,
  Json: 11,
  Bytes: 13,
  // Custom
  UnknownNumber: 128
}, OE = new Error("request for lock canceled"), LE = function(A, e, t, n) {
  function r(i) {
    return i instanceof t ? i : new t(function(a) {
      a(i);
    });
  }
  return new (t || (t = Promise))(function(i, a) {
    function o(u) {
      try {
        c(n.next(u));
      } catch (l) {
        a(l);
      }
    }
    function s(u) {
      try {
        c(n.throw(u));
      } catch (l) {
        a(l);
      }
    }
    function c(u) {
      u.done ? i(u.value) : r(u.value).then(o, s);
    }
    c((n = n.apply(A, e || [])).next());
  });
}, SE = class {
  constructor(A, e = OE) {
    this._value = A, this._cancelError = e, this._queue = [], this._weightedWaiters = [];
  }
  acquire(A = 1, e = 0) {
    if (A <= 0)
      throw new Error(`invalid weight ${A}: must be positive`);
    return new Promise((t, n) => {
      const r = { resolve: t, reject: n, weight: A, priority: e }, i = Ud(this._queue, (a) => e <= a.priority);
      i === -1 && A <= this._value ? this._dispatchItem(r) : this._queue.splice(i + 1, 0, r);
    });
  }
  runExclusive(A) {
    return LE(this, arguments, void 0, function* (e, t = 1, n = 0) {
      const [r, i] = yield this.acquire(t, n);
      try {
        return yield e(r);
      } finally {
        i();
      }
    });
  }
  waitForUnlock(A = 1, e = 0) {
    if (A <= 0)
      throw new Error(`invalid weight ${A}: must be positive`);
    return this._couldLockImmediately(A, e) ? Promise.resolve() : new Promise((t) => {
      this._weightedWaiters[A - 1] || (this._weightedWaiters[A - 1] = []), UE(this._weightedWaiters[A - 1], { resolve: t, priority: e });
    });
  }
  isLocked() {
    return this._value <= 0;
  }
  getValue() {
    return this._value;
  }
  setValue(A) {
    this._value = A, this._dispatchQueue();
  }
  release(A = 1) {
    if (A <= 0)
      throw new Error(`invalid weight ${A}: must be positive`);
    this._value += A, this._dispatchQueue();
  }
  cancel() {
    this._queue.forEach((A) => A.reject(this._cancelError)), this._queue = [];
  }
  _dispatchQueue() {
    for (this._drainUnlockWaiters(); this._queue.length > 0 && this._queue[0].weight <= this._value; )
      this._dispatchItem(this._queue.shift()), this._drainUnlockWaiters();
  }
  _dispatchItem(A) {
    const e = this._value;
    this._value -= A.weight, A.resolve([e, this._newReleaser(A.weight)]);
  }
  _newReleaser(A) {
    let e = !1;
    return () => {
      e || (e = !0, this.release(A));
    };
  }
  _drainUnlockWaiters() {
    if (this._queue.length === 0)
      for (let A = this._value; A > 0; A--) {
        const e = this._weightedWaiters[A - 1];
        e && (e.forEach((t) => t.resolve()), this._weightedWaiters[A - 1] = []);
      }
    else {
      const A = this._queue[0].priority;
      for (let e = this._value; e > 0; e--) {
        const t = this._weightedWaiters[e - 1];
        if (!t)
          continue;
        const n = t.findIndex((r) => r.priority <= A);
        (n === -1 ? t : t.splice(0, n)).forEach((r) => r.resolve());
      }
    }
  }
  _couldLockImmediately(A, e) {
    return (this._queue.length === 0 || this._queue[0].priority < e) && A <= this._value;
  }
};
function UE(A, e) {
  const t = Ud(A, (n) => e.priority <= n.priority);
  A.splice(t + 1, 0, e);
}
function Ud(A, e) {
  for (let t = A.length - 1; t >= 0; t--)
    if (e(A[t]))
      return t;
  return -1;
}
var RE = function(A, e, t, n) {
  function r(i) {
    return i instanceof t ? i : new t(function(a) {
      a(i);
    });
  }
  return new (t || (t = Promise))(function(i, a) {
    function o(u) {
      try {
        c(n.next(u));
      } catch (l) {
        a(l);
      }
    }
    function s(u) {
      try {
        c(n.throw(u));
      } catch (l) {
        a(l);
      }
    }
    function c(u) {
      u.done ? i(u.value) : r(u.value).then(o, s);
    }
    c((n = n.apply(A, e || [])).next());
  });
}, TE = class {
  constructor(A) {
    this._semaphore = new SE(1, A);
  }
  acquire() {
    return RE(this, arguments, void 0, function* (A = 0) {
      const [, e] = yield this._semaphore.acquire(1, A);
      return e;
    });
  }
  runExclusive(A, e = 0) {
    return this._semaphore.runExclusive(() => A(), 1, e);
  }
  isLocked() {
    return this._semaphore.isLocked();
  }
  waitForUnlock(A = 0) {
    return this._semaphore.waitForUnlock(1, A);
  }
  release() {
    this._semaphore.isLocked() && this._semaphore.release();
  }
  cancel() {
    return this._semaphore.cancel();
  }
}, Rd = "@prisma/adapter-better-sqlite3", PE = To("prisma:driver-adapter:better-sqlite3:conversion");
function GE(A) {
  if (A === null)
    return null;
  switch (A.toUpperCase()) {
    case "":
      return null;
    case "DECIMAL":
      return NA.Numeric;
    case "FLOAT":
      return NA.Float;
    case "DOUBLE":
    case "DOUBLE PRECISION":
    case "NUMERIC":
    case "REAL":
      return NA.Double;
    case "TINYINT":
    case "SMALLINT":
    case "MEDIUMINT":
    case "INT":
    case "INTEGER":
    case "SERIAL":
    case "INT2":
      return NA.Int32;
    case "BIGINT":
    case "UNSIGNED BIG INT":
    case "INT8":
      return NA.Int64;
    case "DATETIME":
    case "TIMESTAMP":
      return NA.DateTime;
    case "TIME":
      return NA.Time;
    case "DATE":
      return NA.Date;
    case "TEXT":
    case "CLOB":
    case "CHARACTER":
    case "VARCHAR":
    case "VARYING CHARACTER":
    case "NCHAR":
    case "NATIVE CHARACTER":
    case "NVARCHAR":
      return NA.Text;
    case "BLOB":
      return NA.Bytes;
    case "BOOLEAN":
      return NA.Boolean;
    case "JSONB":
      return NA.Json;
    default:
      return PE("unknown decltype:", A), null;
  }
}
function FE(A) {
  const e = /* @__PURE__ */ new Set();
  return [A.map((n, r) => {
    const i = GE(n);
    return i === null && e.add(r), i;
  }), e];
}
function YE(A, e) {
  const [t, n] = FE(A);
  if (n.size === 0)
    return t;
  A: for (const r of n) {
    for (let i = 0; i < e.length; i++) {
      const a = e[i][r];
      if (a !== null) {
        t[r] = HE(a);
        continue A;
      }
    }
    t[r] = NA.Int32;
  }
  return t;
}
function HE(A) {
  switch (typeof A) {
    case "string":
      return NA.Text;
    case "bigint":
      return NA.Int64;
    case "boolean":
      return NA.Boolean;
    case "number":
      return NA.UnknownNumber;
    case "object":
      return KE(A);
    default:
      throw new Td(A);
  }
}
function KE(A) {
  if (A instanceof ArrayBuffer)
    return NA.Bytes;
  throw new Td(A);
}
var Td = class extends Error {
  constructor(e) {
    const t = typeof e, n = t === "object" ? JSON.stringify(e) : String(e);
    super(`unexpected value of type ${t}: ${n}`);
    v(this, "name", "UnexpectedTypeError");
  }
};
function qE(A, e) {
  const t = [];
  for (let n = 0; n < A.length; n++) {
    const r = A[n];
    if (typeof r == "number" && (e[n] === NA.Int32 || e[n] === NA.Int64) && !Number.isInteger(r)) {
      t[n] = Math.trunc(r);
      continue;
    }
    if (["number", "bigint"].includes(typeof r) && e[n] === NA.DateTime) {
      t[n] = new Date(Number(r)).toISOString();
      continue;
    }
    if (typeof r == "bigint") {
      const i = Number(r);
      t[n] = Number.isSafeInteger(i) ? i : r.toString();
      continue;
    }
    t[n] = r;
  }
  return t;
}
function yc(A, e, t) {
  if (A === null)
    return null;
  if (typeof A == "string" && e.scalarType === "int")
    return Number.parseInt(A);
  if (typeof A == "string" && e.scalarType === "float" || typeof A == "string" && e.scalarType === "decimal")
    return Number.parseFloat(A);
  if (typeof A == "string" && e.scalarType === "bigint")
    return BigInt(A);
  if (typeof A == "boolean")
    return A ? 1 : 0;
  if (typeof A == "string" && e.scalarType === "datetime" && (A = new Date(A)), A instanceof Date) {
    const n = (t == null ? void 0 : t.timestampFormat) ?? "iso8601";
    switch (n) {
      case "unixepoch-ms":
        return A.getTime();
      case "iso8601":
        return A.toISOString().replace("Z", "+00:00");
      default:
        throw new Error(`Unknown timestamp format: ${n}`);
    }
  }
  return typeof A == "string" && e.scalarType === "bytes" ? Buffer.from(A, "base64") : A;
}
var JE = 5, $E = 255, Mc = "UNKNOWN_SQLITE_ERROR_";
function xE(A) {
  if (VE(A))
    return {
      originalCode: A.code,
      originalMessage: A.message,
      ...jE(A)
    };
  throw A;
}
function jE(A) {
  var e, t, n;
  switch (A.code) {
    case "SQLITE_CONSTRAINT_UNIQUE":
    case "SQLITE_CONSTRAINT_PRIMARYKEY": {
      const r = (e = A.message.split("constraint failed: ").at(1)) == null ? void 0 : e.split(", "), i = r == null ? void 0 : r.map((o) => o.split(".").pop()), a = ((t = r == null ? void 0 : r.at(0)) == null ? void 0 : t.split(".").slice(0, -1).join(".")) || void 0;
      return {
        kind: "UniqueConstraintViolation",
        constraint: i !== void 0 ? { fields: i } : void 0,
        table: a
      };
    }
    case "SQLITE_CONSTRAINT_NOTNULL": {
      const r = (n = A.message.split("constraint failed: ").at(1)) == null ? void 0 : n.split(", ").map((i) => i.split(".").pop());
      return {
        kind: "NullConstraintViolation",
        constraint: r !== void 0 ? { fields: r } : void 0
      };
    }
    case "SQLITE_CONSTRAINT_FOREIGNKEY":
    case "SQLITE_CONSTRAINT_TRIGGER":
      return {
        kind: "ForeignKeyConstraintViolation",
        constraint: { foreignKey: {} }
      };
    default: {
      const r = zE(A.code);
      return A.code.startsWith("SQLITE_BUSY") || r !== void 0 && (r & $E) === JE ? {
        kind: "SocketTimeout"
      } : A.message.startsWith("no such table") ? {
        kind: "TableDoesNotExist",
        table: A.message.split(": ").at(1)
      } : A.message.startsWith("no such column") ? {
        kind: "ColumnNotFound",
        column: A.message.split(": ").at(1)
      } : A.message.includes("has no column named ") ? {
        kind: "ColumnNotFound",
        column: A.message.split("has no column named ").at(1)
      } : {
        kind: "sqlite",
        // Falling back to the generic code, like the d1 adapter does when the
        // driver gives it none.
        extendedCode: r ?? 1,
        message: A.message
      };
    }
  }
}
function zE(A) {
  if (!A.startsWith(Mc))
    return;
  const e = Number(A.slice(Mc.length));
  return Number.isInteger(e) ? e : void 0;
}
function VE(A) {
  return typeof A.code == "string" && typeof A.message == "string";
}
var vt = To("prisma:driver-adapter:better-sqlite3"), Pd = class {
  constructor(A, e) {
    v(this, "provider", "sqlite");
    v(this, "adapterName", Rd);
    this.client = A, this.adapterOptions = e;
  }
  /**
   * Execute a query given as SQL, interpolating the given parameters.
   */
  async queryRaw(A) {
    vt("[js::queryRaw] %O", A);
    const { columnNames: t, declaredTypes: n, values: r } = await this.performIO(A), i = r, a = YE(n, i);
    return {
      columnNames: t,
      columnTypes: a,
      rows: i.map((o) => qE(o, a))
    };
  }
  /**
   * Execute a query given as SQL, interpolating the given parameters and
   * returning the number of affected rows.
   * Note: Queryable expects a u64, but napi.rs only supports u32.
   */
  async executeRaw(A) {
    return vt("[js::executeRaw] %O", A), (await this.executeIO(A)).changes;
  }
  /**
   * Run a query against the database, returning the result set.
   * Should the query fail due to a connection error, the connection is
   * marked as unhealthy.
   */
  executeIO(A) {
    try {
      const e = A.args.map((r, i) => yc(r, A.argTypes[i], this.adapterOptions)), n = this.client.prepare(A.sql).bind(e).run();
      return Promise.resolve(n);
    } catch (e) {
      this.onError(e);
    }
  }
  /**
   * Run a query against the database, returning the result set.
   * Should the query fail due to a connection error, the connection is
   * marked as unhealthy.
   */
  performIO(A) {
    try {
      const e = A.args.map((i, a) => yc(i, A.argTypes[a], this.adapterOptions)), t = this.client.prepare(A.sql).bind(e);
      if (!t.reader)
        return t.run(), Promise.resolve({
          columnNames: [],
          declaredTypes: [],
          values: []
        });
      const n = t.columns(), r = {
        declaredTypes: n.map((i) => i.type),
        columnNames: n.map((i) => i.name),
        values: t.raw().all()
      };
      return Promise.resolve(r);
    } catch (e) {
      this.onError(e);
    }
  }
  onError(A) {
    throw vt("Error in performIO: %O", A), new Sd(xE(A));
  }
}, jt, Tu, ZE = (Tu = class extends Pd {
  constructor(e, t, n, r) {
    super(e, n);
    P(this, jt);
    this.options = t, K(this, jt, r);
  }
  commit() {
    return vt("[js::commit]"), M(this, jt).call(this), Promise.resolve();
  }
  rollback() {
    return vt("[js::rollback]"), M(this, jt).call(this), Promise.resolve();
  }
  async createSavepoint(e) {
    await this.executeRaw({ sql: `SAVEPOINT ${e}`, args: [], argTypes: [] });
  }
  async rollbackToSavepoint(e) {
    await this.executeRaw({ sql: `ROLLBACK TO ${e}`, args: [], argTypes: [] });
  }
  async releaseSavepoint(e) {
    await this.executeRaw({ sql: `RELEASE SAVEPOINT ${e}`, args: [], argTypes: [] });
  }
}, jt = new WeakMap(), Tu), si, Pu, bc = (Pu = class extends Pd {
  constructor(e, t) {
    super(e, t);
    P(this, si, new TE());
  }
  executeScript(e) {
    try {
      this.client.exec(e);
    } catch (t) {
      this.onError(t);
    }
    return Promise.resolve();
  }
  async startTransaction(e) {
    if (e && e !== "SERIALIZABLE")
      throw new Sd({
        kind: "InvalidIsolationLevel",
        level: e
      });
    const t = {
      usePhantomQuery: !1
    };
    vt("%s options: %O", "[js::startTransaction]", t);
    try {
      const r = await M(this, si).acquire();
      return this.client.prepare("BEGIN").run(), new ZE(this.client, t, this.adapterOptions, r);
    } catch (r) {
      this.onError(r);
    }
  }
  dispose() {
    return this.client.close(), Promise.resolve();
  }
}, si = new WeakMap(), Pu), zt, gt, Gu, XE = (Gu = class {
  constructor(A, e) {
    v(this, "provider", "sqlite");
    v(this, "adapterName", Rd);
    P(this, zt);
    P(this, gt);
    K(this, zt, A), K(this, gt, e);
  }
  connect() {
    return Promise.resolve(new bc(Nc(M(this, zt)), M(this, gt)));
  }
  connectToShadowDb() {
    var e;
    const A = ((e = M(this, gt)) == null ? void 0 : e.shadowDatabaseUrl) ?? ":memory:";
    return Promise.resolve(
      new bc(Nc({ ...M(this, zt), url: A }), M(this, gt))
    );
  }
}, zt = new WeakMap(), gt = new WeakMap(), Gu);
function Nc(A) {
  const { url: e, ...t } = A, n = e.replace(/^file:/, ""), r = new Xf(n, t);
  return r.defaultSafeIntegers(!0), r;
}
let T;
async function WE(A) {
  const e = new XE({ url: A });
  T = new AE({ adapter: e }), await T.$connect();
}
async function Ay(A) {
  await T.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "checksum" TEXT NOT NULL,
      "finished_at" DATETIME,
      "migration_name" TEXT NOT NULL,
      "logs" TEXT,
      "rolled_back_at" DATETIME,
      "started_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "applied_steps_count" INTEGER UNSIGNED NOT NULL DEFAULT 0
    )
  `);
  const e = (await qf(A, { withFileTypes: !0 })).filter((t) => t.isDirectory()).map((t) => t.name).sort();
  for (const t of e) {
    const n = await ia(
      aA.join(A, t, "migration.sql"),
      "utf8"
    ).catch((s) => {
      if (s && typeof s == "object" && "code" in s && s.code === "ENOENT")
        return null;
      throw s;
    });
    if (n === null) continue;
    const r = Kf("sha256").update(n).digest("hex"), i = await T.$queryRaw`
      SELECT "checksum" FROM "_prisma_migrations"
      WHERE "migration_name" = ${t} AND "finished_at" IS NOT NULL
    `;
    if (i.length > 0) {
      const s = t === "20261018151416_add_cpf_and_professor_department" && i[0].checksum === "d66836df46923ff4b5799cd260947de8d7c2b0afb8f65684f8b3ac9d087255a3";
      if (i[0].checksum !== r && !s)
        throw new Error(`MIGRATION_CHECKSUM_MISMATCH:${t}`);
      continue;
    }
    const a = n.replace(/^\s*--.*$/gm, "").split(";").map((s) => s.trim()).filter(
      (s) => s.length > 0 && (!/^PRAGMA\b/i.test(s) || /^PRAGMA\s+defer_foreign_keys\s*=\s*ON$/i.test(s))
    );
    await T.$executeRawUnsafe("PRAGMA foreign_keys = OFF");
    try {
      await T.$transaction(async (s) => {
        for (const c of a)
          await s.$executeRawUnsafe(c);
        await s.$executeRaw`
          INSERT INTO "_prisma_migrations"
            ("id", "checksum", "finished_at", "migration_name", "started_at", "applied_steps_count")
          VALUES
            (${ra()}, ${r}, CURRENT_TIMESTAMP, ${t}, CURRENT_TIMESTAMP, ${a.length})
        `;
      });
    } finally {
      await T.$executeRawUnsafe("PRAGMA foreign_keys = ON");
    }
    if ((await T.$queryRaw`PRAGMA foreign_key_check`).length > 0)
      throw new Error(`MIGRATION_FOREIGN_KEY_CHECK_FAILED:${t}`);
  }
}
function Za(A) {
  const e = Object.values(A).filter((n) => typeof n == "number");
  return Object.entries(A).filter(([n, r]) => e.indexOf(+n) === -1).map(([n, r]) => r);
}
function kc(A, e = "|") {
  return A.map((t) => qd(t)).join(e);
}
function Xa(A, e) {
  return typeof e == "bigint" ? e.toString() : e;
}
class ey {
  constructor(e) {
    this._getter = e, this._value = void 0;
  }
  get value() {
    const e = this._getter;
    return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
  }
}
function Po(A) {
  return new ey(A);
}
function ty(A) {
  return A == null;
}
function Go(A) {
  const e = A.startsWith("^") ? 1 : 0, t = A.endsWith("$") ? A.length - 1 : A.length;
  return A.slice(e, t);
}
function ny(A, e) {
  const t = A / e, n = Math.round(t), r = 4 * Number.EPSILON * Math.max(Math.abs(t), 1);
  return Math.abs(t - n) < r ? 0 : t - n;
}
function mt(A, e, t) {
  Object.defineProperty(A, e, {
    value: t,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Gd(A) {
  const e = Object.getOwnPropertyDescriptor(A, "shape");
  return e != null && e.get ? e.get.raw : e == null ? void 0 : e.value;
}
function ve(A) {
  return Gd(A._zod.def) ?? A._zod.def.shape;
}
function Fd(A, e, t) {
  Object.defineProperty(A, e, {
    get() {
      const n = t();
      return mt(this, e, n), n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Yd(A, e, t) {
  e in A ? mt(A, e, t) : A[e] = t;
}
function pt(A, e, t, n) {
  const r = ve(e);
  for (const i of t) {
    const a = Object.getOwnPropertyDescriptor(r, i);
    a.enumerable && (a.get ? Fd(A, i, () => {
      const o = e._zod.def.shape[i];
      return n ? n(o, i) : o;
    }) : Yd(A, i, n ? n(a.value, i) : a.value));
  }
}
function ry(A, e) {
  for (const t of Reflect.ownKeys(e)) {
    const n = Object.getOwnPropertyDescriptor(e, t);
    n.enumerable && (n.get ? Fd(A, t, () => e[t]) : Yd(A, t, n.value));
  }
}
function XA(...A) {
  const e = {};
  for (const t of A) {
    const n = Object.getOwnPropertyDescriptors(t);
    Object.assign(e, n);
  }
  return Object.defineProperties({}, e);
}
function iy(A) {
  return JSON.stringify(A);
}
function ay(A) {
  return A.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
const Hd = "captureStackTrace" in Error ? Error.captureStackTrace : (...A) => {
};
function Wr(A) {
  return typeof A == "object" && A !== null && !Array.isArray(A);
}
const oy = /* @__PURE__ */ Po(() => {
  var A;
  if (Be.jitless || typeof navigator < "u" && ((A = navigator == null ? void 0 : navigator.userAgent) != null && A.includes("Cloudflare")))
    return !1;
  try {
    const e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function Kn(A) {
  if (Wr(A) === !1)
    return !1;
  const e = A.constructor;
  if (e === void 0 || typeof e != "function")
    return !0;
  const t = e.prototype;
  return !(Wr(t) === !1 || Object.prototype.hasOwnProperty.call(t, "isPrototypeOf") === !1);
}
function Kd(A) {
  return Kn(A) ? { ...A } : Array.isArray(A) ? [...A] : A instanceof Map ? new Map(A) : A instanceof Set ? new Set(A) : A;
}
const sy = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function tn(A) {
  return A.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Ze(A, e, t) {
  const n = new A._zod.constr(e ?? A._zod.def);
  return (!e || t != null && t.parent) && (n._zod.parent = A), n;
}
function Y(A) {
  const e = A;
  if (!e)
    return {};
  if (typeof e == "string")
    return { error: () => e };
  if ((e == null ? void 0 : e.message) !== void 0) {
    if ((e == null ? void 0 : e.error) !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    e.error = e.message;
  }
  return delete e.message, typeof e.error == "string" ? { ...e, error: () => e.error } : e;
}
function qd(A) {
  return typeof A == "bigint" ? A.toString() + "n" : typeof A == "string" ? `"${A}"` : `${A}`;
}
function cy(A) {
  return Object.keys(A).filter((e) => A[e]._zod.optin !== void 0 && A[e]._zod.optout === "optional");
}
const Jd = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, uy = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function ly(A, e) {
  const t = A._zod.def, n = t.checks;
  if (n && n.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  const i = {};
  return pt(i, A, yi(A, e)), Ze(A, XA(t, { shape: i, checks: [] }));
}
function yi(A, e) {
  var r;
  const t = ve(A), n = [];
  for (const i of Reflect.ownKeys(e)) {
    if (!((r = Object.getOwnPropertyDescriptor(t, i)) != null && r.enumerable))
      throw new Error(`Unrecognized key: "${String(i)}"`);
    e[i] && n.push(i);
  }
  return n;
}
function gy(A, e) {
  const t = A._zod.def, n = t.checks;
  if (n && n.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  const i = new Set(yi(A, e)), a = {};
  return pt(a, A, Reflect.ownKeys(ve(A)).filter((o) => !i.has(o))), Ze(A, XA(t, { shape: a, checks: [] }));
}
function dy(A, e) {
  if (!Kn(e))
    throw new Error("Invalid input to extend: expected a plain object");
  const t = A._zod.def.checks;
  if (t && t.length > 0) {
    const r = ve(A);
    for (const i of Reflect.ownKeys(e))
      if (Object.getOwnPropertyDescriptor(r, i) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return Ze(A, XA(A._zod.def, { shape: $d(A, e) }));
}
function $d(A, e) {
  const t = {};
  return pt(t, A, Reflect.ownKeys(ve(A))), ry(t, e), t;
}
function fy(A, e) {
  if (!Kn(e))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return Ze(A, XA(A._zod.def, { shape: $d(A, e) }));
}
function wy(A, e) {
  var r, i;
  if (!((r = e == null ? void 0 : e._zod) != null && r.def))
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if ((i = A._zod.def.checks) != null && i.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  const t = {};
  pt(t, A, Reflect.ownKeys(ve(A))), pt(t, e, Reflect.ownKeys(ve(e)));
  const n = XA(A._zod.def, {
    shape: t,
    get catchall() {
      return e._zod.def.catchall;
    },
    checks: e._zod.def.checks ?? []
  });
  return Ze(A, n);
}
function _c(A, e, t, n = "partial") {
  const i = e._zod.def.checks;
  if (i && i.length > 0)
    throw new Error(`.${n}() cannot be used on object schemas containing refinements`);
  const o = t ? new Set(yi(e, t)) : void 0, s = {};
  return pt(s, e, Reflect.ownKeys(ve(e)), A && ((c, u) => o && !o.has(u) ? c : new A({ type: "optional", innerType: c }))), Ze(e, XA(e._zod.def, { shape: s, checks: [] }));
}
function hy(A, e, t) {
  const n = t ? new Set(yi(e, t)) : void 0, r = {};
  return pt(r, e, Reflect.ownKeys(ve(e)), (i, a) => (
    // overwrite with non-optional
    n && !n.has(a) ? i : new A({ type: "nonoptional", innerType: i })
  )), Ze(e, XA(e._zod.def, { shape: r }));
}
function _e(A, e = 0) {
  var t;
  if (A.aborted === !0)
    return !0;
  for (let n = e; n < A.issues.length; n++)
    if (((t = A.issues[n]) == null ? void 0 : t.continue) !== !0)
      return !0;
  return !1;
}
function Cy(A, e = 0) {
  var t;
  if (A.aborted === !0)
    return !0;
  for (let n = e; n < A.issues.length; n++)
    if (((t = A.issues[n]) == null ? void 0 : t.continue) === !1)
      return !0;
  return !1;
}
function xd(A, e) {
  return e.map((t) => {
    var n;
    return (n = t).path ?? (n.path = []), t.path.unshift(A), t;
  });
}
function hn(A) {
  return typeof A == "string" ? A : A == null ? void 0 : A.message;
}
function vc(A) {
  const e = [];
  for (const t of A ?? []) {
    const n = t._zod.def;
    if (!/_(length|size)$|_equals$/.test(n.check))
      break;
    const r = n.maximum ?? n.length ?? n.size;
    r >= 0 && e.push([r, t]);
  }
  return e;
}
function Wa(A, e, t) {
  var n;
  for (let r = e; r < A.length; r++)
    (n = A[r]).schema ?? (n.schema = t);
}
function un(A, e, t) {
  var s, c, u, l, d, w, B, C, _, O;
  var n;
  const r = (c = (s = A.inst) == null ? void 0 : s._zod) == null ? void 0 : c.traits;
  r != null && r.has("$ZodType") && (r.has("$ZodCheck") ? (n = A).schema ?? (n.schema = A.inst) : A.schema = A.inst);
  const i = A.schema !== A.inst ? (l = (u = A.schema) == null ? void 0 : u._zod.def) == null ? void 0 : l.error : void 0, a = A.message ? A.message : hn((B = (w = (d = A.inst) == null ? void 0 : d._zod.def) == null ? void 0 : w.error) == null ? void 0 : B.call(w, A)) ?? hn(i == null ? void 0 : i(A)) ?? hn((C = e == null ? void 0 : e.error) == null ? void 0 : C.call(e, A)) ?? hn((_ = t.customError) == null ? void 0 : _.call(t, A)) ?? hn((O = t.localeError) == null ? void 0 : O.call(t, A)) ?? "Invalid input", o = {};
  for (const Q of Object.keys(A))
    Q === "inst" || Q === "schema" || Q === "continue" || Q === "input" || Q === "__proto__" || (o[Q] = A[Q]);
  return o.path ?? (o.path = []), o.message = a, e != null && e.reportInput && (o.input = A.input), o;
}
const py = /[\uD800-\uDBFF]/;
function Fo(A) {
  const e = A.length;
  if (!py.test(A))
    return e;
  let t = e;
  for (let n = 0; n < e - 1; n++)
    (A.charCodeAt(n) & 64512) === 55296 && (A.charCodeAt(n + 1) & 64512) === 56320 && (t--, n++);
  return t;
}
function Yo(A) {
  return Array.isArray(A) ? "array" : typeof A == "string" ? "string" : "unknown";
}
function my(A) {
  const e = typeof A;
  switch (e) {
    case "number":
      return Number.isNaN(A) ? "nan" : "number";
    case "object": {
      if (A === null)
        return "null";
      if (Array.isArray(A))
        return "array";
      const t = A;
      if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor)
        return t.constructor.name;
    }
  }
  return e;
}
function qn(...A) {
  const [e, t, n] = A;
  return typeof e == "string" ? {
    message: e,
    code: "custom",
    input: t,
    inst: n
  } : { ...e };
}
function Iy(A, e) {
  for (const t in e) {
    const n = Object.getOwnPropertyDescriptor(e, t);
    n.get ? Object.defineProperty(A, t, { ...n, enumerable: !1 }) : By(A, t, n.value);
  }
}
function je(A, e, t, n = !0) {
  return Object.defineProperty(A, e, { configurable: !0, writable: !0, enumerable: n, value: t }), t;
}
function jd(A, e, t) {
  return je(A, e, t, !1);
}
function zd(A, e) {
  for (const t in A) {
    const n = A[t];
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !0,
      get() {
        return je(this, t, n(this));
      },
      set(r) {
        je(this, t, r);
      }
    });
  }
  return e;
}
function By(A, e, t) {
  Object.defineProperty(A, e, {
    configurable: !0,
    get() {
      return this == null ? t : je(this, e, t.bind(this));
    },
    set(n) {
      je(this, e, n);
    }
  });
}
function Dy(A, e) {
  const t = Object.getPrototypeOf(A);
  return e in t ? void 0 : t;
}
let $i, Ge = !1;
const Qy = {
  configurable: !0,
  get() {
    Ge = !0;
  }
};
function sA(A, e, t) {
  const n = Object.getPrototypeOf(A._zod);
  if (e in n && $i !== A._zod) {
    $i = void 0;
    return;
  }
  $i = A._zod, Object.defineProperty(n, e, {
    configurable: !0,
    get() {
      Object.defineProperty(this, e, Qy);
      const r = Ge;
      Ge = !1;
      try {
        const i = t(this);
        return Ge ? delete this[e] : Object.defineProperty(this, e, { configurable: !0, writable: !0, value: i }), Ge = Ge || r, i;
      } catch (i) {
        throw delete this[e], Ge = Ge || r, i;
      }
    },
    set(r) {
      Object.defineProperty(this, e, { configurable: !0, writable: !0, value: r });
    }
  });
}
function Ey(A, e, t, n) {
  const r = Dy(A, e);
  r && Object.defineProperty(r, e, {
    configurable: !0,
    get() {
      const i = { configurable: !0, writable: !0, enumerable: n, value: void 0 };
      return Object.defineProperty(this, e, i), i.value = t(this), Object.defineProperty(this, e, i), i.value;
    },
    set(i) {
      Object.defineProperty(this, e, { configurable: !0, writable: !0, enumerable: n, value: i });
    }
  });
}
const yy = "~constantCatch";
function My(A) {
  const e = () => A;
  return e[yy] = !0, e;
}
var Oc;
const xi = { value: void 0, enumerable: !1 };
let Lc = "captureStackTrace" in Error ? Error : null;
function by(A) {
  const e = Lc;
  if (e) {
    const t = e.stackTraceLimit;
    if (typeof t == "number") {
      try {
        e.stackTraceLimit = 0;
      } catch {
        return Lc = null, new A();
      }
      try {
        return new A();
      } finally {
        e.stackTraceLimit = t;
      }
    }
  }
  return new A();
}
function L(A, e, t, n) {
  const r = {};
  function i(d) {
    this.def = d, this.constr = l, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = r;
  const a = t, o = a && /* @__PURE__ */ new WeakSet();
  function s(d, w) {
    if (d._zod) {
      if (d._zod.traits.has(A))
        return;
    } else {
      xi.value = new i(w);
      try {
        Object.defineProperty(d, "_zod", xi);
      } finally {
        xi.value = void 0;
      }
    }
    if (d._zod.traits.add(A), e(d, w), o) {
      const C = Object.getPrototypeOf(d), _ = d._zod.constr.prototype;
      let O = C;
      for (; O && O !== _; )
        O = Object.getPrototypeOf(O);
      const Q = O ?? C;
      o.has(Q) || (o.add(Q), Iy(Q, a));
    }
    const B = l.prototype;
    for (const C in B)
      Object.prototype.hasOwnProperty.call(B, C) && (C in d || (d[C] = B[C].bind(d)));
  }
  const c = (n == null ? void 0 : n.Parent) ?? Object;
  class u extends c {
  }
  Object.defineProperty(u, "name", { value: A });
  function l(d) {
    var _;
    const w = n != null && n.Parent ? by(u) : this;
    s(w, d);
    const B = w._zod.deferred;
    if (B) {
      for (const O of B)
        O();
      w._zod.deferred = void 0;
    }
    const C = (_ = globalThis.__zod_globalConfig) == null ? void 0 : _.postProcessor;
    return C && C(w), w;
  }
  return Object.defineProperty(l, "init", { value: s }), Object.defineProperty(l, Symbol.hasInstance, {
    value: (d) => {
      var w, B;
      return n != null && n.Parent && d instanceof n.Parent ? !0 : (B = (w = d == null ? void 0 : d._zod) == null ? void 0 : w.traits) == null ? void 0 : B.has(A);
    }
  }), Object.defineProperty(l, "name", { value: A }), l;
}
class wt extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}
class Vd extends Error {
  constructor(e) {
    super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
  }
}
(Oc = globalThis).__zod_globalConfig ?? (Oc.__zod_globalConfig = {});
const Be = globalThis.__zod_globalConfig;
function Xe(A) {
  return A && Object.assign(Be, A), Be;
}
function Ny() {
  const A = this._zod;
  return A.message ?? (A.message = JSON.stringify(A.def, Xa, 2)), A.message;
}
function ky(A) {
  this._zod.message = A;
}
const _y = {
  get: Ny,
  set: ky,
  enumerable: !0,
  configurable: !0
}, ji = { value: void 0, enumerable: !1 }, Sc = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), vy = (A, e) => {
  A.name = "$ZodError", ji.value = e, Object.defineProperty(A, "issues", ji), ji.value = void 0, Object.defineProperty(A, "message", _y);
  const t = Object.getPrototypeOf(A);
  Sc.has(t) || (Sc.add(t), Object.defineProperty(t, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      const n = () => this.message;
      return Object.defineProperty(this, "toString", { value: n, configurable: !0, writable: !0 }), n;
    },
    set(n) {
      Object.defineProperty(this, "toString", { value: n, configurable: !0, writable: !0 });
    }
  }));
}, Oy = L("$ZodError", vy);
function Ly(A, e, t) {
  return Object.prototype.hasOwnProperty.call(A, e) || (e === "__proto__" ? Object.defineProperty(A, e, { value: t(), writable: !0, enumerable: !0, configurable: !0 }) : A[e] = t()), A[e];
}
function Sy(A, e = (t) => t.message) {
  const t = {}, n = [];
  for (const r of A.issues)
    r.path.length > 0 ? Ly(t, r.path[0], () => []).push(e(r)) : n.push(e(r));
  return { formErrors: n, fieldErrors: t };
}
function Uy(A, e = (t) => t.message) {
  const t = { _errors: [] }, n = (r, i = []) => {
    for (const a of r.issues)
      if (a.code === "invalid_union" && a.errors.length)
        a.errors.map((o) => n({ issues: o }, [...i, ...a.path]));
      else if (a.code === "invalid_key")
        n({ issues: a.issues }, [...i, ...a.path]);
      else if (a.code === "invalid_element")
        n({ issues: a.issues }, [...i, ...a.path]);
      else {
        const o = [...i, ...a.path];
        if (o.length === 0)
          t._errors.push(e(a));
        else {
          let s = t, c = 0;
          for (; c < o.length; ) {
            const u = o[c], l = c === o.length - 1;
            if (u === "_errors") {
              l && s._errors.push(e(a)), c++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(s, u) || Object.defineProperty(s, u, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            const d = s[u];
            l && d._errors.push(e(a)), s = d, c++;
          }
        }
      }
  };
  return n(A), t;
}
function Mi(A, e) {
  return { callee: (e == null ? void 0 : e.callee) ?? A, Err: e == null ? void 0 : e.Err };
}
const Ho = (A) => {
  const e = (t, n, r, i) => {
    const a = r ? { ...r, async: !1 } : { async: !1 }, o = t._zod.run({ value: n, issues: [] }, a);
    if (o instanceof Promise)
      throw new wt();
    if (o.issues.length) {
      const s = new ((i == null ? void 0 : i.Err) ?? A)(o.issues.map((c) => un(c, a, Xe())));
      throw Hd(s, (i == null ? void 0 : i.callee) ?? e), s;
    }
    return o.value;
  };
  return e;
}, Ko = (A) => {
  const e = async (t, n, r, i) => {
    const a = r ? { ...r, async: !0 } : { async: !0 };
    let o = t._zod.run({ value: n, issues: [] }, a);
    if (o instanceof Promise && (o = await o), o.issues.length) {
      const s = new ((i == null ? void 0 : i.Err) ?? A)(o.issues.map((c) => un(c, a, Xe())));
      throw Hd(s, (i == null ? void 0 : i.callee) ?? e), s;
    }
    return o.value;
  };
  return e;
}, qo = (A) => (e, t, n) => {
  const r = n ? { ...n, async: !1 } : { async: !1 }, i = e._zod.run({ value: t, issues: [] }, r);
  if (i instanceof Promise)
    throw new wt();
  return i.issues.length ? Zd(A, i.issues, r) : { success: !0, data: i.value };
};
function Zd(A, e, t) {
  let n;
  return {
    success: !1,
    get error() {
      return n || (n = new A(e.map((r) => un(r, t, Xe()))), e = void 0, t = void 0), n;
    },
    set error(r) {
      n = r, e = void 0, t = void 0;
    }
  };
}
const Jo = (A) => async (e, t, n) => {
  const r = n ? { ...n, async: !0 } : { async: !0 };
  let i = e._zod.run({ value: t, issues: [] }, r);
  return i instanceof Promise && (i = await i), i.issues.length ? Zd(A, i.issues, r) : { success: !0, data: i.value };
}, Ry = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), Ty = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), Py = (A, e, t) => {
  const n = A._zod.bag.validator;
  if (n !== void 0) {
    if (n(e) !== Ry)
      return !0;
    if (n.definite === !0 && t === void 0)
      return !1;
  }
  return Gy(A, e, t);
};
function Gy(A, e, t) {
  const n = t ? { ...t, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, r = A._zod.bag.fallbackRun;
  let i;
  if (r ? (n[Ty] = !0, i = r({ value: e, issues: [] }, n)) : i = A._zod.run({ value: e, issues: [] }, n), i instanceof Promise)
    throw new wt();
  return i.issues.length === 0;
}
const Fy = async (A, e, t) => {
  const n = t ? { ...t, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 };
  let r = A._zod.run({ value: e, issues: [] }, n);
  return r instanceof Promise && (r = await r), r.issues.length === 0;
}, Yy = (A) => {
  const e = Ho(A), t = (n, r, i, a) => {
    const o = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return e(n, r, o, Mi(t, a));
  };
  return t;
}, Hy = (A) => {
  const e = Ho(A), t = (n, r, i, a) => e(n, r, i, Mi(t, a));
  return t;
}, Ky = (A) => {
  const e = Ko(A), t = async (n, r, i, a) => {
    const o = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return await e(n, r, o, Mi(t, a));
  };
  return t;
}, qy = (A) => {
  const e = Ko(A), t = async (n, r, i, a) => await e(n, r, i, Mi(t, a));
  return t;
}, Jy = (A) => (e, t, n) => {
  const r = n ? { ...n, direction: "backward" } : { direction: "backward" };
  return qo(A)(e, t, r);
}, $y = (A) => (e, t, n) => qo(A)(e, t, n), xy = (A) => async (e, t, n) => {
  const r = n ? { ...n, direction: "backward" } : { direction: "backward" };
  return Jo(A)(e, t, r);
}, jy = (A) => async (e, t, n) => Jo(A)(e, t, n), zy = /^[cC][0-9a-z]{6,}$/, Vy = /^[0-9a-z]+$/, Zy = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, Xy = /^[0-9a-vA-V]{20}$/, Wy = /^[A-Za-z0-9]{27}$/, A0 = /^[a-zA-Z0-9_-]{21}$/;
function e0(A) {
  return new RegExp(`^[a-zA-Z0-9_-]{${A}}$`);
}
const t0 = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, n0 = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Uc = (A) => A ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${A}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, r0 = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, i0 = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function a0() {
  return new RegExp(i0, "u");
}
const o0 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, s0 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, c0 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, u0 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, l0 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, g0 = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, d0 = /^https?$/, f0 = /^\+[1-9]\d{6,14}$/, Xd = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function w0(A) {
  return new RegExp(`^${A}$`);
}
const h0 = /* @__PURE__ */ w0(Xd);
function Ao(A) {
  const e = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof A.precision == "number" ? A.precision === -1 ? `${e}` : A.precision === 0 ? `${e}:[0-5]\\d` : `${e}:[0-5]\\d\\.\\d{${A.precision}}` : A.seconds ? `${e}:[0-5]\\d(?:\\.\\d+)?` : `${e}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function C0(A) {
  return new RegExp(`^${Ao(A)}$`);
}
function p0(A) {
  const e = ["Z"];
  A.offset && e.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const t = `${Ao({ precision: A.precision, seconds: !0 })}(?:${e.join("|")})`, n = A.local ? `${t}|${Ao({ precision: A.precision })}` : t;
  return new RegExp(`^${Xd}T(?:${n})$`);
}
const m0 = /^[\s\S]{0,}$/, I0 = /^-?\d+(?:\.\d+)?$/, B0 = /^(?:true|false)$/i, D0 = /^[^A-Z]*$/, Q0 = /^[^a-z]*$/, VA = /* @__PURE__ */ L("$ZodCheck", (A, e) => {
  var t;
  A._zod ?? (A._zod = {}), A._zod.def = e, (t = A._zod).onattach ?? (t.onattach = []);
}), $o = (A) => {
  const e = A.value;
  return !ty(e) && e.length !== void 0;
}, Ai = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Wd = /* @__PURE__ */ L("$ZodCheckLessThan", (A, e) => {
  VA.init(A, e);
  const t = Ai[typeof e.value];
  A._zod.check = (n) => {
    (e.inclusive ? n.value <= e.value : n.value < e.value) || n.issues.push({
      origin: Ai[typeof n.value] ?? t,
      code: "too_big",
      maximum: typeof e.value == "object" ? e.value.getTime() : e.value,
      input: n.value,
      inclusive: e.inclusive,
      inst: A,
      continue: !e.abort
    });
  };
}), Af = /* @__PURE__ */ L("$ZodCheckGreaterThan", (A, e) => {
  VA.init(A, e);
  const t = Ai[typeof e.value];
  A._zod.check = (n) => {
    (e.inclusive ? n.value >= e.value : n.value > e.value) || n.issues.push({
      origin: Ai[typeof n.value] ?? t,
      code: "too_small",
      minimum: typeof e.value == "object" ? e.value.getTime() : e.value,
      input: n.value,
      inclusive: e.inclusive,
      inst: A,
      continue: !e.abort
    });
  };
}), E0 = /* @__PURE__ */ L("$ZodCheckMultipleOf", (A, e) => {
  VA.init(A, e), A._zod.check = (t) => {
    if (typeof t.value != typeof e.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof t.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      e.value !== BigInt(0) && t.value % e.value === BigInt(0)
    ) : ny(t.value, e.value) === 0) || t.issues.push({
      origin: typeof t.value,
      code: "not_multiple_of",
      divisor: e.value,
      input: t.value,
      inst: A,
      continue: !e.abort
    });
  };
}), y0 = /* @__PURE__ */ L("$ZodCheckNumberFormat", (A, e) => {
  var a;
  VA.init(A, e), e.format = e.format || "float64";
  const t = (a = e.format) == null ? void 0 : a.includes("int"), n = t ? "int" : "number", [r, i] = Jd[e.format];
  A._zod.check = (o) => {
    const s = o.value;
    if (t) {
      if (!Number.isInteger(s)) {
        o.issues.push({
          expected: n,
          format: e.format,
          code: "invalid_type",
          continue: !1,
          input: s,
          inst: A
        });
        return;
      }
      if (!Number.isSafeInteger(s)) {
        s > 0 ? o.issues.push({
          input: s,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: A,
          origin: n,
          inclusive: !0,
          continue: !e.abort
        }) : o.issues.push({
          input: s,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: A,
          origin: n,
          inclusive: !0,
          continue: !e.abort
        });
        return;
      }
    }
    s < r && o.issues.push({
      origin: "number",
      input: s,
      code: "too_small",
      minimum: r,
      inclusive: !0,
      inst: A,
      continue: !e.abort
    }), s > i && o.issues.push({
      origin: "number",
      input: s,
      code: "too_big",
      maximum: i,
      inclusive: !0,
      inst: A,
      continue: !e.abort
    });
  };
}), M0 = /* @__PURE__ */ L("$ZodCheckMaxLength", (A, e) => {
  var t;
  VA.init(A, e), (t = A._zod.def).when ?? (t.when = $o), A._zod.check = (n) => {
    const r = n.value, i = r.length;
    if ((typeof r == "string" && i > e.maximum ? Fo(r) : i) <= e.maximum)
      return;
    const o = Yo(r);
    n.issues.push({
      origin: o,
      code: "too_big",
      maximum: e.maximum,
      inclusive: !0,
      input: r,
      inst: A,
      continue: !e.abort
    });
  };
}), b0 = /* @__PURE__ */ L("$ZodCheckMinLength", (A, e) => {
  var t;
  VA.init(A, e), (t = A._zod.def).when ?? (t.when = $o), A._zod.check = (n) => {
    const r = n.value, i = r.length;
    if ((typeof r == "string" && i >= e.minimum && i < e.minimum * 2 ? Fo(r) : i) >= e.minimum)
      return;
    const o = Yo(r);
    n.issues.push({
      origin: o,
      code: "too_small",
      minimum: e.minimum,
      inclusive: !0,
      input: r,
      inst: A,
      continue: !e.abort
    });
  };
}), N0 = /* @__PURE__ */ L("$ZodCheckLengthEquals", (A, e) => {
  var t;
  VA.init(A, e), (t = A._zod.def).when ?? (t.when = $o), A._zod.check = (n) => {
    const r = n.value, i = r.length, a = typeof r == "string" && i >= e.length && i <= e.length * 2 ? Fo(r) : i;
    if (a === e.length)
      return;
    const o = Yo(r), s = a > e.length;
    n.issues.push({
      origin: o,
      ...s ? { code: "too_big", maximum: e.length } : { code: "too_small", minimum: e.length },
      inclusive: !0,
      exact: !0,
      input: n.value,
      inst: A,
      continue: !e.abort
    });
  };
}), bi = /* @__PURE__ */ L("$ZodCheckStringFormat", (A, e) => {
  var t, n;
  VA.init(A, e), e.pattern ? (t = A._zod).check ?? (t.check = (r) => {
    e.pattern.lastIndex = 0, !e.pattern.test(r.value) && r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: e.format,
      input: r.value,
      ...e.pattern ? { pattern: e.pattern.toString() } : {},
      inst: A,
      continue: !e.abort
    });
  }) : (n = A._zod).check ?? (n.check = () => {
  });
}), k0 = /* @__PURE__ */ L("$ZodCheckRegex", (A, e) => {
  bi.init(A, e), A._zod.check = (t) => {
    e.pattern.lastIndex = 0, !e.pattern.test(t.value) && t.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: t.value,
      pattern: e.pattern.toString(),
      inst: A,
      continue: !e.abort
    });
  };
}), _0 = /* @__PURE__ */ L("$ZodCheckLowerCase", (A, e) => {
  e.pattern ?? (e.pattern = D0), bi.init(A, e);
}), v0 = /* @__PURE__ */ L("$ZodCheckUpperCase", (A, e) => {
  e.pattern ?? (e.pattern = Q0), bi.init(A, e);
}), O0 = /* @__PURE__ */ L("$ZodCheckIncludes", (A, e) => {
  VA.init(A, e);
  const t = tn(e.includes), n = new RegExp(typeof e.position == "number" ? `^.{${e.position},}${t}` : t);
  e.pattern = n, A._zod.check = (r) => {
    r.value.includes(e.includes, e.position) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: e.includes,
      input: r.value,
      inst: A,
      continue: !e.abort
    });
  };
}), L0 = /* @__PURE__ */ L("$ZodCheckStartsWith", (A, e) => {
  VA.init(A, e);
  const t = new RegExp(`^${tn(e.prefix)}.*`);
  e.pattern ?? (e.pattern = t), A._zod.check = (n) => {
    n.value.startsWith(e.prefix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: e.prefix,
      input: n.value,
      inst: A,
      continue: !e.abort
    });
  };
}), S0 = /* @__PURE__ */ L("$ZodCheckEndsWith", (A, e) => {
  VA.init(A, e);
  const t = new RegExp(`.*${tn(e.suffix)}$`);
  e.pattern ?? (e.pattern = t), A._zod.check = (n) => {
    n.value.endsWith(e.suffix) || n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: e.suffix,
      input: n.value,
      inst: A,
      continue: !e.abort
    });
  };
}), U0 = /* @__PURE__ */ L("$ZodCheckOverwrite", (A, e) => {
  VA.init(A, e), A._zod.check = (t) => {
    t.value = e.tx(t.value);
  };
});
class R0 {
  constructor(e = [], t = {}) {
    this.content = [], this.indent = 0, this.args = e, this.closed = t;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(e) {
    this.indent += 1;
    try {
      e(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(e) {
    if (typeof e == "function") {
      e(this, { execution: "sync" }), e(this, { execution: "async" });
      return;
    }
    const n = e.split(`
`).filter((a) => a), r = Math.min(...n.map((a) => a.length - a.trimStart().length)), i = n.map((a) => a.slice(r)).map((a) => " ".repeat(this.indent * 2) + a);
    for (const a of i)
      this.content.push(a);
  }
  compile() {
    const e = Function, t = (this == null ? void 0 : this.content) ?? [""];
    return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${t.join(`
`)}
};`)(...Object.values(this.closed));
  }
}
const T0 = {
  major: 4,
  minor: 6,
  patch: 7
}, MA = /* @__PURE__ */ L("$ZodType", (A, e) => {
  var i;
  var t;
  A ?? (A = {}), A._zod.def = e, A._zod.bag = A._zod.bag || {}, A._zod.version = T0;
  const n = A._zod.def.checks, r = A._zod.traits.has("$ZodCheck") ? [A, ...n ?? []] : n != null && n.length ? [...n] : [];
  for (const a of r)
    for (const o of a._zod.onattach)
      o(A);
  if (r.length === 0)
    (t = A._zod).deferred ?? (t.deferred = []), (i = A._zod.deferred) == null || i.push(() => {
      A._zod.run = A._zod.parse;
    });
  else {
    const a = (s, c, u) => {
      if (s.memo)
        return s;
      let l = _e(s), d;
      for (const w of c) {
        if (w._zod.def.when) {
          if (Cy(s) || !w._zod.def.when(s))
            continue;
        } else if (l)
          continue;
        const B = s.issues.length, C = w._zod.check(s);
        if (C instanceof Promise && (u == null ? void 0 : u.async) === !1)
          throw new wt();
        if (d || C instanceof Promise)
          d = (d ?? Promise.resolve()).then(async () => {
            await C, s.issues.length !== B && (Wa(s.issues, B, A), l || (l = _e(s, B)));
          });
        else {
          if (s.issues.length === B)
            continue;
          Wa(s.issues, B, A), l || (l = _e(s, B));
        }
      }
      return d ? d.then(() => s) : s;
    }, o = (s, c, u) => {
      if (_e(s))
        return s.aborted = !0, s;
      const l = a(c, r, u);
      if (l instanceof Promise) {
        if (u.async === !1)
          throw new wt();
        return l.then((d) => A._zod.parse(d, u));
      }
      return A._zod.parse(l, u);
    };
    A._zod.run = (s, c) => {
      if (c.skipChecks)
        return A._zod.parse(s, c);
      if (c.direction === "backward") {
        const l = A._zod.parse({ value: s.value, issues: [] }, { ...c, skipChecks: !0 });
        return l instanceof Promise ? l.then((d) => o(d, s, c)) : o(l, s, c);
      }
      const u = A._zod.parse(s, c);
      if (u instanceof Promise) {
        if (c.async === !1)
          throw new wt();
        return u.then((l) => a(l, r, c));
      }
      return a(u, r, c);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return jd(this, "~standard", tf(this));
  },
  set "~standard"(A) {
    je(this, "~standard", A);
  }
}), ef = (A, e) => A.issues.length ? { issues: A.issues.map((t) => un(t, e, Xe())) } : { value: A.value };
async function P0(A, e) {
  const t = { async: !0 };
  return ef(await A._zod.run({ value: e, issues: [] }, t), t);
}
function tf(A) {
  return {
    validate: (e) => {
      const t = { async: !1 };
      try {
        const n = A._zod.run({ value: e, issues: [] }, t);
        if (!(n instanceof Promise))
          return ef(n, t);
      } catch {
      }
      return P0(A, e);
    },
    vendor: "zod",
    version: 1
  };
}
const xo = /* @__PURE__ */ L("$ZodString", (A, e) => {
  MA.init(A, e), A._zod.pattern = e.pattern ?? m0, A._zod.parse = (t, n) => {
    if (e.coerce)
      try {
        t.value = String(t.value);
      } catch {
      }
    return typeof t.value == "string" || t.issues.push({
      expected: "string",
      code: "invalid_type",
      input: t.value,
      inst: A
    }), t;
  };
}), CA = /* @__PURE__ */ L("$ZodStringFormat", (A, e) => {
  bi.init(A, e), xo.init(A, e);
}), G0 = /* @__PURE__ */ L("$ZodGUID", (A, e) => {
  e.pattern ?? (e.pattern = n0), CA.init(A, e);
}), F0 = /* @__PURE__ */ L("$ZodUUID", (A, e) => {
  if (e.version) {
    const n = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[e.version];
    if (n === void 0)
      throw new Error(`Invalid UUID version: "${e.version}"`);
    e.pattern ?? (e.pattern = Uc(n));
  } else
    e.pattern ?? (e.pattern = Uc());
  CA.init(A, e);
}), Y0 = /* @__PURE__ */ L("$ZodEmail", (A, e) => {
  e.pattern ?? (e.pattern = r0), CA.init(A, e);
}), nf = 1, ei = 2;
function rf(A) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(A) : (new URL(A), !0);
  } catch {
    return !1;
  }
}
function H0(A, e) {
  return !("normalize" in e) && !("hostname" in e) && !("protocol" in e) ? rf(A) || ei : K0(A, e);
}
function K0(A, e) {
  var t;
  if (!e.normalize && ((t = e.protocol) == null ? void 0 : t.source) === d0.source && !/^https?:\/\//i.test(A))
    return nf;
  try {
    if (typeof URL < "u") {
      const n = URL;
      if (typeof n.parse == "function")
        return n.parse(A) ?? ei;
    }
    return new URL(A);
  } catch {
    return ei;
  }
}
const q0 = /[\t\n\r]/g;
function Rc(A) {
  return A.replace(q0, "");
}
function J0(A, e) {
  return e.lastIndex = 0, e.test(A.hostname);
}
function $0(A, e) {
  return e.lastIndex = 0, e.test(A.protocol.endsWith(":") ? A.protocol.slice(0, -1) : A.protocol);
}
const x0 = /* @__PURE__ */ L("$ZodURL", (A, e) => {
  CA.init(A, e), A._zod.check = (t) => {
    try {
      const n = t.value.trim(), r = H0(n, e);
      if (r === nf) {
        t.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: t.value,
          inst: A,
          continue: !e.abort
        });
        return;
      }
      if (r === ei) {
        t.issues.push({
          code: "invalid_format",
          format: "url",
          input: t.value,
          inst: A,
          continue: !e.abort
        });
        return;
      }
      if (r === !0) {
        t.value = Rc(n);
        return;
      }
      e.hostname && !J0(r, e.hostname) && t.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: e.hostname.source,
        input: t.value,
        inst: A,
        continue: !e.abort
      }), e.protocol && !$0(r, e.protocol) && t.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: e.protocol.source,
        input: t.value,
        inst: A,
        continue: !e.abort
      }), t.value = e.normalize ? r.href : Rc(n);
      return;
    } catch {
      t.issues.push({
        code: "invalid_format",
        format: "url",
        input: t.value,
        inst: A,
        continue: !e.abort
      });
    }
  };
}), j0 = /* @__PURE__ */ L("$ZodEmoji", (A, e) => {
  e.pattern ?? (e.pattern = a0()), CA.init(A, e);
}), z0 = /* @__PURE__ */ L("$ZodNanoID", (A, e) => {
  if (e.length !== void 0 && (!Number.isInteger(e.length) || e.length < 1))
    throw new Error(`Invalid nanoid length: ${e.length}`);
  e.pattern ?? (e.pattern = e.length === void 0 ? A0 : e0(e.length)), CA.init(A, e);
}), V0 = /* @__PURE__ */ L("$ZodCUID", (A, e) => {
  e.pattern ?? (e.pattern = zy), CA.init(A, e);
}), Z0 = /* @__PURE__ */ L("$ZodCUID2", (A, e) => {
  e.pattern ?? (e.pattern = Vy), CA.init(A, e);
}), X0 = /* @__PURE__ */ L("$ZodULID", (A, e) => {
  e.pattern ?? (e.pattern = Zy), CA.init(A, e);
}), W0 = /* @__PURE__ */ L("$ZodXID", (A, e) => {
  e.pattern ?? (e.pattern = Xy), CA.init(A, e);
}), AM = /* @__PURE__ */ L("$ZodKSUID", (A, e) => {
  e.pattern ?? (e.pattern = Wy), CA.init(A, e);
}), eM = /* @__PURE__ */ L("$ZodISODateTime", (A, e) => {
  e.pattern ?? (e.pattern = p0(e)), CA.init(A, e);
}), tM = /* @__PURE__ */ L("$ZodISODate", (A, e) => {
  e.pattern ?? (e.pattern = h0), CA.init(A, e);
}), nM = /* @__PURE__ */ L("$ZodISOTime", (A, e) => {
  e.pattern ?? (e.pattern = C0(e)), CA.init(A, e);
}), rM = /* @__PURE__ */ L("$ZodISODuration", (A, e) => {
  e.pattern ?? (e.pattern = t0), CA.init(A, e);
}), iM = /* @__PURE__ */ L("$ZodIPv4", (A, e) => {
  e.pattern ?? (e.pattern = o0), CA.init(A, e);
}), aM = /^[0-9a-fA-F:.]+$/;
function af(A) {
  return aM.test(A) ? rf(`http://[${A}]`) : !1;
}
const oM = /* @__PURE__ */ L("$ZodIPv6", (A, e) => {
  e.pattern ?? (e.pattern = s0), CA.init(A, e), A._zod.check = (t) => {
    af(t.value) || t.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: t.value,
      inst: A,
      continue: !e.abort
    });
  };
}), sM = /* @__PURE__ */ L("$ZodCIDRv4", (A, e) => {
  e.pattern ?? (e.pattern = c0), CA.init(A, e);
});
function cM(A) {
  const e = A.split("/");
  if (e.length !== 2)
    return !1;
  const [t, n] = e;
  if (!n)
    return !1;
  const r = Number(n);
  return `${r}` !== n || r < 0 || r > 128 ? !1 : af(t);
}
const uM = /* @__PURE__ */ L("$ZodCIDRv6", (A, e) => {
  e.pattern ?? (e.pattern = u0), CA.init(A, e), A._zod.check = (t) => {
    cM(t.value) || t.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: t.value,
      inst: A,
      continue: !e.abort
    });
  };
});
function of(A) {
  if (A === "")
    return !0;
  if (/\s/.test(A) || A.length % 4 !== 0)
    return !1;
  try {
    return atob(A), !0;
  } catch {
    return !1;
  }
}
const sf = /^[0-9a-zA-Z+/]*={0,2}$/, lM = /* @__PURE__ */ L("$ZodBase64", (A, e) => {
  e.pattern ?? (e.pattern = sf), CA.init(A, e), A._zod.check = (t) => {
    of(t.value) || t.issues.push({
      code: "invalid_format",
      format: "base64",
      input: t.value,
      inst: A,
      continue: !e.abort
    });
  };
}), jo = /^[A-Za-z0-9_-]*$/;
function gM(A) {
  if (!jo.test(A))
    return !1;
  const e = A.replace(/[-_]/g, (n) => n === "-" ? "+" : "/"), t = e.padEnd(Math.ceil(e.length / 4) * 4, "=");
  return of(t);
}
const dM = /* @__PURE__ */ L("$ZodBase64URL", (A, e) => {
  e.pattern ?? (e.pattern = jo), CA.init(A, e), A._zod.check = (t) => {
    gM(t.value) || t.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: t.value,
      inst: A,
      continue: !e.abort
    });
  };
}), fM = /* @__PURE__ */ L("$ZodE164", (A, e) => {
  e.pattern ?? (e.pattern = f0), CA.init(A, e);
});
function wM(A, e = null) {
  try {
    const t = A.split(".");
    if (t.length !== 3)
      return !1;
    const [n] = t;
    if (!n)
      return !1;
    const r = JSON.parse(atob(n));
    return !("typ" in r && (r == null ? void 0 : r.typ) !== "JWT" || !r.alg || e && (!("alg" in r) || r.alg !== e));
  } catch {
    return !1;
  }
}
const hM = /* @__PURE__ */ L("$ZodJWT", (A, e) => {
  CA.init(A, e), A._zod.check = (t) => {
    wM(t.value, e.alg) || t.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: t.value,
      inst: A,
      continue: !e.abort
    });
  };
}), cf = /* @__PURE__ */ L("$ZodNumber", (A, e) => {
  MA.init(A, e), A._zod.pattern = I0, A._zod.parse = (t, n) => {
    if (e.coerce)
      try {
        t.value = Number(t.value);
      } catch {
      }
    const r = t.value;
    if (typeof r == "number" && !Number.isNaN(r) && Number.isFinite(r))
      return t;
    const i = typeof r == "number" ? Number.isNaN(r) ? "NaN" : Number.isFinite(r) ? void 0 : String(r) : void 0;
    return t.issues.push({
      expected: "number",
      code: "invalid_type",
      input: r,
      inst: A,
      ...i ? { received: i } : {}
    }), t;
  };
}), CM = /* @__PURE__ */ L("$ZodNumberFormat", (A, e) => {
  y0.init(A, e), cf.init(A, e);
}), pM = /* @__PURE__ */ L("$ZodBoolean", (A, e) => {
  MA.init(A, e), A._zod.pattern = B0, A._zod.parse = (t, n) => {
    if (e.coerce)
      try {
        t.value = !!t.value;
      } catch {
      }
    const r = t.value;
    return typeof r == "boolean" || t.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: r,
      inst: A
    }), t;
  };
}), mM = /* @__PURE__ */ L("$ZodUnknown", (A, e) => {
  MA.init(A, e), A._zod.parse = (t) => t;
}), IM = /* @__PURE__ */ L("$ZodNever", (A, e) => {
  MA.init(A, e), A._zod.parse = (t, n) => (t.issues.push({
    expected: "never",
    code: "invalid_type",
    input: t.value,
    inst: A
  }), t);
});
function BM(A, e) {
  const t = vc(A._zod.def.checks);
  if (!t.length)
    return;
  const n = Math.min(...t.map((i) => i[0])), r = A._zod.parse;
  A._zod.parse = (i, a) => {
    const o = e(i.value);
    if (o > n && !(a != null && a.skipChecks) && (a == null ? void 0 : a.direction) !== "backward") {
      for (const [s, c] of vc(A._zod.def.checks))
        if (o > s && c._zod.def.when(i)) {
          const u = i.issues.length;
          return c._zod.check(i), i.issues[u].continue = !1, Wa(i.issues, u, A), i;
        }
    }
    return r(i, a);
  };
}
const DM = (A) => Array.isArray(A) ? A.length : -1;
function Tc(A, e, t) {
  A.issues.length && e.issues.push(...xd(t, A.issues)), e.value[t] = A.value;
}
const QM = /* @__PURE__ */ L("$ZodArray", (A, e) => {
  MA.init(A, e);
  const t = Be.memoizer;
  t == null || t.attach(A), A._zod.parse = (n, r) => {
    const i = n.value;
    if (!Array.isArray(i))
      return n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: i,
        inst: A
      }), n;
    n.value = t ? t.alloc(A, n, Array(i.length), r) : Array(i.length);
    const a = [], o = r == null ? void 0 : r.abortEarly;
    for (let s = 0; s < i.length; s++) {
      const c = i[s], u = e.element._zod.run({
        value: c,
        issues: []
      }, r);
      if (u instanceof Promise)
        a.push(u.then((l) => Tc(l, n, s)));
      else if (Tc(u, n, s), o && u.issues.length !== 0 && _e(u))
        break;
    }
    return a.length ? Promise.all(a).then(() => n) : n;
  }, BM(A, DM);
});
function ti(A, e, t, n, r, i) {
  const a = t in n, o = i === "optional";
  if (!(!a && o && r === "optional")) {
    if (A.issues.length) {
      if (r !== void 0 && o && !a)
        return;
      e.issues.push(...xd(t, A.issues));
    }
    if (!a && r === void 0) {
      A.issues.length || e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [t]
      });
      return;
    }
    A.value === void 0 ? (a || r === "defaulted" && !o) && (e.value[t] = void 0) : e.value[t] = A.value;
  }
}
const EM = [];
function uf(A) {
  var a, o, s, c;
  const e = Object.keys(A.shape), t = Object.getOwnPropertySymbols(A.shape), n = t.length ? t : EM, r = n.length ? [...e, ...n] : e;
  for (const u of r)
    if (!((c = (s = (o = (a = A.shape) == null ? void 0 : a[u]) == null ? void 0 : o._zod) == null ? void 0 : s.traits) != null && c.has("$ZodType")))
      throw new Error(`Invalid element at key "${String(u)}": expected a Zod schema`);
  const i = cy(A.shape);
  return {
    ...A,
    allKeys: r,
    symbolKeys: n,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(e),
    numKeys: e.length,
    optionalKeys: new Set(i)
  };
}
function lf(A, e, t, n, r, i, a) {
  const o = [], s = r.keySet, c = r.catchall._zod, u = c.def.type, l = c.optin, d = c.optout;
  let w = 0;
  for (const B in e) {
    if (a && t.issues.length !== w) {
      if (_e(t, w))
        break;
      w = t.issues.length;
    }
    if (s.has(B))
      continue;
    if (B === "__proto__") {
      u === "never" && o.push(B);
      continue;
    }
    if (u === "never") {
      o.push(B);
      continue;
    }
    const C = c.run({ value: e[B], issues: [] }, n);
    C instanceof Promise ? A.push(C.then((_) => ti(_, t, B, e, l, d))) : ti(C, t, B, e, l, d);
  }
  return o.length && t.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: e,
    inst: i,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), A.length ? Promise.all(A).then(() => t) : t;
}
const yM = /* @__PURE__ */ L("$ZodObject", (A, e) => {
  MA.init(A, e);
  const t = Object.getOwnPropertyDescriptor(e, "shape"), n = t != null && t.get ? t.get.raw : e.shape ?? {};
  if (n) {
    const c = () => {
      const u = { ...n };
      return Object.defineProperty(e, "shape", { value: u }), c.raw = u, u;
    };
    c.raw = n, Object.defineProperty(e, "shape", { get: c });
  }
  const r = Po(() => uf(e));
  sA(A, "propValues", (c) => {
    const u = c.def.shape, l = {};
    for (const d in u) {
      const w = u[d]._zod;
      if (w.values) {
        Object.prototype.hasOwnProperty.call(l, d) || mt(l, d, /* @__PURE__ */ new Set());
        for (const B of w.values)
          l[d].add(B);
        w.optin !== void 0 && l[d].add(void 0);
      }
    }
    return l;
  });
  const i = Wr, a = e.catchall;
  let o;
  const s = Be.memoizer;
  s == null || s.attach(A), A._zod.parse = (c, u) => {
    o ?? (o = r.value);
    const l = c.value;
    if (!i(l))
      return c.issues.push({
        expected: "object",
        code: "invalid_type",
        input: l,
        inst: A
      }), c;
    c.value = s ? s.alloc(A, c, {}, u) : {};
    const d = [], w = o.shape, B = u == null ? void 0 : u.abortEarly;
    let C = c.issues.length;
    for (const _ of o.allKeys) {
      if (B && c.issues.length !== C) {
        if (_e(c, C))
          break;
        C = c.issues.length;
      }
      if (_ === "__proto__")
        continue;
      const O = w[_], Q = O._zod.optin, R = O._zod.optout, $ = O._zod.run({ value: l[_], issues: [] }, u);
      $ instanceof Promise ? d.push($.then((fA) => ti(fA, c, _, l, Q, R))) : ti($, c, _, l, Q, R);
    }
    return a ? lf(d, l, c, u, r.value, A, B === !0) : d.length ? Promise.all(d).then(() => c) : c;
  };
}), MM = /* @__PURE__ */ L("$ZodObjectJIT", (A, e) => {
  yM.init(A, e);
  const t = A._zod.parse, n = Po(() => uf(e)), r = Be.memoizer, i = (w) => {
    var fA, Z;
    const B = n.value, C = B.symbolKeys, _ = new R0(["payload", "ctx"], { shape: w, inst: A, memo: r, syms: C }), O = (eA) => `shape[${eA}]._zod.run({ value: input[${eA}], issues: [] }, ctx)`, Q = (eA, g) => `
          let ${eA}_ab = false;
          for (let i = 0; i < ${eA}.issues.length; i++) {
            const iss = ${eA}.issues[i];
            iss.path = iss.path ? [${g}, ...iss.path] : [${g}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${eA}_ab = true;
          }
          if (${eA}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    _.write("const input = payload.value;");
    const R = /* @__PURE__ */ Object.create(null);
    let $ = 0;
    for (const eA of B.allKeys)
      R[eA] = `key_${$++}`;
    _.write(r ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (const eA of B.allKeys) {
      if (eA === "__proto__")
        continue;
      const g = R[eA], f = typeof eA == "symbol" ? `syms[${C.indexOf(eA)}]` : iy(eA), h = `${f} in input`, D = w[eA], I = (fA = D == null ? void 0 : D._zod) == null ? void 0 : fA.optin, E = I !== void 0, N = ((Z = D == null ? void 0 : D._zod) == null ? void 0 : Z.optout) === "optional";
      if (_.write(`const ${g} = ${O(f)};`), E && N) {
        const p = I === "optional" ? `${g}_present` : `${g}.value !== undefined || ${g}_present`;
        _.write(`
        const ${g}_present = ${h};
        if (!${g}.issues.length || ${g}_present) {
          if (${g}.issues.length) {${Q(g, f)}
          }

          if (${p}) {
            newResult[${f}] = ${g}.value;
          }
        }

      `);
      } else E ? (_.write(`
        if (${g}.issues.length) {${Q(g, f)}
        }
      `), I === "defaulted" ? _.write(`newResult[${f}] = ${g}.value;`) : _.write(`
        if (${g}.value !== undefined || ${h}) {
          newResult[${f}] = ${g}.value;
        }
      `)) : _.write(`
        const ${g}_present = ${h};
        if (${g}.issues.length) {${Q(g, f)}
        }
        if (!${g}_present && !${g}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${f}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${g}_present) {
          newResult[${f}] = ${g}.value;
        }

      `);
    }
    return _.write("payload.value = newResult;"), _.write("return payload;"), _.compile();
  };
  let a;
  const o = Wr, s = !Be.jitless, u = s && oy.value, l = e.catchall;
  let d;
  A._zod.parse = (w, B) => {
    d ?? (d = n.value);
    const C = w.value;
    return o(C) ? s && u && (B == null ? void 0 : B.async) === !1 && B.jitless !== !0 ? (a || (a = i(e.shape)), w = a(w, B), l ? lf([], C, w, B, d, A, (B == null ? void 0 : B.abortEarly) === !0) : w) : t(w, B) : (w.issues.push({
      expected: "object",
      code: "invalid_type",
      input: C,
      inst: A
    }), w);
  };
});
function Pc(A, e, t, n) {
  for (const i of A)
    if (i.issues.length === 0)
      return e.value = i.value, e;
  const r = A.filter((i) => !_e(i));
  return r.length === 1 ? (e.value = r[0].value, r[0]) : (e.issues.push({
    code: "invalid_union",
    input: e.value,
    inst: t,
    errors: A.map((i) => i.issues.map((a) => un(a, n, Xe())))
  }), e);
}
const bM = /* @__PURE__ */ L("$ZodUnion", (A, e) => {
  MA.init(A, e), sA(A, "optin", (n) => n.def.options.some((r) => r._zod.optin === "defaulted") ? "defaulted" : n.def.options.some((r) => r._zod.optin !== void 0) ? "optional" : void 0), sA(A, "optout", (n) => n.def.options.some((r) => r._zod.optout === "optional") ? "optional" : void 0), sA(A, "values", (n) => {
    if (n.def.options.every((r) => r._zod.values))
      return new Set(n.def.options.flatMap((r) => Array.from(r._zod.values)));
  }), sA(A, "pattern", (n) => {
    if (n.def.options.every((r) => r._zod.pattern)) {
      const r = n.def.options.map((i) => i._zod.pattern);
      return new RegExp(`^(${r.map((i) => Go(i.source)).join("|")})$`);
    }
  });
  const t = e.options.length === 1 ? e.options[0]._zod.run : null;
  A._zod.parse = (n, r) => {
    if (t)
      return t(n, r);
    let i = !1;
    const a = [];
    for (const o of e.options) {
      const s = o._zod.run({
        value: n.value,
        issues: []
      }, r);
      if (s instanceof Promise)
        a.push(s), i = !0;
      else {
        if (s.issues.length === 0)
          return s;
        a.push(s);
      }
    }
    return i ? Promise.all(a).then((o) => Pc(o, n, A, r)) : Pc(a, n, A, r);
  };
}), NM = /* @__PURE__ */ L("$ZodIntersection", (A, e) => {
  MA.init(A, e), A._zod.parse = (t, n) => {
    const r = t.value, i = e.left._zod.run({ value: r, issues: [] }, n), a = e.right._zod.run({ value: r, issues: [] }, n);
    return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([s, c]) => Gc(t, s, c)) : Gc(t, i, a);
  };
});
function eo(A, e) {
  if (A === e)
    return { valid: !0, data: A };
  if (A instanceof Date && e instanceof Date && +A == +e)
    return { valid: !0, data: A };
  if (Kn(A) && Kn(e)) {
    const t = Object.keys(e), n = Object.keys(A).filter((i) => t.indexOf(i) !== -1), r = { ...A, ...e };
    Object.prototype.hasOwnProperty.call(r, "__proto__") && delete r.__proto__;
    for (const i of n) {
      if (i === "__proto__")
        continue;
      const a = eo(A[i], e[i]);
      if (!a.valid)
        return {
          valid: !1,
          mergeErrorPath: [i, ...a.mergeErrorPath]
        };
      r[i] = a.data;
    }
    return { valid: !0, data: r };
  }
  if (Array.isArray(A) && Array.isArray(e)) {
    if (A.length !== e.length)
      return { valid: !1, mergeErrorPath: [] };
    const t = [];
    for (let n = 0; n < A.length; n++) {
      const r = A[n], i = e[n], a = eo(r, i);
      if (!a.valid)
        return {
          valid: !1,
          mergeErrorPath: [n, ...a.mergeErrorPath]
        };
      t.push(a.data);
    }
    return { valid: !0, data: t };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Gc(A, e, t) {
  const n = /* @__PURE__ */ new Map();
  let r;
  const i = /* @__PURE__ */ new Map(), a = (c, u) => {
    var d, w;
    let l;
    if (c.code === "unrecognized_keys" && !((d = c.path) != null && d.length))
      r ?? (r = c), l = c.keys;
    else if (c.code === "invalid_key" && c.origin === "record" && ((w = c.path) == null ? void 0 : w.length) === 1) {
      const B = String(c.path[0]);
      i.has(B) || i.set(B, c), l = [B];
    } else
      return !1;
    for (const B of l)
      n.has(B) || n.set(B, {}), n.get(B)[u] = !0;
    return !0;
  };
  for (const c of e.issues)
    a(c, "l") || A.issues.push(c);
  for (const c of t.issues)
    a(c, "r") || A.issues.push(c);
  const o = [...n].filter(([, c]) => c.l && c.r).map(([c]) => c);
  if (o.length) {
    const c = r ? o.filter((u) => r.keys.includes(u)) : [];
    c.length && A.issues.push({ ...r, keys: c });
    for (const u of o)
      !c.includes(u) && i.has(u) && A.issues.push(i.get(u));
  }
  const s = eo(e.value, t.value);
  if (!s.valid) {
    if (_e(A))
      return A;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(s.mergeErrorPath)}`);
  }
  return A.value = s.data, A;
}
const kM = /* @__PURE__ */ L("$ZodEnum", (A, e) => {
  MA.init(A, e);
  const t = Za(e.entries), n = new Set(t);
  A._zod.values = n, sA(A, "pattern", (r) => {
    const i = Za(r.def.entries).filter((a) => sy.has(typeof a));
    return new RegExp(i.length ? `^(${i.map((a) => tn(a.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), A._zod.parse = (r, i) => {
    const a = r.value;
    return n.has(a) || r.issues.push({
      code: "invalid_value",
      values: t,
      input: a,
      inst: A
    }), r;
  };
}), _M = /* @__PURE__ */ L("$ZodLiteral", (A, e) => {
  MA.init(A, e);
  const t = new Set(e.values);
  A._zod.values = t, sA(A, "pattern", (n) => {
    const r = n.def.values;
    return new RegExp(r.length ? `^(${r.map((i) => typeof i == "string" ? tn(i) : i ? tn(i.toString()) : String(i)).join("|")})$` : "^[^\\s\\S]$");
  }), A._zod.parse = (n, r) => {
    const i = n.value;
    return t.has(i) || n.issues.push({
      code: "invalid_value",
      values: e.values,
      input: i,
      inst: A
    }), n;
  };
}), vM = /* @__PURE__ */ L("$ZodTransform", (A, e) => {
  var t;
  MA.init(A, e), A._zod.optin = "optional", (t = Be.memoizer) == null || t.guard(A), A._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Vd(A.constructor.name);
    const i = e.transform(n.value, n);
    if (r.async)
      return (i instanceof Promise ? i : Promise.resolve(i)).then((o) => (n.value = o, n));
    if (i instanceof Promise)
      throw new wt();
    return n.value = i, n;
  };
});
function Fc(A, e) {
  return A.value = e.issues.length ? void 0 : e.value, A;
}
const gf = /* @__PURE__ */ L("$ZodOptional", (A, e) => {
  MA.init(A, e), sA(A, "optin", (t) => t.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), A._zod.optout = "optional", sA(A, "values", (t) => {
    const n = t.def.innerType._zod.values;
    return n ? /* @__PURE__ */ new Set([...n, void 0]) : void 0;
  }), sA(A, "pattern", (t) => {
    const n = t.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Go(n.source)})?$`) : void 0;
  }), A._zod.parse = (t, n) => {
    if (t.value === void 0) {
      if (e.innerType._zod.optin !== "defaulted")
        return t;
      const r = e.innerType._zod.run({ value: t.value, issues: [] }, n);
      return r instanceof Promise ? r.then((i) => Fc(t, i)) : Fc(t, r);
    }
    return e.innerType._zod.run(t, n);
  };
}), OM = /* @__PURE__ */ L("$ZodExactOptional", (A, e) => {
  gf.init(A, e), sA(A, "values", (t) => t.def.innerType._zod.values), sA(A, "pattern", (t) => t.def.innerType._zod.pattern), A._zod.parse = (t, n) => e.innerType._zod.run(t, n);
}), LM = /* @__PURE__ */ L("$ZodNullable", (A, e) => {
  MA.init(A, e), sA(A, "optin", (t) => t.def.innerType._zod.optin), sA(A, "optout", (t) => t.def.innerType._zod.optout), sA(A, "pattern", (t) => {
    const n = t.def.innerType._zod.pattern;
    return n ? new RegExp(`^(${Go(n.source)}|null)$`) : void 0;
  }), sA(A, "values", (t) => t.def.innerType._zod.values ? /* @__PURE__ */ new Set([...t.def.innerType._zod.values, null]) : void 0), A._zod.parse = (t, n) => t.value === null ? t : e.innerType._zod.run(t, n);
}), SM = /* @__PURE__ */ L("$ZodDefault", (A, e) => {
  MA.init(A, e), A._zod.optin = "defaulted", sA(A, "values", (t) => t.def.innerType._zod.values), A._zod.parse = (t, n) => {
    if (n.direction === "backward")
      return e.innerType._zod.run(t, n);
    if (t.value === void 0)
      return t.value = e.defaultValue, t;
    const r = e.innerType._zod.run(t, n);
    return r instanceof Promise ? r.then((i) => Yc(i, e)) : Yc(r, e);
  };
});
function Yc(A, e) {
  return A.value === void 0 && (A.value = e.defaultValue), A;
}
const UM = /* @__PURE__ */ L("$ZodPrefault", (A, e) => {
  MA.init(A, e), A._zod.optin = "defaulted", sA(A, "values", (t) => t.def.innerType._zod.values), A._zod.parse = (t, n) => (n.direction === "backward" || t.value === void 0 && (t.value = e.defaultValue), e.innerType._zod.run(t, n));
}), RM = /* @__PURE__ */ L("$ZodNonOptional", (A, e) => {
  MA.init(A, e), sA(A, "values", (t) => {
    const n = t.def.innerType._zod.values;
    return n ? new Set([...n].filter((r) => r !== void 0)) : void 0;
  }), A._zod.parse = (t, n) => {
    const r = e.innerType._zod.run(t, n);
    return r instanceof Promise ? r.then((i) => Hc(i, A)) : Hc(r, A);
  };
});
function Hc(A, e) {
  return !A.issues.length && A.value === void 0 && A.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: A.value,
    inst: e
  }), A;
}
function Kc(A, e, t, n) {
  return e.issues.length ? (A.value = t.catchValue({
    ...e,
    value: A.value,
    error: {
      issues: e.issues.map((r) => un(r, n, Xe()))
    },
    input: A.value
  }), A) : (A.value = e.value, e.memo && (A.memo = !0), A);
}
const TM = /* @__PURE__ */ L("$ZodCatch", (A, e) => {
  MA.init(A, e), sA(A, "optin", (t) => t.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), sA(A, "optout", (t) => t.def.innerType._zod.optout), sA(A, "values", (t) => t.def.innerType._zod.values), A._zod.parse = (t, n) => {
    if (n.direction === "backward")
      return e.innerType._zod.run(t, n);
    const r = e.innerType._zod.run({ value: t.value, issues: [] }, n);
    return r instanceof Promise ? r.then((i) => Kc(t, i, e, n)) : Kc(t, r, e, n);
  };
}), PM = /* @__PURE__ */ L("$ZodPipe", (A, e) => {
  MA.init(A, e), sA(A, "values", (t) => t.def.in._zod.values), sA(A, "optin", (t) => t.def.in._zod.optin), sA(A, "optout", (t) => t.def.out._zod.optout), sA(A, "propValues", (t) => t.def.in._zod.propValues), A._zod.parse = (t, n) => {
    if (n.direction === "backward") {
      const i = e.out._zod.run(t, n);
      return i instanceof Promise ? i.then((a) => Er(a, e.in, n)) : Er(i, e.in, n);
    }
    const r = e.in._zod.run(t, n);
    return r instanceof Promise ? r.then((i) => Er(i, e.out, n)) : Er(r, e.out, n);
  };
});
function Er(A, e, t) {
  return A.issues.some((n) => n.code !== "unrecognized_keys") ? (A.aborted = !0, A) : e._zod.run({ value: A.value, issues: A.issues }, t);
}
const GM = /* @__PURE__ */ L("$ZodReadonly", (A, e) => {
  MA.init(A, e), sA(A, "propValues", (t) => t.def.innerType._zod.propValues), sA(A, "values", (t) => t.def.innerType._zod.values), sA(A, "optin", (t) => {
    var n, r;
    return (r = (n = t.def.innerType) == null ? void 0 : n._zod) == null ? void 0 : r.optin;
  }), sA(A, "optout", (t) => {
    var n, r;
    return (r = (n = t.def.innerType) == null ? void 0 : n._zod) == null ? void 0 : r.optout;
  }), A._zod.parse = (t, n) => {
    if (n.direction === "backward")
      return e.innerType._zod.run(t, n);
    const r = e.innerType._zod.run(t, n);
    return r instanceof Promise ? r.then(qc) : qc(r);
  };
});
function qc(A) {
  return A.memo || (A.value = Object.freeze(A.value)), A;
}
const FM = /* @__PURE__ */ L("$ZodCustom", (A, e) => {
  VA.init(A, e), MA.init(A, e), A._zod.parse = (t, n) => t, A._zod.check = (t) => {
    const n = t.value, r = e.fn(n);
    if (r instanceof Promise)
      return r.then((i) => Jc(i, t, n, A));
    Jc(r, t, n, A);
  };
});
function Jc(A, e, t, n) {
  if (!A) {
    const r = {
      code: "custom",
      input: t,
      inst: n,
      // incorporates params.error into issue reporting
      path: [...n._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !n._zod.def.abort
      // params: inst._zod.def.params,
    };
    n._zod.def.params && (r.params = n._zod.def.params), e.issues.push(qn(r));
  }
}
class YM extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}
const to = "~memo", $c = [];
function df(A) {
  return A !== null && typeof A == "object";
}
function zi(A) {
  return A.map((e) => e.path ? { ...e, path: e.path.slice() } : { ...e });
}
const ff = /* @__PURE__ */ new WeakMap(), Mn = 0, Yr = 1, Pn = 2;
function Hr(A, e, t) {
  const n = ff.get(A);
  if (n !== void 0)
    return n ? Pn : Mn;
  if (e.has(A))
    return Pn;
  e.add(A);
  let r = Mn;
  const i = (u) => {
    if (r !== Pn && (u != null && u._zod)) {
      const l = Hr(u, e);
      l > r && (r = l);
    }
  }, a = (u, l) => {
    var w;
    let d = Mn;
    for (const B of Reflect.ownKeys(u)) {
      const C = Object.getOwnPropertyDescriptor(u, B);
      if (!C.enumerable)
        continue;
      const _ = C.get ? Yr : (w = C.value) != null && w._zod ? Hr(C.value, e) : Mn;
      _ > d && (d = _);
    }
    return d;
  }, o = (u) => {
    u > r && (r = u);
  }, s = A._zod.def;
  switch (s.type) {
    case "object": {
      const u = Gd(s);
      o(u ? a(u) : Yr), i(s.catchall);
      break;
    }
    case "array":
      i(s.element);
      break;
    case "tuple":
      for (const u of s.items)
        i(u);
      i(s.rest);
      break;
    case "record":
    case "map":
      i(s.keyType), i(s.valueType);
      break;
    case "set":
      i(s.valueType);
      break;
    case "union":
      for (const u of s.options)
        i(u);
      break;
    case "intersection":
      i(s.left), i(s.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      i(s.innerType);
      break;
    case "pipe":
      i(s.in), i(s.out);
      break;
    case "function":
      i(s.input), i(s.output);
      break;
    case "lazy": {
      const u = s._cachedInner ?? void 0;
      o(u ? Hr(u, e) : Yr);
      break;
    }
    case "template_literal":
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (const u in s) {
        const l = Object.getOwnPropertyDescriptor(s, u);
        if (!l || l.get)
          continue;
        const d = l.value;
        if (!(!d || typeof d != "object")) {
          if (d._zod)
            i(d);
          else if (Array.isArray(d))
            for (const w of d)
              i(w);
        }
      }
  }
  return e.delete(A), HM(A, r);
}
function HM(A, e) {
  return e !== Yr && ff.set(A, e === Pn), e;
}
function KM(A, e) {
  let t = A.buckets.get(e);
  return t || (t = /* @__PURE__ */ new WeakMap(), A.buckets.set(e, t)), t;
}
let yr;
const Mr = [], qM = {
  alloc(A, e, t) {
    const n = yr;
    if (!n)
      return t;
    yr = void 0;
    const r = { value: t, issues: null };
    return n.set(e.value, r), Mr.push(r), t;
  },
  guard(A) {
    var e;
    (e = A._zod).deferred ?? (e.deferred = []), A._zod.deferred.push(() => {
      const t = A._zod.parse, n = (r, i) => {
        if (i.direction !== "backward" && $M(i, r.value))
          throw new YM();
        return t(r, i);
      };
      A._zod.parse = n, A._zod.run === t && (A._zod.run = n);
    });
  },
  attach(A) {
    var e;
    let t, n = !1, r, i;
    (e = A._zod).deferred ?? (e.deferred = []), A._zod.deferred.push(() => {
      const a = A._zod.parse, o = (s, c) => {
        if (t === void 0) {
          const O = Hr(A, /* @__PURE__ */ new Set());
          if (O === Mn)
            return A._zod.parse = a, A._zod.run === o && (A._zod.run = a), a(s, c);
          O === Pn || n ? t = !0 : n = !0;
        }
        const u = s.value;
        if (!df(u))
          return a(s, c);
        let l = c[to];
        l || (l = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, c[to] = l);
        let d;
        r === c ? d = i : (d = KM(l, A), r = c, i = d);
        const w = d.get(u);
        if (w)
          return s.value = w.value, w.issues ? w.issues.length && s.issues.push(...zi(w.issues)) : (s.memo = !0, l.backEdges ?? (l.backEdges = /* @__PURE__ */ new WeakSet()), l.backEdges.add(w.value)), s;
        yr = d;
        const B = Mr.length, C = a(s, c);
        yr = void 0;
        const _ = Mr.length > B ? Mr.pop() : void 0;
        return C instanceof Promise ? C.then((O) => (_ && (_.issues = O.issues.length ? zi(O.issues) : $c), O)) : (_ && (_.issues = C.issues.length ? zi(C.issues) : $c), C);
      };
      A._zod.parse = o, A._zod.run === a && (A._zod.run = o);
    });
  }
};
function JM() {
  return qM;
}
function $M(A, e) {
  var n;
  const t = (n = A[to]) == null ? void 0 : n.backEdges;
  return t !== void 0 && df(e) && t.has(e);
}
const xM = () => {
  const A = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function e(i) {
    return A[i] ?? null;
  }
  const t = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, n = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function r(i, a) {
    return i === "number" && typeof a == "number" && !Number.isFinite(a) ? String(a) : n[i] ?? i;
  }
  return (i) => {
    switch (i.code) {
      case "invalid_type": {
        const a = r(i.expected), o = my(i.input), s = r(o, i.input);
        return `Invalid input: expected ${a}, received ${s}`;
      }
      case "invalid_value":
        return i.values.length === 1 ? `Invalid input: expected ${qd(i.values[0])}` : `Invalid option: expected one of ${kc(i.values, "|")}`;
      case "too_big": {
        const a = i.exact ? "exactly " : i.inclusive ? "<=" : "<", o = e(i.origin);
        return o ? `Too big: expected ${i.origin ?? "value"} to have ${a}${i.maximum.toString()} ${o.unit ?? "elements"}` : `Too big: expected ${i.origin ?? "value"} to be ${a}${i.maximum.toString()}`;
      }
      case "too_small": {
        const a = i.exact ? "exactly " : i.inclusive ? ">=" : ">", o = e(i.origin);
        return o ? `Too small: expected ${i.origin} to have ${a}${i.minimum.toString()} ${o.unit}` : `Too small: expected ${i.origin} to be ${a}${i.minimum.toString()}`;
      }
      case "invalid_format": {
        const a = i;
        return a.format === "starts_with" ? `Invalid string: must start with "${a.prefix}"` : a.format === "ends_with" ? `Invalid string: must end with "${a.suffix}"` : a.format === "includes" ? `Invalid string: must include "${a.includes}"` : a.format === "regex" ? `Invalid string: must match pattern ${a.pattern}` : `Invalid ${t[a.format] ?? i.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${i.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${i.keys.length > 1 ? "s" : ""}: ${kc(i.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${i.origin}`;
      case "invalid_union":
        return i.options && Array.isArray(i.options) && i.options.length > 0 ? `Invalid discriminator value. Expected ${i.options.map((o) => `'${o}'`).join(" | ")}` : i.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${i.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function jM() {
  return {
    localeError: xM()
  };
}
var xc;
class zM {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(e, ...t) {
    const n = t[0];
    return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(e) {
    const t = this._map.get(e);
    return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
  }
  get(e) {
    const t = e._zod.parent;
    if (t) {
      const n = { ...this.get(t) ?? {} };
      delete n.id;
      const r = { ...n, ...this._map.get(e) };
      return Object.keys(r).length ? r : void 0;
    }
    return this._map.get(e);
  }
  has(e) {
    return this._map.has(e);
  }
}
function VM() {
  return new zM();
}
(xc = globalThis).__zod_globalRegistry ?? (xc.__zod_globalRegistry = VM());
const bn = globalThis.__zod_globalRegistry;
function zo(A) {
  return A.checks && (A.checks = [...A.checks]), A;
}
// @__NO_SIDE_EFFECTS__
function ZM(A, e) {
  return new A(zo({ type: "string", ...Y(e) }));
}
// @__NO_SIDE_EFFECTS__
function XM(A, e) {
  return new A({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function WM(A, e) {
  return new A({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Ab(A, e) {
  return new A({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function eb(A, e) {
  return new A({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function tb(A, e) {
  return new A({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function nb(A, e) {
  return new A({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function rb(A, e) {
  return new A({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ib(A, e) {
  return new A({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ab(A, e) {
  return new A({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ob(A, e) {
  return new A({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function sb(A, e) {
  return new A({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function cb(A, e) {
  return new A({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ub(A, e) {
  return new A({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function lb(A, e) {
  return new A({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function gb(A, e) {
  return new A({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function db(A, e) {
  return new A({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function fb(A, e) {
  return new A({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function wb(A, e) {
  return new A({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function hb(A, e) {
  return new A({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Cb(A, e) {
  return new A({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function pb(A, e) {
  return new A({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function mb(A, e) {
  return new A({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Ib(A, e) {
  return new A({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Bb(A, e) {
  return new A({
    type: "string",
    format: "date",
    check: "string_format",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Db(A, e) {
  return new A({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Qb(A, e) {
  return new A({
    type: "string",
    format: "duration",
    check: "string_format",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Eb(A, e) {
  return new A(zo({ type: "number", checks: [], ...Y(e) }));
}
// @__NO_SIDE_EFFECTS__
function yb(A, e) {
  return new A(zo({ type: "number", coerce: !0, checks: [], ...Y(e) }));
}
// @__NO_SIDE_EFFECTS__
function Mb(A, e) {
  return new A({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function bb(A, e) {
  return new A({
    type: "boolean",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function Nb(A) {
  return new A({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function kb(A, e) {
  return new A({
    type: "never",
    ...Y(e)
  });
}
// @__NO_SIDE_EFFECTS__
function jc(A, e) {
  return new Wd({
    check: "less_than",
    ...Y(e),
    value: A,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Vi(A, e) {
  return new Wd({
    check: "less_than",
    ...Y(e),
    value: A,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function zc(A, e) {
  return new Af({
    check: "greater_than",
    ...Y(e),
    value: A,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Zi(A, e) {
  return new Af({
    check: "greater_than",
    ...Y(e),
    value: A,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Vc(A, e) {
  return new E0({
    check: "multiple_of",
    ...Y(e),
    value: A
  });
}
// @__NO_SIDE_EFFECTS__
function wf(A, e) {
  return new M0({
    check: "max_length",
    ...Y(e),
    maximum: A
  });
}
// @__NO_SIDE_EFFECTS__
function ni(A, e) {
  return new b0({
    check: "min_length",
    ...Y(e),
    minimum: A
  });
}
// @__NO_SIDE_EFFECTS__
function hf(A, e) {
  return new N0({
    check: "length_equals",
    ...Y(e),
    length: A
  });
}
// @__NO_SIDE_EFFECTS__
function _b(A, e) {
  return new k0({
    check: "string_format",
    format: "regex",
    ...Y(e),
    pattern: A
  });
}
// @__NO_SIDE_EFFECTS__
function vb(A) {
  return new _0({
    check: "string_format",
    format: "lowercase",
    ...Y(A)
  });
}
// @__NO_SIDE_EFFECTS__
function Ob(A) {
  return new v0({
    check: "string_format",
    format: "uppercase",
    ...Y(A)
  });
}
// @__NO_SIDE_EFFECTS__
function Lb(A, e) {
  return new O0({
    check: "string_format",
    format: "includes",
    ...Y(e),
    includes: A
  });
}
// @__NO_SIDE_EFFECTS__
function Sb(A, e) {
  return new L0({
    check: "string_format",
    format: "starts_with",
    ...Y(e),
    prefix: A
  });
}
// @__NO_SIDE_EFFECTS__
function Ub(A, e) {
  return new S0({
    check: "string_format",
    format: "ends_with",
    ...Y(e),
    suffix: A
  });
}
// @__NO_SIDE_EFFECTS__
function ln(A) {
  return new U0({
    check: "overwrite",
    tx: A
  });
}
// @__NO_SIDE_EFFECTS__
function Rb(A) {
  return /* @__PURE__ */ ln((e) => e.normalize(A));
}
// @__NO_SIDE_EFFECTS__
function Tb() {
  return /* @__PURE__ */ ln((A) => A.trim());
}
// @__NO_SIDE_EFFECTS__
function Pb() {
  return /* @__PURE__ */ ln((A) => A.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function Gb() {
  return /* @__PURE__ */ ln((A) => A.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function Fb() {
  return /* @__PURE__ */ ln((A) => ay(A));
}
// @__NO_SIDE_EFFECTS__
function Yb(A, e, t) {
  return new A({
    type: "array",
    element: e,
    // get element() {
    //   return element;
    // },
    ...Y(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Hb(A, e, t) {
  return new A({
    type: "custom",
    check: "custom",
    fn: e,
    ...Y(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Kb(A, e) {
  const t = /* @__PURE__ */ qb((n) => (n.addIssue = (r) => {
    if (typeof r == "string")
      n.issues.push(qn(r, n.value, t._zod.def));
    else {
      const i = r;
      i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = n.value), i.inst ?? (i.inst = t), i.continue ?? (i.continue = !t._zod.def.abort), n.issues.push(qn(i));
    }
  }, A(n.value, n)), e);
  return t;
}
// @__NO_SIDE_EFFECTS__
function qb(A, e) {
  const t = new VA({
    check: "custom",
    ...Y(e)
  });
  return t._zod.check = A, t;
}
function Gn(A, ...e) {
  for (const t of e)
    for (const n of Reflect.ownKeys(t))
      Object.prototype.propertyIsEnumerable.call(t, n) && mt(A, n, t[n]);
  return A;
}
function Cf(A) {
  let e = (A == null ? void 0 : A.target) ?? "draft-2020-12";
  return e === "draft-4" && (e = "draft-04"), e === "draft-7" && (e = "draft-07"), {
    processors: A.processors ?? {},
    metadataRegistry: (A == null ? void 0 : A.metadata) ?? bn,
    target: e,
    unrepresentable: (A == null ? void 0 : A.unrepresentable) ?? "throw",
    override: (A == null ? void 0 : A.override) ?? (() => {
    }),
    io: (A == null ? void 0 : A.io) ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: (A == null ? void 0 : A.cycles) ?? "ref",
    reused: (A == null ? void 0 : A.reused) ?? "inline",
    intersections: [],
    deferred: [],
    external: (A == null ? void 0 : A.external) ?? void 0
  };
}
function ze(A, e, t, n, r) {
  const i = typeof e.unrepresentable == "function" ? e.unrepresentable({ zodSchema: A, path: n.path, message: r }) : e.unrepresentable;
  if (i === "any")
    return !1;
  if (i === void 0 || i === "throw")
    throw new Error(r);
  return Object.assign(t, i), !0;
}
function PA(A, e, t = { path: [], schemaPath: [] }) {
  var u, l;
  var n;
  const r = A._zod.def, i = e.seen.get(A);
  if (i)
    return i.count++, t.schemaPath.includes(A) && (i.cycle = t.path), i.schema;
  const a = { schema: {}, count: 1, cycle: void 0, path: t.path };
  e.seen.set(A, a), e.sharedDefsExtractedFor = void 0, e.sharedEmitDoneFor = void 0;
  const o = (l = (u = A._zod).toJSONSchema) == null ? void 0 : l.call(u);
  if (o)
    a.schema = o;
  else {
    const d = {
      ...t,
      schemaPath: [...t.schemaPath, A],
      path: t.path
    };
    if (A._zod.processJSONSchema)
      A._zod.processJSONSchema(e, a.schema, d);
    else {
      const B = a.schema, C = e.processors[r.type];
      if (!C)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);
      C(A, e, B, d);
    }
    const w = A._zod.parent;
    w && (a.ref || (a.ref = w), PA(w, e, d), e.seen.get(w).isParent = !0);
  }
  const s = e.metadataRegistry.get(A);
  return s && Gn(a.schema, s), e.io === "input" && KA(A) && (delete a.schema.examples, delete a.schema.default), e.io === "input" && "_prefault" in a.schema && ((n = a.schema).default ?? (n.default = a.schema._prefault)), delete a.schema._prefault, e.seen.get(A).schema;
}
function Zc(A) {
  return A.replace(/~/g, "~0").replace(/\//g, "~1");
}
function pf(A, e) {
  var a, o, s, c;
  const t = A.seen.get(e);
  if (!t)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (A.external && A.sharedDefsExtractedFor === A.external)
    return;
  const n = /* @__PURE__ */ new Map();
  for (const u of A.seen.entries()) {
    const l = (a = A.metadataRegistry.get(u[0])) == null ? void 0 : a.id;
    if (l) {
      const d = n.get(l);
      if (d && d !== u[0])
        throw new Error(`Duplicate schema id "${l}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      n.set(l, u[0]);
    }
  }
  const r = (u) => {
    var C;
    const l = A.target === "draft-2020-12" ? "$defs" : "definitions";
    if (A.external) {
      const _ = (C = A.external.registry.get(u[0])) == null ? void 0 : C.id, O = A.external.uri ?? ((R) => R);
      if (_)
        return { ref: O(_) };
      const Q = u[1].defId ?? u[1].schema.id ?? `schema${A.counter++}`;
      return u[1].defId = Q, { defId: Q, ref: `${O("__shared")}#/${l}/${Zc(Q)}` };
    }
    const d = "#", w = `${d}/${l}/`;
    if (u[1] === t && !u[1].schema.id)
      return { ref: d };
    const B = u[1].schema.id ?? `__schema${A.counter++}`;
    return { defId: B, ref: w + Zc(B) };
  }, i = (u) => {
    if (u[1].schema.$ref)
      return;
    const l = u[1], { ref: d, defId: w } = r(u);
    l.def = { ...l.schema }, w && (l.defId = w);
    const B = l.schema;
    for (const C in B)
      delete B[C];
    B.$ref = d;
  };
  if (A.cycles === "throw")
    for (const u of A.seen.entries()) {
      const l = u[1];
      if (l.cycle)
        throw new Error(`Cycle detected: #/${(o = l.cycle) == null ? void 0 : o.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const u of A.seen.entries()) {
    const l = u[1];
    if (e === u[0]) {
      i(u);
      continue;
    }
    if (A.external) {
      const w = (s = A.external.registry.get(u[0])) == null ? void 0 : s.id;
      if (e !== u[0] && w) {
        i(u);
        continue;
      }
    }
    if ((c = A.metadataRegistry.get(u[0])) == null ? void 0 : c.id) {
      i(u);
      continue;
    }
    if (l.cycle) {
      i(u);
      continue;
    }
    l.count > 1 && A.reused === "ref" && i(u);
  }
  A.external && (A.sharedDefsExtractedFor = A.external);
}
function mf(A) {
  const e = A.anyOf;
  if (!Array.isArray(e) || e.length === 0 || A.type !== void 0)
    return;
  const t = [];
  for (const n of e) {
    if (!n || typeof n != "object")
      return;
    mf(n);
    const r = Object.keys(n);
    if (r.length !== 1 || r[0] !== "type")
      return;
    const i = n.type;
    for (const a of Array.isArray(i) ? i : [i]) {
      if (typeof a != "string")
        return;
      t.includes(a) || t.push(a);
    }
  }
  delete A.anyOf, A.type = t.length === 1 ? t[0] : t;
}
const If = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), Xc = ["oneOf", "anyOf"];
function Wc(A) {
  const e = A.additionalProperties;
  return e === void 0 || e === !1 || typeof e != "object" || e === null ? null : Object.keys(e).length ? e : null;
}
function no(A) {
  var i;
  const e = [];
  for (const a of A) {
    if (typeof a != "object" || a.type !== "object")
      return null;
    for (const o in a)
      if (!If.has(o))
        return null;
    e.push(a);
  }
  const t = {}, n = /* @__PURE__ */ new Set();
  for (const a of e) {
    for (const o in a.properties) {
      if (Object.prototype.hasOwnProperty.call(t, o))
        continue;
      const s = [];
      for (const u of e) {
        const l = ((i = u.properties) == null ? void 0 : i[o]) ?? Wc(u);
        l != null && (s.some((d) => JSON.stringify(d) === JSON.stringify(l)) || s.push(l));
      }
      const c = s.length === 1 ? s[0] : no(s) ?? { allOf: s };
      mt(t, o, c);
    }
    for (const o of a.required ?? [])
      n.add(o);
  }
  const r = { type: "object", properties: t };
  if (n.size && (r.required = [...n]), e.every((a) => a.additionalProperties === !1))
    r.additionalProperties = !1;
  else {
    const a = [];
    for (const o of e) {
      const s = Wc(o);
      s && !a.some((c) => JSON.stringify(c) === JSON.stringify(s)) && a.push(s);
    }
    a.length === 1 ? r.additionalProperties = a[0] : a.length > 1 && (r.additionalProperties = { allOf: a });
  }
  return r;
}
function Jb(A) {
  const e = A.allOf;
  if (!Array.isArray(e) || e.length < 2)
    return;
  for (const r of If)
    if (r in A)
      return;
  const t = e.filter((r) => Xc.some((i) => Array.isArray(r[i])));
  let n = null;
  if (!t.length)
    n = no(e);
  else {
    const r = t[0], i = Xc.find((s) => Array.isArray(r[s]));
    if (Object.keys(r).length !== 1)
      return;
    const a = e.filter((s) => s !== r), o = r[i].map((s) => no([...a, s]));
    if (o.some((s) => !s))
      return;
    n = { [i]: o };
  }
  n && (delete A.allOf, Gn(A, n));
}
function Bf(A, e) {
  var o, s, c, u;
  const t = A.seen.get(e);
  if (!t)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const n = (l) => {
    const d = A.seen.get(l);
    if (d.ref === null)
      return;
    const w = d.def ?? d.schema, B = { ...w }, C = d.ref;
    if (d.ref = null, C) {
      n(C);
      const O = A.seen.get(C), Q = O.schema;
      if (Q.$ref && (A.target === "draft-07" || A.target === "draft-04" || A.target === "openapi-3.0") ? (w.allOf = w.allOf ?? [], w.allOf.push(Q)) : Gn(w, Q), Gn(w, B), l._zod.parent === C)
        for (const $ in w)
          $ === "$ref" || $ === "allOf" || $ in B || delete w[$];
      if (Q.$ref && O.def)
        for (const $ in w)
          $ === "$ref" || $ === "allOf" || $ in O.def && JSON.stringify(w[$]) === JSON.stringify(O.def[$]) && delete w[$];
    }
    const _ = l._zod.parent;
    if (_ && _ !== C) {
      n(_);
      const O = A.seen.get(_);
      if (O != null && O.schema.$ref && (w.$ref = O.schema.$ref, O.def))
        for (const Q in w)
          Q === "$ref" || Q === "allOf" || Q in O.def && JSON.stringify(w[Q]) === JSON.stringify(O.def[Q]) && delete w[Q];
    }
    A.override({
      zodSchema: l,
      jsonSchema: w,
      path: d.path ?? []
    });
  };
  if (!A.external || A.sharedEmitDoneFor !== A.external) {
    for (const l of [...A.seen.entries()].reverse())
      n(l[0]);
    if (A.target !== "openapi-3.0")
      for (const l of A.seen.entries())
        mf(l[1].def ?? l[1].schema);
    for (const l of A.deferred)
      l();
    if (A.intersections.length) {
      const l = /* @__PURE__ */ new Map();
      for (const d of A.seen.values())
        for (const w of [d.schema, d.def]) {
          const B = w == null ? void 0 : w.allOf;
          if (!Array.isArray(B))
            continue;
          const C = l.get(B);
          C ? C.push(w) : l.set(B, [w]);
        }
      for (const d of A.intersections)
        for (const w of l.get(d) ?? [])
          Jb(w);
    }
  }
  const r = {};
  if (A.target === "draft-2020-12" ? r.$schema = "https://json-schema.org/draft/2020-12/schema" : A.target === "draft-07" ? r.$schema = "http://json-schema.org/draft-07/schema#" : A.target === "draft-04" ? r.$schema = "http://json-schema.org/draft-04/schema#" : A.target, (o = A.external) != null && o.uri) {
    const l = (s = A.external.registry.get(e)) == null ? void 0 : s.id;
    if (!l)
      throw new Error("Schema is missing an `id` property");
    r.$id = A.external.uri(l);
  }
  Gn(r, t.defId ? t.schema : t.def ?? t.schema);
  const i = (c = A.metadataRegistry.get(e)) == null ? void 0 : c.id;
  i !== void 0 && r.id === i && delete r.id;
  const a = ((u = A.external) == null ? void 0 : u.defs) ?? {};
  if (!A.external || A.sharedEmitDoneFor !== A.external)
    for (const l of A.seen.entries()) {
      const d = l[1];
      d.def && d.defId && (d.def.id === d.defId && delete d.def.id, mt(a, d.defId, d.def));
    }
  A.external && (A.sharedEmitDoneFor = A.external), A.external || Object.keys(a).length > 0 && (A.target === "draft-2020-12" ? r.$defs = a : r.definitions = a);
  try {
    const l = JSON.parse(JSON.stringify(r));
    return Object.defineProperty(l, "~standard", {
      value: {
        ...e["~standard"],
        jsonSchema: {
          input: ri(e, "input", A.processors),
          output: ri(e, "output", A.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), l;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function KA(A, e) {
  const t = e ?? { seen: /* @__PURE__ */ new Set() };
  if (t.seen.has(A))
    return !1;
  t.seen.add(A);
  const n = A._zod.def;
  if (n.type === "transform")
    return !0;
  if (n.type === "array")
    return KA(n.element, t);
  if (n.type === "set")
    return KA(n.valueType, t);
  if (n.type === "lazy")
    return KA(n.getter(), t);
  if (n.type === "promise" || n.type === "optional" || n.type === "nonoptional" || n.type === "nullable" || n.type === "readonly" || n.type === "default" || n.type === "prefault" || n.type === "catch")
    return KA(n.innerType, t);
  if (n.type === "intersection")
    return KA(n.left, t) || KA(n.right, t);
  if (n.type === "record" || n.type === "map")
    return KA(n.keyType, t) || KA(n.valueType, t);
  if (n.type === "pipe")
    return A._zod.traits.has("$ZodCodec") ? !0 : KA(n.in, t) || KA(n.out, t);
  if (n.type === "object") {
    for (const r in n.shape)
      if (KA(n.shape[r], t))
        return !0;
    return !1;
  }
  if (n.type === "union") {
    for (const r of n.options)
      if (KA(r, t))
        return !0;
    return !1;
  }
  if (n.type === "tuple") {
    for (const r of n.items)
      if (KA(r, t))
        return !0;
    return !!(n.rest && KA(n.rest, t));
  }
  return !1;
}
const $b = (A, e = {}) => (t) => {
  const n = Cf({ ...t, processors: e });
  return PA(A, n), pf(n, A), Bf(n, A);
}, ri = (A, e, t = {}) => (n) => {
  const { libraryOptions: r, target: i } = n ?? {}, a = Cf({ ...r ?? {}, target: i, io: e, processors: t });
  return PA(A, a), pf(a, A), Bf(a, A);
}, nn = (A, e, t) => {
  (A[e] === void 0 || t > A[e]) && (A[e] = t);
}, rn = (A, e, t) => {
  (A[e] === void 0 || t < A[e]) && (A[e] = t);
}, Au = (A, e) => {
  nn(A, "minimum", e), rn(A, "maximum", e);
}, Df = (A, e) => {
  A.multipleOf ?? (A.multipleOf = []), A.multipleOf.includes(e) || A.multipleOf.push(e);
}, Qf = (A, e) => {
  A.patterns ?? (A.patterns = /* @__PURE__ */ new Set()), A.patterns.add(e);
}, Ef = (A, e) => {
  A.mime = A.mime ? A.mime.filter((t) => e.includes(t)) : [...e];
}, yf = (A, e) => {
  A.format = e, e.includes("int") && (A.isInt = !0);
}, eu = (A, e) => nn(A, "minimum", e.minimum), tu = (A, e) => rn(A, "maximum", e.maximum), nu = (A) => (e, t) => {
  yf(e, t.format);
  const [n, r] = A[t.format];
  nn(e, "minimum", n), rn(e, "maximum", r);
}, Xi = {
  greater_than: (A, e) => nn(A, e.inclusive ? "minimum" : "exclusiveMinimum", e.value),
  less_than: (A, e) => rn(A, e.inclusive ? "maximum" : "exclusiveMaximum", e.value),
  multiple_of: (A, e) => Df(A, e.value),
  number_format: nu(Jd),
  bigint_format: nu(uy),
  min_length: eu,
  max_length: tu,
  length_equals: (A, e) => Au(A, e.length),
  min_size: eu,
  max_size: tu,
  size_equals: (A, e) => Au(A, e.size),
  string_format: (A, e) => {
    yf(A, e.format), e.pattern && Qf(A, e.pattern), (e.format === "base64" || e.format === "base64url") && (A.contentEncoding = e.format), (e.local || e.precision === -1) && (A.laxFormat = !0);
  },
  mime_type: (A, e) => Ef(A, e.mime)
};
function he(A) {
  var i;
  const e = {}, t = A._zod.def, n = A._zod.traits.has("$ZodCheck") ? [A, ...t.checks ?? []] : t.checks ?? [];
  for (const a of n)
    (i = Xi[a._zod.def.check]) == null || i.call(Xi, e, a._zod.def);
  const r = A._zod.bag;
  r.minimum !== void 0 && nn(e, "minimum", r.minimum), r.exclusiveMinimum !== void 0 && nn(e, "exclusiveMinimum", r.exclusiveMinimum), r.maximum !== void 0 && rn(e, "maximum", r.maximum), r.exclusiveMaximum !== void 0 && rn(e, "exclusiveMaximum", r.exclusiveMaximum), r.multipleOf !== void 0 && Df(e, r.multipleOf), r.format !== void 0 && (e.format ?? (e.format = r.format), r.format.includes("int") && (e.isInt = !0)), r.mime && Ef(e, r.mime);
  for (const a of r.patterns ?? [])
    Qf(e, a);
  return e;
}
const xb = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, jb = /* @__PURE__ */ new Map([
  [sf, l0],
  [jo, g0]
]), zb = (A) => jb.get(A) ?? A, Vb = (A, e, t, n) => {
  const r = t;
  r.type = "string";
  const { minimum: i, maximum: a, format: o, patterns: s, contentEncoding: c, laxFormat: u } = he(A);
  if (typeof i == "number" && (r.minLength = i), typeof a == "number" && (r.maxLength = a), o && (r.format = xb[o] ?? o, r.format === "" && delete r.format, (o === "time" || u) && delete r.format), c && (r.contentEncoding = c), s && s.size > 0) {
    const l = [...s].map(zb);
    l.length === 1 ? r.pattern = l[0].source : l.length > 1 && (r.allOf = [
      ...l.map((d) => ({
        ...e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: d.source
      }))
    ]);
  }
}, Zb = (A, e, t, n) => {
  const r = t, { minimum: i, maximum: a, multipleOf: o, exclusiveMaximum: s, exclusiveMinimum: c, isInt: u } = he(A);
  r.type = u ? "integer" : "number";
  const l = typeof c == "number" && c >= (i ?? Number.NEGATIVE_INFINITY), d = typeof s == "number" && s <= (a ?? Number.POSITIVE_INFINITY), w = e.target === "draft-04" || e.target === "openapi-3.0";
  if (l ? w ? (r.minimum = c, r.exclusiveMinimum = !0) : r.exclusiveMinimum = c : typeof i == "number" && (r.minimum = i), d ? w ? (r.maximum = s, r.exclusiveMaximum = !0) : r.exclusiveMaximum = s : typeof a == "number" && (r.maximum = a), o) {
    const B = /* @__PURE__ */ new Set();
    for (const O of o)
      Number.isFinite(O) && O !== 0 ? B.add(Math.abs(O)) : ze(A, e, r, n, `A multipleOf divisor of ${O} cannot be represented in JSON Schema`);
    const [C, ..._] = B;
    C !== void 0 && (r.multipleOf = C), _.length && (r.allOf = [...r.allOf ?? [], ..._.map((O) => ({ multipleOf: O }))]);
  }
}, Xb = (A, e, t, n) => {
  t.type = "boolean";
}, Wb = (A, e, t, n) => {
  t.not = {};
}, AN = (A, e, t, n) => {
}, eN = (A, e, t, n) => {
  const r = A._zod.def, i = Za(r.entries);
  if (i.length === 0) {
    t.not = {};
    return;
  }
  i.every((a) => typeof a == "number") && (t.type = "number"), i.every((a) => typeof a == "string") && (t.type = "string"), t.enum = i;
}, tN = (A, e, t, n) => {
  const r = A._zod.def;
  if (r.values.length === 0) {
    t.not = {};
    return;
  }
  const i = [];
  for (const a of r.values)
    if (a === void 0) {
      if (ze(A, e, t, n, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof a == "bigint") {
      if (ze(A, e, t, n, "BigInt literals cannot be represented in JSON Schema"))
        return;
      i.push(Number(a));
    } else
      i.push(a);
  if (i.length !== 0) if (i.length === 1) {
    const a = i[0];
    t.type = a === null ? "null" : typeof a, e.target === "draft-04" || e.target === "openapi-3.0" ? t.enum = [a] : t.const = a;
  } else
    i.every((a) => typeof a == "number") && (t.type = "number"), i.every((a) => typeof a == "string") && (t.type = "string"), i.every((a) => typeof a == "boolean") && (t.type = "boolean"), i.every((a) => a === null) && (t.type = "null"), t.enum = i;
}, nN = (A, e, t, n) => {
  ze(A, e, t, n, "Custom types cannot be represented in JSON Schema");
}, rN = (A, e, t, n) => {
  ze(A, e, t, n, "Transforms cannot be represented in JSON Schema");
}, iN = (A, e, t, n) => {
  const r = t, i = A._zod.def, { minimum: a, maximum: o } = he(A);
  typeof a == "number" && (r.minItems = a), typeof o == "number" && (r.maxItems = o), r.type = "array", r.items = PA(i.element, e, {
    ...n,
    path: [...n.path, "items"]
  });
};
function ro(A) {
  const e = A._zod.def;
  return e.type === "pipe" && e.in._zod.traits.has("$ZodTransform") ? ro(e.out) : e.type === "catch" ? ro(e.innerType) : A._zod.optin;
}
const aN = (A, e, t, n) => {
  var c;
  const r = t, i = A._zod.def, a = i.shape;
  if (Object.getOwnPropertySymbols(a).length && ze(A, e, r, n, "Symbol keys cannot be represented in JSON Schema"))
    return;
  r.type = "object", r.properties = {};
  for (const u in a)
    mt(r.properties, u, PA(a[u], e, {
      ...n,
      path: [...n.path, "properties", u]
    }));
  const s = [];
  for (const u of Object.keys(a)) {
    const l = i.shape[u];
    (e.io === "input" ? ro(l) === void 0 : l._zod.optout === void 0) && s.push(u);
  }
  s.length > 0 && (r.required = s), ((c = i.catchall) == null ? void 0 : c._zod.def.type) === "never" ? r.additionalProperties = !1 : i.catchall ? i.catchall && (r.additionalProperties = PA(i.catchall, e, {
    ...n,
    path: [...n.path, "additionalProperties"]
  })) : e.io === "output" && (r.additionalProperties = !1);
}, oN = (A, e, t, n) => {
  const r = A._zod.def, i = r.inclusive === !1, a = r.options.map((o, s) => PA(o, e, {
    ...n,
    path: [...n.path, i ? "oneOf" : "anyOf", s]
  }));
  i ? t.oneOf = a : t.anyOf = a;
}, sN = (A, e, t, n) => {
  const r = A._zod.def, i = PA(r.left, e, {
    ...n,
    path: [...n.path, "allOf", 0]
  }), a = PA(r.right, e, {
    ...n,
    path: [...n.path, "allOf", 1]
  }), o = (c) => "allOf" in c && Object.keys(c).length === 1, s = [
    ...o(i) ? i.allOf : [i],
    ...o(a) ? a.allOf : [a]
  ];
  t.allOf = s, e.intersections.push(s);
}, cN = (A, e, t, n) => {
  const r = A._zod.def, i = PA(r.innerType, e, n), a = e.seen.get(A);
  e.target === "openapi-3.0" ? (a.ref = r.innerType, t.nullable = !0) : t.anyOf = [i, { type: "null" }];
}, uN = (A, e, t, n) => {
  const r = A._zod.def;
  PA(r.innerType, e, n);
  const i = e.seen.get(A);
  i.ref = r.innerType;
}, Vo = Symbol();
function Mf(A, e, t, n, r) {
  let i = !1;
  const a = JSON.stringify(A, (o, s) => typeof s != "bigint" ? s : (i = !0, null));
  return i ? (ze(e, t, n, r, "BigInt defaults cannot be represented in JSON Schema"), Vo) : JSON.parse(a);
}
const lN = (A, e, t, n) => {
  const r = A._zod.def;
  PA(r.innerType, e, n);
  const i = e.seen.get(A);
  i.ref = r.innerType;
  const a = Mf(r.defaultValue, A, e, t, n);
  a !== Vo && (t.default = a);
}, gN = (A, e, t, n) => {
  const r = A._zod.def;
  PA(r.innerType, e, n);
  const i = e.seen.get(A);
  if (i.ref = r.innerType, e.io !== "input")
    return;
  const a = Mf(r.defaultValue, A, e, t, n);
  a !== Vo && (t._prefault = a);
}, dN = (A, e, t, n) => {
  const r = A._zod.def;
  PA(r.innerType, e, n);
  const i = e.seen.get(A);
  i.ref = r.innerType;
  let a;
  try {
    a = r.catchValue(void 0);
  } catch {
    ze(A, e, t, n, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  t.default = a;
}, fN = (A, e, t, n) => {
  const r = A._zod.def, i = r.in._zod.traits.has("$ZodTransform"), a = e.io === "input" ? i ? r.out : r.in : r.out;
  PA(a, e, n);
  const o = e.seen.get(A);
  o.ref = a;
}, wN = (A, e, t, n) => {
  const r = A._zod.def;
  PA(r.innerType, e, n);
  const i = e.seen.get(A);
  i.ref = r.innerType, t.readOnly = !0;
}, bf = (A, e, t, n) => {
  const r = A._zod.def;
  PA(r.innerType, e, n);
  const i = e.seen.get(A);
  i.ref = r.innerType;
}, ru = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function br(A, e, t) {
  Object.defineProperty(A, e, {
    configurable: !0,
    enumerable: !1,
    get() {
      const n = t(this);
      return Object.defineProperty(this, e, { value: n, configurable: !0, writable: !0 }), n;
    },
    set(n) {
      Object.defineProperty(this, e, { value: n, configurable: !0, writable: !0 });
    }
  });
}
const hN = (A, e) => {
  Oy.init(A, e), A.name = "ZodError";
  const t = Object.getPrototypeOf(A);
  ru.has(t) || (ru.add(t), br(t, "format", (n) => (r) => Uy(n, r)), br(t, "flatten", (n) => (r) => Sy(n, r)), br(t, "addIssue", (n) => (r) => {
    n.issues.push(r), n.message = JSON.stringify(n.issues, Xa, 2);
  }), br(t, "addIssues", (n) => (r) => {
    n.issues.push(...r), n.message = JSON.stringify(n.issues, Xa, 2);
  }), Object.defineProperty(t, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
}, ie = /* @__PURE__ */ L("ZodError", hN, void 0, {
  Parent: Error
}), CN = /* @__PURE__ */ Ho(ie), pN = /* @__PURE__ */ Ko(ie), mN = /* @__PURE__ */ qo(ie), IN = /* @__PURE__ */ Jo(ie), BN = /* @__PURE__ */ Yy(ie), DN = /* @__PURE__ */ Hy(ie), QN = /* @__PURE__ */ Ky(ie), EN = /* @__PURE__ */ qy(ie), yN = /* @__PURE__ */ Jy(ie), MN = /* @__PURE__ */ $y(ie), bN = /* @__PURE__ */ xy(ie), NN = /* @__PURE__ */ jy(ie);
function kN() {
  Be.localeError || Xe(jM());
}
function Zo() {
  Be.memoizer || Xe({ memoizer: JM() });
}
const bA = /* @__PURE__ */ L("ZodType", (A, e) => (kN(), MA.init(A, e), A.def = e, A.type = e.type, A), {
  check(...A) {
    const e = this.def;
    return this.clone(XA(e, {
      checks: [
        ...e.checks ?? [],
        ...A.map((t) => typeof t == "function" ? { _zod: { check: t, def: { check: "custom" }, onattach: [] } } : t)
      ]
    }), { parent: !0 });
  },
  with(...A) {
    return this.check(...A);
  },
  clone(A, e) {
    return Ze(this, A, e);
  },
  brand() {
    return this;
  },
  register(A, e) {
    return A.add(this, e), this;
  },
  refine(A, e) {
    return this.check(bk(A, e));
  },
  superRefine(A, e) {
    return this.check(Nk(A, e));
  },
  overwrite(A) {
    return this.check(/* @__PURE__ */ ln(A));
  },
  optional() {
    return ou(this);
  },
  exactOptional() {
    return fk(this);
  },
  nullable() {
    return su(this);
  },
  nullish() {
    return ou(su(this));
  },
  nonoptional(A) {
    return Ik(this, A);
  },
  array() {
    return Wo(this);
  },
  or(A) {
    return kf([this, A]);
  },
  and(A) {
    return ck(this, A);
  },
  transform(A) {
    return cu(this, dk(A));
  },
  default(A) {
    return Ck(this, A);
  },
  prefault(A) {
    return mk(this, A);
  },
  catch(A) {
    return Dk(this, A);
  },
  pipe(A) {
    return cu(this, A);
  },
  readonly() {
    return yk(this);
  },
  describe(A) {
    const e = this.clone();
    return bn.add(e, { description: A }), e;
  },
  meta(...A) {
    if (A.length === 0)
      return bn.get(this);
    const e = this.clone();
    return bn.add(e, A[0]), e;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(A, ...e) {
    return e.length === 0 ? A(this) : A(this, ...e);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return jd(this, "~standard", {
      ...tf(this),
      jsonSchema: {
        input: ri(this, "input"),
        output: ri(this, "output")
      }
    });
  },
  set "~standard"(A) {
    je(this, "~standard", A);
  },
  parse: function A(e, t) {
    return CN(this, e, t, { callee: A });
  },
  parseAsync: async function A(e, t) {
    return await pN(this, e, t, { callee: A });
  },
  safeParse(A, e) {
    return mN(this, A, e);
  },
  async safeParseAsync(A, e) {
    return IN(this, A, e);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this == null ? void 0 : this.safeParseAsync;
  },
  set spa(A) {
    je(this, "spa", A);
  },
  validate(A, e) {
    return Py(this, A, e);
  },
  validateAsync(A, e) {
    return Fy(this, A, e);
  },
  encode: function A(e, t) {
    return BN(this, e, t, { callee: A });
  },
  decode: function A(e, t) {
    return DN(this, e, t, { callee: A });
  },
  encodeAsync: async function A(e, t) {
    return await QN(this, e, t, { callee: A });
  },
  decodeAsync: async function A(e, t) {
    return await EN(this, e, t, { callee: A });
  },
  safeEncode(A, e) {
    return yN(this, A, e);
  },
  safeDecode(A, e) {
    return MN(this, A, e);
  },
  async safeEncodeAsync(A, e) {
    return bN(this, A, e);
  },
  async safeDecodeAsync(A, e) {
    return NN(this, A, e);
  },
  toJSONSchema(A) {
    return $b(this, {})(A);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    var A;
    return (A = bn.get(this)) == null ? void 0 : A.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), Nf = /* @__PURE__ */ L(
  "_ZodString",
  (A, e) => {
    xo.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => Vb(A, t, n);
  },
  /* @__PURE__ */ zd({
    format: (A) => he(A).format ?? null,
    minLength: (A) => he(A).minimum ?? null,
    maxLength: (A) => he(A).maximum ?? null
  }, {
    regex(...A) {
      return this.check(/* @__PURE__ */ _b(...A));
    },
    includes(...A) {
      return this.check(/* @__PURE__ */ Lb(...A));
    },
    startsWith(...A) {
      return this.check(/* @__PURE__ */ Sb(...A));
    },
    endsWith(...A) {
      return this.check(/* @__PURE__ */ Ub(...A));
    },
    min(...A) {
      return this.check(/* @__PURE__ */ ni(...A));
    },
    max(...A) {
      return this.check(/* @__PURE__ */ wf(...A));
    },
    length(...A) {
      return this.check(/* @__PURE__ */ hf(...A));
    },
    nonempty(...A) {
      return this.check(/* @__PURE__ */ ni(1, ...A));
    },
    lowercase(A) {
      return this.check(/* @__PURE__ */ vb(A));
    },
    uppercase(A) {
      return this.check(/* @__PURE__ */ Ob(A));
    },
    trim() {
      return this.check(/* @__PURE__ */ Tb());
    },
    normalize(...A) {
      return this.check(/* @__PURE__ */ Rb(...A));
    },
    toLowerCase() {
      return this.check(/* @__PURE__ */ Pb());
    },
    toUpperCase() {
      return this.check(/* @__PURE__ */ Gb());
    },
    slugify() {
      return this.check(/* @__PURE__ */ Fb());
    }
  })
), _N = /* @__PURE__ */ L("ZodString", (A, e) => {
  xo.init(A, e), Nf.init(A, e);
}, {
  email(A) {
    return this.check(/* @__PURE__ */ XM(UN, A));
  },
  url(A) {
    return this.check(/* @__PURE__ */ rb(TN, A));
  },
  jwt(A) {
    return this.check(/* @__PURE__ */ mb(XN, A));
  },
  emoji(A) {
    return this.check(/* @__PURE__ */ ib(PN, A));
  },
  guid(A) {
    return this.check(/* @__PURE__ */ WM(RN, A));
  },
  uuid(A) {
    return this.check(/* @__PURE__ */ Ab(Nr, A));
  },
  uuidv4(A) {
    return this.check(/* @__PURE__ */ eb(Nr, A));
  },
  uuidv6(A) {
    return this.check(/* @__PURE__ */ tb(Nr, A));
  },
  uuidv7(A) {
    return this.check(/* @__PURE__ */ nb(Nr, A));
  },
  nanoid(A) {
    return this.check(/* @__PURE__ */ ab(GN, A));
  },
  cuid(A) {
    return this.check(/* @__PURE__ */ ob(FN, A));
  },
  cuid2(A) {
    return this.check(/* @__PURE__ */ sb(YN, A));
  },
  ulid(A) {
    return this.check(/* @__PURE__ */ cb(HN, A));
  },
  base64(A) {
    return this.check(/* @__PURE__ */ hb(zN, A));
  },
  base64url(A) {
    return this.check(/* @__PURE__ */ Cb(VN, A));
  },
  xid(A) {
    return this.check(/* @__PURE__ */ ub(KN, A));
  },
  ksuid(A) {
    return this.check(/* @__PURE__ */ lb(qN, A));
  },
  ipv4(A) {
    return this.check(/* @__PURE__ */ gb(JN, A));
  },
  ipv6(A) {
    return this.check(/* @__PURE__ */ db($N, A));
  },
  cidrv4(A) {
    return this.check(/* @__PURE__ */ fb(xN, A));
  },
  cidrv6(A) {
    return this.check(/* @__PURE__ */ wb(jN, A));
  },
  e164(A) {
    return this.check(/* @__PURE__ */ pb(ZN, A));
  },
  datetime(A) {
    return this.check(/* @__PURE__ */ Ib(vN, A));
  },
  date(A) {
    return this.check(/* @__PURE__ */ Bb(ON, A));
  },
  time(A) {
    return this.check(/* @__PURE__ */ Db(LN, A));
  },
  duration(A) {
    return this.check(/* @__PURE__ */ Qb(SN, A));
  }
});
function G(A) {
  return /* @__PURE__ */ ZM(_N, A);
}
const BA = /* @__PURE__ */ L("ZodStringFormat", (A, e) => {
  CA.init(A, e), Nf.init(A, e);
}), vN = /* @__PURE__ */ L("ZodISODateTime", (A, e) => {
  eM.init(A, e), BA.init(A, e);
}), ON = /* @__PURE__ */ L("ZodISODate", (A, e) => {
  tM.init(A, e), BA.init(A, e);
}), LN = /* @__PURE__ */ L("ZodISOTime", (A, e) => {
  nM.init(A, e), BA.init(A, e);
}), SN = /* @__PURE__ */ L("ZodISODuration", (A, e) => {
  rM.init(A, e), BA.init(A, e);
}), UN = /* @__PURE__ */ L("ZodEmail", (A, e) => {
  Y0.init(A, e), BA.init(A, e);
}), RN = /* @__PURE__ */ L("ZodGUID", (A, e) => {
  G0.init(A, e), BA.init(A, e);
}), Nr = /* @__PURE__ */ L("ZodUUID", (A, e) => {
  F0.init(A, e), BA.init(A, e);
}), TN = /* @__PURE__ */ L("ZodURL", (A, e) => {
  x0.init(A, e), BA.init(A, e);
}), PN = /* @__PURE__ */ L("ZodEmoji", (A, e) => {
  j0.init(A, e), BA.init(A, e);
}), GN = /* @__PURE__ */ L("ZodNanoID", (A, e) => {
  z0.init(A, e), BA.init(A, e);
}), FN = /* @__PURE__ */ L("ZodCUID", (A, e) => {
  V0.init(A, e), BA.init(A, e);
}), YN = /* @__PURE__ */ L("ZodCUID2", (A, e) => {
  Z0.init(A, e), BA.init(A, e);
}), HN = /* @__PURE__ */ L("ZodULID", (A, e) => {
  X0.init(A, e), BA.init(A, e);
}), KN = /* @__PURE__ */ L("ZodXID", (A, e) => {
  W0.init(A, e), BA.init(A, e);
}), qN = /* @__PURE__ */ L("ZodKSUID", (A, e) => {
  AM.init(A, e), BA.init(A, e);
}), JN = /* @__PURE__ */ L("ZodIPv4", (A, e) => {
  iM.init(A, e), BA.init(A, e);
}), $N = /* @__PURE__ */ L("ZodIPv6", (A, e) => {
  oM.init(A, e), BA.init(A, e);
}), xN = /* @__PURE__ */ L("ZodCIDRv4", (A, e) => {
  sM.init(A, e), BA.init(A, e);
}), jN = /* @__PURE__ */ L("ZodCIDRv6", (A, e) => {
  uM.init(A, e), BA.init(A, e);
}), zN = /* @__PURE__ */ L("ZodBase64", (A, e) => {
  lM.init(A, e), BA.init(A, e);
}), VN = /* @__PURE__ */ L("ZodBase64URL", (A, e) => {
  dM.init(A, e), BA.init(A, e);
}), ZN = /* @__PURE__ */ L("ZodE164", (A, e) => {
  fM.init(A, e), BA.init(A, e);
}), XN = /* @__PURE__ */ L("ZodJWT", (A, e) => {
  hM.init(A, e), BA.init(A, e);
}), Xo = /* @__PURE__ */ L(
  "ZodNumber",
  (A, e) => {
    cf.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => Zb(A, t, n, r), A.isFinite = !0;
  },
  /* @__PURE__ */ zd({
    minValue: (A) => {
      const { minimum: e, exclusiveMinimum: t } = he(A);
      return Math.max(e ?? Number.NEGATIVE_INFINITY, t ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (A) => {
      const { maximum: e, exclusiveMaximum: t } = he(A);
      return Math.min(e ?? Number.POSITIVE_INFINITY, t ?? Number.POSITIVE_INFINITY);
    },
    isInt: (A) => {
      const { isInt: e, multipleOf: t } = he(A);
      return !!e || !!(t != null && t.some(Number.isSafeInteger));
    },
    format: (A) => he(A).format ?? null
  }, {
    gt(A, e) {
      return this.check(/* @__PURE__ */ zc(A, e));
    },
    gte(A, e) {
      return this.check(/* @__PURE__ */ Zi(A, e));
    },
    min(A, e) {
      return this.check(/* @__PURE__ */ Zi(A, e));
    },
    lt(A, e) {
      return this.check(/* @__PURE__ */ jc(A, e));
    },
    lte(A, e) {
      return this.check(/* @__PURE__ */ Vi(A, e));
    },
    max(A, e) {
      return this.check(/* @__PURE__ */ Vi(A, e));
    },
    int(A) {
      return this.check(iu(A));
    },
    safe(A) {
      return this.check(iu(A));
    },
    positive(A) {
      return this.check(/* @__PURE__ */ zc(0, A));
    },
    nonnegative(A) {
      return this.check(/* @__PURE__ */ Zi(0, A));
    },
    negative(A) {
      return this.check(/* @__PURE__ */ jc(0, A));
    },
    nonpositive(A) {
      return this.check(/* @__PURE__ */ Vi(0, A));
    },
    multipleOf(A, e) {
      return this.check(/* @__PURE__ */ Vc(A, e));
    },
    step(A, e) {
      return this.check(/* @__PURE__ */ Vc(A, e));
    },
    finite() {
      return this;
    }
  })
);
function Cn(A) {
  return /* @__PURE__ */ Eb(Xo, A);
}
const WN = /* @__PURE__ */ L("ZodNumberFormat", (A, e) => {
  CM.init(A, e), Xo.init(A, e);
});
function iu(A) {
  return /* @__PURE__ */ Mb(WN, A);
}
const Ak = /* @__PURE__ */ L("ZodBoolean", (A, e) => {
  pM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => Xb(A, t, n);
});
function ek(A) {
  return /* @__PURE__ */ bb(Ak, A);
}
const tk = /* @__PURE__ */ L("ZodUnknown", (A, e) => {
  mM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => AN();
});
function au() {
  return /* @__PURE__ */ Nb(tk);
}
const nk = /* @__PURE__ */ L("ZodNever", (A, e) => {
  IM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => Wb(A, t, n);
});
function rk(A) {
  return /* @__PURE__ */ kb(nk, A);
}
const ik = /* @__PURE__ */ L("ZodArray", (A, e) => {
  Zo(), QM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => iN(A, t, n, r), A.element = e.element;
}, {
  min(A, e) {
    return this.check(/* @__PURE__ */ ni(A, e));
  },
  nonempty(A) {
    return this.check(/* @__PURE__ */ ni(1, A));
  },
  max(A, e) {
    return this.check(/* @__PURE__ */ wf(A, e));
  },
  length(A, e) {
    return this.check(/* @__PURE__ */ hf(A, e));
  },
  unwrap() {
    return this.element;
  }
});
function Wo(A, e) {
  return /* @__PURE__ */ Yb(ik, A, e);
}
const ak = /* @__PURE__ */ L("ZodObject", (A, e) => {
  Zo(), MM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => aN(A, t, n, r), Ey(A, "shape", (t) => t._zod.def.shape, !1);
}, {
  keyof() {
    return De(Object.keys(this._zod.def.shape));
  },
  catchall(A) {
    return this.clone(XA(this._zod.def, { catchall: A }));
  },
  passthrough() {
    return this.clone(XA(this._zod.def, { catchall: au() }));
  },
  loose() {
    return this.clone(XA(this._zod.def, { catchall: au() }));
  },
  strict() {
    return this.clone(XA(this._zod.def, { catchall: rk() }));
  },
  strip() {
    return this.clone(XA(this._zod.def, { catchall: void 0 }));
  },
  extend(A) {
    return dy(this, A);
  },
  safeExtend(A) {
    return fy(this, A);
  },
  merge(A) {
    return wy(this, A);
  },
  pick(A) {
    return ly(this, A);
  },
  omit(A) {
    return gy(this, A);
  },
  partial(...A) {
    return _c(_f, this, A[0]);
  },
  exactPartial(...A) {
    return _c(vf, this, A[0], "exactPartial");
  },
  required(...A) {
    return hy(Of, this, A[0]);
  }
});
function yA(A, e) {
  const t = {
    type: "object",
    shape: A ?? {},
    ...Y(e)
  };
  return new ak(t);
}
const ok = /* @__PURE__ */ L("ZodUnion", (A, e) => {
  bM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => oN(A, t, n, r), A.options = e.options;
});
function kf(A, e) {
  return new ok({
    type: "union",
    options: A,
    ...Y(e)
  });
}
const sk = /* @__PURE__ */ L("ZodIntersection", (A, e) => {
  NM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => sN(A, t, n, r);
});
function ck(A, e) {
  return new sk({
    type: "intersection",
    left: A,
    right: e
  });
}
const io = /* @__PURE__ */ L("ZodEnum", (A, e) => {
  kM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (n, r, i) => eN(A, n, r), A.enum = e.entries, A.options = [...A._zod.values];
  const t = new Set(Object.keys(e.entries));
  A.extract = (n, r) => {
    const i = {};
    for (const a of n)
      if (t.has(a))
        i[a] = e.entries[a];
      else
        throw new Error(`Key ${a} not found in enum`);
    return new io({
      ...e,
      checks: [],
      ...Y(r),
      entries: i
    });
  }, A.exclude = (n, r) => {
    const i = { ...e.entries };
    for (const a of n)
      if (t.has(a))
        delete i[a];
      else
        throw new Error(`Key ${a} not found in enum`);
    return new io({
      ...e,
      checks: [],
      ...Y(r),
      entries: i
    });
  };
});
function De(A, e) {
  const t = Array.isArray(A) ? Object.fromEntries(A.map((n) => [n, n])) : A;
  return new io({
    type: "enum",
    entries: t,
    ...Y(e)
  });
}
const uk = /* @__PURE__ */ L("ZodLiteral", (A, e) => {
  _M.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => tN(A, t, n, r), A.values = new Set(e.values), Object.defineProperty(A, "value", {
    get() {
      if (e.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return e.values[0];
    }
  });
});
function lk(A, e) {
  return new uk({
    type: "literal",
    values: Array.isArray(A) ? A : [A],
    ...Y(e)
  });
}
const gk = /* @__PURE__ */ L("ZodTransform", (A, e) => {
  Zo(), vM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => rN(A, t, n, r), A._zod.parse = (t, n) => {
    if (n.direction === "backward")
      throw new Vd(A.constructor.name);
    t.addIssue = (i) => {
      if (typeof i == "string")
        t.issues.push(qn(i, t.value, e));
      else {
        const a = i;
        a.fatal && (a.continue = !1), a.code ?? (a.code = "custom"), "input" in a || (a.input = t.value), a.inst ?? (a.inst = A), t.issues.push(qn(a));
      }
    };
    const r = e.transform(t.value, t);
    return r instanceof Promise ? r.then((i) => (t.value = i, t)) : (t.value = r, t);
  };
});
function dk(A) {
  return new gk({
    type: "transform",
    transform: A
  });
}
const _f = /* @__PURE__ */ L("ZodOptional", (A, e) => {
  gf.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => bf(A, t, n, r), A.unwrap = () => A._zod.def.innerType;
});
function ou(A) {
  return new _f({
    type: "optional",
    innerType: A
  });
}
const vf = /* @__PURE__ */ L("ZodExactOptional", (A, e) => {
  OM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => bf(A, t, n, r), A.unwrap = () => A._zod.def.innerType;
});
function fk(A) {
  return new vf({
    type: "optional",
    innerType: A
  });
}
const wk = /* @__PURE__ */ L("ZodNullable", (A, e) => {
  LM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => cN(A, t, n, r), A.unwrap = () => A._zod.def.innerType;
});
function su(A) {
  return new wk({
    type: "nullable",
    innerType: A
  });
}
const hk = /* @__PURE__ */ L("ZodDefault", (A, e) => {
  SM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => lN(A, t, n, r), A.unwrap = () => A._zod.def.innerType, A.removeDefault = A.unwrap;
});
function Ck(A, e) {
  return new hk({
    type: "default",
    innerType: A,
    get defaultValue() {
      return typeof e == "function" ? e() : Kd(e);
    }
  });
}
const pk = /* @__PURE__ */ L("ZodPrefault", (A, e) => {
  UM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => gN(A, t, n, r), A.unwrap = () => A._zod.def.innerType;
});
function mk(A, e) {
  return new pk({
    type: "prefault",
    innerType: A,
    get defaultValue() {
      return typeof e == "function" ? e() : Kd(e);
    }
  });
}
const Of = /* @__PURE__ */ L("ZodNonOptional", (A, e) => {
  RM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => uN(A, t, n, r), A.unwrap = () => A._zod.def.innerType;
});
function Ik(A, e) {
  return new Of({
    type: "nonoptional",
    innerType: A,
    ...Y(e)
  });
}
const Bk = /* @__PURE__ */ L("ZodCatch", (A, e) => {
  TM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => dN(A, t, n, r), A.unwrap = () => A._zod.def.innerType, A.removeCatch = A.unwrap;
});
function Dk(A, e) {
  return new Bk({
    type: "catch",
    innerType: A,
    catchValue: typeof e == "function" ? e : My(e)
  });
}
const Qk = /* @__PURE__ */ L("ZodPipe", (A, e) => {
  PM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => fN(A, t, n, r), A.in = e.in, A.out = e.out;
});
function cu(A, e) {
  return new Qk({
    type: "pipe",
    in: A,
    out: e
    // ...util.normalizeParams(params),
  });
}
const Ek = /* @__PURE__ */ L("ZodReadonly", (A, e) => {
  GM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => wN(A, t, n, r), A.unwrap = () => A._zod.def.innerType;
});
function yk(A) {
  return new Ek({
    type: "readonly",
    innerType: A
  });
}
const Mk = /* @__PURE__ */ L("ZodCustom", (A, e) => {
  FM.init(A, e), bA.init(A, e), A._zod.processJSONSchema = (t, n, r) => nN(A, t, n, r);
});
function bk(A, e = {}) {
  return /* @__PURE__ */ Hb(Mk, A, e);
}
function Nk(A, e) {
  return /* @__PURE__ */ Kb(A, e);
}
function uu(A) {
  return /* @__PURE__ */ yb(Xo, A);
}
function kk(A) {
  if (!/^\d{11}$/.test(A) || /^(\d)\1{10}$/.test(A))
    return !1;
  let e = 0;
  for (let r = 0; r < 9; r += 1)
    e += Number(A[r]) * (10 - r);
  if ((e % 11 < 2 ? 0 : 11 - e % 11) !== Number(A[9]))
    return !1;
  e = 0;
  for (let r = 0; r < 10; r += 1)
    e += Number(A[r]) * (11 - r);
  return (e % 11 < 2 ? 0 : 11 - e % 11) === Number(A[10]);
}
const _k = G().trim().refine(
  (A) => /^\d{11}$/.test(A) || /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(A),
  { message: "CPF_FORMAT_INVALID" }
).transform((A) => A.replace(/[.-]/g, "")).refine(kk, { message: "CPF_INVALID" }), vk = yA({
  accessCode: G().trim().min(1, "ACCESS_CODE_REQUIRED"),
  password: G().min(1, "PASSWORD_REQUIRED")
}).strict(), Ok = yA({
  name: G().trim().min(1, "INITIAL_LIBRARIAN_NAME_REQUIRED").max(120),
  email: G().trim().email("INITIAL_LIBRARIAN_EMAIL_INVALID").max(254),
  cpf: _k,
  accessCode: G().trim().min(1, "INITIAL_LIBRARIAN_ACCESS_CODE_REQUIRED").max(64),
  password: G().min(1, "INITIAL_LIBRARIAN_PASSWORD_REQUIRED").max(128)
}).strict(), Lk = yA({
  currentPassword: G().min(1, "CURRENT_PASSWORD_REQUIRED"),
  newPassword: G().min(12, "PASSWORD_TOO_SHORT")
}).strict(), Sk = 12;
async function ao(A) {
  return qu.hash(A, Sk);
}
async function Wi(A, e) {
  return qu.compare(A, e);
}
const Uk = 3, Rk = 15;
class Tk {
  async provisionInitialLibrarian(e) {
    if (await T.librarian.count() > 0) return !1;
    const t = e, r = [
      "name",
      "email",
      "cpf",
      "accessCode",
      "password"
    ].filter(
      (w) => typeof (t == null ? void 0 : t[w]) != "string" || !t[w].trim()
    );
    if (r.length > 0) {
      const w = {
        name: "INITIAL_LIBRARIAN_NAME",
        email: "INITIAL_LIBRARIAN_EMAIL",
        cpf: "INITIAL_LIBRARIAN_CPF",
        accessCode: "INITIAL_LIBRARIAN_ACCESS_CODE",
        password: "INITIAL_LIBRARIAN_PASSWORD"
      };
      throw new Error(
        `INITIAL_LIBRARIAN_CONFIGURATION_MISSING:${r.map((B) => w[B]).join(",")}`
      );
    }
    const i = Ok.safeParse(e);
    if (!i.success) {
      const w = i.error.issues[0];
      throw new Error((w == null ? void 0 : w.message) ?? "INVALID_INPUT");
    }
    const { name: a, email: o, cpf: s, accessCode: c, password: u } = i.data;
    if (o.endsWith(".invalid") || c.startsWith("CHANGE_ME") || s === "CHANGE_ME_VALID_CPF" || u.includes("CHANGE_ME") || u === "TROQUE_POR_UMA_SENHA_TEMPORARIA_FORTE")
      throw new Error("INITIAL_LIBRARIAN_CONFIGURATION_HAS_PLACEHOLDERS");
    const l = await ao(u);
    return await T.$transaction(async (w) => {
      if (await w.librarian.count() > 0) return null;
      const B = await w.person.create({
        data: { name: a, email: o, cpf: s }
      }), C = await w.librarian.create({
        data: {
          personId: B.id,
          accessCode: c,
          passwordHash: l,
          isActive: !0,
          mustChangePassword: !0
        }
      });
      return await w.registrationLog.create({
        data: { personId: B.id, createdByLibrarianId: null }
      }), C;
    }) !== null;
  }
  async login(e) {
    const t = vk.safeParse(e);
    if (!t.success) {
      const s = new Set(
        t.error.issues.map((c) => c.path[0])
      );
      throw s.has("accessCode") ? new Error("ACCESS_CODE_REQUIRED") : s.has("password") ? new Error("PASSWORD_REQUIRED") : new Error("INVALID_INPUT");
    }
    const { accessCode: n, password: r } = t.data, i = await T.librarian.findUnique({
      where: { accessCode: n },
      include: { person: !0 }
    });
    if (!i)
      throw await T.accessLog.create({
        data: {
          attemptedAccessCode: n,
          success: !1,
          failureReason: "INVALID_CREDENTIALS"
        }
      }), await T.librarian.count() === 0 ? new Error("NO_CREDENTIALS_CONFIGURED") : new Error("INVALID_CREDENTIALS");
    const a = /* @__PURE__ */ new Date();
    if (i.lockedUntil && i.lockedUntil > a)
      throw await T.accessLog.create({
        data: {
          librarianId: i.id,
          attemptedAccessCode: n,
          success: !1,
          failureReason: "ACCOUNT_LOCKED"
        }
      }), new Error(`ACCOUNT_LOCKED:${i.lockedUntil.toISOString()}`);
    if (!i.isActive)
      throw await T.accessLog.create({
        data: {
          librarianId: i.id,
          attemptedAccessCode: n,
          success: !1,
          failureReason: "ACCOUNT_INACTIVE"
        }
      }), new Error("ACCOUNT_UNAVAILABLE");
    if (!await Wi(r, i.passwordHash)) {
      for (let s = 0; s < 5; s += 1) {
        const c = await T.librarian.findUnique({
          where: { id: i.id }
        });
        if (!c) throw new Error("ACCOUNT_UNAVAILABLE");
        const u = /* @__PURE__ */ new Date();
        if (c.lockedUntil && c.lockedUntil > u)
          throw await T.accessLog.create({
            data: {
              librarianId: i.id,
              attemptedAccessCode: n,
              success: !1,
              failureReason: "ACCOUNT_LOCKED"
            }
          }), new Error(`ACCOUNT_LOCKED:${c.lockedUntil.toISOString()}`);
        const d = (c.lockedUntil && c.lockedUntil <= u ? 0 : c.failedLoginAttempts) + 1, w = d >= Uk ? new Date(u.getTime() + Rk * 6e4) : null;
        if ((await T.librarian.updateMany({
          where: {
            id: i.id,
            failedLoginAttempts: c.failedLoginAttempts,
            lockedUntil: c.lockedUntil
          },
          data: {
            failedLoginAttempts: d,
            lastFailedLoginAt: u,
            lockedUntil: w
          }
        })).count === 1)
          throw await T.accessLog.create({
            data: {
              librarianId: i.id,
              attemptedAccessCode: n,
              success: !1,
              failureReason: "INVALID_CREDENTIALS"
            }
          }), new Error(
            w ? `ACCOUNT_LOCKED:${w.toISOString()}` : "INVALID_CREDENTIALS"
          );
      }
      throw new Error("LOGIN_RETRY_REQUIRED");
    }
    const o = {
      id: i.id,
      name: i.person.name,
      accessCode: i.accessCode,
      role: "BIBLIOTECARIO",
      mustChangePassword: i.mustChangePassword
    };
    return await T.$transaction([
      T.librarian.update({
        where: { id: i.id },
        data: { failedLoginAttempts: 0, lockedUntil: null }
      }),
      T.accessLog.create({
        data: {
          librarianId: i.id,
          attemptedAccessCode: n,
          success: !0,
          failureReason: null
        }
      })
    ]), { user: o };
  }
  async changePassword(e, t) {
    const n = Lk.safeParse(t);
    if (!n.success) {
      const s = new Set(
        n.error.issues.map((c) => c.path[0])
      );
      throw s.has("currentPassword") ? new Error("CURRENT_PASSWORD_REQUIRED") : s.has("newPassword") ? new Error("PASSWORD_TOO_SHORT") : new Error("INVALID_INPUT");
    }
    const { currentPassword: r, newPassword: i } = n.data, a = await T.librarian.findUnique({ where: { id: e } });
    if (!a || !a.isActive) throw new Error("ACCOUNT_UNAVAILABLE");
    if (!await Wi(r, a.passwordHash))
      throw new Error("INVALID_CURRENT_PASSWORD");
    if (await Wi(i, a.passwordHash))
      throw new Error("PASSWORD_MUST_BE_DIFFERENT");
    const o = await ao(i);
    await T.librarian.update({
      where: { id: a.id },
      data: {
        passwordHash: o,
        mustChangePassword: !1,
        failedLoginAttempts: 0,
        lockedUntil: null
      }
    });
  }
}
function Pk(A) {
  if (!/^\d{11}$/.test(A) || /^(\d)\1{10}$/.test(A))
    return !1;
  let e = 0;
  for (let r = 0; r < 9; r += 1)
    e += Number(A[r]) * (10 - r);
  if ((e % 11 < 2 ? 0 : 11 - e % 11) !== Number(A[9]))
    return !1;
  e = 0;
  for (let r = 0; r < 10; r += 1)
    e += Number(A[r]) * (11 - r);
  return (e % 11 < 2 ? 0 : 11 - e % 11) === Number(A[10]);
}
const Gk = G().trim().refine(
  (A) => /^\d{11}$/.test(A) || /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(A),
  { message: "CPF_FORMAT_INVALID" }
).transform((A) => A.replace(/[.-]/g, "")).refine(Pk, { message: "CPF_INVALID" }), As = {
  name: G().trim().min(1, "NAME_REQUIRED").max(120),
  cpf: Gk,
  email: G().trim().email("EMAIL_INVALID").max(254)
}, Fk = yA({
  ...As,
  registrationNumber: G().trim().min(1, "REGISTRATION_NUMBER_REQUIRED").max(40),
  course: G().trim().min(1, "COURSE_REQUIRED").max(120)
}).strict(), Yk = yA({
  ...As,
  registrationNumber: G().trim().min(1, "REGISTRATION_NUMBER_REQUIRED").max(40),
  department: G().trim().min(1, "DEPARTMENT_REQUIRED")
}).strict(), Hk = yA({
  ...As
}).strict();
function Aa(A) {
  throw A && typeof A == "object" && "code" in A && A.code === "P2002" ? new Error("DUPLICATE_DATA") : A;
}
class Kk {
  async createStudent(e, t) {
    const n = Fk.parse(e);
    if (await T.person.findUnique({
      where: { email: n.email }
    }))
      throw new Error("EMAIL_ALREADY_REGISTERED");
    if (await T.student.findUnique({
      where: {
        registrationNumber: n.registrationNumber
      }
    }))
      throw new Error("REGISTRATION_NUMBER_ALREADY_REGISTERED");
    try {
      return await T.$transaction(async (a) => {
        const o = await a.person.create({
          data: {
            name: n.name,
            email: n.email,
            cpf: n.cpf
          }
        }), s = await a.student.create({
          data: {
            personId: o.id,
            registrationNumber: n.registrationNumber,
            course: n.course
          }
        });
        return await a.registrationLog.create({
          data: {
            personId: o.id,
            createdByLibrarianId: t
          }
        }), {
          id: s.id,
          name: o.name,
          email: o.email,
          registrationNumber: s.registrationNumber,
          course: s.course
        };
      });
    } catch (a) {
      Aa(a);
    }
  }
  async createProfessor(e, t) {
    const n = Yk.parse(e);
    if (await T.person.findUnique({
      where: { email: n.email }
    }))
      throw new Error("EMAIL_ALREADY_REGISTERED");
    if (await T.professor.findUnique({
      where: {
        registrationNumber: n.registrationNumber
      }
    }))
      throw new Error("REGISTRATION_NUMBER_ALREADY_REGISTERED");
    try {
      return await T.$transaction(async (a) => {
        const o = await a.person.create({
          data: {
            name: n.name,
            email: n.email,
            cpf: n.cpf
          }
        }), s = await a.professor.create({
          data: {
            personId: o.id,
            registrationNumber: n.registrationNumber,
            department: n.department
          }
        });
        return await a.registrationLog.create({
          data: {
            personId: o.id,
            createdByLibrarianId: t
          }
        }), {
          id: s.id,
          name: o.name,
          email: o.email,
          registrationNumber: s.registrationNumber
        };
      });
    } catch (a) {
      Aa(a);
    }
  }
  async createLibrarian(e, t) {
    const n = Hk.parse(e);
    if (await T.person.findUnique({
      where: { email: n.email }
    }))
      throw new Error("EMAIL_ALREADY_REGISTERED");
    let i = Oi(6).toString("hex").toUpperCase();
    for (; await T.librarian.findUnique({ where: { accessCode: i } }); )
      i = Oi(6).toString("hex").toUpperCase();
    const a = Oi(18).toString("base64url"), o = await ao(a);
    try {
      return await T.$transaction(async (s) => {
        const c = await s.person.create({
          data: {
            name: n.name,
            email: n.email,
            cpf: n.cpf
          }
        }), u = await s.librarian.create({
          data: {
            personId: c.id,
            accessCode: i,
            passwordHash: o,
            isActive: !0,
            mustChangePassword: !0
          }
        });
        return await s.registrationLog.create({
          data: {
            personId: c.id,
            createdByLibrarianId: t
          }
        }), {
          id: u.id,
          name: c.name,
          email: c.email,
          accessCode: u.accessCode,
          temporaryPassword: a
        };
      });
    } catch (s) {
      Aa(s);
    }
  }
}
const lu = (A) => G().trim().max(A, "TEXT_TOO_LONG").transform((e) => e.length === 0 ? void 0 : e).optional(), gu = G().trim().optional().transform((A) => A === "" ? void 0 : A).refine(
  (A) => A === void 0 || /^\d{4}-\d{2}-\d{2}$/.test(A) && !Number.isNaN(Date.parse(`${A}T00:00:00.000Z`)) && (/* @__PURE__ */ new Date(`${A}T00:00:00.000Z`)).toISOString().slice(0, 10) === A,
  { message: "DATE_INVALID" }
).refine(
  (A) => A === void 0 || A <= (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
  { message: "DATE_CANNOT_BE_FUTURE" }
).transform(
  (A) => A === void 0 ? void 0 : /* @__PURE__ */ new Date(`${A}T00:00:00.000Z`)
), qk = yA({
  name: G().trim().min(1, "NAME_REQUIRED").max(240),
  nationality: G().trim().min(1, "NATIONALITY_REQUIRED").max(100),
  pseudonym: lu(120),
  dateOfBirth: gu,
  dateOfDeath: gu,
  biography: lu(500)
}).strict().superRefine((A, e) => {
  A.dateOfBirth && A.dateOfDeath && A.dateOfDeath < A.dateOfBirth && e.addIssue({
    code: "custom",
    path: ["dateOfDeath"],
    message: "DATE_OF_DEATH_BEFORE_BIRTH"
  });
});
function du(A) {
  return A.normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "").trim().replace(/\s+/g, " ").toLocaleLowerCase("pt-BR");
}
function Jk(A, e) {
  var t;
  return du(A.name) !== du(e.name) ? !1 : e.dateOfBirth ? ((t = A.dateOfBirth) == null ? void 0 : t.getTime()) === e.dateOfBirth.getTime() : !0;
}
function $k(A) {
  throw A && typeof A == "object" && "code" in A && A.code === "P2002" ? new Error("DUPLICATE_AUTHOR") : A;
}
class xk {
  async listActiveAuthors() {
    return T.author.findMany({
      where: { isActive: !0 },
      select: { id: !0, name: !0 },
      orderBy: { name: "asc" }
    });
  }
  async createAuthor(e, t) {
    const n = qk.parse(e);
    try {
      return await T.$transaction(async (r) => {
        if ((await r.author.findMany({
          select: { name: !0, dateOfBirth: !0 }
        })).some((o) => Jk(o, n)))
          throw new Error("DUPLICATE_AUTHOR");
        const a = await r.author.create({
          data: {
            name: n.name,
            nationality: n.nationality ?? "",
            pseudonym: n.pseudonym,
            dateOfBirth: n.dateOfBirth,
            dateOfDeath: n.dateOfDeath,
            biography: n.biography,
            isActive: !0
          }
        });
        return await r.registrationAuthorLog.create({
          data: {
            authorId: a.id,
            createdByLibrarianId: t
          }
        }), a;
      });
    } catch (r) {
      $k(r);
    }
  }
}
const jk = yA({
  name: G().trim().min(2, "NAME_MIN_LENGTH").max(50, "NAME_MAX_LENGTH").regex(new RegExp("\\p{L}", "u"), "NAME_MUST_CONTAIN_A_LETTER"),
  description: G().trim().max(240).optional()
}).strict();
function fu(A) {
  return A.normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "").trim().toLocaleLowerCase("pt-BR");
}
function zk(A) {
  throw A && typeof A == "object" && "code" in A && A.code === "P2002" ? new Error("DUPLICATE_GENRE") : A;
}
class Vk {
  async listActiveGenres() {
    return T.genre.findMany({
      where: { isActive: !0 },
      select: { id: !0, name: !0 },
      orderBy: { name: "asc" }
    });
  }
  async createGenre(e, t) {
    const n = jk.safeParse(e);
    if (!n.success) {
      const i = new Set(n.error.issues.map((a) => a.path[0]));
      throw i.has("name") ? new Error("GENRE_NAME_INVALID") : i.has("description") ? new Error("GENRE_DESCRIPTION_INVALID") : new Error("GENRE_INPUT_INVALID");
    }
    const r = n.data;
    try {
      return await T.$transaction(async (i) => {
        const a = await i.genre.findMany({
          select: { name: !0 }
        }), o = fu(r.name);
        if (a.some(
          (u) => fu(u.name) === o
        ))
          throw new Error("DUPLICATE_GENRE");
        const c = await i.genre.create({
          data: {
            name: r.name,
            description: r.description,
            isActive: !0
          }
        });
        return await i.registrationGenreLog.create({
          data: {
            genreId: c.id,
            createdByLibrarianId: t
          }
        }), c;
      });
    } catch (i) {
      zk(i);
    }
  }
}
function Zk(A) {
  const e = A.replace(/[\s-]/g, "").toUpperCase();
  return /^\d{9}[\dX]$/.test(e) ? [...e].reduce(
    (n, r, i) => n + (r === "X" ? 10 : Number(r)) * (10 - i),
    0
  ) % 11 === 0 : /^\d{13}$/.test(e) ? [...e].reduce(
    (n, r, i) => n + Number(r) * (i % 2 === 0 ? 1 : 3),
    0
  ) % 10 === 0 : !1;
}
const Xk = G().trim().min(1, "ISBN_REQUIRED").max(20, "ISBN_FORMAT_INVALID").regex(/^[\dXx\s-]+$/, "ISBN_FORMAT_INVALID").refine(Zk, { message: "ISBN_INVALID" }).transform((A) => A.replace(/[\s-]/g, "").toUpperCase()), kr = (A) => G().trim().max(A, "TEXT_TOO_LONG").transform((e) => e.length === 0 ? void 0 : e).optional(), wu = (A) => Wo(G().uuid("ID_INVALID")).min(1, A).refine((e) => new Set(e).size === e.length, {
  message: "DUPLICATE_SELECTION"
}), Wk = yA({
  title: G().trim().min(1, "TITLE_REQUIRED").max(300, "TEXT_TOO_LONG"),
  isbn: Xk,
  publisher: G().trim().min(1, "PUBLISHER_REQUIRED").max(200, "TEXT_TOO_LONG"),
  yearOfPublication: uu().int("YEAR_INVALID").min(1, "YEAR_INVALID").max((/* @__PURE__ */ new Date()).getFullYear(), "YEAR_CANNOT_BE_FUTURE"),
  authorIds: wu("AUTHOR_REQUIRED"),
  genreIds: wu("GENRE_REQUIRED"),
  subTitle: kr(300),
  edition: kr(50),
  numberOfPages: kf([
    uu().int().min(1, "NUMBER_OF_PAGES_INVALID"),
    lk("")
  ]).optional().transform((A) => A === "" ? void 0 : A),
  language: kr(50),
  synopsis: kr(5e3)
}).strict(), ea = G().trim().min(2, "SEARCH_TEXT_TOO_SHORT").max(300, "SEARCH_TEXT_TOO_LONG").optional(), A_ = yA({
  title: ea,
  author: ea,
  genre: ea,
  publisher: G().trim().min(2, "SEARCH_TEXT_TOO_SHORT").max(200).optional(),
  isbn: G().trim().min(1, "SEARCH_ISBN_INVALID").max(20, "SEARCH_ISBN_INVALID").regex(/^[\dXx\s-]+$/, "SEARCH_ISBN_INVALID").transform((A) => A.replace(/[\s-]/g, "").toUpperCase()).optional(),
  yearOfPublication: G().regex(/^\d{4}$/, "SEARCH_YEAR_INVALID").refine(
    (A) => Number(A) <= (/* @__PURE__ */ new Date()).getFullYear(),
    "SEARCH_YEAR_CANNOT_BE_FUTURE"
  ).transform(Number).optional(),
  availableOnly: ek().optional()
}).strict().refine(
  (A) => !!(A.title || A.author || A.genre || A.publisher || A.isbn || A.yearOfPublication !== void 0 || A.availableOnly),
  { message: "SEARCH_CRITERIA_REQUIRED" }
);
function e_(A) {
  throw A && typeof A == "object" && "code" in A && A.code === "P2002" ? new Error("DUPLICATE_BOOK") : A;
}
class t_ {
  async createBook(e, t, n) {
    const r = Wk.safeParse(e);
    if (!r.success) {
      const a = new Set(r.error.issues.map((o) => o.path[0]));
      throw a.has("title") ? new Error("BOOK_TITLE_INVALID") : a.has("isbn") ? new Error("BOOK_ISBN_INVALID") : a.has("publisher") ? new Error("BOOK_PUBLISHER_INVALID") : a.has("yearOfPublication") ? r.error.issues.some(
        (o) => o.path[0] === "yearOfPublication" && o.message === "YEAR_CANNOT_BE_FUTURE"
      ) ? new Error("BOOK_YEAR_CANNOT_BE_FUTURE") : new Error("BOOK_YEAR_INVALID") : a.has("authorIds") ? new Error("BOOK_AUTHORS_INVALID") : a.has("genreIds") ? new Error("BOOK_GENRES_INVALID") : new Error("BOOK_INPUT_INVALID");
    }
    const i = r.data;
    try {
      return await T.$transaction(async (a) => {
        if (await a.book.findUnique({
          where: {
            isbn: i.isbn
          }
        }))
          throw new Error("DUPLICATE_BOOK");
        const [s, c] = await Promise.all([
          a.author.findMany({
            where: { id: { in: i.authorIds } },
            select: { id: !0, isActive: !0 }
          }),
          a.genre.findMany({
            where: { id: { in: i.genreIds } },
            select: { id: !0, isActive: !0 }
          })
        ]);
        if (s.length !== i.authorIds.length || s.some((l) => !l.isActive))
          throw new Error("BOOK_AUTHOR_INACTIVE_OR_NOT_FOUND");
        if (c.length !== i.genreIds.length || c.some((l) => !l.isActive))
          throw new Error("BOOK_GENRE_INACTIVE_OR_NOT_FOUND");
        const u = await a.book.create({
          data: {
            title: i.title,
            isbn: i.isbn,
            publisher: i.publisher,
            yearOfPublication: i.yearOfPublication,
            subTitle: i.subTitle,
            edition: i.edition,
            numberOfPages: i.numberOfPages,
            language: i.language,
            synopsis: i.synopsis,
            coverPath: n ?? null,
            isActive: !0,
            authors: {
              create: i.authorIds.map((l) => ({
                author: { connect: { id: l } }
              }))
            },
            genres: {
              create: i.genreIds.map((l) => ({
                genre: { connect: { id: l } }
              }))
            }
          },
          include: {
            authors: { include: { author: !0 } },
            genres: { include: { genre: !0 } }
          }
        });
        return await a.registrationBookLog.create({
          data: {
            bookId: u.id,
            createdByLibrarianId: t
          }
        }), u;
      });
    } catch (a) {
      e_(a);
    }
  }
  async searchBooks(e) {
    const t = A_.safeParse(e);
    if (!t.success) {
      const i = t.error.issues[0];
      throw (i == null ? void 0 : i.message) === "SEARCH_CRITERIA_REQUIRED" ? new Error("BOOK_SEARCH_CRITERIA_REQUIRED") : (i == null ? void 0 : i.message) === "SEARCH_TEXT_TOO_SHORT" ? new Error("BOOK_SEARCH_TEXT_TOO_SHORT") : (i == null ? void 0 : i.message) === "SEARCH_YEAR_CANNOT_BE_FUTURE" ? new Error("BOOK_SEARCH_YEAR_CANNOT_BE_FUTURE") : (i == null ? void 0 : i.path[0]) === "yearOfPublication" ? new Error("BOOK_SEARCH_YEAR_INVALID") : (i == null ? void 0 : i.path[0]) === "isbn" ? new Error("BOOK_SEARCH_ISBN_INVALID") : new Error("BOOK_SEARCH_FILTERS_INVALID");
    }
    const n = t.data;
    return (await T.book.findMany({
      where: {
        ...n.title ? { title: { contains: n.title } } : {},
        ...n.author ? {
          authors: {
            some: {
              author: { name: { contains: n.author } }
            }
          }
        } : {},
        ...n.genre ? {
          genres: {
            some: {
              genre: { name: { contains: n.genre } }
            }
          }
        } : {},
        ...n.publisher ? { publisher: { contains: n.publisher } } : {},
        ...n.isbn ? { isbn: n.isbn } : {},
        ...n.yearOfPublication !== void 0 ? { yearOfPublication: n.yearOfPublication } : {},
        ...n.availableOnly ? {
          isActive: !0,
          copies: { some: { status: "AVAILABLE" } }
        } : {}
      },
      select: {
        id: !0,
        title: !0,
        subTitle: !0,
        isbn: !0,
        publisher: !0,
        yearOfPublication: !0,
        edition: !0,
        numberOfPages: !0,
        language: !0,
        synopsis: !0,
        coverPath: !0,
        isActive: !0,
        authors: {
          select: { author: { select: { id: !0, name: !0 } } }
        },
        genres: {
          select: { genre: { select: { id: !0, name: !0 } } }
        },
        copies: {
          select: {
            id: !0,
            inventoryCode: !0,
            shelfLocation: !0,
            status: !0
          },
          orderBy: { inventoryCode: "asc" }
        }
      },
      orderBy: { title: "asc" }
    })).map((i) => {
      const a = i.copies.length, o = i.isActive ? i.copies.filter((s) => s.status === "AVAILABLE").length : 0;
      return {
        ...i,
        authors: i.authors.map(({ author: s }) => s),
        genres: i.genres.map(({ genre: s }) => s),
        totalCopies: a,
        availableCopies: o,
        copies: i.copies.map((s) => ({
          ...s,
          status: s.status
        }))
      };
    });
  }
  async getBookDetails(e) {
    if (!e.trim()) throw new Error("BOOK_ID_INVALID");
    const t = await T.book.findUnique({
      where: { id: e },
      select: {
        id: !0,
        title: !0,
        subTitle: !0,
        isbn: !0,
        publisher: !0,
        yearOfPublication: !0,
        edition: !0,
        numberOfPages: !0,
        language: !0,
        synopsis: !0,
        coverPath: !0,
        isActive: !0,
        authors: {
          select: { author: { select: { id: !0, name: !0 } } }
        },
        genres: {
          select: { genre: { select: { id: !0, name: !0 } } }
        },
        copies: {
          select: {
            id: !0,
            inventoryCode: !0,
            shelfLocation: !0,
            status: !0
          },
          orderBy: { inventoryCode: "asc" }
        }
      }
    });
    if (!t) throw new Error("BOOK_NOT_FOUND");
    return {
      ...t,
      authors: t.authors.map(({ author: n }) => n),
      genres: t.genres.map(({ genre: n }) => n),
      totalCopies: t.copies.length,
      availableCopies: t.isActive ? t.copies.filter((n) => n.status === "AVAILABLE").length : 0
    };
  }
}
const n_ = 10, hu = (A) => G().trim().max(A, "TEXT_TOO_LONG").transform((e) => e.length === 0 ? void 0 : e).optional(), r_ = G().trim().optional().transform((A) => A === "" ? void 0 : A).refine(
  (A) => A === void 0 || /^\d{4}-\d{2}-\d{2}$/.test(A) && !Number.isNaN(Date.parse(`${A}T00:00:00.000Z`)) && (/* @__PURE__ */ new Date(`${A}T00:00:00.000Z`)).toISOString().slice(0, 10) === A,
  { message: "DATE_INVALID" }
).refine(
  (A) => A === void 0 || A <= (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
  { message: "DATE_CANNOT_BE_FUTURE" }
).transform(
  (A) => A === void 0 ? void 0 : /* @__PURE__ */ new Date(`${A}T00:00:00.000Z`)
), i_ = yA({
  bookId: G().uuid("BOOK_ID_INVALID"),
  copies: Wo(yA({
    shelfLocation: G().trim().min(1, "SHELF_LOCATION_REQUIRED").max(100, "TEXT_TOO_LONG"),
    conservationCondition: De(["NEW", "GOOD", "FAIR", "POOR"]),
    observation: hu(500)
  }).strict()).min(1, "QUANTITY_INVALID").max(n_, "QUANTITY_LIMIT_EXCEEDED"),
  acquisitionDate: r_,
  acquisitionMethod: hu(100)
}).strict(), a_ = yA({
  inventoryCode: G().trim().min(1).optional(),
  status: G().trim().min(1).optional(),
  shelfLocation: G().trim().min(2, "SHELF_LOCATION_MIN_LENGTH").optional(),
  conservationCondition: G().trim().min(1).optional(),
  bookId: G().uuid("BOOK_ID_INVALID").optional()
}).strict().refine(
  (A) => !!(A.inventoryCode || A.status || A.shelfLocation || A.conservationCondition || A.bookId),
  { message: "SEARCH_CRITERIA_REQUIRED" }
);
function o_(A) {
  throw A && typeof A == "object" && "code" in A && A.code === "P2002" ? new Error("DUPLICATE_INVENTORY_CODE") : A;
}
class s_ {
  async searchActiveBooks(e) {
    const t = e.trim();
    return T.book.findMany({
      where: {
        isActive: !0,
        ...t ? {
          OR: [
            { title: { contains: t } },
            { isbn: { contains: t } },
            { authors: { some: { author: { name: { contains: t } } } } }
          ]
        } : {}
      },
      select: {
        id: !0,
        title: !0,
        isbn: !0,
        authors: { select: { author: { select: { name: !0 } } } }
      },
      orderBy: { title: "asc" },
      take: 20
    });
  }
  async searchBooksForCopyFilter(e) {
    const t = e.trim();
    return T.book.findMany({
      where: t ? {
        OR: [
          { title: { contains: t } },
          { isbn: { contains: t } },
          { authors: { some: { author: { name: { contains: t } } } } }
        ]
      } : {},
      select: {
        id: !0,
        title: !0,
        isbn: !0,
        isActive: !0,
        authors: {
          select: {
            author: {
              select: { name: !0 }
            }
          }
        }
      },
      orderBy: { title: "asc" },
      take: 20
    });
  }
  async createCopies(e, t) {
    const n = i_.safeParse(e);
    if (!n.success) {
      const i = n.error.issues[0], a = i == null ? void 0 : i.path[0];
      throw a === "bookId" ? new Error("COPY_BOOK_REQUIRED") : a === "copies" && i.path.length > 1 ? i.path[2] === "shelfLocation" ? new Error("COPY_LOCATION_INVALID") : i.path[2] === "conservationCondition" ? new Error("COPY_CONDITION_INVALID") : new Error("COPY_OBSERVATION_INVALID") : a === "copies" ? new Error(
        i.message === "QUANTITY_LIMIT_EXCEEDED" ? "COPY_QUANTITY_LIMIT_EXCEEDED" : "COPY_QUANTITY_INVALID"
      ) : a === "acquisitionDate" ? new Error(
        i.message === "DATE_CANNOT_BE_FUTURE" ? "COPY_ACQUISITION_DATE_CANNOT_BE_FUTURE" : "COPY_ACQUISITION_DATE_INVALID"
      ) : a === "acquisitionMethod" ? new Error("COPY_TEXT_FIELD_INVALID") : new Error("COPY_INPUT_INVALID");
    }
    const r = n.data;
    try {
      return await T.$transaction(async (i) => {
        const a = await i.book.findUnique({
          where: { id: r.bookId },
          select: { id: !0, title: !0, isActive: !0 }
        });
        if (!a) throw new Error("COPY_BOOK_NOT_FOUND");
        if (!a.isActive) throw new Error("COPY_BOOK_INACTIVE");
        const s = (await i.copyCodeSequence.update({
          where: { id: 1 },
          data: { lastValue: { increment: r.copies.length } },
          select: { lastValue: !0 }
        })).lastValue - r.copies.length + 1, c = await i.copyRegistrationLog.create({
          data: {
            bookId: a.id,
            createdByLibrarianId: t,
            quantity: r.copies.length
          }
        }), u = await Promise.all(
          r.copies.map(
            (l, d) => i.copy.create({
              data: {
                inventoryCode: String(s + d).padStart(
                  6,
                  "0"
                ),
                bookId: a.id,
                status: "AVAILABLE",
                shelfLocation: l.shelfLocation,
                conservationCondition: l.conservationCondition,
                observation: l.observation,
                acquisitionDate: r.acquisitionDate,
                acquisitionMethod: r.acquisitionMethod,
                registrationLogId: c.id
              },
              select: {
                id: !0,
                inventoryCode: !0,
                status: !0,
                shelfLocation: !0,
                conservationCondition: !0,
                observation: !0
              }
            })
          )
        );
        return {
          book: a,
          quantity: u.length,
          copies: u,
          createdAt: c.createdAt
        };
      });
    } catch (i) {
      if (i instanceof Error && ["COPY_BOOK_NOT_FOUND", "COPY_BOOK_INACTIVE"].includes(i.message))
        throw i;
      o_(i);
    }
  }
  async searchCopies(e) {
    const t = a_.safeParse(e);
    if (!t.success) {
      const r = t.error.issues[0];
      throw (r == null ? void 0 : r.message) === "SEARCH_CRITERIA_REQUIRED" ? new Error("COPY_SEARCH_CRITERIA_REQUIRED") : (r == null ? void 0 : r.message) === "SHELF_LOCATION_MIN_LENGTH" ? new Error("COPY_SEARCH_LOCATION_TOO_SHORT") : (r == null ? void 0 : r.path[0]) === "bookId" ? new Error("COPY_SEARCH_BOOK_ID_INVALID") : new Error("COPY_SEARCH_FILTERS_INVALID");
    }
    const n = t.data;
    return T.copy.findMany({
      where: {
        ...n.inventoryCode ? { inventoryCode: n.inventoryCode } : {},
        ...n.status ? { status: n.status } : {},
        ...n.shelfLocation ? { shelfLocation: { contains: n.shelfLocation } } : {},
        ...n.conservationCondition ? { conservationCondition: n.conservationCondition } : {},
        ...n.bookId ? { bookId: n.bookId } : {}
      },
      select: {
        id: !0,
        inventoryCode: !0,
        status: !0,
        shelfLocation: !0,
        book: {
          select: {
            title: !0,
            isActive: !0
          }
        }
      },
      orderBy: { inventoryCode: "asc" }
    });
  }
  async getCopyDetails(e) {
    if (!e)
      throw new Error("COPY_ID_REQUIRED");
    const t = await T.copy.findUnique({
      where: { id: e },
      select: {
        id: !0,
        inventoryCode: !0,
        status: !0,
        shelfLocation: !0,
        conservationCondition: !0,
        acquisitionDate: !0,
        book: {
          select: {
            title: !0,
            isbn: !0,
            publisher: !0,
            yearOfPublication: !0,
            isActive: !0,
            authors: {
              select: {
                author: { select: { name: !0 } }
              }
            }
          }
        }
      }
    });
    if (!t)
      throw new Error("COPY_NOT_FOUND");
    return t;
  }
}
const Ot = /* @__PURE__ */ new Map(), Nn = 15 * 60 * 1e3;
function ta(A) {
  return Ot.get(A);
}
function c_(A, e) {
  Ot.set(A, { userId: e, lastActivityAt: Date.now() });
}
function bt(A) {
  Ot.delete(A);
}
async function oA(A) {
  if (A.senderFrame !== A.sender.mainFrame)
    throw new Error("UNAUTHORIZED");
  const e = Ot.get(A.sender.id);
  if (!e)
    throw new Error("NOT_AUTHENTICATED");
  if (Date.now() - e.lastActivityAt >= Nn)
    throw Ot.delete(A.sender.id), new Error("SESSION_EXPIRED");
  const t = await T.librarian.findUnique({
    where: { id: e.userId },
    select: { id: !0, isActive: !0, mustChangePassword: !0 }
  });
  if (!t || !t.isActive)
    throw Ot.delete(A.sender.id), new Error("ACCOUNT_UNAVAILABLE");
  if (t.mustChangePassword)
    throw new Error("PASSWORD_CHANGE_REQUIRED");
  return e.lastActivityAt = Date.now(), t.id;
}
function u_(A) {
  function e(t) {
    if (t.senderFrame !== t.sender.mainFrame)
      throw new Error("UNAUTHORIZED");
  }
  tA.handle("auth:login", async (t, n) => {
    e(t);
    const r = await A.login(n);
    return c_(t.sender.id, r.user.id), r;
  }), tA.handle("auth:get-session", async (t) => {
    e(t);
    const n = ta(t.sender.id);
    if (!n) return null;
    if (Date.now() - n.lastActivityAt >= Nn)
      return bt(t.sender.id), null;
    const r = await T.librarian.findUnique({
      where: { id: n.userId },
      include: { person: !0 }
    });
    return !r || !r.isActive ? (bt(t.sender.id), null) : (n.lastActivityAt = Date.now(), {
      user: {
        id: r.id,
        name: r.person.name,
        role: "BIBLIOTECARIO",
        mustChangePassword: r.mustChangePassword
      },
      idleTimeoutMs: Nn
    });
  }), tA.handle("auth:logout", (t) => (e(t), bt(t.sender.id), { success: !0 })), tA.handle("auth:activity", (t) => {
    e(t);
    const n = ta(t.sender.id);
    return !n || Date.now() - n.lastActivityAt >= Nn ? (bt(t.sender.id), !1) : (n.lastActivityAt = Date.now(), !0);
  }), tA.handle("auth:change-password", async (t, n) => {
    e(t);
    const r = ta(t.sender.id);
    if (!r)
      throw new Error("NOT_AUTHENTICATED");
    if (Date.now() - r.lastActivityAt >= Nn)
      throw bt(t.sender.id), new Error("SESSION_EXPIRED");
    return await A.changePassword(r.userId, n), r.lastActivityAt = Date.now(), { success: !0 };
  });
}
function l_(A) {
  tA.handle("registration:create-student", async (e, t) => {
    const n = await oA(e);
    return A.createStudent(t, n);
  }), tA.handle("registration:create-professor", async (e, t) => {
    const n = await oA(e);
    return A.createProfessor(t, n);
  }), tA.handle("registration:create-librarian", async (e, t) => {
    const n = await oA(e);
    return A.createLibrarian(t, n);
  });
}
function g_(A) {
  tA.handle("author:create", async (e, t) => {
    const n = await oA(e);
    return A.createAuthor(t, n);
  }), tA.handle("author:list-active", async (e) => (await oA(e), A.listActiveAuthors()));
}
function d_(A) {
  tA.handle("genre:list-active", async (e) => (await oA(e), A.listActiveGenres())), tA.handle("genre:create", async (e, t) => {
    const n = await oA(e);
    return A.createGenre(t, n);
  });
}
const pn = /* @__PURE__ */ new Map(), _r = 5 * 1024 * 1024;
function f_(A) {
  tA.handle("book:search", async (e, t) => (await oA(e), A.searchBooks(t))), tA.handle("book:search-details", async (e, t) => {
    if (await oA(e), typeof t != "string")
      throw new Error("BOOK_ID_INVALID");
    return A.getBookDetails(t);
  }), tA.handle("book:cover-data", async (e, t) => {
    if (await oA(e), typeof t != "string" || !/^book-covers\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(?:jpg|png|webp)$/i.test(
      t
    ))
      return null;
    const n = aA.resolve(IA.getPath("userData"), "book-covers"), r = aA.resolve(
      n,
      aA.basename(t)
    );
    if (aA.dirname(r) !== n) return null;
    try {
      const i = await ts(r);
      if (!i.isFile() || i.size > _r) return null;
      const a = await ia(r);
      if (a.length > _r) return null;
      const o = Cu(a);
      return o ? `data:${o.mimeType};base64,${a.toString("base64")}` : null;
    } catch (i) {
      if (typeof i == "object" && i !== null && "code" in i && i.code === "ENOENT")
        return null;
      throw i;
    }
  }), tA.handle("book:create", async (e, t) => {
    const n = await oA(e);
    if (t === null || typeof t != "object" || Array.isArray(t))
      throw new Error("BOOK_INPUT_INVALID");
    const r = { ...t }, i = r.coverToken;
    delete r.coverToken;
    let a;
    if (i !== void 0) {
      if (typeof i != "string")
        throw new Error("BOOK_COVER_TOKEN_INVALID");
      const c = pn.get(e.sender.id);
      if (!c || c.token !== i || c.librarianId !== n)
        throw new Error("BOOK_COVER_TOKEN_INVALID");
      a = c;
    }
    let o, s;
    try {
      if (a) {
        const u = aA.join(
          IA.getPath("userData"),
          "book-covers"
        ), l = `${ra()}.${a.extension}`;
        await aa(u, { recursive: !0 }), s = aA.join(u, l), o = aA.posix.join("book-covers", l), await Jf(s, a.bytes, { flag: "wx" });
      }
      const c = await A.createBook(
        r,
        n,
        o
      );
      return a && pn.delete(e.sender.id), c;
    } catch (c) {
      throw s && await $f(s).catch(() => {
      }), c;
    }
  }), tA.handle("book:discard-cover", async (e, t) => {
    const n = await oA(e), r = pn.get(e.sender.id);
    return r && r.token === t && r.librarianId === n && pn.delete(e.sender.id), { success: !0 };
  }), tA.handle("book:select-cover", async (e) => {
    const t = await oA(e), n = await Fu.showOpenDialog({
      title: "Selecionar capa do livro",
      properties: ["openFile"],
      filters: [
        { name: "Imagens", extensions: ["jpg", "jpeg", "png", "webp"] }
      ]
    });
    if (n.canceled || n.filePaths.length === 0) return null;
    const r = n.filePaths[0];
    if ((await ts(r)).size > _r)
      throw new Error("BOOK_COVER_TOO_LARGE");
    const a = await ia(r);
    if (a.length > _r)
      throw new Error("BOOK_COVER_TOO_LARGE");
    const o = Cu(a);
    if (!o) throw new Error("BOOK_COVER_FORMAT_INVALID");
    const s = ra();
    return pn.set(e.sender.id, {
      token: s,
      librarianId: t,
      bytes: a,
      ...o
    }), {
      token: s,
      fileName: aA.basename(r),
      previewDataUrl: `data:${o.mimeType};base64,${a.toString("base64")}`
    };
  });
}
function Cu(A) {
  return A.length >= 8 && A.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) ? { extension: "png", mimeType: "image/png" } : A.length >= 3 && A[0] === 255 && A[1] === 216 && A[2] === 255 ? { extension: "jpg", mimeType: "image/jpeg" } : A.length >= 12 && A.toString("ascii", 0, 4) === "RIFF" && A.toString("ascii", 8, 12) === "WEBP" ? { extension: "webp", mimeType: "image/webp" } : null;
}
function w_(A) {
  tA.handle("copy:search-active-books", async (e, t) => {
    if (await oA(e), typeof t != "string")
      throw new Error("COPY_SEARCH_QUERY_INVALID");
    return A.searchActiveBooks(t);
  }), tA.handle("copy:create", async (e, t) => {
    const n = await oA(e);
    return A.createCopies(t, n);
  }), tA.handle("copy:search", async (e, t) => (await oA(e), A.searchCopies(t))), tA.handle("copy:details", async (e, t) => {
    if (await oA(e), typeof t != "string")
      throw new Error("COPY_ID_INVALID");
    return A.getCopyDetails(t);
  }), tA.handle(
    "copy:search-books-for-filter",
    async (e, t) => {
      if (await oA(e), typeof t != "string")
        throw new Error("COPY_BOOK_SEARCH_QUERY_INVALID");
      return A.searchBooksForCopyFilter(t);
    }
  );
}
const h_ = De(["STUDENT", "PROFESSOR"]), C_ = 60, p_ = 5, m_ = 4, I_ = 30, B_ = 90, D_ = yA({
  profile: h_,
  loanPeriodDays: Cn().int().min(1, "LOAN_PERIOD_DAYS_INVALID").max(C_),
  maxSimultaneousLoans: Cn().int().min(1, "MAX_SIMULTANEOUS_LOANS_INVALID").max(p_),
  maxRenewals: Cn().int().min(0, "MAX_RENEWALS_INVALID").max(m_),
  renewalPeriodDays: Cn().int().min(1, "RENEWAL_PERIOD_DAYS_INVALID").max(I_),
  blockingDaysPerOverdueDay: Cn().int().min(0, "BLOCKING_DAYS_PER_OVERDUE_DAY_INVALID").max(B_)
}).strict();
class Q_ {
  async listRules() {
    return T.loanRule.findMany({
      orderBy: { profile: "asc" }
    });
  }
  async updateRule(e, t) {
    const n = D_.safeParse(e);
    if (!n.success)
      throw new Error("LOAN_RULE_INPUT_INVALID");
    const r = n.data;
    return T.$transaction(async (i) => {
      const a = await i.loanRule.findUnique({
        where: { profile: r.profile }
      });
      if (!a)
        throw new Error("LOAN_RULE_NOT_FOUND");
      return a.loanPeriodDays !== r.loanPeriodDays || a.maxSimultaneousLoans !== r.maxSimultaneousLoans || a.maxRenewals !== r.maxRenewals || a.renewalPeriodDays !== r.renewalPeriodDays || a.blockingDaysPerOverdueDay !== r.blockingDaysPerOverdueDay ? (await i.loanRule.update({
        where: { profile: r.profile },
        data: {
          loanPeriodDays: r.loanPeriodDays,
          maxSimultaneousLoans: r.maxSimultaneousLoans,
          maxRenewals: r.maxRenewals,
          renewalPeriodDays: r.renewalPeriodDays,
          blockingDaysPerOverdueDay: r.blockingDaysPerOverdueDay
        }
      }), await i.loanRuleChangeLog.create({
        data: {
          loanRuleId: a.id,
          librarianId: t,
          previousValues: JSON.stringify({
            loanPeriodDays: a.loanPeriodDays,
            maxSimultaneousLoans: a.maxSimultaneousLoans,
            maxRenewals: a.maxRenewals,
            renewalPeriodDays: a.renewalPeriodDays,
            blockingDaysPerOverdueDay: a.blockingDaysPerOverdueDay
          }),
          newValues: JSON.stringify({
            loanPeriodDays: r.loanPeriodDays,
            maxSimultaneousLoans: r.maxSimultaneousLoans,
            maxRenewals: r.maxRenewals,
            renewalPeriodDays: r.renewalPeriodDays,
            blockingDaysPerOverdueDay: r.blockingDaysPerOverdueDay
          })
        }
      }), i.loanRule.findUniqueOrThrow({
        where: { profile: r.profile }
      })) : a;
    });
  }
}
const E_ = yA({
  readerId: G().uuid("LOAN_READER_ID_INVALID"),
  readerType: De(["STUDENT", "PROFESSOR"]),
  inventoryCode: G().trim().min(1, "LOAN_INVENTORY_CODE_REQUIRED").max(40, "LOAN_INVENTORY_CODE_INVALID")
}).strict(), y_ = G().regex(/^\d{4}-\d{2}-\d{2}$/, "LOAN_DUE_DATE_INVALID").refine((A) => {
  const [e, t, n] = A.split("-").map(Number), r = new Date(e, t - 1, n);
  return r.getFullYear() === e && r.getMonth() === t - 1 && r.getDate() === n;
}, "LOAN_DUE_DATE_INVALID"), M_ = yA({
  name: G().trim().max(120).optional(),
  registrationNumber: G().trim().max(40).optional(),
  inventoryCode: G().trim().max(40).optional(),
  title: G().trim().max(180).optional()
}).strict(), b_ = yA({
  loanId: G().uuid("LOAN_ID_INVALID"),
  newDueDate: y_,
  reason: G().trim().min(10, "LOAN_DUE_DATE_REASON_INVALID").max(500, "LOAN_DUE_DATE_REASON_INVALID").refine((A) => /[\p{L}\p{N}]/u.test(A), {
    message: "LOAN_DUE_DATE_REASON_INVALID"
  })
}).strict();
function pu() {
  const A = /* @__PURE__ */ new Date();
  return new Date(A.getFullYear(), A.getMonth(), A.getDate());
}
function N_(A, e) {
  const t = new Date(A);
  return t.setDate(t.getDate() + e), t;
}
function mu(A) {
  return typeof A == "object" && A !== null && "code" in A && typeof A.code == "string";
}
function k_(A) {
  const [e, t, n] = A.split("-").map(Number);
  return new Date(e, t - 1, n);
}
function __(A, e) {
  const t = new Date(A), n = t.getDate();
  t.setDate(1), t.setMonth(t.getMonth() + e);
  const r = new Date(
    t.getFullYear(),
    t.getMonth() + 1,
    0
  ).getDate();
  return t.setDate(Math.min(n, r)), t;
}
function v_(A) {
  return new Date(A.getFullYear(), A.getMonth(), A.getDate());
}
class O_ {
  async createLoan(e, t) {
    const n = E_.safeParse(e);
    if (!n.success) {
      const s = n.error.issues[0];
      throw (s == null ? void 0 : s.path[0]) === "readerId" ? new Error("LOAN_READER_ID_INVALID") : (s == null ? void 0 : s.path[0]) === "readerType" ? new Error("LOAN_READER_TYPE_INVALID") : (s == null ? void 0 : s.path[0]) === "inventoryCode" ? new Error(
        s.message === "LOAN_INVENTORY_CODE_REQUIRED" ? "LOAN_INVENTORY_CODE_REQUIRED" : "LOAN_INVENTORY_CODE_INVALID"
      ) : new Error("LOAN_INPUT_INVALID");
    }
    const { readerId: r, readerType: i, inventoryCode: a } = n.data, o = pu();
    try {
      return await T.$transaction(
        async (s) => {
          const c = i === "STUDENT" ? await s.student.findUnique({
            where: { id: r },
            select: {
              id: !0,
              isActive: !0,
              person: {
                select: { name: !0 }
              }
            }
          }) : await s.professor.findUnique({
            where: { id: r },
            select: {
              id: !0,
              isActive: !0,
              person: {
                select: { name: !0 }
              }
            }
          });
          if (!c)
            throw new Error("LOAN_READER_NOT_FOUND");
          if (!c.isActive)
            throw new Error("LOAN_READER_BLOCKED");
          if (await s.readerBlock.findFirst({
            where: {
              ...i === "STUDENT" ? { studentId: r } : { professorId: r },
              unblockedAt: null
            },
            select: { id: !0 }
          })) throw new Error("LOAN_READER_BLOCKED");
          const l = await s.loanRule.findUnique({
            where: { profile: i },
            select: {
              loanPeriodDays: !0,
              maxSimultaneousLoans: !0
            }
          });
          if (!l)
            throw new Error("LOAN_RULE_NOT_FOUND");
          const d = i === "STUDENT" ? { studentId: r } : { professorId: r }, w = await s.loan.findMany({
            where: {
              ...d,
              status: "IN_PROGRESS"
            },
            select: {
              dueDate: !0
            }
          });
          if (w.filter(
            (R) => R.dueDate < o
          ).length > 0)
            throw new Error("LOAN_READER_HAS_OVERDUE");
          if (w.length >= l.maxSimultaneousLoans)
            throw new Error("LOAN_LIMIT_REACHED");
          const C = await s.copy.findUnique({
            where: { inventoryCode: a },
            select: {
              id: !0,
              inventoryCode: !0,
              status: !0,
              book: {
                select: {
                  title: !0,
                  isActive: !0
                }
              }
            }
          });
          if (!C)
            throw new Error("LOAN_COPY_NOT_FOUND");
          if (C.status !== "AVAILABLE")
            throw new Error("LOAN_COPY_UNAVAILABLE");
          if (!C.book.isActive)
            throw new Error("LOAN_BOOK_INACTIVE");
          const _ = N_(o, l.loanPeriodDays), O = await s.loan.create({
            data: {
              ...i === "STUDENT" ? { studentId: r } : { professorId: r },
              copyId: C.id,
              librarianId: t,
              loanDate: o,
              dueDate: _,
              status: "IN_PROGRESS",
              renewalCount: 0,
              loanPeriodDaysAtLoan: l.loanPeriodDays
            },
            select: {
              id: !0,
              status: !0,
              loanDate: !0,
              dueDate: !0,
              renewalCount: !0,
              copy: {
                select: {
                  inventoryCode: !0,
                  book: {
                    select: {
                      title: !0
                    }
                  }
                }
              }
            }
          });
          if ((await s.copy.updateMany({
            where: {
              id: C.id,
              status: "AVAILABLE"
            },
            data: {
              status: "LOANED"
            }
          })).count !== 1)
            throw new Error("LOAN_COPY_UNAVAILABLE");
          return {
            ...O,
            reader: {
              id: c.id,
              name: c.person.name,
              type: i
            }
          };
        },
        {
          isolationLevel: Ro.Serializable
        }
      );
    } catch (s) {
      if (s instanceof Error && s.message === "LOAN_READER_HAS_OVERDUE") {
        const c = i === "STUDENT" ? { studentId: r } : { professorId: r };
        if (!await T.readerBlock.findFirst({
          where: { ...c, unblockedAt: null },
          select: { id: !0 }
        }))
          try {
            await T.readerBlock.create({
              data: {
                ...c,
                source: "OVERDUE",
                blockedAt: /* @__PURE__ */ new Date(),
                reason: "Empréstimo(s) em atraso"
              }
            });
          } catch (l) {
            if (!mu(l) || l.code !== "P2002")
              throw l;
          }
      }
      throw s instanceof Error && s.message.startsWith("LOAN_") ? s : mu(s) && ["P2002", "P2034"].includes(s.code) ? new Error("LOAN_COPY_UNAVAILABLE") : s;
    }
  }
  async searchOngoingLoans(e) {
    const t = M_.safeParse(e);
    if (!t.success)
      throw new Error("LOAN_SEARCH_INPUT_INVALID");
    const n = t.data, r = [];
    return n.name && r.push({
      OR: [
        { student: { person: { name: { contains: n.name } } } },
        { professor: { person: { name: { contains: n.name } } } }
      ]
    }), n.registrationNumber && r.push({
      OR: [
        {
          student: {
            registrationNumber: { contains: n.registrationNumber }
          }
        },
        {
          professor: {
            registrationNumber: { contains: n.registrationNumber }
          }
        }
      ]
    }), T.loan.findMany({
      where: {
        status: "IN_PROGRESS",
        ...r.length > 0 ? { AND: r } : {},
        ...(n.inventoryCode || n.title) && {
          copy: {
            ...n.inventoryCode && {
              inventoryCode: { contains: n.inventoryCode }
            },
            ...n.title && {
              book: { title: { contains: n.title } }
            }
          }
        }
      },
      orderBy: [{ dueDate: "asc" }, { loanDate: "desc" }],
      select: {
        id: !0,
        loanDate: !0,
        dueDate: !0,
        status: !0,
        renewalCount: !0,
        student: {
          select: {
            registrationNumber: !0,
            person: { select: { name: !0 } }
          }
        },
        professor: {
          select: {
            registrationNumber: !0,
            person: { select: { name: !0 } }
          }
        },
        copy: {
          select: {
            inventoryCode: !0,
            book: { select: { title: !0 } }
          }
        }
      }
    });
  }
  async updateDueDate(e, t) {
    const n = b_.safeParse(e);
    if (!n.success) {
      const c = n.error.issues[0];
      throw new Error((c == null ? void 0 : c.message) ?? "LOAN_DUE_DATE_INPUT_INVALID");
    }
    const { loanId: r, newDueDate: i, reason: a } = n.data, o = k_(i), s = pu();
    if (o < s)
      throw new Error("LOAN_DUE_DATE_BEFORE_TODAY");
    if (o > __(s, 3))
      throw new Error("LOAN_DUE_DATE_LIMIT_EXCEEDED");
    return T.$transaction(async (c) => {
      const u = await c.loan.findUnique({
        where: { id: r },
        select: {
          id: !0,
          loanDate: !0,
          dueDate: !0,
          status: !0
        }
      });
      if (!u)
        throw new Error("LOAN_NOT_FOUND");
      if (u.status !== "IN_PROGRESS")
        throw new Error("LOAN_NOT_IN_PROGRESS");
      if (o < v_(u.loanDate))
        throw new Error("LOAN_DUE_DATE_BEFORE_LOAN_DATE");
      if ((await c.loan.updateMany({
        where: {
          id: u.id,
          status: "IN_PROGRESS"
        },
        data: {
          dueDate: o
        }
      })).count !== 1)
        throw new Error("LOAN_NOT_IN_PROGRESS");
      return await c.loanNotification.updateMany({
        where: {
          loanId: u.id,
          dueDate: u.dueDate,
          status: "PENDING"
        },
        data: {
          status: "UNDELIVERED",
          failureReason: "A data de devolução foi alterada; aviso anterior substituído."
        }
      }), await c.loanDueDateChange.create({
        data: {
          loanId: u.id,
          librarianId: t,
          previousDueDate: u.dueDate,
          newDueDate: o,
          reason: a
        }
      }), {
        loanId: u.id,
        previousDueDate: u.dueDate,
        newDueDate: o,
        reason: a
      };
    });
  }
}
const L_ = [
  {
    profile: Dc.STUDENT,
    loanPeriodDays: 30,
    maxSimultaneousLoans: 3,
    maxRenewals: 2,
    renewalPeriodDays: 15,
    blockingDaysPerOverdueDay: 2
  },
  {
    profile: Dc.PROFESSOR,
    loanPeriodDays: 60,
    maxSimultaneousLoans: 5,
    maxRenewals: 4,
    renewalPeriodDays: 30,
    blockingDaysPerOverdueDay: 2
  }
];
async function S_(A) {
  await A.$transaction(async (e) => {
    for (const t of L_)
      await e.loanRule.upsert({
        where: { profile: t.profile },
        create: t,
        update: {}
      });
  });
}
function U_(A, e) {
  tA.handle("loan-rules:list", async (t) => (await oA(t), A.listRules())), tA.handle("loan-rules:update", async (t, n) => {
    const r = await oA(t);
    return A.updateRule(n, r);
  }), tA.handle("loan:create", async (t, n) => {
    const r = await oA(t);
    return e.createLoan(n, r);
  }), tA.handle("loan:search-ongoing", async (t, n) => (await oA(t), e.searchOngoingLoans(n))), tA.handle("loan:update-due-date", async (t, n) => {
    const r = await oA(t);
    return e.updateDueDate(n, r);
  });
}
const R_ = yA({
  readerId: G().uuid("USER_DETAILS_ID_INVALID"),
  readerType: De(["STUDENT", "PROFESSOR"], {
    message: "USER_DETAILS_TYPE_INVALID"
  })
}).strict(), T_ = G().trim().min(1, "USER_SEARCH_CPF_INVALID").regex(/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/, "USER_SEARCH_CPF_INVALID").transform((A) => A.replace(/[.-]/g, "")), Lf = yA({
  name: G().trim().min(2, "USER_SEARCH_NAME_TOO_SHORT").max(120, "USER_SEARCH_NAME_TOO_LONG").optional(),
  registrationNumber: G().trim().min(1, "USER_SEARCH_REGISTRATION_INVALID").max(40, "USER_SEARCH_REGISTRATION_INVALID").optional(),
  cpf: T_.optional(),
  type: De(["STUDENT", "PROFESSOR"]).optional(),
  status: De(["ACTIVE", "BLOCKED"]).optional()
}).strict().refine(
  (A) => !!(A.name || A.registrationNumber || A.cpf),
  { message: "USER_SEARCH_CRITERIA_REQUIRED" }
);
function P_() {
  const A = /* @__PURE__ */ new Date();
  return new Date(A.getFullYear(), A.getMonth(), A.getDate());
}
class G_ {
  async getUserDetails(e) {
    var w, B;
    const t = R_.safeParse(e);
    if (!t.success)
      throw new Error(
        ((w = t.error.issues[0]) == null ? void 0 : w.message) ?? "USER_DETAILS_INPUT_INVALID"
      );
    const { readerId: n, readerType: r } = t.data, i = r === "STUDENT" ? await T.student.findUnique({
      where: { id: n },
      select: {
        id: !0,
        registrationNumber: !0,
        course: !0,
        isActive: !0,
        readerBlocks: { orderBy: { blockedAt: "asc" }, select: { id: !0, source: !0, reason: !0, blockedAt: !0, unblockedAt: !0, endedBy: { select: { person: { select: { name: !0 } } } } } },
        person: { select: { name: !0, cpf: !0, email: !0 } },
        loans: {
          where: { status: "IN_PROGRESS" },
          orderBy: [{ dueDate: "asc" }, { loanDate: "desc" }],
          select: {
            id: !0,
            loanDate: !0,
            dueDate: !0,
            renewalCount: !0,
            copy: {
              select: {
                inventoryCode: !0,
                book: { select: { title: !0 } }
              }
            }
          }
        }
      }
    }) : await T.professor.findUnique({
      where: { id: n },
      select: {
        id: !0,
        registrationNumber: !0,
        department: !0,
        isActive: !0,
        readerBlocks: { orderBy: { blockedAt: "asc" }, select: { id: !0, source: !0, reason: !0, blockedAt: !0, unblockedAt: !0, endedBy: { select: { person: { select: { name: !0 } } } } } },
        person: { select: { name: !0, cpf: !0, email: !0 } },
        loans: {
          where: { status: "IN_PROGRESS" },
          orderBy: [{ dueDate: "asc" }, { loanDate: "desc" }],
          select: {
            id: !0,
            loanDate: !0,
            dueDate: !0,
            renewalCount: !0,
            copy: {
              select: {
                inventoryCode: !0,
                book: { select: { title: !0 } }
              }
            }
          }
        }
      }
    });
    if (!i) throw new Error("USER_DETAILS_NOT_FOUND");
    const a = await T.loanRule.findUnique({
      where: { profile: r },
      select: { maxSimultaneousLoans: !0 }
    });
    if (!a) throw new Error("USER_DETAILS_RULE_NOT_FOUND");
    const o = r === "STUDENT" ? { studentId: n } : { professorId: n }, s = await Promise.all(
      i.readerBlocks.map(async (C) => {
        var O;
        const _ = C.source === "OVERDUE" ? await T.loan.findMany({
          where: {
            ...o,
            loanDate: { lte: C.blockedAt },
            dueDate: { lt: C.blockedAt },
            OR: [{ returnedAt: null }, { returnedAt: { gte: C.blockedAt } }]
          },
          select: { id: !0, dueDate: !0, copy: { select: { inventoryCode: !0, book: { select: { title: !0 } } } } },
          orderBy: { dueDate: "asc" }
        }) : [];
        return {
          blockedAt: C.blockedAt,
          unlockedAt: C.unblockedAt,
          unlockedBy: ((O = C.endedBy) == null ? void 0 : O.person.name) ?? null,
          reason: C.reason,
          source: C.source,
          sourceLoans: _
        };
      })
    ), c = i.readerBlocks.find((C) => C.unblockedAt === null) ?? null, u = (c == null ? void 0 : c.source) === "OVERDUE" ? ((B = s.find((C) => C.blockedAt.getTime() === c.blockedAt.getTime())) == null ? void 0 : B.sourceLoans) ?? [] : [], l = P_(), d = i.loans.map((C) => ({
      ...C,
      situation: C.dueDate < l ? "OVERDUE" : "ON_TIME"
    }));
    return {
      id: i.id,
      type: r,
      name: i.person.name,
      cpf: i.person.cpf,
      email: i.person.email,
      registrationNumber: i.registrationNumber,
      additionalInfo: "course" in i ? i.course : i.department,
      status: c ? "BLOCKED" : "ACTIVE",
      blockedAt: (c == null ? void 0 : c.blockedAt) ?? null,
      blockReason: (c == null ? void 0 : c.reason) ?? null,
      blockSource: (c == null ? void 0 : c.source) ?? null,
      overdueLoans: u,
      loans: d,
      ongoingLoanCount: d.length,
      maxSimultaneousLoans: a.maxSimultaneousLoans,
      blockHistory: s
    };
  }
  async searchUsers(e) {
    const t = Lf.safeParse(e);
    if (!t.success) {
      const a = t.error.issues[0];
      throw (a == null ? void 0 : a.message) === "USER_SEARCH_CRITERIA_REQUIRED" ? new Error("USER_SEARCH_CRITERIA_REQUIRED") : (a == null ? void 0 : a.message) === "USER_SEARCH_NAME_TOO_SHORT" ? new Error("USER_SEARCH_NAME_TOO_SHORT") : (a == null ? void 0 : a.path[0]) === "cpf" ? new Error("USER_SEARCH_CPF_INVALID") : (a == null ? void 0 : a.path[0]) === "registrationNumber" ? new Error("USER_SEARCH_REGISTRATION_INVALID") : (a == null ? void 0 : a.path[0]) === "type" || (a == null ? void 0 : a.path[0]) === "status" ? new Error("USER_SEARCH_FILTER_INVALID") : new Error("USER_SEARCH_FILTERS_INVALID");
    }
    const n = t.data, r = n.type ? [n.type] : ["STUDENT", "PROFESSOR"];
    return (await Promise.all(
      r.map(async (a) => a === "STUDENT" ? (await T.student.findMany({
        where: {
          ...n.registrationNumber ? { registrationNumber: n.registrationNumber } : {},
          ...n.status === "BLOCKED" ? { readerBlocks: { some: { unblockedAt: null } } } : n.status === "ACTIVE" ? { readerBlocks: { none: { unblockedAt: null } } } : {},
          person: {
            ...n.name ? { name: { contains: n.name } } : {},
            ...n.cpf ? { cpf: n.cpf } : {}
          }
        },
        select: {
          id: !0,
          registrationNumber: !0,
          person: { select: { name: !0 } },
          readerBlocks: { where: { unblockedAt: null }, select: { blockedAt: !0, reason: !0 } }
        }
      })).map((c) => {
        var u, l;
        return {
          id: c.id,
          name: c.person.name,
          type: "STUDENT",
          registrationNumber: c.registrationNumber,
          status: c.readerBlocks.length ? "BLOCKED" : "ACTIVE",
          blockedAt: ((u = c.readerBlocks[0]) == null ? void 0 : u.blockedAt) ?? null,
          blockReason: ((l = c.readerBlocks[0]) == null ? void 0 : l.reason) ?? null
        };
      }) : (await T.professor.findMany({
        where: {
          ...n.registrationNumber ? { registrationNumber: n.registrationNumber } : {},
          ...n.status === "BLOCKED" ? { readerBlocks: { some: { unblockedAt: null } } } : n.status === "ACTIVE" ? { readerBlocks: { none: { unblockedAt: null } } } : {},
          person: {
            ...n.name ? { name: { contains: n.name } } : {},
            ...n.cpf ? { cpf: n.cpf } : {}
          }
        },
        select: {
          id: !0,
          registrationNumber: !0,
          person: { select: { name: !0 } },
          readerBlocks: { where: { unblockedAt: null }, select: { blockedAt: !0, reason: !0 } }
        }
      })).map((s) => {
        var c, u;
        return {
          id: s.id,
          name: s.person.name,
          type: "PROFESSOR",
          registrationNumber: s.registrationNumber,
          status: s.readerBlocks.length ? "BLOCKED" : "ACTIVE",
          blockedAt: ((c = s.readerBlocks[0]) == null ? void 0 : c.blockedAt) ?? null,
          blockReason: ((u = s.readerBlocks[0]) == null ? void 0 : u.reason) ?? null
        };
      }))
    )).flat().sort((a, o) => a.name.localeCompare(o.name, "pt-BR"));
  }
}
function F_(A, e, t) {
  tA.handle("user:search", async (n, r) => (await oA(n), A.searchUsers(r))), tA.handle("user:details", async (n, r) => (await oA(n), A.getUserDetails(r))), tA.handle("user:search-blocked", async (n, r) => (await oA(n), e.searchBlockedReaders(r))), tA.handle("user:unlock", async (n, r) => {
    const i = await oA(n);
    return e.unlockReader(r, i);
  }), tA.handle("user:search-for-block", async (n, r) => (await oA(n), t.searchReaders(r))), tA.handle("user:block-reader", async (n, r) => {
    const i = await oA(n);
    return t.blockReader(r, i);
  });
}
const Y_ = yA({
  name: G().trim().min(2, "UNLOCK_NAME_TOO_SHORT").max(120).optional(),
  registrationNumber: G().trim().min(1).max(40).optional(),
  cpf: G().trim().regex(/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/, "UNLOCK_CPF_INVALID").transform((A) => A.replace(/[.-]/g, "")).optional(),
  type: De(["STUDENT", "PROFESSOR"]).optional()
}).strict().refine(
  (A) => !!(A.name || A.registrationNumber || A.cpf),
  {
    message: "UNLOCK_SEARCH_CRITERIA_REQUIRED"
  }
), H_ = yA({
  readerId: G().uuid("UNLOCK_READER_ID_INVALID"),
  readerType: De(["STUDENT", "PROFESSOR"], {
    message: "UNLOCK_READER_TYPE_INVALID"
  })
}).strict();
function K_() {
  const A = /* @__PURE__ */ new Date();
  return new Date(A.getFullYear(), A.getMonth(), A.getDate());
}
class q_ {
  async searchBlockedReaders(e) {
    var a;
    const t = Y_.safeParse(e);
    if (!t.success)
      throw new Error(
        ((a = t.error.issues[0]) == null ? void 0 : a.message) ?? "UNLOCK_SEARCH_FILTERS_INVALID"
      );
    const n = t.data, r = n.type ? [n.type] : ["STUDENT", "PROFESSOR"];
    return (await Promise.all(
      r.map(async (o) => {
        const s = {
          ...n.name ? { name: { contains: n.name } } : {},
          ...n.cpf ? { cpf: n.cpf } : {}
        }, c = {
          readerBlocks: { some: { unblockedAt: null } },
          ...n.registrationNumber ? { registrationNumber: n.registrationNumber } : {},
          person: s
        };
        return o === "STUDENT" ? (await T.student.findMany({
          where: c,
          select: {
            id: !0,
            registrationNumber: !0,
            person: { select: { name: !0 } },
            readerBlocks: {
              where: { unblockedAt: null },
              select: {
                id: !0,
                source: !0,
                reason: !0,
                blockedAt: !0
              }
            }
          }
        })).map((d) => ({
          id: d.id,
          blockId: d.readerBlocks[0].id,
          name: d.person.name,
          type: "STUDENT",
          registrationNumber: d.registrationNumber,
          source: d.readerBlocks[0].source,
          reason: d.readerBlocks[0].reason,
          blockedAt: d.readerBlocks[0].blockedAt
        })) : (await T.professor.findMany({
          where: c,
          select: {
            id: !0,
            registrationNumber: !0,
            person: { select: { name: !0 } },
            readerBlocks: {
              where: { unblockedAt: null },
              select: { id: !0, source: !0, reason: !0, blockedAt: !0 }
            }
          }
        })).map((l) => ({
          id: l.id,
          blockId: l.readerBlocks[0].id,
          name: l.person.name,
          type: "PROFESSOR",
          registrationNumber: l.registrationNumber,
          source: l.readerBlocks[0].source,
          reason: l.readerBlocks[0].reason,
          blockedAt: l.readerBlocks[0].blockedAt
        }));
      })
    )).flat().sort((o, s) => o.name.localeCompare(s.name, "pt-BR"));
  }
  async unlockReader(e, t) {
    var o;
    const n = H_.safeParse(e);
    if (!n.success)
      throw new Error(
        ((o = n.error.issues[0]) == null ? void 0 : o.message) ?? "UNLOCK_INPUT_INVALID"
      );
    const { readerId: r, readerType: i } = n.data, a = K_();
    return T.$transaction(
      async (s) => {
        const c = i === "STUDENT" ? await s.student.findUnique({
          where: { id: r },
          select: { id: !0, person: { select: { name: !0 } } }
        }) : await s.professor.findUnique({
          where: { id: r },
          select: { id: !0, person: { select: { name: !0 } } }
        });
        if (!c) throw new Error("UNLOCK_READER_NOT_FOUND");
        const u = await s.readerBlock.findFirst({
          where: {
            ...i === "STUDENT" ? { studentId: r } : { professorId: r },
            unblockedAt: null
          },
          orderBy: { blockedAt: "desc" }
        });
        if (!u) throw new Error("UNLOCK_READER_NOT_BLOCKED");
        if (await s.loan.findFirst({
          where: {
            ...i === "STUDENT" ? { studentId: r } : { professorId: r },
            status: "IN_PROGRESS",
            dueDate: { lt: a }
          },
          select: { id: !0 }
        })) throw new Error("UNLOCK_READER_HAS_OVERDUE");
        if ((await s.readerBlock.updateMany({
          where: { id: u.id, unblockedAt: null },
          data: { unblockedAt: /* @__PURE__ */ new Date(), endedByLibrarianId: t }
        })).count !== 1) throw new Error("UNLOCK_READER_STATE_CHANGED");
        return {
          id: u.id,
          blockedAt: u.blockedAt,
          unlockedAt: /* @__PURE__ */ new Date(),
          reason: u.reason,
          source: u.source,
          reader: { id: c.id, name: c.person.name, type: i }
        };
      },
      { isolationLevel: Ro.Serializable }
    );
  }
}
const J_ = 24 * 60 * 60 * 1e3, $_ = 5;
function na(A) {
  return new Date(A.getFullYear(), A.getMonth(), A.getDate());
}
function Iu(A, e) {
  const t = Date.UTC(A.getFullYear(), A.getMonth(), A.getDate()), n = Date.UTC(e.getFullYear(), e.getMonth(), e.getDate());
  return Math.round((n - t) / J_);
}
function Bu(A) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(A.trim());
}
async function x_(A) {
  const e = new Date(A);
  return e.setDate(e.getDate() + 3), T.loan.findMany({
    where: {
      status: "IN_PROGRESS",
      dueDate: { lte: e }
    },
    select: {
      id: !0,
      dueDate: !0,
      student: { select: { person: { select: { name: !0, email: !0 } } } },
      professor: {
        select: { person: { select: { name: !0, email: !0 } } }
      },
      copy: {
        select: {
          inventoryCode: !0,
          book: { select: { title: !0 } }
        }
      }
    }
  });
}
class j_ {
  constructor() {
    v(this, "running", !1);
  }
  async listUndelivered() {
    return T.loanNotification.findMany({
      where: { status: { in: ["PENDING", "UNDELIVERED"] } },
      orderBy: [{ createdAt: "desc" }],
      include: {
        loan: {
          select: {
            status: !0,
            student: { select: { person: { select: { name: !0 } } } },
            professor: { select: { person: { select: { name: !0 } } } },
            copy: {
              select: {
                inventoryCode: !0,
                book: { select: { title: !0 } }
              }
            }
          }
        }
      }
    });
  }
  async checkAndSend() {
    var i, a, o, s;
    if (this.running) return { sent: 0, pending: 0, failed: !1 };
    this.running = !0;
    let e = 0, t = 0, n = !1;
    const r = /* @__PURE__ */ new Set();
    try {
      const c = na(/* @__PURE__ */ new Date()), u = this.maxAttempts(), l = await x_(c);
      for (const w of l) {
        const B = Iu(c, na(w.dueDate)), C = B < 0 ? "OVERDUE" : "DUE_SOON";
        if (C === "DUE_SOON" && B > 3) continue;
        const _ = ((i = w.student) == null ? void 0 : i.person) ?? ((a = w.professor) == null ? void 0 : a.person);
        if (!_) continue;
        const O = await T.loanNotification.upsert({
          where: {
            loanId_dueDate_type: {
              loanId: w.id,
              dueDate: w.dueDate,
              type: C
            }
          },
          create: {
            loanId: w.id,
            dueDate: w.dueDate,
            type: C,
            recipient: _.email,
            status: "PENDING"
          },
          update: {}
        });
        if (O.status === "SENT" || O.attempts >= u) {
          O.status !== "SENT" && t++;
          continue;
        }
        if (r.add(O.id), !Bu(_.email)) {
          await T.loanNotification.update({
            where: { id: O.id },
            data: {
              recipient: _.email,
              status: "PENDING",
              failureReason: "Leitor sem e-mail válido cadastrado."
            }
          }), t++;
          continue;
        }
        try {
          await this.sendEmail({
            to: _.email,
            readerName: _.name,
            bookTitle: w.copy.book.title,
            inventoryCode: w.copy.inventoryCode,
            dueDate: w.dueDate,
            type: C,
            daysRemaining: B,
            daysOverdue: Math.max(0, -B)
          }), await T.loanNotification.update({
            where: { id: O.id },
            data: {
              recipient: _.email,
              status: "SENT",
              attempts: { increment: 1 },
              lastAttemptAt: /* @__PURE__ */ new Date(),
              sentAt: /* @__PURE__ */ new Date(),
              failureReason: null
            }
          }), e++;
        } catch (Q) {
          const R = O.attempts + 1, $ = Q instanceof Error ? Q.message : String(Q);
          await T.loanNotification.update({
            where: { id: O.id },
            data: {
              recipient: _.email,
              attempts: R,
              lastAttemptAt: /* @__PURE__ */ new Date(),
              status: R >= u ? "UNDELIVERED" : "PENDING",
              failureReason: $.slice(0, 1e3)
            }
          }), t++, n = !0;
        }
      }
      const d = await T.loanNotification.findMany({
        where: { status: "PENDING", attempts: { gt: 0, lt: u } },
        include: {
          loan: {
            select: {
              status: !0,
              dueDate: !0,
              student: {
                select: { person: { select: { name: !0, email: !0 } } }
              },
              professor: {
                select: { person: { select: { name: !0, email: !0 } } }
              },
              copy: {
                select: {
                  inventoryCode: !0,
                  book: { select: { title: !0 } }
                }
              }
            }
          }
        }
      });
      for (const w of d) {
        if (r.has(w.id) || w.loan.status !== "IN_PROGRESS" || w.loan.dueDate.getTime() !== w.dueDate.getTime())
          continue;
        const B = ((o = w.loan.student) == null ? void 0 : o.person) ?? ((s = w.loan.professor) == null ? void 0 : s.person);
        if (!(!B || !Bu(B.email)))
          try {
            const C = Iu(
              c,
              na(w.dueDate)
            );
            await this.sendEmail({
              to: B.email,
              readerName: B.name,
              bookTitle: w.loan.copy.book.title,
              inventoryCode: w.loan.copy.inventoryCode,
              dueDate: w.dueDate,
              type: w.type,
              daysRemaining: C,
              daysOverdue: Math.max(0, -C)
            }), await T.loanNotification.update({
              where: { id: w.id },
              data: {
                recipient: B.email,
                status: "SENT",
                attempts: { increment: 1 },
                lastAttemptAt: /* @__PURE__ */ new Date(),
                sentAt: /* @__PURE__ */ new Date(),
                failureReason: null
              }
            }), e++, t = Math.max(0, t - 1);
          } catch (C) {
            const _ = w.attempts + 1;
            await T.loanNotification.update({
              where: { id: w.id },
              data: {
                recipient: B.email,
                attempts: _,
                lastAttemptAt: /* @__PURE__ */ new Date(),
                status: _ >= u ? "UNDELIVERED" : "PENDING",
                failureReason: (C instanceof Error ? C.message : String(C)).slice(0, 1e3)
              }
            }), n = !0;
          }
      }
      return { sent: e, pending: t, failed: n };
    } finally {
      this.running = !1;
    }
  }
  maxAttempts() {
    const e = Number(process.env.BREVO_MAX_ATTEMPTS);
    return Number.isInteger(e) && e > 0 ? e : $_;
  }
  async sendEmail(e) {
    const t = process.env.BREVO_API_KEY, n = process.env.BREVO_SENDER_EMAIL, r = process.env.BREVO_SENDER_NAME || "Biblioteca";
    if (!t || !n) throw new Error("BREVO_NOT_CONFIGURED");
    const i = new Intl.DateTimeFormat("pt-BR").format(
      e.dueDate
    ), a = e.type === "OVERDUE" ? `Empréstimo em atraso: ${e.bookTitle}` : `Devolução próxima: ${e.bookTitle}`, o = e.type === "OVERDUE" ? `Este empréstimo está em atraso há ${e.daysOverdue} dia(s). Enquanto houver atraso, você fica impedido(a) de realizar novos empréstimos e renovações.` : `Faltam ${e.daysRemaining} dia(s) para a devolução.`, s = `<p>Olá, ${vr(e.readerName)}.</p><p>${vr(o)}</p><ul><li>Livro: ${vr(e.bookTitle)}</li><li>Código de tombo: ${vr(e.inventoryCode)}</li><li>Data prevista para devolução: ${i}</li></ul>`, c = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": t,
        "content-type": "application/json"
      },
      body: JSON.stringify({
        sender: { name: r, email: n },
        to: [{ email: e.to, name: e.readerName }],
        subject: a,
        htmlContent: s
      }),
      signal: AbortSignal.timeout(15e3)
    });
    if (!c.ok) {
      const u = (await c.text()).slice(0, 700);
      throw new Error(`BREVO_HTTP_${c.status}:${u}`);
    }
  }
}
function vr(A) {
  return A.replace(
    /[&<>"']/g,
    (e) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[e]
  );
}
function z_(A) {
  tA.handle("loan-notifications:list-undelivered", async (e) => (await oA(e), A.listUndelivered()));
}
const V_ = Lf, Z_ = yA({
  readerId: G().uuid("READER_BLOCK_ID_INVALID"),
  readerType: De(["STUDENT", "PROFESSOR"], {
    message: "READER_BLOCK_TYPE_INVALID"
  }),
  reason: G().trim().min(1, "READER_BLOCK_REASON_REQUIRED").max(2e3, "READER_BLOCK_REASON_TOO_LONG").refine(
    (A) => /[\p{L}\p{N}]/u.test(A),
    "READER_BLOCK_REASON_INVALID"
  )
}).strict();
class X_ {
  async searchReaders(e) {
    var a;
    const t = V_.safeParse(e);
    if (!t.success)
      throw new Error(
        ((a = t.error.issues[0]) == null ? void 0 : a.message) ?? "READER_BLOCK_SEARCH_INVALID"
      );
    const n = t.data, r = n.type ? [n.type] : ["STUDENT", "PROFESSOR"];
    return (await Promise.all(
      r.map(async (o) => {
        const s = {
          isActive: !0,
          ...n.registrationNumber ? { registrationNumber: n.registrationNumber } : {},
          person: {
            ...n.name ? { name: { contains: n.name } } : {},
            ...n.cpf ? { cpf: n.cpf } : {}
          }
        };
        return o === "STUDENT" ? (await T.student.findMany({
          where: s,
          select: {
            id: !0,
            registrationNumber: !0,
            person: { select: { name: !0 } },
            readerBlocks: {
              where: { unblockedAt: null },
              select: {
                id: !0,
                blockedAt: !0,
                reason: !0,
                source: !0
              }
            }
          }
        })).filter(
          (l) => n.status === void 0 || n.status === "BLOCKED" == l.readerBlocks.length > 0
        ).map((l) => {
          var d, w, B;
          return {
            id: l.id,
            name: l.person.name,
            type: "STUDENT",
            registrationNumber: l.registrationNumber,
            status: l.readerBlocks.length ? "BLOCKED" : "ACTIVE",
            blockedAt: ((d = l.readerBlocks[0]) == null ? void 0 : d.blockedAt) ?? null,
            blockReason: ((w = l.readerBlocks[0]) == null ? void 0 : w.reason) ?? null,
            blockSource: ((B = l.readerBlocks[0]) == null ? void 0 : B.source) ?? null
          };
        }) : (await T.professor.findMany({
          where: s,
          select: {
            id: !0,
            registrationNumber: !0,
            person: { select: { name: !0 } },
            readerBlocks: {
              where: { unblockedAt: null },
              select: { id: !0, blockedAt: !0, reason: !0, source: !0 }
            }
          }
        })).filter(
          (u) => n.status === void 0 || n.status === "BLOCKED" == u.readerBlocks.length > 0
        ).map((u) => {
          var l, d, w;
          return {
            id: u.id,
            name: u.person.name,
            type: "PROFESSOR",
            registrationNumber: u.registrationNumber,
            status: u.readerBlocks.length ? "BLOCKED" : "ACTIVE",
            blockedAt: ((l = u.readerBlocks[0]) == null ? void 0 : l.blockedAt) ?? null,
            blockReason: ((d = u.readerBlocks[0]) == null ? void 0 : d.reason) ?? null,
            blockSource: ((w = u.readerBlocks[0]) == null ? void 0 : w.source) ?? null
          };
        });
      })
    )).flat().sort((o, s) => o.name.localeCompare(s.name, "pt-BR"));
  }
  async blockReader(e, t) {
    var o;
    const n = Z_.safeParse(e);
    if (!n.success)
      throw new Error(
        ((o = n.error.issues[0]) == null ? void 0 : o.message) ?? "READER_BLOCK_INPUT_INVALID"
      );
    const { readerId: r, readerType: i, reason: a } = n.data;
    try {
      return await T.$transaction(
        async (s) => {
          const c = i === "STUDENT" ? await s.student.findUnique({
            where: { id: r },
            select: {
              id: !0,
              registrationNumber: !0,
              isActive: !0,
              person: { select: { name: !0 } }
            }
          }) : await s.professor.findUnique({
            where: { id: r },
            select: {
              id: !0,
              registrationNumber: !0,
              isActive: !0,
              person: { select: { name: !0 } }
            }
          });
          if (!c) throw new Error("READER_BLOCK_NOT_FOUND");
          if (!c.isActive) throw new Error("READER_BLOCK_NOT_ELIGIBLE");
          const u = i === "STUDENT" ? { studentId: r } : { professorId: r };
          if (await s.readerBlock.findFirst({
            where: { ...u, unblockedAt: null },
            select: { id: !0 }
          })) throw new Error("READER_ALREADY_BLOCKED");
          return {
            ...await s.readerBlock.create({
              data: {
                ...u,
                source: "MANUAL",
                createdByLibrarianId: t,
                blockedAt: /* @__PURE__ */ new Date(),
                reason: a
              },
              select: { id: !0, source: !0, reason: !0, blockedAt: !0 }
            }),
            reader: {
              id: c.id,
              name: c.person.name,
              type: i,
              registrationNumber: c.registrationNumber,
              status: "BLOCKED"
            }
          };
        },
        { isolationLevel: Ro.Serializable }
      );
    } catch (s) {
      throw s instanceof Error && s.message.startsWith("READER_") ? s : typeof s == "object" && s !== null && "code" in s && ["P2002", "P2034"].includes(String(s.code)) ? new Error("READER_ALREADY_BLOCKED") : s;
    }
  }
}
const W_ = Wf(import.meta.url), { config: Av } = W_("dotenv"), Sf = new Tk(), ev = new Kk(), tv = new xk(), nv = new Vk(), rv = new t_(), iv = new s_(), av = new Q_(), ov = new O_(), sv = new G_(), cv = new q_(), uv = new X_(), Uf = new j_(), Rf = aA.dirname(Ku(import.meta.url));
function Tf(A) {
  return `file:${A.replace(/\\/g, "/")}`;
}
function lv(A) {
  if (!A.startsWith("file:")) return A;
  const e = A.slice(5), t = e.indexOf("?"), n = t === -1 ? e : e.slice(0, t), r = t === -1 ? "" : e.slice(t), i = aA.isAbsolute(n) ? n : aA.resolve(IA.getAppPath(), n);
  return `${Tf(i)}${r}`;
}
process.env.APP_ROOT = aA.join(Rf, "..");
const oo = process.env.VITE_DEV_SERVER_URL, yv = aA.join(process.env.APP_ROOT, "dist-electron"), Pf = aA.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = oo ? aA.join(process.env.APP_ROOT, "public") : Pf;
IA.isPackaged || IA.commandLine.appendSwitch("remote-debugging-port", "9222");
let Fe;
function Gf() {
  Fe = new Yu({
    title: "Libapp",
    autoHideMenuBar: !0,
    webPreferences: {
      preload: aA.join(Rf, "preload.mjs"),
      contextIsolation: !0,
      nodeIntegration: !1,
      sandbox: !0
    }
  }), Fe.maximize();
  const A = Fe.webContents.id;
  Fe.on("closed", () => {
    bt(A), Fe = null;
  }), oo ? Fe.loadURL(oo) : Fe.loadFile(aA.join(Pf, "index.html"));
}
IA.on("window-all-closed", () => {
  process.platform !== "darwin" && (IA.quit(), Fe = null);
});
IA.on("activate", () => {
  Yu.getAllWindows().length === 0 && Gf();
});
u_(Sf);
l_(ev);
g_(tv);
d_(nv);
f_(rv);
w_(iv);
U_(av, ov);
F_(sv, cv, uv);
z_(Uf);
IA.whenReady().then(async () => {
  Hf.setApplicationMenu(null);
  const A = IA.isPackaged ? aA.join(IA.getPath("userData"), ".env") : aA.join(IA.getAppPath(), ".env");
  Av({ path: A });
  const e = process.env.DATABASE_URL, t = aA.join(
    IA.getPath("userData"),
    "lib-app.db"
  ), n = IA.isPackaged ? Tf(t) : e && lv(e);
  if (!n)
    throw new Error("DATABASE_URL is required while running in development.");
  if (IA.isPackaged)
    await aa(aA.dirname(t), { recursive: !0 });
  else if (e != null && e.startsWith("file:")) {
    const o = e.slice(5).split("?")[0], s = aA.isAbsolute(o) ? o : aA.resolve(IA.getAppPath(), o);
    await aa(aA.dirname(s), { recursive: !0 });
  }
  await WE(n);
  const r = IA.isPackaged ? aA.join(IA.getAppPath(), "prisma", "migrations") : aA.resolve(IA.getAppPath(), "prisma", "migrations");
  await Ay(r), await S_(T);
  const i = () => {
    Uf.checkAndSend().then((o) => {
      (o.sent || o.pending || o.failed) && console.info("Loan notification check completed:", o);
    }).catch((o) => {
      console.error("Loan notification check failed:", o);
    });
  };
  i(), setInterval(i, 60 * 60 * 1e3), await Sf.provisionInitialLibrarian({
    name: process.env.INITIAL_LIBRARIAN_NAME,
    email: process.env.INITIAL_LIBRARIAN_EMAIL,
    cpf: process.env.INITIAL_LIBRARIAN_CPF,
    accessCode: process.env.INITIAL_LIBRARIAN_ACCESS_CODE,
    password: process.env.INITIAL_LIBRARIAN_PASSWORD
  }) && console.info(
    "Created the initial librarian account from the provisioning environment."
  ), Gf();
}).catch((A) => {
  console.error("Failed to initialize the SQLite database:", A);
  const e = A instanceof Error ? A.message : String(A), t = e.startsWith("INITIAL_LIBRARIAN_");
  Fu.showErrorBox(
    "Biblioteca IFCE",
    t ? `The database is empty and the initial librarian could not be created. Configure INITIAL_LIBRARIAN_NAME, INITIAL_LIBRARIAN_EMAIL,INITIAL_LIBRARIAN_CPF, INITIAL_LIBRARIAN_ACCESS_CODE, and INITIAL_LIBRARIAN_PASSWORD in ${IA.isPackaged ? aA.join(IA.getPath("userData"), ".env") : aA.join(IA.getAppPath(), ".env")}. Restart the app after saving the file. (${e})` : `The application could not initialize its SQLite database. (${e})`
  ), IA.quit();
});
export {
  yv as MAIN_DIST,
  Pf as RENDERER_DIST,
  oo as VITE_DEV_SERVER_URL
};
