import {
  R as j,
  r as B,
  O as Ce,
  I as H,
  af as U,
  ap as L,
  m as k,
  n as s,
  X as l,
  ac as b,
  a$ as W,
  o as w,
  aa as D,
  ak as le,
  al as ie,
  b2 as Se,
  b3 as G,
  b4 as Y,
  K as re,
  aw as Ie,
  b5 as $e,
  M as N,
  D as xe,
  C as ue,
  E as Oe,
  G as Be,
  a7 as Ve,
  b6 as De,
  U as de,
  b7 as ce,
  ag as Te,
  N as Me,
  Y as pe,
  T,
  ah as ne,
  W as y,
  J as r,
  H as A,
  aj as ae,
  ad as O,
  V as je,
} from "./common.modules-808d772c.js";
import {
  _ as J,
  cs as Pe,
  ct as fe,
  cu as ze,
  cv as ve,
  cw as Ae,
  cx as Ne,
  cy as Ue,
  cz as se,
  bc as Le,
  bj as Ee,
  A as Re,
  cA as Fe,
} from "./page-activity-13d9fcea.js";
import { c as Ge } from "./page-login-71cae96e.js";
window.getBuildInfo = function () {
  return {
    buildTime: "2/27/2025, 7:58:22 PM",
    branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259",
  };
};
const he = (e) => (le("data-v-3492f60f"), (e = e()), ie(), e),
  He = { class: "dialog" },
  Ze = { class: "dialog-main" },
  qe = he(() => s("div", { class: "dialog-main-content" }, null, -1)),
  Ke = he(() =>
    s(
      "div",
      { style: { width: "30px", height: "30px" } },
      [
        s(
          "svg",
          {
            xmlns: "http://www.w3.org/2000/svg",
            width: "60",
            height: "60",
            viewBox: "0 0 60 60",
            fill: "none",
          },
          [
            s("path", {
              d: "M30 57C44.9117 57 57 44.9117 57 30C57 15.0883 44.9117 3 30 3C15.0883 3 3 15.0883 3 30C3 44.9117 15.0883 57 30 57Z",
              stroke: "white",
              "stroke-width": "4",
              "stroke-linejoin": "round",
            }),
            s("path", {
              d: "M43 17L17 43",
              stroke: "white",
              "stroke-width": "4",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
            }),
            s("path", {
              d: "M17 17L43 43",
              stroke: "white",
              "stroke-width": "4",
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
            }),
          ]
        ),
      ],
      -1
    )
  ),
  We = [Ke],
  Ye = j({
    __name: "Dialog",
    props: {
      show: { type: Boolean, default: !1 },
      type: { type: String, default: "info" },
      showCancel: { type: Boolean, default: !0 },
      cancelText: { type: String, default: "取消" },
      showConfirm: { type: Boolean, default: !0 },
      confirmText: { type: String, default: "确认" },
      title: { type: String, default: "" },
      code: { type: String, default: "" },
      desc: { type: [String, Function], default: "" },
      showClose: { type: Boolean, default: !0 },
      maskClose: { type: Boolean, default: !0 },
      time: { type: Number, default: 0 },
    },
    emits: ["update:show", "cancel", "confirm"],
    setup(e, { emit: o }) {
      const n = e,
        a = B(n.time !== 0),
        t = B(!1),
        c = () => {
          n.maskClose && (t.value = !1);
        },
        h = () => {
          t.value = !1;
        },
        i = () => {
          o("update:show", !1);
        },
        u = Ce({
          time: n.time * 1e3,
          onFinish() {
            a.value = !1;
          },
        });
      return (
        H(
          () => n.show,
          (f) => {
            (t.value = f), f && n.time !== 0 && u.start();
          }
        ),
        (f, v) =>
          U(
            (w(),
            k(
              "div",
              He,
              [
                s("div", { class: "dialog-bg", onClick: c }),
                l(
                  W,
                  {
                    name: "dialogIn",
                    onAfterLeave: i,
                    "enter-active-class": "dialogIn-enter-active",
                    "leave-active-class": "dialogIn-leave-active",
                    persisted: "",
                  },
                  {
                    default: b(() => [
                      U(
                        s(
                          "div",
                          Ze,
                          [
                            qe,
                            e.showClose
                              ? (w(),
                                k(
                                  "div",
                                  {
                                    key: 0,
                                    class: "dialog-main-close",
                                    onClick: h,
                                  },
                                  We
                                ))
                              : D("v-if", !0),
                          ],
                          512
                        ),
                        [[L, t.value]]
                      ),
                    ]),
                    _: 1,
                  }
                ),
              ],
              512
            )),
            [[L, { show: e.show }]]
          )
      );
    },
  });
