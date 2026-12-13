import {
  r as _,
  N as ee,
  Y as Q,
  M as E,
  R as D,
  T as V,
  o as h,
  m as k,
  U as ke,
  V as Ze,
  ae as O,
  J as o,
  n as e,
  W as r,
  X as y,
  ac as j,
  H as Ee,
  ab as he,
  af as U,
  ad as B,
  aa as q,
  ar as de,
  t as M,
  F as et,
  aj as J,
  a9 as Z,
  ap as X,
  D as z,
  ak as pe,
  al as ve,
  I as Se,
  C as me,
  Q as we,
  aG as tt,
  aD as Le,
  P as Be,
  ai as st,
} from "./common.modules-808d772c.js";
import {
  G as Ne,
  S as Ue,
  b7 as Re,
  b8 as ot,
  g as ye,
  b9 as nt,
  ba as at,
  bb as rt,
  T as _e,
  i as $e,
  _ as H,
  u as te,
  bc as lt,
  A as re,
  bd as it,
  be as qe,
  bf as Me,
  bg as ut,
  a as De,
  K as He,
  D as Oe,
  bh as je,
  bi as We,
  bj as ct,
  bk as dt,
  b6 as pt,
} from "./page-activity-13d9fcea.js";
import { v as Ce, a as vt } from "./page-home-0b189372.js";
window.getBuildInfo = function () {
  return {
    buildTime: "2/27/2025, 7:58:22 PM",
    branch: " commitId:833835e132241b764ac1a21b6d8d710c9861a259",
  };
};
const Ve = _(!1);
function Ge() {
  const { locale: v } = ee(),
    b = Ne(),
    i = Q();
  async function t(d, a) {
    nt(d),
      (v.value = d),
      b.updateLanguage(d),
      await at(d),
      rt(_e.global.t),
      localStorage.setItem("needUpd", "1"),
      a === 1 ? c() : (Ve.value = !1);
  }
  const c = () => {
      i.back();
    },
    s = E(() => {
      let d = 0;
      const a = Ue().getLanguage,
        p = [];
      if (a) {
        const g = a == null ? void 0 : a.replace("th", "tha").split("|");
        g == null ||
          g.forEach((u) => {
            Re.forEach((f) => {
              (u.toLowerCase().indexOf(f.key.toLowerCase()) !== -1 ||
                f.key.toLowerCase().indexOf(u.toLowerCase()) !== -1) &&
                (p.push(f), d++);
            });
          });
      }
      return b.getLanguage || b.updateLanguage(ot()), d == 0 ? Re : p;
    });
  return {
    onClick: t,
    languagesList: s,
    getIcons: ye,
    locale: v,
    goBack: c,
    getLangName: (d) => {
      const a = s.value.find((p) => p.key === d);
      return (a == null ? void 0 : a.key.toLocaleUpperCase()) || "";
    },
    show: Ve,
  };
}
const mt = ["onClick"],
  _t = { class: "item-title" },
  gt = ["src"],
  ft = { key: 0 },
  ht = { key: 1 },
  wt = D({
    __name: "index",
    props: { type: { type: Number, default: 1 } },
    setup(v) {
      const { onClick: b, languagesList: i, locale: t } = Ge();
      return (c, s) => {
        const n = V("van-radio"),
          d = V("van-radio-group");
        return (
          h(),
          k(
            "div",
            { class: O(v.type === 2 ? "list info" : "list") },
            [
              (h(!0),
              k(
                ke,
                null,
                Ze(
                  o(i),
                  (a, p) => (
                    h(),
                    k(
                      "div",
                      {
                        class: O([
                          "item ar-1px-b",
                          a.key == o(t) ? "checked" : "",
                        ]),
                        key: p,
                        onClick: (g) => o(b)(a.key, v.type),
                      },
                      [
                        e("div", _t, [
                          e(
                            "img",
                            { src: o($e)("languages", a.key) },
                            null,
                            8,
                            gt
                          ),
                          v.type === 2
                            ? (h(),
                              k("span", ft, r(a.key.toLocaleUpperCase()), 1))
                            : (h(), k("span", ht, r(a.name), 1)),
                        ]),
                        y(
                          d,
                          {
                            modelValue: o(t),
                            "onUpdate:modelValue":
                              s[0] ||
                              (s[0] = (g) => (Ee(t) ? (t.value = g) : null)),
                          },
                          {
                            default: j(() => [
                              y(n, { name: a.key }, null, 8, ["name"]),
                            ]),
                            _: 2,
                          },
                          1032,
                          ["modelValue"]
                        ),
                      ],
                      10,
                      mt
                    )
                  )
                ),
                128
              )),
            ],
            2
          )
        );
      };
    },
  });
const yt = H(wt, [
    ["__scopeId", "data-v-29e221c4"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/LanguageList/index.vue",
    ],
  ]),
  bt = { class: "img" },
  kt = D({
    __name: "LangPopup",
    setup(v) {
      const { getLangName: b, locale: i, show: t } = Ge(),
        c = Ue(),
        s = E(() => c.getLoginChangeLanguage == "1");
      return (n, d) => {
        const a = V("van-popup"),
          p = he("lazy");
        return (
          h(),
          k("div", null, [
            s.value
              ? (h(),
                k(
                  "div",
                  {
                    key: 0,
                    class: "right",
                    onClick: d[0] || (d[0] = (g) => (t.value = !0)),
                  },
                  [
                    e("div", bt, [
                      U(e("img", null, null, 512), [
                        [p, o($e)("languages", o(i))],
                      ]),
                    ]),
                    B(" " + r(o(b)(o(i))), 1),
                  ]
                ))
              : q("v-if", !0),
            y(
              a,
              {
                show: o(t),
                "onUpdate:show":
                  d[1] || (d[1] = (g) => (Ee(t) ? (t.value = g) : null)),
                class: "popup",
                position: "bottom",
                teleport: "body",
              },
              { default: j(() => [y(yt, { type: 2 })]), _: 1 },
              8,
              ["show"]
            ),
          ])
        );
      };
    },
  });
const St = H(kt, [
    ["__scopeId", "data-v-8610bd15"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/LangPopup.vue",
    ],
  ]),
  $t = { class: "popups" },
  Ct = { class: "popup-content" },
  It = { class: "tit" },
  Tt = { class: "con" },
  Pt = { class: "info" },
  Ft = { class: "txt" },
  xt = { class: "txt" },
  Rt = { class: "box" },
  Vt = ["placeholder"],
  Et = { class: "lab" },
  Lt = { class: "popup-foot" },
  Bt = D({
    __name: "index",
    props: { showPopup: { type: Boolean, default: _(!1) } },
    emits: ["update:showPopup", "onConfirm", "onBack"],
    setup(v, { emit: b }) {
      const i = v,
        t = Q(),
        { t: c } = ee(),
        s = E({
          get() {
            return i.showPopup || !1;
          },
          set(g) {
            b("update:showPopup", g);
          },
        }),
        n = _(""),
        d = () => {
          if (!n.value) return M(c("googleKey"));
          b("onConfirm", n.value.toString());
        },
        a = () => {
          (n.value = ""), b("onBack");
        };
      function p() {
        t.push({ name: "CustomerService" });
      }
      return (g, u) => {
        const f = V("van-icon"),
          C = V("van-popup"),
          l = he("throttle-click"),
          $ = he("lazy");
        return (
          h(),
          k("div", $t, [
            y(
              C,
              {
                show: s.value,
                "onUpdate:show": u[1] || (u[1] = (F) => (s.value = F)),
                position: "center",
                round: "",
                class: "popup",
                "close-on-click-overlay": !1,
              },
              {
                default: j(() => [
                  e("div", Ct, [
                    e("div", It, r(o(c)("googleVerification")), 1),
                    e("div", Tt, [
                      e("div", Pt, [
                        e("p", Ft, r(o(c)("googleTip5")), 1),
                        e("p", xt, r(o(c)("googleTip6")), 1),
                      ]),
                      e("div", Rt, [
                        U(
                          e(
                            "input",
                            {
                              class: "input",
                              type: "text",
                              "onUpdate:modelValue":
                                u[0] || (u[0] = (F) => (n.value = F)),
                              maxlength: "6",
                              oninput: "value=value.replace(/\\D/g,'')",
                              placeholder: o(c)("PgoogleVerification"),
                            },
                            null,
                            8,
                            Vt
                          ),
                          [[de, n.value]]
                        ),
                        e("p", Et, [
                          y(f, { class: "icon", name: "warning-o" }),
                          B(r(o(c)("PVerificationCode")) + " ", 1),
                          e(
                            "span",
                            { onClick: p },
                            r(o(c)("contactServicer")),
                            1
                          ),
                        ]),
                      ]),
                      e("div", Lt, [
                        U((h(), k("div", null, [B(r(o(c)("confirm")), 1)])), [
                          [l, { handler: d, wait: 1e3 }],
                        ]),
                        e(
                          "div",
                          { onClick: a },
                          r(o(c)("withdrawDialogDesc6")),
                          1
                        ),
                      ]),
                    ]),
                    U(e("img", { class: "close", onClick: a }, null, 512), [
                      [$, o($e)("main", "close")],
                    ]),
                  ]),
                ]),
                _: 1,
              },
              8,
              ["show"]
            ),
          ])
        );
      };
    },
  });
