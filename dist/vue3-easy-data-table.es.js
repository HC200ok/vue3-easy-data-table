import { defineComponent as ee, useCssVars as ie, unref as t, computed as y, inject as ue, openBlock as g, createElementBlock as b, withModifiers as Re, createElementVNode as C, normalizeClass as T, ref as Q, watch as Z, onMounted as $e, onBeforeUnmount as St, toDisplayString as J, Fragment as z, renderList as pe, useSlots as Ze, renderSlot as D, createCommentVNode as V, reactive as _t, toRefs as It, provide as Qe, nextTick as Bt, normalizeStyle as Ne, createBlock as ke, mergeProps as se, normalizeProps as Ce, guardReactiveProps as Se, createTextVNode as Xe, createVNode as Ye, isRef as At, createSlots as $t, withCtx as Rt } from "vue";
const Tt = ["checked"], Lt = /* @__PURE__ */ ee({
  __name: "MultipleSelectCheckBox",
  props: {
    status: { type: String, required: !0 }
  },
  emits: ["change"],
  setup(i, { emit: s }) {
    ie((n) => ({
      v6c4ddd9d: t(m)
    }));
    const d = s, e = i, c = y(() => e.status === "allSelected"), r = () => {
      d("change", !c.value);
    }, m = ue("themeColor");
    return (n, a) => (g(), b("div", {
      class: "easy-checkbox",
      onClick: Re(r, ["stop", "prevent"])
    }, [
      C("input", {
        type: "checkbox",
        checked: c.value,
        class: T(i.status)
      }, null, 10, Tt),
      a[0] || (a[0] = C("label", { for: "checbox" }, null, -1))
    ]));
  }
}), te = (i, s) => {
  const d = i.__vccOpts || i;
  for (const [e, c] of s)
    d[e] = c;
  return d;
}, Ft = /* @__PURE__ */ te(Lt, [["__scopeId", "data-v-a4f7a9f7"]]), Et = ["checked"], Mt = /* @__PURE__ */ ee({
  __name: "SingleSelectCheckBox",
  props: {
    checked: { type: Boolean, required: !0 }
  },
  emits: ["change"],
  setup(i, { emit: s }) {
    ie((c) => ({
      v40e7d8e4: t(e)
    }));
    const d = s, e = ue("themeColor");
    return (c, r) => (g(), b("div", {
      class: "easy-checkbox",
      onClick: r[0] || (r[0] = Re((m) => d("change"), ["stop", "prevent"]))
    }, [
      C("input", {
        type: "checkbox",
        checked: i.checked
      }, null, 8, Et),
      r[1] || (r[1] = C("label", { for: "checbox" }, null, -1))
    ]));
  }
}), Dt = /* @__PURE__ */ te(Mt, [["__scopeId", "data-v-6888cda2"]]), Ht = { class: "easy-data-table__rows-selector" }, Ot = { class: "rows-input" }, Wt = ["onClick"], Vt = /* @__PURE__ */ ee({
  __name: "RowsSelector",
  props: {
    modelValue: { type: Number, required: !0 },
    rowsItems: { type: Array, required: !0 }
  },
  emits: ["update:modelValue"],
  setup(i, { emit: s }) {
    ie((f) => ({
      v0cb8ba64: t(L)
    }));
    const d = i, e = s, c = Q(!1), r = Q(!1), m = ue("dataTable");
    Z(c, (f) => {
      if (f && m) {
        const _ = window.innerHeight, w = m.value.getBoundingClientRect().height, k = m.value.getBoundingClientRect().top;
        _ - (w + k) <= 100 ? r.value = !0 : r.value = !1;
      }
    });
    const n = y({
      get: () => d.modelValue,
      set: (f) => {
        e("update:modelValue", f);
      }
    }), a = (f) => {
      n.value = f, c.value = !1;
    }, u = (f, _) => {
      let w = f.parentNode;
      for (; w != null; ) {
        if (w.classList && w.classList.contains(_))
          return !0;
        w = w.parentNode;
      }
      return !1;
    }, P = (f) => {
      u(f.target, "easy-data-table__rows-selector") || (c.value = !1);
    };
    $e(() => {
      document.addEventListener("click", P);
    }), St(() => {
      document.removeEventListener("click", P);
    });
    const L = ue("themeColor");
    return (f, _) => (g(), b("div", Ht, [
      C("div", {
        class: "rows-input__wrapper",
        onClick: _[0] || (_[0] = (w) => c.value = !c.value)
      }, [
        C("div", Ot, J(n.value), 1),
        _[1] || (_[1] = C("div", { class: "triangle" }, null, -1))
      ]),
      C("ul", {
        class: T(["select-items", { show: c.value, inside: r.value }])
      }, [
        (g(!0), b(z, null, pe(i.rowsItems, (w) => (g(), b("li", {
          key: w,
          class: T({ selected: w === n.value }),
          onClick: (k) => a(w)
        }, J(w), 11, Wt))), 128))
      ], 2)
    ]));
  }
}), qt = /* @__PURE__ */ te(Vt, [["__scopeId", "data-v-987edf5d"]]), Jt = { class: "lds-ring" }, jt = /* @__PURE__ */ ee({
  __name: "Loading",
  setup(i) {
    ie((d) => ({
      v644dfd8b: t(s)
    }));
    const s = ue("themeColor");
    return (d, e) => (g(), b("div", Jt, [...e[0] || (e[0] = [
      C("div", null, null, -1),
      C("div", null, null, -1),
      C("div", null, null, -1),
      C("div", null, null, -1)
    ])]));
  }
}), zt = /* @__PURE__ */ te(jt, [["__scopeId", "data-v-5bb24651"]]), Ut = { class: "loader-line" }, Gt = /* @__PURE__ */ ee({
  __name: "LoadingLine",
  setup(i) {
    ie((d) => ({
      v2e803a57: t(s)
    }));
    const s = ue("themeColor");
    return (d, e) => (g(), b("div", Ut));
  }
}), Kt = /* @__PURE__ */ te(Gt, [["__scopeId", "data-v-f4b8ce45"]]), Qt = { class: "buttons-pagination" }, Xt = ["onClick"], oe = 7, Yt = /* @__PURE__ */ ee({
  __name: "ButtonsPagination",
  props: {
    maxPaginationNumber: { type: Number, required: !0 },
    currentPaginationNumber: { type: Number, required: !0 }
  },
  emits: ["updatePage"],
  setup(i, { emit: s }) {
    ie((n) => ({
      v956548d4: t(m)
    }));
    const d = s, e = i, c = (n) => {
      n.type === "button" && !n.active && d("updatePage", n.page);
    }, r = y(() => {
      const n = [];
      if (e.maxPaginationNumber <= oe)
        for (let a = 1; a <= e.maxPaginationNumber; a += 1)
          n.push({
            type: "button",
            page: a,
            active: a === e.currentPaginationNumber,
            activePrev: a + 1 === e.currentPaginationNumber
          });
      else if ([1, 2, e.maxPaginationNumber, e.maxPaginationNumber - 1].includes(e.currentPaginationNumber))
        for (let a = 1; a <= oe; a += 1)
          if (a <= 3)
            n.push({
              type: "button",
              page: a,
              active: a === e.currentPaginationNumber,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else if (a === 4)
            n.push({
              type: "omission"
            });
          else {
            const u = e.maxPaginationNumber - (oe - a);
            n.push({
              type: "button",
              page: u,
              active: u === e.currentPaginationNumber,
              activePrev: u + 1 === e.currentPaginationNumber
            });
          }
      else if ([3, 4].includes(e.currentPaginationNumber))
        for (let a = 1; a <= oe; a += 1)
          a <= 5 ? n.push({
            type: "button",
            page: a,
            active: a === e.currentPaginationNumber,
            activePrev: a + 1 === e.currentPaginationNumber
          }) : a === 6 ? n.push({
            type: "omission"
          }) : n.push({
            type: "button",
            page: e.maxPaginationNumber,
            active: e.maxPaginationNumber === e.currentPaginationNumber,
            activePrev: a + 1 === e.currentPaginationNumber
          });
      else if ([e.maxPaginationNumber - 2, e.maxPaginationNumber - 3].includes(e.currentPaginationNumber))
        for (let a = 1; a <= oe; a += 1)
          if (a === 1)
            n.push({
              type: "button",
              page: 1,
              active: e.currentPaginationNumber === 1,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else if (a === 2)
            n.push({
              type: "omission"
            });
          else {
            const u = e.maxPaginationNumber - (oe - a);
            n.push({
              type: "button",
              page: u,
              active: u === e.currentPaginationNumber,
              activePrev: u + 1 === e.currentPaginationNumber
            });
          }
      else
        for (let a = 1; a <= oe; a += 1)
          if (a === 1)
            n.push({
              type: "button",
              page: 1,
              active: e.currentPaginationNumber === 1,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else if (a === 2 || a === 6)
            n.push({
              type: "omission"
            });
          else if (a === 7)
            n.push({
              type: "button",
              page: e.maxPaginationNumber,
              active: e.maxPaginationNumber === e.currentPaginationNumber,
              activePrev: a + 1 === e.currentPaginationNumber
            });
          else {
            const u = 4 - a, P = e.currentPaginationNumber - u;
            n.push({
              type: "button",
              page: P,
              active: P === e.currentPaginationNumber,
              activePrev: P + 1 === e.currentPaginationNumber
            });
          }
      return n;
    }), m = ue("themeColor");
    return (n, a) => (g(), b("div", Qt, [
      (g(!0), b(z, null, pe(r.value, (u, P) => (g(), b("div", {
        key: P,
        class: T(["item", {
          button: u.type === "button",
          active: u.type === "button" && u.active,
          "active-prev": u.type === "button" && u.activePrev,
          omission: u.type === "omission"
        }]),
        onClick: (L) => c(u)
      }, J(u.type === "button" ? u.page : "..."), 11, Xt))), 128))
    ]));
  }
}), Zt = /* @__PURE__ */ te(Yt, [["__scopeId", "data-v-a6c9fa11"]]), ea = /* @__PURE__ */ ee({
  __name: "PaginationArrows",
  props: {
    isFirstPage: { type: Boolean, required: !1 },
    isLastPage: { type: Boolean, required: !1 }
  },
  emits: ["clickPrevPage", "clickNextPage"],
  setup(i, { emit: s }) {
    const d = s, e = Ze();
    return (c, r) => (g(), b(z, null, [
      C("div", {
        class: T(["previous-page__click-button", { "first-page": i.isFirstPage }]),
        onClick: r[0] || (r[0] = (m) => d("clickPrevPage"))
      }, [...r[2] || (r[2] = [
        C("span", { class: "arrow arrow-right" }, null, -1)
      ])], 2),
      t(e).buttonsPagination ? D(c.$slots, "buttonsPagination", {}, void 0, !0, 0) : V("", !0),
      C("div", {
        class: T(["next-page__click-button", { "last-page": i.isLastPage }]),
        onClick: r[1] || (r[1] = (m) => d("clickNextPage"))
      }, [...r[3] || (r[3] = [
        C("span", { class: "arrow arrow-left" }, null, -1)
      ])], 2)
    ], 64));
  }
}), ta = /* @__PURE__ */ te(ea, [["__scopeId", "data-v-47c369b3"]]);
function aa(i, s, d, e) {
  return {
    clickRow: (r, m, n) => {
      if (i.value !== m) return;
      const a = { ...r };
      if (s.value) {
        const { checkbox: u } = r;
        delete a.checkbox, a.isSelected = u;
      }
      if (d.value) {
        const { index: u } = r;
        delete a.index, a.indexInCurrentPage = u;
      }
      e("clickRow", a, n);
    }
  };
}
function na(i, s, d) {
  const e = Q([]);
  return {
    expandingItemIndexList: e,
    updateExpandingItemIndexList: (m, n, a) => {
      a.stopPropagation();
      const u = e.value.indexOf(m);
      if (u !== -1)
        e.value.splice(u, 1);
      else {
        const P = i.value.findIndex((L) => JSON.stringify(L) === JSON.stringify(n));
        d("expandRow", s.value + P, n), e.value.push(s.value + P);
      }
    },
    clearExpandingItemIndexList: () => {
      e.value = [];
    }
  };
}
function ra(i) {
  const s = y(() => i.value.filter((c) => c.fixed)), d = y(() => s.value.length ? s.value[s.value.length - 1].value : ""), e = y(() => {
    if (!s.value.length) return [];
    const c = s.value.map((r) => r.width ?? 100);
    return s.value.map((r, m) => ({
      value: r.value,
      fixed: r.fixed ?? !0,
      width: r.width ?? 100,
      distance: m === 0 ? 0 : c.reduce((n, a, u) => {
        let P = n;
        return u < m && (P += a), P;
      })
    }));
  });
  return {
    fixedHeaders: s,
    lastFixedColumn: d,
    fixedColumnsInfos: e
  };
}
function la(i, s, d, e, c, r, m, n, a, u, P, L, f, _, w, k, $, j, U) {
  const v = y(() => m.value.findIndex((h) => h.fixed) !== -1), I = y(() => v.value ? m.value.filter((h) => h.fixed) : []), B = y(() => m.value.filter((h) => !h.fixed)), p = Q(((h, W) => Array.isArray(h) && Array.isArray(W) ? {
    sortBy: h,
    sortDesc: W.map((A) => A === "desc")
  } : h !== "" ? {
    sortBy: w.value,
    sortDesc: k.value === "desc"
  } : null)(w.value, k.value)), S = y(() => {
    const W = [
      ...I.value,
      ...B.value
    ].map((de) => {
      const M = Object.assign(de);
      if (M.sortable && (M.sortType = "none"), f.value)
        if (Array.isArray(f.value.sortBy) && Array.isArray(f.value.sortType) && f.value.sortBy.includes(M.value)) {
          const ne = f.value.sortBy.indexOf(M.value);
          M.sortType = f.value.sortType[ne];
        } else M.value === f.value.sortBy && f.value.sortType && (M.sortType = f.value.sortType);
      if (p.value && Array.isArray(p.value.sortBy) && Array.isArray(p.value.sortDesc) && p.value.sortBy.includes(M.value)) {
        const ne = p.value.sortBy.indexOf(M.value);
        M.sortType = p.value.sortDesc[ne] ? "desc" : "asc";
      } else p.value && M.value === p.value.sortBy && (M.sortType = p.value.sortDesc ? "desc" : "asc");
      return M;
    });
    let A = [];
    n.value ? A = [c.value || v.value ? {
      text: "",
      value: "expand",
      fixed: !0,
      width: d.value
    } : { text: "", value: "expand" }, ...W] : A = W;
    let O = [];
    _.value ? O = [r.value || v.value ? {
      text: i.value,
      value: "index",
      fixed: !0,
      width: a.value
    } : { text: i.value, value: "index" }, ...A] : O = A;
    let ae = [];
    return u.value ? ae = [e.value || v.value ? {
      text: "checkbox",
      value: "checkbox",
      fixed: !0,
      width: s.value ?? 36
    } : { text: "checkbox", value: "checkbox" }, ...O] : ae = O, ae;
  }), E = y(() => S.value.map((h) => h.value));
  return {
    clientSortOptions: p,
    headerColumns: E,
    headersForRender: S,
    updateSortField: (h, W) => {
      let A = null;
      if (W === "none" ? A = "asc" : W === "asc" ? A = "desc" : A = L.value ? "asc" : null, P.value && j(h, A), p.value && Array.isArray(p.value.sortBy) && Array.isArray(p.value.sortDesc)) {
        const O = p.value.sortBy.indexOf(h);
        O === -1 ? A !== null && (p.value.sortBy.push(h), p.value.sortDesc.push(A === "desc")) : A === null ? (p.value.sortDesc.splice(O, 1), p.value.sortBy.splice(O, 1)) : p.value.sortDesc[O] = A === "desc";
      } else A === null ? p.value = null : p.value = {
        sortBy: h,
        sortDesc: A === "desc"
      };
      U("updateSort", {
        sortType: A,
        sortBy: h
      });
    },
    isMultiSorting: (h) => f.value && Array.isArray(f.value.sortBy) ? f.value.sortBy.includes(h) : p.value && Array.isArray(p.value.sortBy) ? p.value.sortBy.includes(h) : !1,
    getMultiSortNumber: (h) => f.value && Array.isArray(f.value.sortBy) ? f.value.sortBy.indexOf(h) + 1 : p.value && Array.isArray(p.value.sortBy) ? p.value.sortBy.indexOf(h) + 1 : !1
  };
}
function sa(i, s, d, e, c, r, m, n, a) {
  const u = y(() => (i.value - 1) * c.value + 1), P = y(() => d.value ? Math.min(a.value, i.value * c.value) : Math.min(
    n.value.length,
    i.value * c.value
  )), L = y(() => d.value ? e.value : n.value.slice(u.value - 1, P.value)), f = y(() => m.value ? L.value.map((k, $) => ({ index: u.value + $, ...k })) : L.value), _ = y(() => r.value.length === 0 || r.value.every(($) => n.value.findIndex((j) => JSON.stringify($) === JSON.stringify(j)) === -1) ? "noneSelected" : r.value.length === n.value.length && r.value.every((j) => n.value.findIndex((U) => JSON.stringify(j) === JSON.stringify(U)) !== -1) ? "allSelected" : "partSelected"), w = y(() => s.value ? _.value === "allSelected" ? f.value.map((k) => ({ checkbox: !0, ...k })) : _.value === "noneSelected" ? f.value.map((k) => ({ checkbox: !1, ...k })) : f.value.map((k) => ({ checkbox: r.value.findIndex((j) => {
    const U = { ...k };
    return delete U.index, JSON.stringify(j) === JSON.stringify(U);
  }) !== -1, ...k })) : f.value);
  return {
    currentPageFirstIndex: u,
    currentPageLastIndex: P,
    multipleSelectStatus: _,
    pageItems: w
  };
}
function oa(i, s, d, e, c, r, m) {
  const n = Q(r.value ? r.value.page : i.value), a = y(() => Math.ceil(e.value / c.value)), u = y(() => a.value === 0 || n.value === a.value), P = y(() => n.value === 1);
  return {
    currentPaginationNumber: n,
    maxPaginationNumber: a,
    isLastPage: u,
    isFirstPage: P,
    nextPage: () => {
      if (e.value !== 0 && !u.value && !d.value)
        if (s.value) {
          const k = n.value + 1;
          m(k);
        } else
          n.value += 1;
    },
    prevPage: () => {
      if (e.value !== 0 && !P.value && !d.value)
        if (s.value) {
          const k = n.value - 1;
          m(k);
        } else
          n.value -= 1;
    },
    updatePage: (k) => {
      if (d.value || !Number.isFinite(k)) return;
      const $ = Math.min(Math.max(1, Math.trunc(k)), Math.max(1, a.value));
      s.value ? m($) : n.value = $;
    },
    updateCurrentPaginationNumber: (k) => {
      n.value = k;
    }
  };
}
function ua(i, s, d, e) {
  const c = y(() => !i.value && s.value.findIndex((n) => n === e.value) === -1 ? [e.value, ...s.value] : s.value), r = Q(d.value ? d.value.rowsPerPage : e.value);
  return {
    rowsItemsComputed: c,
    rowsPerPageRef: r,
    updateRowsPerPage: (n) => {
      r.value = n;
    }
  };
}
function ia(i, s, d) {
  const e = y({
    get: () => {
      if (i.value) {
        const {
          page: n,
          rowsPerPage: a,
          sortBy: u,
          sortType: P
        } = i.value;
        return {
          page: n,
          rowsPerPage: a,
          sortBy: u ?? null,
          sortType: P ?? null
        };
      }
      return null;
    },
    set: (n) => {
      d("update:serverOptions", n);
    }
  });
  return {
    serverOptionsComputed: e,
    updateServerOptionsPage: (n) => {
      e.value && (e.value = {
        ...e.value,
        page: n
      });
    },
    updateServerOptionsSort: (n, a) => {
      if (e.value)
        if (s.value && Array.isArray(e.value.sortBy) && Array.isArray(e.value.sortType)) {
          const u = e.value.sortBy.findIndex((P) => P === n);
          u === -1 && a !== null && (e.value.sortBy.push(n), e.value.sortType.push(a)), a === null ? (e.value.sortBy.splice(u, 1), e.value.sortType.splice(u, 1)) : e.value.sortType[u] = a;
        } else
          e.value = {
            ...e.value,
            sortBy: a !== null ? n : null,
            sortType: a
          };
    },
    updateServerOptionsRowsPerPage: (n) => {
      e.value && (e.value = {
        ...e.value,
        page: 1,
        rowsPerPage: n
      });
    }
  };
}
function H(i, s) {
  if (i.includes(".")) {
    const d = i.split("."), { length: e } = d;
    let c, r = 0;
    for (; r < e; ) {
      if (r === 0)
        c = s[d[0]];
      else if (c && typeof c == "object")
        c = c[d[r]];
      else {
        c = "";
        break;
      }
      r += 1;
    }
    return c ?? "";
  }
  return s[i] ?? "";
}
function ca(i, s, d) {
  const e = d.find((c) => c.value === i);
  return e && e.formatFn ? e.formatFn(s) : s;
}
function da(i, s, d) {
  const e = H(i, s), c = Array.isArray(e) ? e.join(",") : e;
  return ca(i, c, d);
}
function va(i, s, d, e, c, r, m, n, a, u) {
  const P = (v) => {
    if (typeof r.value == "string" && r.value !== "") return H(r.value, v);
    if (Array.isArray(r.value)) {
      let I = "";
      return r.value.forEach((B) => {
        I += H(B, v);
      }), I;
    }
    return Object.values(v).join(" ");
  }, L = y(() => {
    if (!d.value && m.value !== "") {
      const v = new RegExp(m.value, "i");
      return e.value.filter((I) => v.test(P(I)));
    }
    return e.value;
  }), f = y(() => {
    let v = [...L.value];
    return s.value ? (s.value.forEach((I) => {
      v = v.filter((B) => {
        const { field: F, comparison: p, criteria: S } = I;
        if (typeof p == "function")
          return p(H(F, B), S);
        const E = H(F, B);
        switch (p) {
          case "=":
            return E === S;
          case "!=":
            return E !== S;
          case ">":
            return E > S;
          case "<":
            return E < S;
          case "<=":
            return E <= S;
          case ">=":
            return E >= S;
          case "between":
            return E >= Math.min(...S) && E <= Math.max(...S);
          case "in":
            return S.includes(E);
          default:
            return E === S;
        }
      });
    }), v) : L.value;
  });
  Z(f, (v) => {
    s.value && u("updateFilter", v);
  }, { immediate: !0, deep: !0 });
  function _(v, I, B, F) {
    const p = v[F], S = I[F];
    return (F === 0 ? B : _(v, I, B, F - 1)).sort((G, ce) => {
      let fe = !0;
      for (let h = 0; h < F; h += 1)
        if (H(v[h], G) !== H(v[h], ce)) {
          fe = !1;
          break;
        }
      return fe ? H(p, G) < H(p, ce) ? S ? 1 : -1 : H(p, G) > H(p, ce) ? S ? -1 : 1 : 0 : 0;
    });
  }
  const w = y(() => {
    if (d.value) return e.value;
    if (i.value === null) return f.value;
    const { sortBy: v, sortDesc: I } = i.value, B = [...f.value];
    return a && Array.isArray(v) && Array.isArray(I) ? v.length === 0 ? B : _(v, I, B, v.length - 1) : B.sort((F, p) => H(v, F) < H(v, p) ? I ? 1 : -1 : H(v, F) > H(v, p) ? I ? -1 : 1 : 0);
  }), k = y(() => d.value ? n.value : w.value.length), $ = y({
    get: () => c.value ?? [],
    set: (v) => {
      u("update:itemsSelected", v);
    }
  });
  return {
    totalItems: w,
    selectItemsComputed: $,
    totalItemsLength: k,
    toggleSelectAll: (v) => {
      $.value = v ? w.value : [], v && u("selectAll");
    },
    toggleSelectItem: (v) => {
      const I = v.checkbox;
      if (delete v.checkbox, delete v.index, I)
        $.value = $.value.filter((B) => JSON.stringify(B) !== JSON.stringify(v)), u("deselectRow", v);
      else {
        const B = $.value;
        B.unshift(v), $.value = B, u("selectRow", v);
      }
    }
  };
}
const pa = {
  alternating: {
    type: Boolean,
    default: !1
  },
  buttonsPagination: {
    type: Boolean,
    default: !1
  },
  checkboxColumnWidth: {
    type: Number,
    default: null
  },
  currentPage: {
    type: Number,
    default: 1
  },
  emptyMessage: {
    type: String,
    default: "No Available Data"
  },
  expandColumnWidth: {
    type: Number,
    default: 36
  },
  filterOptions: {
    type: Array,
    default: null
  },
  fixedExpand: {
    type: Boolean,
    default: !1
  },
  fixedHeader: {
    type: Boolean,
    default: !0
  },
  fixedCheckbox: {
    type: Boolean,
    default: !1
  },
  fixedIndex: {
    type: Boolean,
    default: !1
  },
  headerTextDirection: {
    type: String,
    default: "left"
  },
  bodyTextDirection: {
    type: String,
    default: "left"
  },
  hideFooter: {
    type: Boolean,
    default: !1
  },
  hideRowsPerPage: {
    type: Boolean,
    default: !1
  },
  hideHeader: {
    type: Boolean,
    default: !1
  },
  indexColumnWidth: {
    type: Number,
    default: 60
  },
  itemsSelected: {
    type: Array,
    default: null
  },
  loading: {
    type: Boolean,
    default: !1
  },
  rowsPerPage: {
    type: Number,
    default: 25
  },
  rowsItems: {
    type: Array,
    default: () => [25, 50, 100]
  },
  rowsPerPageMessage: {
    type: String,
    default: "rows per page:"
  },
  searchField: {
    type: [String, Array],
    default: ""
  },
  searchValue: {
    type: String,
    default: ""
  },
  serverOptions: {
    type: Object,
    default: null
  },
  serverItemsLength: {
    type: Number,
    default: 0
  },
  showIndex: {
    type: Boolean,
    default: !1
  },
  sortBy: {
    type: [String, Array],
    default: ""
  },
  sortType: {
    type: [String, Array],
    default: "asc"
  },
  multiSort: {
    type: Boolean,
    default: !1
  },
  tableMinHeight: {
    type: Number,
    default: 180
  },
  tableHeight: {
    type: Number,
    default: null
  },
  themeColor: {
    type: String,
    default: "#42b883"
  },
  tableClassName: {
    type: String,
    default: ""
  },
  headerClassName: {
    type: String,
    default: ""
  },
  headerItemClassName: {
    type: [Function, String],
    default: ""
  },
  bodyRowClassName: {
    type: [Function, String],
    default: ""
  },
  bodyExpandRowClassName: {
    type: [Function, String],
    default: ""
  },
  bodyItemClassName: {
    type: [Function, String],
    default: ""
  },
  noHover: {
    type: Boolean,
    default: !1
  },
  borderCell: {
    type: Boolean,
    default: !1
  },
  mustSort: {
    type: Boolean,
    default: !1
  },
  rowsOfPageSeparatorMessage: {
    type: String,
    default: "of"
  },
  clickEventType: {
    type: String,
    default: "single"
  },
  clickRowToExpand: {
    type: Boolean,
    default: !1
  },
  showExpandIcon: {
    type: Function,
    default: (i, s) => !0
  },
  useColumnMaxWidth: {
    type: [Boolean, Number],
    default: !1
  },
  tableNodeId: {
    type: String,
    default: ""
  },
  showIndexSymbol: {
    type: String,
    default: "#"
  },
  preventContextMenuRow: {
    type: Boolean,
    default: !0
  }
}, fa = ["id"], ga = ["onClick"], ya = {
  key: 3,
  class: "header-text"
}, ma = {
  key: 5,
  class: "multi-sort__number"
}, ba = ["onClick", "onDblclick", "onContextmenu"], ha = ["onClick"], xa = {
  key: 0,
  class: "vue3-easy-data-table__loading"
}, Pa = { class: "loading-entity" }, ka = {
  key: 1,
  class: "vue3-easy-data-table__message"
}, wa = {
  key: 0,
  class: "vue3-easy-data-table__footer"
}, Na = {
  key: 0,
  class: "pagination__rows-per-page"
}, Ca = { class: "pagination__items-index" }, Sa = /* @__PURE__ */ ee({
  __name: "DataTable",
  props: {
    ...pa,
    items: {
      type: Array,
      required: !0
    },
    headers: {
      type: Array,
      required: !0
    }
  },
  emits: [
    "clickRow",
    "contextmenuRow",
    "selectRow",
    "deselectRow",
    "expandRow",
    "updateSort",
    "updateFilter",
    "update:itemsSelected",
    "update:serverOptions",
    "updatePageItems",
    "updateTotalItems",
    "selectAll"
  ],
  setup(i, { expose: s, emit: d }) {
    ie((l) => ({
      v3b5b3229: st.value,
      dd281b32: lt.value
    }));
    const e = i, c = {}, r = _t({}), m = y(() => e.useColumnMaxWidth ? `max-width: ${e.useColumnMaxWidth}px; word-break: break-word; overflow-wrap: break-word` : ""), n = (l, R) => {
      l && (c[R] = l);
    }, {
      tableNodeId: a,
      clickEventType: u,
      bodyTextDirection: P,
      checkboxColumnWidth: L,
      currentPage: f,
      expandColumnWidth: _,
      filterOptions: w,
      fixedCheckbox: k,
      fixedExpand: $,
      fixedHeader: j,
      fixedIndex: U,
      headers: v,
      headerTextDirection: I,
      indexColumnWidth: B,
      items: F,
      itemsSelected: p,
      loading: S,
      mustSort: E,
      multiSort: G,
      rowsItems: ce,
      rowsPerPage: fe,
      searchField: h,
      searchValue: W,
      serverItemsLength: A,
      serverOptions: O,
      showIndex: ae,
      sortBy: de,
      sortType: M,
      tableHeight: ne,
      tableMinHeight: et,
      themeColor: tt,
      rowsOfPageSeparatorMessage: at,
      showIndexSymbol: nt,
      preventContextMenuRow: rt
    } = It(e), lt = y(() => ne.value ? `${ne.value}px` : null), st = y(() => `${et.value}px`);
    Qe("themeColor", tt.value);
    const q = Ze(), ot = y(() => !!q.pagination), ut = y(() => !!q.loading), Te = y(() => !!q.expand), it = y(() => !!q.body), Le = Q(), _e = Q();
    Qe("dataTable", Le);
    const Fe = Q(!1);
    $e(() => {
      _e.value.addEventListener("scroll", () => {
        Fe.value = _e.value.scrollLeft > 0;
      });
    });
    const X = d, Ie = y(() => p.value !== null), re = y(() => O.value !== null), {
      serverOptionsComputed: Be,
      updateServerOptionsPage: ct,
      updateServerOptionsSort: dt,
      updateServerOptionsRowsPerPage: vt
    } = ia(
      O,
      G,
      X
    ), {
      clientSortOptions: Ee,
      headerColumns: Me,
      headersForRender: ve,
      updateSortField: pt,
      isMultiSorting: ft,
      getMultiSortNumber: gt
    } = la(
      nt,
      L,
      _,
      k,
      $,
      U,
      v,
      Te,
      B,
      Ie,
      re,
      E,
      Be,
      ae,
      de,
      M,
      G,
      dt,
      X
    ), {
      rowsItemsComputed: De,
      rowsPerPageRef: Y,
      updateRowsPerPage: yt
    } = ua(
      re,
      ce,
      O,
      fe
    ), {
      totalItems: He,
      selectItemsComputed: mt,
      totalItemsLength: we,
      toggleSelectAll: bt,
      toggleSelectItem: ht
    } = va(
      Ee,
      w,
      re,
      F,
      p,
      h,
      W,
      A,
      G,
      X
    ), {
      currentPaginationNumber: K,
      maxPaginationNumber: ge,
      isLastPage: ye,
      isFirstPage: me,
      nextPage: be,
      prevPage: he,
      updatePage: xe,
      updateCurrentPaginationNumber: xt
    } = oa(
      f,
      re,
      S,
      we,
      Y,
      O,
      ct
    ), {
      currentPageFirstIndex: Oe,
      currentPageLastIndex: We,
      multipleSelectStatus: Ve,
      pageItems: le
    } = sa(
      K,
      Ie,
      re,
      F,
      Y,
      mt,
      ae,
      He,
      we
    ), Pe = y(() => K.value === 0 ? 0 : (K.value - 1) * Y.value), {
      expandingItemIndexList: qe,
      updateExpandingItemIndexList: Je,
      clearExpandingItemIndexList: je
    } = na(
      le,
      Pe,
      X
    ), {
      fixedHeaders: Ae,
      lastFixedColumn: ze,
      fixedColumnsInfos: Pt
    } = ra(
      ve
    ), {
      clickRow: Ue
    } = aa(
      u,
      Ie,
      ae,
      X
    ), kt = (l, R) => {
      rt.value && R.preventDefault(), X("contextmenuRow", l, R);
    }, wt = (l, R) => {
      const o = r[R], N = e.useColumnMaxWidth;
      let x = l.width ?? (Ae.value.length ? 100 : o);
      return (!x || N && x > N) && (x = N), x ? `width: ${x}px; min-width: ${x}px;` : "";
    }, Nt = () => {
      for (const l in c) {
        const R = c[l];
        r[l] = R.getBoundingClientRect().width;
      }
    };
    $e(() => {
      Bt(Nt);
    });
    const Ge = (l, R = "th") => {
      if (!Ae.value.length) return;
      const o = Pt.value.find((N) => N.value === l);
      if (o)
        return `left: ${o.distance}px;z-index: ${R === "th" ? 3 : 1};position: sticky;`;
    };
    return Z(S, (l, R) => {
      Be.value && l === !1 && R === !0 && (xt(Be.value.page), je());
    }), Z(Y, (l) => {
      re.value ? vt(l) : xe(1);
    }), Z([W, w], () => {
      re.value || xe(1);
    }), Z([K, Ee, h, W, w], () => {
      je();
    }, { deep: !0 }), Z(le, (l) => {
      X("updatePageItems", l);
    }, { deep: !0 }), Z(He, (l) => {
      X("updateTotalItems", l);
    }, { deep: !0 }), s({
      currentPageFirstIndex: Oe,
      currentPageLastIndex: We,
      clientItemsLength: we,
      maxPaginationNumber: ge,
      currentPaginationNumber: K,
      isLastPage: ye,
      isFirstPage: me,
      nextPage: be,
      prevPage: he,
      updatePage: xe,
      rowsPerPageOptions: De,
      rowsPerPageActiveOption: Y,
      updateRowsPerPageActiveOption: yt
    }), (l, R) => (g(), b("div", {
      ref_key: "dataTable",
      ref: Le,
      class: T(["vue3-easy-data-table", [l.tableClassName]])
    }, [
      C("div", {
        ref_key: "tableBody",
        ref: _e,
        class: T(["vue3-easy-data-table__main", {
          "fixed-header": t(j),
          "fixed-height": t(ne),
          "show-shadow": Fe.value,
          "table-fixed": t(Ae).length,
          hoverable: !l.noHover,
          "border-cell": l.borderCell
        }])
      }, [
        C("table", { id: t(a) }, [
          C("colgroup", null, [
            (g(!0), b(z, null, pe(t(ve), (o, N) => (g(), b("col", {
              ref_for: !0,
              ref: (x) => n(x, N),
              key: N,
              style: Ne(wt(o, N))
            }, null, 4))), 128))
          ]),
          t(q)["customize-headers"] ? D(l.$slots, "customize-headers", {}, void 0, !0, 0) : t(ve).length && !l.hideHeader ? (g(), b("thead", {
            key: 1,
            class: T(["vue3-easy-data-table__header", [l.headerClassName]])
          }, [
            C("tr", null, [
              (g(!0), b(z, null, pe(t(ve), (o, N) => (g(), b("th", {
                key: N,
                class: T([{
                  sortable: o.sortable,
                  none: o.sortable && o.sortType === "none",
                  desc: o.sortable && o.sortType === "desc",
                  asc: o.sortable && o.sortType === "asc",
                  shadow: o.value === t(ze)
                  // eslint-disable-next-line max-len
                }, typeof l.headerItemClassName == "string" ? l.headerItemClassName : l.headerItemClassName(o, N + 1)]),
                style: Ne(Ge(o.value)),
                onClick: Re((x) => o.sortable && o.sortType ? t(pt)(o.value, o.sortType) : null, ["stop"])
              }, [
                o.text === "checkbox" ? (g(), ke(Ft, {
                  key: t(Ve),
                  status: t(Ve),
                  onChange: t(bt)
                }, null, 8, ["status", "onChange"])) : (g(), b("span", {
                  key: 1,
                  class: T(["header", `direction-${t(I)}`])
                }, [
                  t(q)[`header-${o.value}`] ? D(l.$slots, `header-${o.value}`, se({ ref_for: !0 }, o), void 0, !0, 0) : t(q)[`header-${o.value.toLowerCase()}`] ? D(l.$slots, `header-${o.value.toLowerCase()}`, se({ ref_for: !0 }, o), void 0, !0, 1) : t(q).header ? D(l.$slots, "header", se({ ref_for: !0 }, o), void 0, !0, 2) : (g(), b("span", ya, J(o.text), 1)),
                  o.sortable ? (g(), b("i", {
                    key: o.sortType ? o.sortType : "none",
                    class: T(["sortType-icon", { desc: o.sortType === "desc" }])
                  }, null, 2)) : V("", !0),
                  t(G) && t(ft)(o.value) ? (g(), b("span", ma, J(t(gt)(o.value)), 1)) : V("", !0)
                ], 2))
              ], 14, ga))), 128))
            ])
          ], 2)) : V("", !0),
          it.value ? D(l.$slots, "body", Ce(Se(t(le))), void 0, !0, 2) : t(Me).length ? (g(), b("tbody", {
            key: 3,
            class: T(["vue3-easy-data-table__body", { "row-alternation": l.alternating }])
          }, [
            D(l.$slots, "body-prepend", Ce(Se({
              items: t(le),
              pagination: {
                isFirstPage: t(me),
                isLastPage: t(ye),
                currentPaginationNumber: t(K),
                maxPaginationNumber: t(ge),
                nextPage: t(be),
                prevPage: t(he)
              },
              headers: t(ve)
            })), void 0, !0),
            (g(!0), b(z, null, pe(t(le), (o, N) => (g(), b(z, { key: N }, [
              C("tr", {
                class: T([
                  { "even-row": (N + 1) % 2 === 0 },
                  typeof l.bodyRowClassName == "string" ? l.bodyRowClassName : l.bodyRowClassName(o, N + 1)
                ]),
                onClick: (x) => {
                  t(Ue)(o, "single", x), l.showExpandIcon(o, N) && l.clickRowToExpand && t(Je)(N + Pe.value, o, x);
                },
                onDblclick: (x) => {
                  t(Ue)(o, "double", x);
                },
                onContextmenu: (x) => {
                  kt(o, x);
                }
              }, [
                (g(!0), b(z, null, pe(t(Me), (x, Ct) => (g(), b("td", {
                  key: Ct,
                  style: Ne(Ge(x, "td")),
                  class: T([{
                    shadow: x === t(ze),
                    "can-expand": x === "expand" && l.showExpandIcon(o, N)
                    // eslint-disable-next-line max-len
                  }, typeof l.bodyItemClassName == "string" ? l.bodyItemClassName : l.bodyItemClassName(x, N + 1), `direction-${t(P)}`]),
                  onClick: (Ke) => x === "expand" && l.showExpandIcon(o, N) ? t(Je)(N + Pe.value, o, Ke) : null
                }, [
                  t(q)[`item-${x}`] ? D(l.$slots, `item-${x}`, se({ ref_for: !0 }, o), void 0, !0, 0) : t(q)[`item-${x.toLowerCase()}`] ? D(l.$slots, `item-${x.toLowerCase()}`, se({ ref_for: !0 }, o), void 0, !0, 1) : x === "expand" ? (g(), b(z, { key: 2 }, [
                    l.showExpandIcon(o, N) ? (g(), b("i", {
                      key: 0,
                      class: T(["expand-icon", { expanding: t(qe).includes(Pe.value + N) }])
                    }, null, 2)) : V("", !0)
                  ], 64)) : x === "checkbox" ? (g(), ke(Dt, {
                    key: 3,
                    checked: o[x],
                    onChange: (Ke) => t(ht)(o)
                  }, null, 8, ["checked", "onChange"])) : t(q).item ? D(l.$slots, "item", se({ ref_for: !0 }, { column: x, item: o }), void 0, !0, 4) : (g(), b("div", {
                    key: 5,
                    style: Ne(m.value)
                  }, J(t(da)(x, o, t(v))), 5))
                ], 14, ha))), 128))
              ], 42, ba),
              Te.value && t(qe).includes(N + Pe.value) ? (g(), b(z, { key: 0 }, [
                o.expandLoading ? (g(), ke(Kt, {
                  key: 0,
                  class: "expand-loading"
                })) : V("", !0),
                D(l.$slots, "expand", se({ ref_for: !0 }, o), void 0, !0)
              ], 64)) : V("", !0)
            ], 64))), 128)),
            D(l.$slots, "body-append", Ce(Se({
              items: t(le),
              pagination: {
                isFirstPage: t(me),
                isLastPage: t(ye),
                currentPaginationNumber: t(K),
                maxPaginationNumber: t(ge),
                nextPage: t(be),
                prevPage: t(he),
                updatePage: t(xe)
              },
              headers: t(ve)
            })), void 0, !0)
          ], 2)) : V("", !0)
        ], 8, fa),
        t(S) ? (g(), b("div", xa, [
          R[1] || (R[1] = C("div", { class: "vue3-easy-data-table__loading-mask" }, null, -1)),
          C("div", Pa, [
            ut.value ? D(l.$slots, "loading", {}, void 0, !0, 0) : (g(), ke(zt, { key: 1 }))
          ])
        ])) : V("", !0),
        !t(le).length && !t(S) ? (g(), b("div", ka, [
          D(l.$slots, "empty-message", {}, () => [
            Xe(J(l.emptyMessage), 1)
          ], !0)
        ])) : V("", !0)
      ], 2),
      l.hideFooter ? V("", !0) : (g(), b("div", wa, [
        l.hideRowsPerPage ? V("", !0) : (g(), b("div", Na, [
          Xe(J(l.rowsPerPageMessage) + " ", 1),
          Ye(qt, {
            modelValue: t(Y),
            "onUpdate:modelValue": R[0] || (R[0] = (o) => At(Y) ? Y.value = o : null),
            "rows-items": t(De)
          }, null, 8, ["modelValue", "rows-items"])
        ])),
        C("div", Ca, J(`${t(Oe)}–${t(We)}`) + " " + J(t(at)) + " " + J(t(we)), 1),
        ot.value ? D(l.$slots, "pagination", Ce(Se({
          isFirstPage: t(me),
          isLastPage: t(ye),
          currentPaginationNumber: t(K),
          maxPaginationNumber: t(ge),
          nextPage: t(be),
          prevPage: t(he)
        })), void 0, !0, 1) : (g(), ke(ta, {
          key: 2,
          "is-first-page": t(me),
          "is-last-page": t(ye),
          onClickNextPage: t(be),
          onClickPrevPage: t(he)
        }, $t({ _: 2 }, [
          l.buttonsPagination ? {
            name: "buttonsPagination",
            fn: Rt(() => [
              Ye(Zt, {
                "current-pagination-number": t(K),
                "max-pagination-number": t(ge),
                onUpdatePage: t(xe)
              }, null, 8, ["current-pagination-number", "max-pagination-number", "onUpdatePage"])
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["is-first-page", "is-last-page", "onClickNextPage", "onClickPrevPage"]))
      ]))
    ], 2));
  }
}), _a = /* @__PURE__ */ te(Sa, [["__scopeId", "data-v-fd04a0e4"]]);
typeof window < "u" && window.Vue && window.Vue.createApp({}).component("Vue3EasyDataTable", _a);
export {
  _a as default
};