const Je = J(Ye, [
    ["__scopeId", "data-v-3492f60f"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Dialog/Dialog.vue",
    ],
  ]),
  Xe = (e) => {
    const o = Y(),
      { cancel: n, confirm: a, close: t, ...c } = e,
      h = document.createElement("div");
    let i;
    const u = Se(Je, {
      ...c,
      onCancel: n,
      onConfirm: a,
      "onUpdate:show"() {
        var f;
        u.component && (u.component.props.show = !1),
          t == null || t(),
          (f = i == null ? void 0 : i.unmount) == null || f.call(i);
      },
    });
    return (
      (i = {
        isUnmounted: !1,
        vm: u,
        open() {
          var f;
          document.body.appendChild(h),
            G(u, h),
            (f = u.component) != null &&
              f.props &&
              (u.component.props.show = !0),
            (u.appContext = (o == null ? void 0 : o.appContext) || null);
        },
        unmount() {
          var f, v;
          ((f = u.component) != null && f.isUnmounted) ||
            ((i.isUnmounted = !0),
            G(null, h),
            (v = h == null ? void 0 : h.parentNode) == null ||
              v.removeChild(h));
        },
      }),
      i
    );
  },
  Qe = Xe;
let et = 100;
function me(e) {
  const o = Y();
  o && Object.assign(o.proxy, e);
}
function tt() {
  const e = re({ show: !1 }),
    o = (t) => {
      e.show = t;
    },
    n = (t) => {
      t && Object.assign(e, t, { transitionAppear: !0 }), o(!0);
    },
    a = () => o(!1);
  return (
    me({ open: n, close: a, toggle: o }),
    { open: n, close: a, state: e, toggle: o }
  );
}
function ot(e) {
  var c;
  const o = Y(),
    n = l(e);
  n.appContext = (o == null ? void 0 : o.appContext) || null;
  const a = document.createElement("div");
  return (
    document.body.appendChild(a),
    G(n, a),
    {
      instance: ((c = n.component) == null ? void 0 : c.proxy) || {},
      unmount() {
        G(null, a), document.body.removeChild(a);
      },
    }
  );
}
const nt = () => ++et;
function ye(e) {
  const o = B(!1);
  return (
    H(
      e,
      (n) => {
        n && (o.value = n);
      },
      { immediate: !0 }
    ),
    (n) => () => o.value ? n() : null
  );
}
function at(e, { args: o = [], done: n, canceled: a }) {
  if (e) {
    const t = e.apply(null, o);
    Pe(t)
      ? t
          .then((c) => {
            c ? n() : a && a();
          })
          .catch(fe)
      : t
      ? n()
      : a
      ? a()
      : n();
  } else n();
}
const we = Symbol(),
  st = {
    show: Boolean,
    zIndex: Number,
    role: String,
    duration: { type: Number, default: 1 },
    className: { type: String },
    lockScroll: { type: Boolean, default: !0 },
    lazyRender: { type: Boolean, default: !0 },
    transition: String,
    tabindex: Number,
    customStyle: Object,
  };