const Ae = H(Bt, [
    ["__scopeId", "data-v-96e240c3"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Main/VerifyPopup/index.vue",
    ],
  ]),
  se = (v) => (pe("data-v-869b9ee0"), (v = v()), ve(), v),
  Nt = ["src"],
  Ut = ["src"],
  qt = { key: 1, class: "captcha_message" },
  Mt = { class: "captcha_message__icon" },
  Dt = {
    key: 0,
    height: "28",
    viewBox: "0 0 28 28",
    width: "28",
    xmlns: "http://www.w3.org/2000/svg",
  },
  Ht = se(() =>
    e(
      "g",
      {
        fill: "none",
        "fill-rule": "evenodd",
        stroke: "#fff",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "1.5",
      },
      [
        e("path", {
          d: "M22.776 4.073A13.2 13.2 0 0 0 14 .75C6.682.75.75 6.682.75 14S6.682 27.25 14 27.25 27.25 21.318 27.25 14c0-.284-.009-.566-.027-.845",
        }),
        e("path", { d: "M7 12.5l7 7 13-13" }),
      ],
      -1
    )
  ),
  Ot = [Ht],
  jt = {
    key: 1,
    height: "28",
    viewBox: "0 0 28 28",
    width: "28",
    xmlns: "http://www.w3.org/2000/svg",
  },
  Wt = se(() =>
    e(
      "g",
      {
        fill: "none",
        "fill-rule": "evenodd",
        stroke: "#fff",
        "stroke-width": "1.5",
      },
      [
        e("circle", { cx: "14", cy: "14", r: "13.25" }),
        e("path", {
          d: "M8.75 8.75l10.5 10.5M19.25 8.75l-10.5 10.5",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
      ],
      -1
    )
  ),
  Gt = [Wt],
  At = { class: "captcha_message__text" },
  zt = { key: 2, class: "captcha_message loadding" },
  Xt = se(() =>
    e(
      "div",
      { class: "captcha_message__icon captcha_message__icon--loadding" },
      null,
      -1
    )
  ),
  Yt = { class: "captcha_message__text" },
  Kt = { key: 3, class: "captcha_message" },
  Jt = se(() =>
    e(
      "div",
      { class: "captcha_message__icon captcha_message__icon--loadding" },
      null,
      -1
    )
  ),
  Qt = se(() => e("div", { class: "captcha_message__text" }, null, -1)),
  Zt = [Jt, Qt],
  es = se(() =>
    e(
      "path",
      {
        d: "M500.864 545.728a47.744 47.744 0 0 0 6.72-48.896 24.704 24.704 0 0 0-4.48-8.384L240.256 193.088a34.24 34.24 0 0 0-28.608-17.408 34.24 34.24 0 0 0-25.856 12.864 46.592 46.592 0 0 0 0 59.52l238.08 264.512-238.08 264.512a46.592 46.592 0 0 0-1.088 59.52 32 32 0 0 0 50.56 0l265.6-290.88z",
        "p-id": "820",
      },
      null,
      -1
    )
  ),
  ts = se(() =>
    e(
      "path",
      {
        d: "M523.84 248.064l236.992 264.512-238.08 264.512a46.592 46.592 0 0 0 0 59.52 32 32 0 0 0 50.56 0l265.6-292.608a47.744 47.744 0 0 0 6.72-48.832 24.704 24.704 0 0 0-4.48-8.448L578.304 191.36a34.24 34.24 0 0 0-55.552-2.816 46.592 46.592 0 0 0 1.088 59.52z",
        "p-id": "821",
      },
      null,
      -1
    )
  ),
  ss = [es, ts],
  os = { key: 0, class: "captcha__actions" },
  ns = ["fill"],
  as = se(() =>
    e(
      "path",
      {
        d: "M10,4 C12.0559549,4 13.9131832,5.04358655 15.0015086,6.68322231 L15,5.5 C15,5.22385763 15.2238576,5 15.5,5 C15.7761424,5 16,5.22385763 16,5.5 L16,8.5 C16,8.77614237 15.7761424,9 15.5,9 L12.5,9 C12.2238576,9 12,8.77614237 12,8.5 C12,8.22385763 12.2238576,8 12.5,8 L14.5842317,8.00000341 C13.7999308,6.20218044 12.0143541,5 10,5 C7.23857625,5 5,7.23857625 5,10 C5,12.7614237 7.23857625,15 10,15 C11.749756,15 13.3431487,14.0944653 14.2500463,12.6352662 C14.3958113,12.4007302 14.7041063,12.328767 14.9386423,12.4745321 C15.1731784,12.6202971 15.2451415,12.9285921 15.0993765,13.1631281 C14.0118542,14.9129524 12.0990688,16 10,16 C6.6862915,16 4,13.3137085 4,10 C4,6.6862915 6.6862915,4 10,4 Z",
        "fill-rule": "nonzero",
      },
      null,
      -1
    )
  ),
  rs = [as],
  ls = D({
    __name: "SlideCaptcha",
    props: {
      width: { type: Number, default: 340 },
      height: { type: Number, default: 212 },
      barHeight: { type: Number, default: 40 },
      handlerIconWidth: { type: Number, default: 16 },
      handlerIconHeigth: { type: Number, default: 16 },
      background: { type: String, default: "#eee" },
      circle: { type: Boolean, default: !1 },
      radius: { type: String, default: "4px" },
      text: { type: String, default: "" },
      progressBarBg: { type: String, default: "#76c61d" },
      successTip: {
        type: String,
        default: "Verification passed, over 80% of users.",
      },
      failTip: {
        type: String,
        default:
          "Verification failed, drag the slider to correctly merge the floating image.",
      },
      showRefresh: { type: Boolean, default: !1 },
      refreshColor: { type: String, default: "#505050" },
    },
    emits: ["finish", "refresh"],
    setup(v, { expose: b, emit: i }) {
      const t = v,
        c = _(!1),
        s = _(!1),
        n = _(0),
        d = _(0),
        a = _(!1),
        p = _(!1),
        g = _(!1),
        u = _([]),
        f = _(void 0),
        C = _(!1),
        l = _(!1),
        $ = _(!1),
        F = _(""),
        I = _(""),
        L = _(!1),
        S = E(() => ({
          width: t.width + "px",
          height: t.height + "px",
          position: "relative",
          overflow: "hidden",
        })),
        R = E(() => ({ width: t.width + "px" })),
        x = E(() => ({
          width: t.width + "px",
          height: t.barHeight + "px",
          lineHeight: t.barHeight + "px",
          background: t.background,
          borderRadius: t.circle ? t.barHeight / 2 + "px" : t.radius,
        })),
        A = E(() => ({
          background: t.progressBarBg,
          height: t.barHeight + "px",
          borderRadius: t.circle
            ? t.barHeight / 2 + "px 0 0 " + t.barHeight / 2 + "px"
            : t.radius,
        })),
        ie = E(() => ({ height: t.barHeight + "px", width: t.width + "px" })),
        ue = E(() => ({
          width: t.barHeight + "px",
          height: t.barHeight - 2 + "px",
        })),
        ne = E(() => ({
          width: t.handlerIconWidth + "px",
          height: t.handlerIconHeigth + "px",
        })),
        oe = E(() => t.refreshColor),
        w = E(() => ({ color: t.refreshColor })),
        T = _(),
        G = _(),
        Y = _(),
        m = _(),
        P = _(),
        ae = () => {
          (c.value = !0),
            z(() => {
              Pe(), Ke();
            }),
            ($.value = !0);
        },
        ce = (N, K) => {
          ($.value = !1), (F.value = N), (I.value = K);
        },
        W = () => {
          l.value = !0;
        },
        Xe = (N) => {
          (N.value = N), (l.value = !1), (C.value = !0);
        },
        Pe = () => {
          (n.value = 0),
            (d.value = 0),
            (u.value = []),
            (s.value = !1),
            (g.value = !1),
            ($.value = !1),
            (l.value = !1),
            (C.value = !1),
            (L.value = !1),
            G && (G.value.style.width = 0),
            m && (m.value.style.left = 0),
            P && (P.value.style.left = 0);
        },
        Fe = () => {
          window.removeEventListener("touchmove", ge),
            window.removeEventListener("touchend", fe),
            window.removeEventListener("mousemove", ge),
            window.removeEventListener("mouseup", fe);
        },
        xe = (N) => {
          !L.value &&
            F.value &&
            I.value &&
            !g.value &&
            (window.addEventListener("touchmove", ge),
            window.addEventListener("touchend", fe),
            window.addEventListener("mousemove", ge),
            window.addEventListener("mouseup", fe),
            (s.value = !0),
            (f.value = new Date()),
            (n.value = N.pageX || N.touches[0].pageX),
            (d.value = N.pageY || N.touches[0].pageY));
        },
        ge = (N) => {
          if (s.value && !L.value && F.value && I.value && !g.value) {
            const K = (N.pageX || N.touches[0].pageX) - n.value,
              be = (N.pageY || N.touches[0].pageY) - d.value;
            (P.value.style.left = K + "px"),
              (G.value.style.width = K + t.barHeight / 2 + "px"),
              (m.value.style.left = K + "px"),
              u.value.push({
                x: Math.round(K),
                y: Math.round(be),
                t: new Date().getTime() - f.value.getTime(),
              });
          }
        },
        fe = () => {
          s.value &&
            !L.value &&
            F.value &&
            I.value &&
            !g.value &&
            ((s.value = !1),
            (g.value = !0),
            Fe(),
            i("finish", {
              backgroundImageWidth: Y.value.offsetWidth,
              backgroundImageHeight: Y.value.offsetHeight,
              sliderImageWidth: m.value.offsetWidth,
              sliderImageHeight: m.value.offsetHeight,
              startTime: f.value,
              endTime: new Date(),
              tracks: u.value,
            }));
        },
        Ye = (N) => {
          c.value = N;
        },
        Ke = () => {
          T.value.style.setProperty("--textColor", "#333"),
            T.value.style.setProperty(
              "--width",
              Math.floor(t.width / 2) + "px"
            ),
            T.value.style.setProperty(
              "--pwidth",
              -Math.floor(t.width / 2) + "px"
            );
        },
        Je = () => {
          Pe(), i("refresh");
        };
      return (
        b({
          startRequestVerify: W,
          endRequestVerify: Xe,
          startRequestGenerate: ae,
          endRequestGenerate: ce,
          setShowHiden: Ye,
        }),
        et(() => {
          Fe();
        }),
        (N, K) => {
          const be = V("van-popup");
          return (
            h(),
            J(
              be,
              {
                show: c.value,
                "onUpdate:show": K[0] || (K[0] = (Qe) => (c.value = Qe)),
                teleport: "body",
              },
              {
                default: j(() => [
                  e(
                    "div",
                    { class: "captcha", style: Z(R.value) },
                    [
                      e(
                        "div",
                        { class: "captcha__main", style: Z(S.value) },
                        [
                          F.value
                            ? (h(),
                              k(
                                "img",
                                {
                                  key: 0,
                                  ref_key: "backgroundRef",
                                  ref: Y,
                                  alt: "background",
                                  class: "captcha_background",
                                  src: F.value,
                                },
                                null,
                                8,
                                Nt
                              ))
                            : q("v-if", !0),
                          U(
                            e(
                              "img",
                              {
                                ref_key: "sliderRef",
                                ref: m,
                                alt: "slider",
                                class: O([
                                  "captcha_slider",
                                  { goFirst: a.value, goKeep: p.value },
                                ]),
                                src: I.value,
                              },
                              null,
                              10,
                              Ut
                            ),
                            [[X, I.value]]
                          ),
                          C.value
                            ? (h(),
                              k("div", qt, [
                                e("div", Mt, [
                                  L.value
                                    ? (h(), k("svg", Dt, Ot))
                                    : (h(), k("svg", jt, Gt)),
                                ]),
                                e(
                                  "div",
                                  At,
                                  r(L.value ? v.successTip : v.failTip),
                                  1
                                ),
                              ]))
                            : q("v-if", !0),
                          $.value
                            ? (h(),
                              k("div", zt, [
                                Xt,
                                e("div", Yt, r(N.$t("loading")) + "...", 1),
                              ]))
                            : q("v-if", !0),
                          l.value ? (h(), k("div", Kt, Zt)) : q("v-if", !0),
                        ],
                        4
                      ),
                      e(
                        "div",
                        {
                          ref_key: "dragVerifyRef",
                          ref: T,
                          class: "captcha__bar",
                          style: Z(x.value),
                        },
                        [
                          e(
                            "div",
                            {
                              ref_key: "progressBarRef",
                              ref: G,
                              class: O([
                                "captcha_progress_bar",
                                { goFirst2: a.value },
                              ]),
                              style: Z(A.value),
                            },
                            null,
                            6
                          ),
                          e(
                            "div",
                            {
                              class: "captcha_progress_bar__text",
                              style: Z(ie.value),
                            },
                            r(N.$t("slideCaptchaText")),
                            5
                          ),
                          e(
                            "div",
                            {
                              ref_key: "handlerRef",
                              ref: P,
                              class: O([
                                "captcha_handler",
                                { goFirst: a.value },
                              ]),
                              style: Z(ue.value),
                              onMousedown: xe,
                              onTouchstart: xe,
                            },
                            [
                              (h(),
                              k(
                                "svg",
                                {
                                  "p-id": "819",
                                  style: Z(ne.value),
                                  version: "1.1",
                                  viewBox: "0 0 1024 1024",
                                  xmlns: "http://www.w3.org/2000/svg",
                                },
                                ss,
                                4
                              )),
                            ],
                            38
                          ),
                        ],
                        4
                      ),
                      v.showRefresh
                        ? (h(),
                          k("div", os, [
                            e(
                              "a",
                              {
                                class: "captcha__action",
                                style: Z(w.value),
                                onClick: Je,
                              },
                              [
                                (h(),
                                k(
                                  "svg",
                                  {
                                    fill: oe.value,
                                    height: "20px",
                                    version: "1.1",
                                    viewBox: "0 0 20 20",
                                    width: "20px",
                                    xmlns: "http://www.w3.org/2000/svg",
                                  },
                                  rs,
                                  8,
                                  ns
                                )),
                                q(
                                  ' <span class="captcha__action__text">刷新</span> '
                                ),
                              ],
                              4
                            ),
                          ]))
                        : q("v-if", !0),
                    ],
                    4
                  ),
                ]),
                _: 1,
              },
              8,
              ["show"]
            )
          );
        }
      );
    },
  });
const ze = H(ls, [
    ["__scopeId", "data-v-869b9ee0"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/SlideCaptcha.vue",
    ],
  ]),
  is = { class: "verifyInput__container" },
  us = { class: "verifyInput__container-label" },
  cs = { key: 0 },
  ds = { key: 1 },
  ps = { class: "verifyInput__container-input" },
  vs = ["placeholder"],
  ms = { key: 0 },
  _s = { key: 1 },
  gs = { class: "verifyInput__container-tip" },
  fs = D({
    __name: "VerifyInput",
    props: {
      value: { type: String, required: !1 },
      typeP: { type: String, required: !1 },
      isShowVerifyT: { type: Boolean, required: !1 },
      placeholder: {
        type: String,
        required: !1,
        default: _e.global.t("registerTip1"),
      },
      sendFunc: { type: Function, required: !1 },
      number: { type: String, required: !1 },
      numberType: { type: String, required: !1, default: "" },
      showVerify: { type: Boolean, required: !1, default: !0 },
      email: { type: String, required: !1 },
      loginType: { type: String, required: !1 },
      isTip: { type: Boolean, required: !1, default: !0 },
    },
    emits: ["update:value"],
    setup(v, { emit: b }) {
      const i = v,
        { t } = ee(),
        c = te(),
        n = Ne().getUserInfo,
        d = Q(),
        a = E({
          get() {
            return i.value || "";
          },
          set(l) {
            b("update:value", l);
          },
        }),
        p = _(!0);
      async function g() {
        var $;
        if ((p.value && (p.value = !i.isTip), c.countDown > 0)) return;
        if (
          d.currentRoute.value.name === "rpwd" ||
          d.currentRoute.value.name === "register" ||
          (d.currentRoute.value.name === "SettingC-UpdatePhone" &&
            !i.isShowVerifyT)
        ) {
          if (!(($ = i.number) != null && $.trim()))
            return M({ message: t("telUndetected"), wordBreak: "break-word" });
          const F = (i.number.trim() + i.numberType.trim()).length;
          if (F < 10 || F > 14)
            return M({ message: t("wrongTel"), wordBreak: "break-word" });
        } else if (
          !localStorage.getItem("numberType") &&
          localStorage.getItem("number")
        )
          return M({ message: t("telUndetected"), wordBreak: "break-word" });
        !i.sendFunc || (await i.sendFunc()) === -1 || c.sendCode();
      }
      const u = E(() => {
          var l;
          return i.number
            ? i.numberType + i.number
            : ((l = n == null ? void 0 : n.verifyMethods) == null
                ? void 0
                : l.mobile) ||
                localStorage.getItem("numberType") +
                  localStorage.getItem("number");
        }),
        f = (l) => {
          const $ = l.target;
          ($.value = $.value.replace(/\s+/g, "")),
            ($.value = $.value.replace(/[^\d]/g, ""));
        };
      function C() {
        d.push({ name: "CustomerService" });
      }
      return (l, $) => {
        const F = V("svg-icon"),
          I = V("van-icon");
        return U(
          (h(),
          k(
            "div",
            is,
            [
              U(
                e(
                  "div",
                  us,
                  [
                    y(F, { name: "verify" }),
                    l.typeP === "updatePhone" || l.typeP === "lock"
                      ? (h(),
                        k(
                          "span",
                          cs,
                          r(l.$t("sendVerifyCodeTo")) + " " + r(o(lt)(u.value)),
                          1
                        ))
                      : (h(), k("span", ds, r(l.$t("verifyCode")), 1)),
                  ],
                  512
                ),
                [[X, !(l.isShowVerifyT === !1 && l.typeP === "updatePhone")]]
              ),
              e("div", ps, [
                U(
                  e(
                    "input",
                    {
                      type: "text",
                      "onUpdate:modelValue":
                        $[0] || ($[0] = (L) => (a.value = L)),
                      placeholder: l.$t("phEnterVerificationCode"),
                      maxlength: "6",
                      onInput: f,
                    },
                    null,
                    40,
                    vs
                  ),
                  [[de, a.value]]
                ),
                e(
                  "button",
                  { onClick: g, class: O({ inActive: o(c).countDown > 0 }) },
                  [
                    o(c).countDown === 0
                      ? (h(), k("span", ms, r(l.$t("send")), 1))
                      : (h(), k("span", _s, r(o(c).countDown) + "S ", 1)),
                  ],
                  2
                ),
              ]),
              U(
                e(
                  "div",
                  gs,
                  [
                    y(I, { name: "warning-o" }),
                    e("span", null, r(l.$t("codeUnreceived")) + "?", 1),
                    e(
                      "span",
                      { onClick: $[1] || ($[1] = (L) => C()) },
                      r(l.$t("contactServicer")),
                      1
                    ),
                  ],
                  512
                ),
                [[X, !p.value]]
              ),
            ],
            512
          )),
          [[X, l.showVerify]]
        );
      };
    },
  });
const hs = H(fs, [
    ["__scopeId", "data-v-c17848a2"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/VerifyInput.vue",
    ],
  ]),
  ws = { class: "passwordInput__container" },
  ys = { class: "passwordInput__container-label" },
  bs = { class: "passwordInput__container-input" },
  ks = ["type", "placeholder", "maxlength", "value"],
  Ss = ["src"],
  $s = D({
    __name: "PasswordInput",
    props: {
      value: { type: String, required: !1 },
      maxlength: { type: Number, required: !1, default: 15 },
      label: { type: String, required: !0 },
    },
    emits: ["update:value"],
    setup(v, { emit: b }) {
      const i = v,
        t = _e.global.t,
        c = _(),
        s = _(""),
        n = _(!1);
      Se(
        s,
        (S) => {
          b("update:value", S);
        },
        { flush: "post" }
      );
      const d = (S) => {
          if (n.value) return;
          let R = g();
          const x = S.target;
          x.value = x.value.replace(/\s+/g, "");
          const A = /[\u4e00-\u9fa5]/g;
          (x.value = x.value.replace(A, "")), u(R, x.value), f(x.value), C(R);
        },
        a = _(!1),
        p = E(() => ye("main", `${a.value ? "eyeVisible" : "eyeInvisible"}`)),
        g = () => {
          var S = { start: 0, end: 0 };
          return (
            (S.start = c.value.selectionStart),
            (S.end = c.value.selectionEnd),
            S
          );
        },
        u = (S, R) => {
          if (R.length > 1 && !R.includes("•")) {
            s.value = R;
            return;
          }
          let x = R.split("•").join("");
          if (x) {
            let A = s.value.length - (R.length - S.end);
            s.value = s.value.slice(0, S.end - x.length) + x + s.value.slice(A);
          } else
            s.value =
              s.value.slice(0, S.end) +
              s.value.slice(S.end + s.value.length - R.length);
        },
        f = (S) => {
          if (a.value) return;
          if (!S) {
            c.value.value = "";
            return;
          }
          let R = "";
          for (let x = 0; x < S.length; x++) R += "•";
          c.value.value = R;
        },
        C = (S) => {
          c.value.setSelectionRange(S.start, S.end);
        },
        l = () => {
          n.value = !0;
        },
        $ = (S) => {
          n.value && ((n.value = !1), d(S));
        },
        F = () => {
          (a.value = !a.value),
            a.value ? (c.value.value = s.value) : f(s.value);
        };
      me(() => {
        (s.value = i.value || ""), f(s.value);
      });
      const I = localStorage.getItem("language"),
        L = E(() => {
          let S,
            R = i.label;
          switch (I) {
            case "vi":
              switch (R) {
                case "Đặt mật khẩu":
                  S = t("setLoginPSW");
                  break;
                case "Xác nhận mật khẩu":
                  S = t("enterPswConfirmation");
                  break;
                default:
                  S = t("phEnter") + R;
                  break;
              }
              break;
            default:
              S = R;
          }
          return S;
        });
      return (S, R) => {
        const x = V("svg-icon");
        return (
          h(),
          k("div", ws, [
            e("div", ys, [
              y(x, {
                name: "editPswIcon",
                class: "passwordInput__container-label__icon",
              }),
              e("span", null, r(S.label), 1),
            ]),
            e("div", bs, [
              e(
                "input",
                {
                  type: a.value ? "text" : "password",
                  placeholder: L.value,
                  maxlength: S.maxlength,
                  onInput: d,
                  onCompositionstart: l,
                  onCompositionend: $,
                  ref_key: "inputPwd",
                  ref: c,
                  value: S.value,
                  autocomplete: "new-password",
                },
                null,
                40,
                ks
              ),
              e("img", { src: p.value, class: "eye", onClick: F }, null, 8, Ss),
            ]),
          ])
        );
      };
    },
  });
const le = H($s, [
    ["__scopeId", "data-v-ea5b66c8"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/PasswordInput.vue",
    ],
  ]),
  Ie = (v) => (pe("data-v-ab583a3a"), (v = v()), ve(), v),
  Cs = { class: "RpwdPopup" },
  Is = { class: "RpwdPopup-head" },
  Ts = { class: "RpwdPopup-topTip" },
  Ps = Ie(() => e("br", null, null, -1)),
  Fs = { class: "RpwdPopup-tip" },
  xs = Ie(() => e("div", { class: "tipbg" }, null, -1)),
  Rs = { class: "RpwdPopup-errorTip" },
  Vs = { key: 0 },
  Es = { class: "errorTip" },
  Ls = Ie(() => e("br", null, null, -1)),
  Bs = { class: "RpwdPopup-foot" },
  Ns = D({
    __name: "RpwdPopup",
    props: {
      show: { type: Boolean, default: !1 },
      gamePresentation: { type: String, default: "" },
      phoneNumber: { type: String, default: "" },
      phoneNumberType: { type: String, default: "" },
      passwordErrorMaxNum: { default: 10 },
    },
    emits: ["update:show"],
    setup(v, { emit: b }) {
      const i = v,
        { t } = ee(),
        c = Q(),
        s = _(!1),
        n = te(),
        d = _(!1),
        a = _({ smsvcode: "", password: "", rePassword: "" }),
        p = E({
          get() {
            return i.show || !1;
          },
          set(C) {
            C || b("update:show", !1);
          },
        }),
        g = async () => {
          if (!i.phoneNumber) return;
          (await re(
            it({
              phone: i.phoneNumberType + i.phoneNumber,
              codeType: qe.resetPassword,
            })
          ))
            ? we(t("sendSuccess"))
            : setTimeout(() => {
                n.setCountDown(0);
              }, 500);
        },
        u = async () => {
          if (!a.value.smsvcode.trim())
            return M({ message: t("registerTip1"), wordBreak: "break-word" });
          if (a.value.smsvcode.trim().length != 6)
            return M({
              message: t("verifyCode6Digits"),
              wordBreak: "break-word",
            });
          if (!a.value.password.trim())
            return M({ message: t("registerTip2"), wordBreak: "break-word" });
          if (!Ce.passReg3.test(a.value.password)) {
            s.value = !0;
            return;
          }
          if (!a.value.rePassword.trim())
            return M({ message: t("registerTip3"), wordBreak: "break-word" });
          if (a.value.password !== a.value.rePassword) {
            d.value = !0;
            return;
          } else d.value = !1;
          const { password: C, smsvcode: l } = a.value;
          let $ = {
            username: i.phoneNumberType + i.phoneNumber,
            password: C,
            type: "mobile",
            smsvcode: l,
          };
          (await re(Me($))) &&
            (we(t("rpdsucceed")), localStorage.clear(), b("update:show", !1));
        },
        f = () => {
          c.push({ name: "CustomerService" });
        };
      return (C, l) => {
        const $ = V("svg-icon"),
          F = V("van-popup");
        return (
          h(),
          k(
            ke,
            null,
            [
              q(" 规则弹层 begin"),
              y(
                F,
                {
                  show: p.value,
                  "onUpdate:show": l[4] || (l[4] = (I) => (p.value = I)),
                  "close-on-click-overlay": !1,
                  position: "bottom",
                  round: "",
                },
                {
                  default: j(() => [
                    e("div", Cs, [
                      e("div", Is, r(o(t)("idlockTitle")), 1),
                      e("div", Ts, [
                        B(r(o(t)("idlockTip1", [v.passwordErrorMaxNum])), 1),
                        Ps,
                        B(r(o(t)("idlockTip3")), 1),
                      ]),
                      y(
                        hs,
                        {
                          value: a.value.smsvcode,
                          "onUpdate:value":
                            l[0] || (l[0] = (I) => (a.value.smsvcode = I)),
                          number: v.phoneNumber,
                          sendFunc: g,
                          numberType: v.phoneNumberType,
                          "type-p": "lock",
                        },
                        null,
                        8,
                        ["value", "number", "numberType"]
                      ),
                      y(
                        le,
                        {
                          value: a.value.password,
                          "onUpdate:value":
                            l[1] || (l[1] = (I) => (a.value.password = I)),
                          label: o(t)("newPSWRest"),
                        },
                        null,
                        8,
                        ["value", "label"]
                      ),
                      U(
                        e(
                          "div",
                          Fs,
                          [xs, e("span", null, r(o(t)("pswRule")), 1)],
                          512
                        ),
                        [[X, s.value]]
                      ),
                      y(
                        le,
                        {
                          value: a.value.rePassword,
                          "onUpdate:value":
                            l[2] || (l[2] = (I) => (a.value.rePassword = I)),
                          label: o(t)("newPSWconfirm"),
                        },
                        null,
                        8,
                        ["value", "label"]
                      ),
                      e("div", Rs, [
                        d.value
                          ? (h(), k("span", Vs, r(o(t)("unmatchedInput")), 1))
                          : q("v-if", !0),
                      ]),
                      e(
                        "div",
                        {
                          class: "gotuserver van-hairline--surround",
                          onClick: f,
                        },
                        [
                          y($, { name: "customer1" }),
                          B(r(o(t)("contactServicer")), 1),
                        ]
                      ),
                      e("div", Es, [
                        B(r(o(t)("wrongTel")), 1),
                        Ls,
                        B(r(o(t)("rpwdPopupTip")), 1),
                      ]),
                      e("div", Bs, [
                        e(
                          "button",
                          { class: "dialogBtn", onClick: u },
                          r(o(t)("confirm")),
                          1
                        ),
                        e(
                          "button",
                          {
                            class: "dialogBtn",
                            onClick:
                              l[3] || (l[3] = (I) => b("update:show", !1)),
                          },
                          r(o(t)("cancel")),
                          1
                        ),
                      ]),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
            ],
            2112
          )
        );
      };
    },
  });
const Us = H(Ns, [
    ["__scopeId", "data-v-ab583a3a"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/RpwdPopup.vue",
    ],
  ]),
  qs = { class: "phoneInput__container" },
  Ms = { class: "phoneInput__container-label" },
  Ds = { class: "phoneInput__container-input" },
  Hs = ["placeholder"],
  Os = D({
    __name: "PhoneInput",
    props: {
      type: { type: String, required: !0 },
      showValidate: { type: Boolean, required: !0 },
      typeP: { type: String, required: !1 },
      numberType: { type: String, required: !0 },
      number: { type: String, required: !0 },
    },
    emits: ["update:show-validate", "changeT", "changeN"],
    setup(v, { expose: b, emit: i }) {
      const t = v,
        c = _(),
        s = E({
          get() {
            return t.number;
          },
          set(u) {
            i("changeN", u.replace(/[^0-9]/g, ""));
          },
        });
      function n(u) {
        u.target.value.length < 6 && i("update:show-validate", !0);
      }
      function d(u) {
        const f = u.target,
          C = /[\u4e00-\u9fa5]/g;
        (f.value = f.value.replace(C, "")),
          f.value.length > 0 && i("update:show-validate", !1);
      }
      const a = (u) => {
        i("changeT", u);
      };
      tt(c, () => {
        c.value.close();
      }),
        me(() => {});
      const p = _();
      function g() {
        z(() => {
          p.value.focus();
        });
      }
      return (
        b({ getFocus: g }),
        (u, f) => {
          const C = V("svg-icon"),
            l = he("only-num");
          return (
            h(),
            k("div", qs, [
              e("div", Ms, [
                y(C, { name: "phone" }),
                e("span", null, r(u.$t("phone")), 1),
              ]),
              e("div", Ds, [
                y(
                  ut,
                  {
                    typeValue: t.numberType,
                    ref_key: "dropDown",
                    ref: c,
                    onChangeT: a,
                  },
                  null,
                  8,
                  ["typeValue"]
                ),
                U(
                  e(
                    "input",
                    {
                      type: "text",
                      name: "userNumber",
                      "onUpdate:modelValue":
                        f[0] || (f[0] = ($) => (s.value = $)),
                      placeholder: u.$t("plsEnterTel"),
                      onBlur: n,
                      onInput: d,
                      ref_key: "number",
                      ref: p,
                    },
                    null,
                    40,
                    Hs
                  ),
                  [[l], [de, s.value]]
                ),
              ]),
            ])
          );
        }
      );
    },
  });
const js = H(Os, [
    ["__scopeId", "data-v-50aa8bb0"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/PhoneInput.vue",
    ],
  ]),
  Ws = (v) => (pe("data-v-33f88764"), (v = v()), ve(), v),
  Gs = { class: "signIn__container" },
  As = { class: "signIn__container-button" },
  zs = { class: "signIn_footer" },
  Xs = { class: "font24" },
  Ys = { class: "font24" },
  Ks = { class: "idlockTip" },
  Js = Ws(() => e("br", null, null, -1)),
  Qs = ["src"],
  Zs = D({
    __name: "SignIn",
    setup(v, { expose: b }) {
      const i = Q(),
        { t } = ee(),
        c = _("login"),
        { setLoading: s } = De(),
        n = te(),
        d = _(!1),
        { getSelfCustomerServiceLink: a, isCenterServer: p } = He({
          ServerType: 2,
        }),
        g = _(!1),
        u = _(10),
        f = _();
      let C = !1;
      async function l() {
        if (!C) {
          if (
            ((C = !0),
            je() && (await new Promise((m) => setTimeout(m, 1e3))),
            (C = !1),
            !n.userForm.number || n.userForm.number.toString().trim() === "")
          ) {
            g.value = !0;
            return;
          }
          if (
            !n.userForm.password ||
            n.userForm.password.toString().trim() === ""
          )
            return M({ message: t("registerTip2"), wordBreak: "break-word" });
          (n.userForm.numberType =
            n.getUserForm.numberType &&
            n.getUserForm.numberType.replace("+", "") !== "92"
              ? n.getUserForm.numberType.replace("+", "")
              : "91"),
            n.userForm.remember && n.userForm.password.toString().trim() !== ""
              ? localStorage.setItem("remember", n.userForm.password)
              : localStorage.setItem("remember", ""),
            n.isOpenCaptcha && !S.value
              ? oe()
              : (s(!0),
                await n
                  .signIn(n.userForm)
                  .then((m) => {
                    n.userForm.vCode = "";
                  })
                  .catch((m) => {
                    var P;
                    (S.value = !1),
                      m.code === 1 &&
                        (u.value =
                          ((P = m.data) == null
                            ? void 0
                            : P.passwordErrorMaxNum) || 10),
                      m.msgCode === 33
                        ? z(() => (T.value = !0))
                        : w(m.msgCode || 0);
                  })
                  .finally(() => {
                    x.value.setShowHiden(!1), s(!1);
                  }));
        }
      }
      const $ = () => {
        i.push({ name: "register" });
      };
      function F() {
        i.push({ name: "rpwd" }), n.setCurrentView("ResetPassword");
      }
      function I() {
        a();
      }
      const L = (m) => {
          n.getUserForm.numberType = m;
        },
        S = _(!1),
        R = (m) => {
          n.getUserForm.number = m;
        },
        x = _(),
        A = _(""),
        ie = () => {
          (d.value = !1), a();
        };
      Le(window, "keydown", (m) => {
        m.key == "Enter" && l();
      }),
        me(async () => {
          var P;
          const m = n.getUserForm;
          if (!m.numberType || String(m.numberType).replace("+", "") === "92") {
            m.numberType = "91";
          }
          localStorage.getItem("remember") != null &&
          ((P = localStorage.getItem("remember")) == null
            ? void 0
            : P.toString().trim()) != ""
            ? (m.password = localStorage.getItem("remember"))
            : (m.password = ""),
            n.setUserForm({ ...m });
        });
      let ue = Se(
        () => n.userForm.number,
        (m) => {
          n.setCountDown(0);
        },
        { flush: "post" }
      );
      const ne = async (m) => {
          z(async () => {
            x.value.startRequestVerify(),
              s(!0),
              n
                .signIn(
                  Object.assign(n.userForm, { captchaId: A.value, track: m })
                )
                .then((P) => {})
                .catch((P) => {
                  var ae;
                  P.code === 1 &&
                    (u.value =
                      ((ae = P.data) == null
                        ? void 0
                        : ae.passwordErrorMaxNum) || 10),
                    P.msgCode === 33
                      ? (z(() => (T.value = !0)), (S.value = !0))
                      : w(P.msgCode || 0);
                })
                .finally(() => {
                  x.value.setShowHiden(!1), s(!1);
                });
          });
        },
        oe = () => {
          z(async () => {
            x.value.startRequestGenerate();
            const m = await re(We());
            m
              ? ((A.value = m.data.captchaId),
                x.value.endRequestGenerate(
                  m.data.backgroundImage,
                  m.data.sliderImage
                ))
              : x.value.endRequestGenerate(null, null);
          });
        },
        w = (m) => {
          m == 122 && (d.value = !0);
        };
      Be(() => {
        ue(), n.getUserForm.remember || (n.getUserForm.password = "");
      });
      const T = _(!1),
        G = (m) => {
          (n.userForm.vCode = m), l();
        },
        Y = () => {
          (T.value = !1), (n.userForm.vCode = "");
        };
      return (
        b({ showPhoneValidate: g }),
        (m, P) => {
          const ae = V("van-checkbox"),
            ce = V("svg-icon");
          return (
            h(),
            k("div", Gs, [
              y(
                js,
                {
                  "show-validate": g.value,
                  "onUpdate:showValidate":
                    P[0] || (P[0] = (W) => (g.value = W)),
                  ref_key: "phone",
                  ref: f,
                  type: c.value,
                  "number-type": o(n).getUserForm.numberType,
                  number: o(n).userForm.number,
                  onChangeT: L,
                  onChangeN: R,
                },
                null,
                8,
                ["show-validate", "type", "number-type", "number"]
              ),
              y(
                le,
                {
                  value: o(n).userForm.password,
                  "onUpdate:value":
                    P[1] || (P[1] = (W) => (o(n).userForm.password = W)),
                  label: m.$t("password"),
                  maxlength: 32,
                },
                null,
                8,
                ["value", "label"]
              ),
              e("div", null, [
                y(
                  ae,
                  {
                    modelValue: o(n).userForm.rememberpwd,
                    "onUpdate:modelValue":
                      P[2] || (P[2] = (W) => (o(n).userForm.rememberpwd = W)),
                  },
                  { default: j(() => [B(r(m.$t("rememberPSW")), 1)]), _: 1 },
                  8,
                  ["modelValue"]
                ),
              ]),
              e("div", As, [
                e(
                  "button",
                  {
                    class: O([o(n).userForm.number != "" ? "active" : ""]),
                    onClick: l,
                  },
                  r(m.$t("login")),
                  3
                ),
                e(
                  "button",
                  { class: "register", onClick: $ },
                  r(m.$t("register")),
                  1
                ),
              ]),
              e("div", zs, [
                o(n).isOpenForgetPasswordSMSState ||
                o(n).isOpenForgetPasswordEmailState
                  ? (h(),
                    k("div", { key: 0, class: "forgetcon", onClick: F }, [
                      y(ce, { name: "clock_b", class: "forgetbg" }),
                      e("div", Xs, r(m.$t("forgetPSW")), 1),
                    ]))
                  : q("v-if", !0),
                e("div", { class: "customcon", onClick: I }, [
                  o(p)
                    ? (h(),
                      J(ce, {
                        key: 0,
                        name: "serverTicket1",
                        class: "forgetbg",
                      }))
                    : (h(),
                      J(ce, { key: 1, name: "customer_b", class: "forgetbg" })),
                  e(
                    "div",
                    Ys,
                    r(
                      o(p) ? o(t)("serverTicket") : m.$t("customerServiceTitle")
                    ),
                    1
                  ),
                ]),
              ]),
              y(
                ze,
                {
                  ref_key: "captchaRef",
                  ref: x,
                  "refresh-color": "#FFFFFF",
                  "show-refresh": !0,
                  text: o(t)("slideCaptchaText"),
                  onFinish: ne,
                  onRefresh: oe,
                },
                null,
                8,
                ["text"]
              ),
              q("10锁定密码弹窗"),
              o(n).isOpenForgetPasswordSMSState && d.value
                ? (h(),
                  J(
                    Us,
                    {
                      key: 0,
                      show: d.value,
                      "onUpdate:show": P[3] || (P[3] = (W) => (d.value = W)),
                      phoneNumber: o(n).getUserForm.number,
                      phoneNumberType: o(n).getUserForm.numberType,
                      passwordErrorMaxNum: u.value,
                    },
                    null,
                    8,
                    [
                      "show",
                      "phoneNumber",
                      "phoneNumberType",
                      "passwordErrorMaxNum",
                    ]
                  ))
                : (h(),
                  J(
                    Oe,
                    {
                      key: 1,
                      show: d.value,
                      "onUpdate:show": P[5] || (P[5] = (W) => (d.value = W)),
                      "show-cancel-btn": !0,
                      title: m.$t("idlockTitle"),
                    },
                    {
                      content: j(() => [
                        e("div", Ks, [
                          B(r(m.$t("idlockTip1", [u.value])) + " ", 1),
                          Js,
                          B(r(m.$t("idlockTip2")), 1),
                        ]),
                      ]),
                      footer: j(() => [
                        e(
                          "button",
                          {
                            class: "dialogBtn",
                            onClick: P[4] || (P[4] = (W) => (d.value = !1)),
                          },
                          r(m.$t("cancel")),
                          1
                        ),
                        e("button", { class: "dialogBtn", onClick: ie }, [
                          e(
                            "img",
                            { src: o(ye)("main", "iconservr") },
                            null,
                            8,
                            Qs
                          ),
                          B(" " + r(m.$t("contactServicer")), 1),
                        ]),
                      ]),
                      _: 1,
                    },
                    8,
                    ["show", "title"]
                  )),
              q(" 验证弹窗 "),
              y(
                Ae,
                { showPopup: T.value, onOnConfirm: G, onOnBack: Y },
                null,
                8,
                ["showPopup"]
              ),
            ])
          );
        }
      );
    },
  });
const eo = H(Zs, [
    ["__scopeId", "data-v-33f88764"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/SignIn.vue",
    ],
  ]),
  to = { class: "verifyInput__container" },
  so = { class: "verifyInput__container-label" },
  oo = { key: 0 },
  no = { key: 1 },
  ao = { class: "verifyInput__container-input" },
  ro = ["placeholder"],
  lo = { key: 0 },
  io = { key: 1 },
  uo = { class: "verifyInput__container-tip" },
  co = D({
    __name: "VerifyEmailInput",
    props: {
      value: { type: String, required: !1 },
      typeP: { type: String, required: !1 },
      isShowVerifyT: { type: Boolean, required: !1 },
      placeholder: {
        type: String,
        required: !1,
        default: _e.global.t("registerTip6"),
      },
      sendFunc: { type: Function, required: !1 },
      number: { type: String, required: !1 },
      numberType: { type: String, required: !1 },
      showVerify: { type: Boolean, required: !1, default: !0 },
      email: { type: String, required: !1, default: "" },
      loginType: { type: String, required: !1 },
    },
    emits: ["update:value"],
    setup(v, { emit: b }) {
      const i = v;
      ee();
      const t = te(),
        c = Q(),
        s = E({
          get() {
            return i.value || "";
          },
          set(u) {
            b("update:value", u);
          },
        }),
        n = _(!0);
      async function d() {
        n.value && (n.value = !1),
          !(t.countEmailDown > 0) &&
            (t.sendEmailCode(), i.sendFunc && i.sendFunc());
      }
      const a = E(() => localStorage.getItem("email") || i.email),
        p = (u) => {
          const f = u.target;
          (f.value = f.value.replace(/\s+/g, "")),
            (f.value = f.value.replace(/[^\d]/g, ""));
        };
      function g() {
        c.push({ name: "CustomerService" });
      }
      return (u, f) => {
        const C = V("svg-icon"),
          l = V("van-icon");
        return U(
          (h(),
          k(
            "div",
            to,
            [
              U(
                e(
                  "div",
                  so,
                  [
                    y(C, {
                      name: "safeIcon",
                      class: "verifyInput__container-label__icon",
                    }),
                    u.typeP === "updateEmail" || u.typeP === "lock"
                      ? (h(),
                        k(
                          "span",
                          oo,
                          r(u.$t("sendVerifyCodeTo")) + " " + r(o(ct)(a.value)),
                          1
                        ))
                      : (h(), k("span", no, r(u.$t("verifyCode")), 1)),
                  ],
                  512
                ),
                [[X, !(u.isShowVerifyT === !1 && u.typeP === "updateEmail")]]
              ),
              e("div", ao, [
                U(
                  e(
                    "input",
                    {
                      type: "text",
                      "onUpdate:modelValue":
                        f[0] || (f[0] = ($) => (s.value = $)),
                      placeholder: u.$t("phEnterVerificationCode"),
                      maxlength: "6",
                      onInput: p,
                    },
                    null,
                    40,
                    ro
                  ),
                  [[de, s.value]]
                ),
                e(
                  "button",
                  {
                    onClick: d,
                    class: O({ inActive: o(t).countEmailDown > 0 }),
                  },
                  [
                    o(t).countEmailDown === 0
                      ? (h(), k("span", lo, r(u.$t("send")), 1))
                      : (h(), k("span", io, r(o(t).countEmailDown) + "S ", 1)),
                  ],
                  2
                ),
              ]),
              U(
                e(
                  "div",
                  uo,
                  [
                    y(l, { name: "warning-o" }),
                    e("span", null, r(u.$t("codeUnreceived")) + "?", 1),
                    e(
                      "span",
                      { onClick: f[1] || (f[1] = ($) => g()) },
                      r(u.$t("contactServicer")),
                      1
                    ),
                  ],
                  512
                ),
                [[X, !n.value]]
              ),
            ],
            512
          )),
          [[X, u.showVerify]]
        );
      };
    },
  });
const po = H(co, [
    ["__scopeId", "data-v-484b25b1"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/VerifyEmailInput.vue",
    ],
  ]),
  Te = (v) => (pe("data-v-95ce4137"), (v = v()), ve(), v),
  vo = { class: "RpwdPopup" },
  mo = { class: "RpwdPopup-head" },
  _o = { class: "RpwdPopup-topTip" },
  go = Te(() => e("br", null, null, -1)),
  fo = { class: "RpwdPopup-tip" },
  ho = Te(() => e("div", { class: "tipbg" }, null, -1)),
  wo = { class: "RpwdPopup-errorTip" },
  yo = { key: 0 },
  bo = { class: "errorTip" },
  ko = Te(() => e("br", null, null, -1)),
  So = { class: "RpwdPopup-foot" },
  $o = D({
    __name: "EmailRpwdPopup",
    props: {
      show: { type: Boolean, default: !1 },
      gamePresentation: { type: String, default: "" },
      email: { type: String, default: "" },
      passwordErrorMaxNum: { default: 10 },
    },
    emits: ["update:show"],
    setup(v, { emit: b }) {
      const i = v,
        { t } = ee(),
        c = Q(),
        s = _(!1),
        n = te(),
        d = _(!1),
        a = _({ smsvcode: "", password: "", rePassword: "" }),
        p = E({
          get() {
            return i.show || !1;
          },
          set(C) {
            C || b("update:show", !1);
          },
        }),
        g = async () => {
          if (!i.email) return;
          (await re(dt({ email: i.email, emailType: qe.resetPassword })))
            ? we(t("sendSuccess"))
            : setTimeout(() => {
                n.setCountEmailDown(0);
              }, 500);
        },
        u = async () => {
          if (!a.value.smsvcode.trim())
            return M({ message: t("registerTip6"), wordBreak: "break-word" });
          if (a.value.smsvcode.trim().length != 6)
            return M({
              message: t("verifyCode6Digits"),
              wordBreak: "break-word",
            });
          if (!a.value.password.trim())
            return M({ message: t("registerTip2"), wordBreak: "break-word" });
          if (!Ce.passReg3.test(a.value.password)) {
            s.value = !0;
            return;
          }
          if (!a.value.rePassword.trim())
            return M({ message: t("registerTip3"), wordBreak: "break-word" });
          if (a.value.password !== a.value.rePassword) {
            d.value = !0;
            return;
          } else d.value = !1;
          const { password: C, smsvcode: l } = a.value;
          let $ = {
            username: i.email,
            type: "email",
            password: C,
            smsvcode: l,
          };
          (await re(Me($))) &&
            (we(t("rpdsucceed")), localStorage.clear(), b("update:show", !1));
        },
        f = () => {
          c.push({ name: "CustomerService" });
        };
      return (C, l) => {
        const $ = V("svg-icon"),
          F = V("van-popup");
        return (
          h(),
          k(
            ke,
            null,
            [
              q(" 规则弹层 begin"),
              y(
                F,
                {
                  show: p.value,
                  "onUpdate:show": l[4] || (l[4] = (I) => (p.value = I)),
                  "close-on-click-overlay": !1,
                  position: "bottom",
                  round: "",
                },
                {
                  default: j(() => [
                    e("div", vo, [
                      e("div", mo, r(o(t)("idlockTitle")), 1),
                      e("div", _o, [
                        B(r(o(t)("idlockTip1", [v.passwordErrorMaxNum])), 1),
                        go,
                        B(r(o(t)("idlockTip3")), 1),
                      ]),
                      y(
                        po,
                        {
                          value: a.value.smsvcode,
                          "onUpdate:value":
                            l[0] || (l[0] = (I) => (a.value.smsvcode = I)),
                          sendFunc: g,
                          email: v.email,
                          "type-p": "lock",
                        },
                        null,
                        8,
                        ["value", "email"]
                      ),
                      y(
                        le,
                        {
                          value: a.value.password,
                          "onUpdate:value":
                            l[1] || (l[1] = (I) => (a.value.password = I)),
                          label: o(t)("newPSWRest"),
                        },
                        null,
                        8,
                        ["value", "label"]
                      ),
                      U(
                        e(
                          "div",
                          fo,
                          [ho, e("span", null, r(o(t)("pswRule")), 1)],
                          512
                        ),
                        [[X, s.value]]
                      ),
                      y(
                        le,
                        {
                          value: a.value.rePassword,
                          "onUpdate:value":
                            l[2] || (l[2] = (I) => (a.value.rePassword = I)),
                          label: o(t)("newPSWconfirm"),
                        },
                        null,
                        8,
                        ["value", "label"]
                      ),
                      e("div", wo, [
                        d.value
                          ? (h(), k("span", yo, r(o(t)("unmatchedInput")), 1))
                          : q("v-if", !0),
                      ]),
                      e("div", { class: "gotuserver", onClick: f }, [
                        y($, { name: "customer1" }),
                        B(r(o(t)("contactServicer")), 1),
                      ]),
                      e("div", bo, [
                        B(r(o(t)("wrongemail")), 1),
                        ko,
                        B(r(o(t)("rpwdEmailPopupTip")), 1),
                      ]),
                      e("div", So, [
                        e(
                          "button",
                          { class: "dialogBtn", onClick: u },
                          r(o(t)("confirm")),
                          1
                        ),
                        e(
                          "button",
                          {
                            class: "dialogBtn",
                            onClick:
                              l[3] || (l[3] = (I) => b("update:show", !1)),
                          },
                          r(o(t)("cancel")),
                          1
                        ),
                      ]),
                    ]),
                  ]),
                  _: 1,
                },
                8,
                ["show"]
              ),
            ],
            2112
          )
        );
      };
    },
  });
const Co = H($o, [
    ["__scopeId", "data-v-95ce4137"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/EmailRpwdPopup.vue",
    ],
  ]),
  Io = { class: "emailcontainer" },
  To = { class: "emailinput__container" },
  Po = { class: "emailinput__container-label" },
  Fo = { class: "emailinput__container-input" },
  xo = ["placeholder"],
  Ro = D({
    __name: "EmailInput",
    props: {
      type: { type: String, required: !0 },
      email: { type: String, required: !0 },
    },
    emits: ["update:show-validate", "changeN"],
    setup(v, { expose: b, emit: i }) {
      const t = v,
        c = te(),
        s = E({
          get() {
            return t.email;
          },
          set(p) {
            i("changeN", p);
          },
        });
      function n(p) {
        const g = p.target,
          u = /[\u4e00-\u9fa5]/g;
        (g.value = g.value.replace(u, "")),
          g.value.length > 0 && i("update:show-validate", !1);
      }
      const d = _();
      function a() {
        z(() => {
          d.value.focus();
        });
      }
      return (
        b({ getFocus: a }),
        (p, g) => {
          const u = V("svg-icon");
          return (
            h(),
            k("div", Io, [
              e("div", To, [
                e("div", Po, [
                  y(u, {
                    name: "email",
                    class: "emailinput__container-label__icon",
                  }),
                  e(
                    "span",
                    null,
                    r(
                      o(c).isOpenExternalAccount
                        ? `${p.$t("otherlogin")} ${p.$t("login")}`
                        : p.$t("email")
                    ),
                    1
                  ),
                ]),
                e("div", Fo, [
                  U(
                    e(
                      "input",
                      {
                        type: "text",
                        name: "userEmail",
                        maxlength: "250",
                        "onUpdate:modelValue":
                          g[0] || (g[0] = (f) => (s.value = f)),
                        placeholder: p.$t("inputemail"),
                        onInput: n,
                        ref_key: "email",
                        ref: d,
                      },
                      null,
                      40,
                      xo
                    ),
                    [[de, s.value]]
                  ),
                ]),
              ]),
            ])
          );
        }
      );
    },
  });
const Vo = H(Ro, [
    ["__scopeId", "data-v-4499df08"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/EmailInput.vue",
    ],
  ]),
  Eo = (v) => (pe("data-v-436a69c4"), (v = v()), ve(), v),
  Lo = { class: "signIn__container" },
  Bo = { class: "signIn__container-button" },
  No = { class: "signIn_footer" },
  Uo = { class: "font24" },
  qo = { class: "font24" },
  Mo = { class: "idlockTip" },
  Do = Eo(() => e("br", null, null, -1)),
  Ho = ["src"],
  Oo = D({
    __name: "EmailSignIn",
    setup(v) {
      const b = Q(),
        { t: i } = ee(),
        t = _(10),
        { setLoading: c } = De(),
        s = te(),
        n = _(!1),
        { getSelfCustomerServiceLink: d, isCenterServer: a } = He({
          ServerType: 2,
        }),
        p = _(!1),
        g = _(),
        u = _("login"),
        f = _(!1);
      async function C() {
        if (
          (je() && (await new Promise((w) => setTimeout(w, 500))),
          !(!s.userForm.email || s.userForm.email.toString().trim() === ""))
        ) {
          if (!s.isOpenExternalAccount && !Ce.email1.test(s.userForm.email))
            return M({ message: i(vt.email), wordBreak: "break-word" });
          if (
            !s.userForm.password ||
            s.userForm.password.toString().trim() === ""
          )
            return M({ message: i("registerTip2"), wordBreak: "break-word" });
          s.userForm.remember && s.userForm.password.toString().trim() !== ""
            ? localStorage.setItem("remember", s.userForm.password)
            : localStorage.setItem("remember", ""),
            s.isOpenCaptcha && !f.value
              ? ne()
              : (c(!0),
                await s
                  .signIn(s.userForm)
                  .then((w) => {})
                  .catch((w) => {
                    var T;
                    (f.value = !1),
                      w.code === 1 &&
                        (t.value =
                          ((T = w.data) == null
                            ? void 0
                            : T.passwordErrorMaxNum) || 10),
                      w.msgCode === 33 ? (p.value = !0) : oe(w.msgCode || 0);
                  })
                  .finally(() => {
                    L.value.setShowHiden(!1), c(!1);
                  }));
        }
      }
      const l = () => {
        b.push({ name: "register" });
      };
      function $() {
        b.push({ name: "rpwd" }), s.setCurrentView("ResetPassword");
      }
      function F() {
        d();
      }
      const I = (w) => {
          s.getUserForm.email = w;
        },
        L = _(),
        S = _(""),
        R = () => {
          (n.value = !1), b.push({ name: "CustomerService" });
        };
      Le(window, "keydown", (w) => {
        w.key == "Enter" && C();
      });
      const x = (w) => {
          (s.userForm.vCode = w), C();
        },
        A = () => {
          (p.value = !1), (s.userForm.vCode = "");
        };
      me(async () => {
        var T;
        const w = s.getUserForm;
        localStorage.getItem("remember") != null &&
        ((T = localStorage.getItem("remember")) == null
          ? void 0
          : T.toString().trim()) != ""
          ? (w.password = localStorage.getItem("remember"))
          : (w.password = ""),
          s.setUserForm({ ...w });
      });
      let ie = Se(
        () => s.userForm.number,
        (w) => {
          s.setCountDown(0);
        },
        { flush: "post" }
      );
      const ue = async (w) => {
          z(async () => {
            L.value.startRequestVerify(),
              c(!0),
              s
                .signIn(
                  Object.assign(s.userForm, { captchaId: S.value, track: w })
                )
                .then((T) => {
                  s.userForm.vCode = "";
                })
                .catch((T) => {
                  var G;
                  T.code === 1 &&
                    (t.value =
                      ((G = T.data) == null ? void 0 : G.passwordErrorMaxNum) ||
                      10),
                    T.msgCode === 33
                      ? (z(() => (p.value = !0)), (f.value = !0))
                      : oe(T.msgCode || 0);
                })
                .finally(() => {
                  L.value.setShowHiden(!1), c(!1);
                });
          });
        },
        ne = () => {
          z(async () => {
            L.value.startRequestGenerate();
            const w = await re(We());
            w
              ? ((S.value = w.data.captchaId),
                L.value.endRequestGenerate(
                  w.data.backgroundImage,
                  w.data.sliderImage
                ))
              : L.value.endRequestGenerate(null, null);
          });
        },
        oe = (w) => {
          w == 122 && (n.value = !0);
        };
      return (
        Be(() => {
          ie(), s.getUserForm.remember || (s.getUserForm.password = "");
        }),
        (w, T) => {
          const G = V("van-checkbox"),
            Y = V("svg-icon");
          return (
            h(),
            k("div", Lo, [
              y(
                Vo,
                {
                  ref_key: "email",
                  ref: g,
                  type: u.value,
                  email: o(s).userForm.email,
                  onChangeN: I,
                },
                null,
                8,
                ["type", "email"]
              ),
              y(
                le,
                {
                  value: o(s).userForm.password,
                  "onUpdate:value":
                    T[0] || (T[0] = (m) => (o(s).userForm.password = m)),
                  label: w.$t("password"),
                  maxlength: 32,
                },
                null,
                8,
                ["value", "label"]
              ),
              e("div", null, [
                y(
                  G,
                  {
                    modelValue: o(s).userForm.rememberpwd,
                    "onUpdate:modelValue":
                      T[1] || (T[1] = (m) => (o(s).userForm.rememberpwd = m)),
                  },
                  { default: j(() => [B(r(w.$t("rememberPSW")), 1)]), _: 1 },
                  8,
                  ["modelValue"]
                ),
              ]),
              e("div", Bo, [
                e(
                  "button",
                  {
                    class: O([o(s).userForm.email != "" ? "active" : ""]),
                    onClick: C,
                  },
                  r(w.$t("login")),
                  3
                ),
                e(
                  "button",
                  { class: "register", onClick: l },
                  r(w.$t("register")),
                  1
                ),
              ]),
              e("div", No, [
                o(s).isOpenForgetPasswordSMSState ||
                o(s).isOpenForgetPasswordEmailState
                  ? (h(),
                    k("div", { key: 0, class: "forgetcon", onClick: $ }, [
                      y(Y, { name: "clock_b", class: "forgetbg" }),
                      e("div", Uo, r(w.$t("forgetPSW")), 1),
                    ]))
                  : q("v-if", !0),
                e("div", { class: "customcon", onClick: F }, [
                  o(a)
                    ? (h(),
                      J(Y, {
                        key: 0,
                        name: "serverTicket1",
                        class: "forgetbg",
                      }))
                    : (h(),
                      J(Y, { key: 1, name: "customer_b", class: "forgetbg" })),
                  e(
                    "div",
                    qo,
                    r(
                      o(a) ? o(i)("serverTicket") : w.$t("customerServiceTitle")
                    ),
                    1
                  ),
                ]),
              ]),
              y(
                ze,
                {
                  ref_key: "captchaRef",
                  ref: L,
                  "refresh-color": "#FFFFFF",
                  "show-refresh": !0,
                  text: o(i)("slideCaptchaText"),
                  onFinish: ue,
                  onRefresh: ne,
                },
                null,
                8,
                ["text"]
              ),
              q("10锁定密码弹窗"),
              o(s).isOpenForgetPasswordEmailState && n.value
                ? (h(),
                  J(
                    Co,
                    {
                      key: 0,
                      show: n.value,
                      "onUpdate:show": T[2] || (T[2] = (m) => (n.value = m)),
                      email: o(s).getUserForm.email,
                      passwordErrorMaxNum: t.value,
                    },
                    null,
                    8,
                    ["show", "email", "passwordErrorMaxNum"]
                  ))
                : (h(),
                  J(
                    Oe,
                    {
                      key: 1,
                      show: n.value,
                      "onUpdate:show": T[4] || (T[4] = (m) => (n.value = m)),
                      "show-cancel-btn": !0,
                      title: w.$t("idlockTitle"),
                    },
                    {
                      content: j(() => [
                        e("div", Mo, [
                          B(r(w.$t("idlockTip1", [t.value])) + " ", 1),
                          Do,
                          B(r(w.$t("idlockTip2")), 1),
                        ]),
                      ]),
                      footer: j(() => [
                        e(
                          "button",
                          {
                            class: "dialogBtn",
                            onClick: T[3] || (T[3] = (m) => (n.value = !1)),
                          },
                          r(w.$t("cancel")),
                          1
                        ),
                        e("button", { class: "dialogBtn", onClick: R }, [
                          e(
                            "img",
                            { src: o(ye)("main", "iconservr") },
                            null,
                            8,
                            Ho
                          ),
                          B(" " + r(w.$t("contactServicer")), 1),
                        ]),
                      ]),
                      _: 1,
                    },
                    8,
                    ["show", "title"]
                  )),
              q(" 验证弹窗 "),
              y(
                Ae,
                { showPopup: p.value, onOnConfirm: x, onOnBack: A },
                null,
                8,
                ["showPopup"]
              ),
            ])
          );
        }
      );
    },
  });
const jo = H(Oo, [
    ["__scopeId", "data-v-436a69c4"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/components/Login/EmailSignIn.vue",
    ],
  ]),
  Wo = { class: "login__container-heading" },
  Go = { class: "login__container-heading__title" },
  Ao = { class: "login__container-heading__subTitle" },
  zo = { class: "login_container-tab" },
  Xo = { class: "login__container-form" },
  Yo = D({
    __name: "index",
    setup(v) {
      const { t: b } = _e.global,
        i = Q(),
        t = te();
      t.getRegisterState();
      const c = _("mobile"),
        s = _(void 0);
      t.userForm.logintype = c.value;
      const { openAll: n } = pt();
      function d() {
        i.replace("/");
      }
      const a = (p) => {
        (c.value = p),
          (t.userForm.logintype = p),
          (t.userForm.password = ""),
          t.remember(!0);
      };
      return (
        st((p, g, u) => {
          u(), p.name === "home" && n();
        }),
        me(() => {
          t.remember(!0), t.getIp();
        }),
        (p, g) => {
          const u = V("NavBar"),
            f = V("svg-icon");
          return (
            h(),
            k(
              "div",
              {
                class: "login__container",
                ref_key: "loginContainerRef",
                ref: s,
              },
              [
                y(
                  u,
                  {
                    onClickLeft: d,
                    class: "main",
                    leftArrow: !0,
                    headLogo: !0,
                  },
                  { right: j(() => [y(St)]), _: 1 }
                ),
                e("div", Wo, [
                  e("h1", Go, r(o(b)("login")), 1),
                  e("div", Ao, [
                    e("div", null, r(p.$t("pleaseloginphoneoremail")), 1),
                    e("div", null, r(p.$t("forgetyourpassword")), 1),
                  ]),
                ]),
                e("div", zo, [
                  e(
                    "div",
                    {
                      class: O(["tab", [c.value == "mobile" ? "active" : ""]]),
                      onClick: g[0] || (g[0] = (C) => a("mobile")),
                    },
                    [
                      y(f, { name: "phone" }),
                      e("div", null, r(p.$t("phoneN")), 1),
                    ],
                    2
                  ),
                  e(
                    "div",
                    {
                      class: O(["tab", [c.value == "email" ? "active" : ""]]),
                      onClick: g[1] || (g[1] = (C) => a("email")),
                    },
                    [
                      e("div", null, [
                        y(f, { name: "email" }),
                        U(y(f, { name: "user" }, null, 512), [
                          [X, o(t).isOpenExternalAccount],
                        ]),
                      ]),
                      e(
                        "div",
                        null,
                        r(
                          o(t).isOpenExternalAccount
                            ? p.$t("otherlogin")
                            : p.$t("emaillogin")
                        ),
                        1
                      ),
                    ],
                    2
                  ),
                ]),
                e("div", Xo, [
                  e(
                    "div",
                    {
                      class: O([
                        "tab-content",
                        [c.value == "mobile" ? "activecontent" : ""],
                      ]),
                    },
                    [y(eo, { ref: "signIn" }, null, 512)],
                    2
                  ),
                  e(
                    "div",
                    {
                      class: O([
                        "tab-content",
                        [c.value == "email" ? "activecontent" : ""],
                      ]),
                    },
                    [y(jo, { ref: "signIn" }, null, 512)],
                    2
                  ),
                ]),
              ],
              512
            )
          );
        }
      );
    },
  });
const Ko = H(Yo, [
    ["__scopeId", "data-v-47f4cc84"],
    [
      "__file",
      "/usr/local/jenkins-prod/workspace/ar062-india-diuwin/src/views/login/index.vue",
    ],
  ]),
  en = Object.freeze(
    Object.defineProperty(
      { __proto__: null, default: Ko },
      Symbol.toStringTag,
      { value: "Module" }
    )
  );
export {
  Vo as E,
  yt as L,
  js as P,
  ze as S,
  hs as V,
  Ae as a,
  po as b,
  le as c,
  St as d,
  en as i,
};
//# sourceMappingURL=page-login-71cae96e.js.map