function lt() {
  return Ie(we, { close: () => {} });
}
const it = j({
    props: st,
    setup(e, { emit: o, slots: n }) {
      const a = B(),
        t = ye(() => e.show || !e.lazyRender),
        c = (i) => {
          e.lockScroll && Ae(i, !0);
        },
        h = t(() => {
          var u;
          const i = Object.assign(Ne(e.zIndex), e.customStyle);
          return U(
            l(
              "div",
              { ref: a, style: i, class: [e.className, "popup-overlay"] },
              [(u = n.default) == null ? void 0 : u.call(n)]
            ),
            [[L, e.show]]
          );
        });
      return (
        ve("touchmove", c, { target: a }),
        () => l(W, { name: e.transition || "fade", appear: !0 }, { default: h })
      );
    },
  }),
  rt = {
    show: Boolean,
    zIndex: Number,
    teleport: { type: [String, Object], default: "body" },
    duration: { type: Number },
    lockScroll: { type: Boolean, default: !0 },
    lazyRender: { type: Boolean, default: !0 },
    overlay: { type: Boolean, default: !1 },
    transitionAppear: { type: Boolean, default: !0 },
    content: Function,
    transition: String,
    destroyOnClose: { type: Boolean, default: !0 },
    beforeClose: Function,
    overlayStyle: Object,
    closeOnClickOverlay: { type: Boolean, default: !1 },
  },
  ut = Object.assign({}, rt, {
    position: { type: String, default: "" },
    safeAreaInsetTop: Boolean,
    safeAreaInsetBottom: Boolean,
    safeArea: Boolean,
    overlayClass: String,
    closeOnPopstate: Boolean,
  }),
  dt = j({
    inheritAttrs: !1,
    props: ut,
    emits: [
      "open",
      "close",
      "opened",
      "closed",
      "keydown",
      "update:show",
      "clickOverlay",
    ],
    setup(e, { emit: o, attrs: n, slots: a }) {
      let t, c;
      const h = $e(document.body),
        i = B(),
        u = B(!1),
        f = B(),
        v = ye(() => e.show || !e.lazyRender),
        _ = N(() => {
          const m = { zIndex: i.value };
          if (ze(e.duration)) {
            const C =
              e.position === "center"
                ? "animationDuration"
                : "transitionDuration";
            m[C] = `${e.duration}m`;
          }
          return m;
        }),
        V = () => {
          t ||
            ((t = !0),
            (h.value = !0),
            (i.value = e.zIndex !== void 0 ? +e.zIndex : nt()),
            (u.value = !0),
            o("open"));
        },
        I = () => {
          t &&
            at(e.beforeClose, {
              done() {
                (t = !1),
                  o("close"),
                  o("update:show", !1),
                  (h.value = !1),
                  e.destroyOnClose && (u.value = !1);
              },
            });
        },
        M = () => o("opened"),
        x = () => o("closed"),
        Z = (m) => o("keydown", m),
        E = (m) => {
          o("clickOverlay", m), e.closeOnClickOverlay && I();
        };
      H(
        () => e.show,
        (m) => {
          m &&
            !t &&
            (V(),
            n.tabindex === 0 &&
              xe(() => {
                var C;
                (C = f.value) == null || C.focus();
              })),
            !m && t && I();
        }
      ),
        me({ popupRef: f }),
        ve("popstate", () => {
          e.closeOnPopstate && (I(), (c = !1));
        }),
        ue(() => {
          e.show && V();
        }),
        Oe(() => {
          c && (o("update:show", !0), (c = !1));
        }),
        Be(() => {
          e.show && e.teleport && (I(), (c = !0));
        }),
        Ve(we, { close: I });
      const q = v(() => {
          const {
              position: m,
              safeAreaInsetTop: C,
              safeAreaInsetBottom: S,
            } = e,
            $ = e.content || a.default || fe;
          return U(
            l(
              "div",
              ce(
                {
                  ref: f,
                  style: _.value,
                  role: "dialog",
                  tabindex: 0,
                  class: [
                    "popup",
                    m === "center" ? "popup-center" : null,
                    { "van-safe-area-top": C, "van-safe-area-bottom": S },
                  ],
                  onKeydown: Z,
                },
                n
              ),
              [u.value && $()]
            ),
            [[L, e.show]]
          );
        }),
        P = () => {
          if (e.overlay)
            return l(
              it,
              {
                show: e.show,
                class: e.overlayClass,
                zIndex: i.value,
                duration: e.duration,
                customStyle: e.overlayStyle,
                role: e.closeOnClickOverlay ? "button" : void 0,
                tabindex: e.closeOnClickOverlay ? 0 : void 0,
                onClick: E,
              },
              { default: a["overlay-content"] }
            );
        },
        R = () => {
          const { position: m, transition: C, transitionAppear: S } = e,
            $ = m === "center" ? "fade" : `popup-slide-${m}`;
          return l(
            W,
            { name: C || $, appear: S, onAfterEnter: M, onAfterLeave: x },
            { default: q }
          );
        };
      return () =>
        e.teleport
          ? l(De, { to: e.teleport }, { default: () => [P(), R()] })
          : l(de, null, [P(), R()]);
    },
  }),
  ct = {
    overlay: !0,
    teleport: "body",
    position: "center",
    transition: "van-fade",
  };
let F = [],
  pt = !0;
function ft(e) {
  const { onClosed: o, ...n } = e;
  return ot({
    setup() {
      const { state: t, toggle: c } = tt();
      return () => l(dt, ce(t, n, { "onUpdate:show": c }), null);
    },
  }).instance;
}
function vt(e) {
  if (!F.length || pt) {
    const o = ft(e);
    F.push(o);
  }
  return F[F.length - 1];
}
function ht(e = {}) {
  const o = Object.assign({}, ct, e);
  return vt(o);
}
const X = (e) => (le("data-v-954f2fdf"), (e = e()), ie(), e),
  mt = { class: "security" },
  yt = { class: "security-header" },
  wt = X(() => s("span", { class: "security-header-left" }, null, -1)),
  _t = { key: 0 },
  gt = { key: 1 },
  kt = X(() => s("span", { class: "security-header-right" }, null, -1)),
  bt = { class: "security-content" },
  Ct = { key: 0 },
  St = { class: "security-hit" },
  It = { key: 1 },
  $t = { class: "security-hit" },
  xt = { key: 2 },
  Ot = { class: "security-hit" },
  Bt = { key: 3 },
  Vt = { class: "security-tip" },
  Dt = { key: 1 },
  Tt = { class: "security-btns" },
  Mt = { class: "security-footer" },
  jt = X(() =>
    s(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: "60",
        height: "60",
        viewBox: "0 0 60 60",
        fill: "none",
      },
      [
        s("path", {
          d: "M30 57C44.9117 57 57 44.9117 57 30C57 15.0883 44.9117 3 30 3C15.0883 3 3 15.0883 3 30C3 44.9117 15.0883 57 30 57Z",
          stroke: "white",
          "stroke-width": "4",
          "stroke-linejoin": "round",
        }),
        s("path", {
          d: "M43 17L17 43",
          stroke: "white",
          "stroke-width": "4",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
        s("path", {
          d: "M17 17L43 43",
          stroke: "white",
          "stroke-width": "4",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      ],
      -1
    )
  ),
  Pt = [jt],
  zt = j({
    __name: "index",
    props: {
      type: { type: String, default: "", required: !0 },
      code: { type: String, default: "", required: !0 },
      codeType: { type: Number, required: !0 },
      phone: { type: String, default: "" },
      showType: { type: String, default: "auth" },
    },
    emits: ["update:type", "update:code", "confirm"],
    setup(e, { emit: o }) {
      const n = e,
        { type: a, code: t, phone: c } = Te(n, o),
        { t: h } = Me(),
        { close: i } = lt(),
        u = pe(),
        {
          verifyList: f,
          verifyModal: v,
          verifyActive: _,
          openVerify: V,
          onSelectVerify: I,
          userInfo: M,
          isOpenForgetPasswordSMSState: x,
        } = Ue(),
        {
          getEmailCode: Z,
          isCount: E,
          seconds: q,
        } = se({ time: 300, codeType: n.codeType }),
        {
          isCount: P,
          seconds: R,
          getSMSCode: m,
        } = se({ time: 120, codeType: n.codeType }),
        C = N(() =>
          t.value
            ? _.value.value === "pwd"
              ? !(t.value.length >= 8)
              : t.value.length !== 6
            : !0
        ),
        S = N(() => n.showType === "phone"),
        $ = N(() => (S.value ? {} : _.value)),
        Q = N(() => {
          var d, p;
          return (
            c.value ||
            ((p = (d = M.value) == null ? void 0 : d.verifyMethods) == null
              ? void 0
              : p.mobile)
          );
        }),
        _e = () => {
          i(), u.push({ name: "rpwd" });
        },
        ee = () => {
          i(), u.push({ name: "CustomerService" });
        },
        ge = async () => {
          o("confirm", { type: a, code: t });
        };
      return (
        H(_, () => {
          a.value = _.value.value;
        }),
        ue(() => {
          S.value || (a.value = _.value.value);
        }),
        (d, p) => {
          var te, oe;
          const z = T("van-button"),
            K = T("van-field"),
            ke = T("van-picker"),
            be = T("van-popup");
          return (
            w(),
            k("div", mt, [
              s("div", yt, [
                wt,
                ne(
                  d.$slots,
                  "header",
                  {},
                  () => [
                    S.value
                      ? (w(), k("h5", _t, y(r(h)("SMSVerify")), 1))
                      : (w(), k("h5", gt, y(r(_).title), 1)),
                  ],
                  !0
                ),
                kt,
              ]),
              s("div", bt, [
                $.value.value === "mobile" || S.value
                  ? (w(),
                    k("div", Ct, [
                      s("div", St, [
                        s(
                          "p",
                          null,
                          y(d.$t("tipVerifyIdentityForFundSafety")),
                          1
                        ),
                        s(
                          "span",
                          null,
                          y(d.$t("tip6digitVeriCode", [`${r(Le)(Q.value)} 6`])),
                          1
                        ),
                      ]),
                      l(
                        K,
                        {
                          center: "",
                          type: "digit",
                          placeholder: d.$t("phEnterVerificationCode"),
                          maxlength: 6,
                          modelValue: r(t),
                          "onUpdate:modelValue":
                            p[1] ||
                            (p[1] = (g) => (A(t) ? (t.value = g) : null)),
                        },
                        {
                          button: b(() => [
                            l(
                              z,
                              {
                                class: "security-code",
                                disabled: r(P),
                                size: "small",
                                type: "primary",
                                onClick: p[0] || (p[0] = (g) => r(m)(Q.value)),
                              },
                              {
                                default: b(() => [
                                  O(y(r(P) ? `${r(R)}S` : d.$t("send")), 1),
                                ]),
                                _: 1,
                              },
                              8,
                              ["disabled"]
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ["placeholder", "modelValue"]
                      ),
                    ]))
                  : D("v-if", !0),
                $.value.value === "email"
                  ? (w(),
                    k("div", It, [
                      s("div", $t, [
                        s(
                          "p",
                          null,
                          y(d.$t("tipVerifyIdentityForFundSafety")),
                          1
                        ),
                        s(
                          "span",
                          null,
                          y(
                            d.$t("tipemaildigitVeriCode", [
                              r(Ee)(
                                ((oe =
                                  (te = r(M)) == null
                                    ? void 0
                                    : te.verifyMethods) == null
                                  ? void 0
                                  : oe.email) || ""
                              ),
                            ])
                          ),
                          1
                        ),
                      ]),
                      l(
                        K,
                        {
                          center: "",
                          type: "digit",
                          maxlength: 6,
                          modelValue: r(t),
                          "onUpdate:modelValue":
                            p[3] ||
                            (p[3] = (g) => (A(t) ? (t.value = g) : null)),
                          placeholder: d.$t("phEnterVerificationCode"),
                        },
                        {
                          button: b(() => [
                            l(
                              z,
                              {
                                class: "security-code",
                                disabled: r(E),
                                size: "small",
                                type: "primary",
                                onClick: p[2] || (p[2] = (g) => r(Z)()),
                              },
                              {
                                default: b(() => [
                                  O(y(r(E) ? `${r(q)}S` : d.$t("send")), 1),
                                ]),
                                _: 1,
                              },
                              8,
                              ["disabled"]
                            ),
                          ]),
                          _: 1,
                        },
                        8,
                        ["modelValue", "placeholder"]
                      ),
                    ]))
                  : D("v-if", !0),
                $.value.value === "google"
                  ? (w(),
                    k("div", xt, [
                      s("div", Ot, [
                        s("p", null, y(d.$t("openauthenticator")), 1),
                        s("p", null, y(d.$t("verificationcodegoogle")), 1),
                      ]),
                      l(
                        K,
                        {
                          center: "",
                          clearable: "",
                          maxlength: 6,
                          modelValue: r(t),
                          "onUpdate:modelValue":
                            p[4] ||
                            (p[4] = (g) => (A(t) ? (t.value = g) : null)),
                          type: "number",
                          placeholder: d.$t("PgoogleVerification"),
                        },
                        null,
                        8,
                        ["modelValue", "placeholder"]
                      ),
                    ]))
                  : D("v-if", !0),
                $.value.value === "pwd"
                  ? (w(),
                    k("div", Bt, [
                      l(
                        Ge,
                        {
                          value: r(t),
                          "onUpdate:value":
                            p[5] ||
                            (p[5] = (g) => (A(t) ? (t.value = g) : null)),
                          label: d.$t("withdrawDialogDesc2"),
                          maxlength: 32,
                        },
                        null,
                        8,
                        ["value", "label"]
                      ),
                      s("div", Vt, [
                        r(x)
                          ? (w(),
                            k(
                              "p",
                              { key: 0, onClick: _e },
                              y(d.$t("withdrawDialogDesc4")),
                              1
                            ))
                          : (w(), k("p", Dt)),
                        s(
                          "div",
                          { onClick: ee },
                          y(d.$t("withdrawDialogDesc5")),
                          1
                        ),
                      ]),
                    ]))
                  : D("v-if", !0),
                s("div", Tt, [
                  S.value
                    ? D("v-if", !0)
                    : U(
                        (w(),
                        ae(
                          z,
                          { key: 0, onClick: r(V) },
                          {
                            default: b(() => [
                              O(y(d.$t("otherverificationmethods")), 1),
                            ]),
                            _: 1,
                          },
                          8,
                          ["onClick"]
                        )),
                        [[L, $.value.value !== "pwd"]]
                      ),
                  l(
                    z,
                    { type: "primary", disabled: C.value, onClick: ge },
                    { default: b(() => [O(y(d.$t("confirmAdd")), 1)]), _: 1 },
                    8,
                    ["disabled"]
                  ),
                  S.value
                    ? (w(),
                      ae(
                        z,
                        { key: 1, onClick: ee },
                        {
                          default: b(() => [O(y(d.$t("contactServicer")), 1)]),
                          _: 1,
                        }
                      ))
                    : D("v-if", !0),
                ]),
              ]),
              s("div", Mt, [
                ne(
                  d.$slots,
                  "footer",
                  {},
                  () => [
                    s(
                      "span",
                      {
                        onClick: p[6] || (p[6] = (...g) => r(i) && r(i)(...g)),
                      },
                      Pt
                    ),
                  ],
                  !0
                ),
              ]),
              l(
                be,
                {
                  teleport: "body",
                  show: r(v),
                  "onUpdate:show":
                    p[8] || (p[8] = (g) => (A(v) ? (v.value = g) : null)),
                  "lazy-render": !0,
                  round: "",
                  position: "bottom",
                },
                {
                  default: b(() => [
                    l(
                      ke,
                      {
                        onCancel: p[7] || (p[7] = (g) => (v.value = !1)),
                        onConfirm: r(I),
                        columns: r(f),
                      },
                      null,
                      8,
                      ["onConfirm", "columns"]
                    ),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
            ])
          );
        }
      );
    },
  });
const At = J(zt, [
    ["__scopeId", "data-v-954f2fdf"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/SecurityDialog/index.vue",
    ],
  ]),
  Nt = j({
    __name: "index",
    setup(e) {
      const o = j({
          render() {
            return l("div", null, [O("Test")]);
          },
        }),
        { open: n } = Qe({
          title: "未绑定银行卡或支付宝地址",
          desc: "您还未绑定银行卡或支付宝地址，请先绑定",
          confirmText: "绑定",
        }),
        a = re({ phone: "111111", code: "" }),
        t = B(),
        c = pe();
      ht({
        content: () =>
          l(
            At,
            {
              showType: "phone",
              code: a.code,
              "onUpdate:code": (v) => (a.code = v),
              phone: a.phone,
              "onUpdate:phone": (v) => (a.phone = v),
            },
            null
          ),
      });
      const h = () => {
          n();
        },
        i = (v) => {
          c.push({ path: v });
        },
        u = [
          { path: "/home" },
          { path: "/public3" },
          { path: "/blackGold" },
          { path: "/blackGold" },
          { path: "/blueHome" },
          { path: "/damanHome" },
          { path: "/goGame" },
          { path: "/orangeHome" },
          { path: "/red92Home" },
          { path: "/whiteGold2Home" },
          { path: "/whiteGoldBigMumbaiHome" },
          { path: "/whiteGoldHome" },
        ],
        f = async (v) => {
          const _ = new FormData();
          _.append("files", v.file), await Re(Fe(_));
        };
      return (v, _) => {
        const V = T("van-button"),
          I = T("van-uploader"),
          M = T("van-space");
        return (
          w(),
          k("div", null, [
            l(r(o)),
            l(V, { onClick: h }, { default: b(() => [O("测试")]), _: 1 }),
            l(
              I,
              {
                modelValue: t.value,
                "onUpdate:modelValue": _[0] || (_[0] = (x) => (t.value = x)),
                accept: "image/*",
                "max-count": 1,
                "after-read": f,
              },
              null,
              8,
              ["modelValue"]
            ),
            l(
              M,
              { wrap: "" },
              {
                default: b(() => [
                  (w(),
                  k(
                    de,
                    null,
                    je(u, (x) =>
                      l(
                        V,
                        { onClick: () => i(x.path) },
                        { default: b(() => [O(y(x.path), 1)]), _: 2 },
                        1032,
                        ["onClick"]
                      )
                    ),
                    64
                  )),
                ]),
                _: 1,
              }
            ),
          ])
        );
      };
    },
  }),
  Ut = J(Nt, [
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/test/index.vue",
    ],
  ]),
  Ft = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Ut },
      Symbol.toStringTag,
      { value: "Module" }
    )
  );
export { At as S, Ft as i, ht as u };
//# sourceMappingURL=page-test-612ecc0a.js.map
