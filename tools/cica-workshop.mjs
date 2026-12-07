#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-only
// CicaTavern 创作者工具包的检查和打包命令（3.0.0）。由 scripts/creator-kit.mjs build 从应用代码生成，不要手改。
// 授权：AGPL-3.0-only（全文在同一文件夹的 LICENSE）。源代码：https://github.com/Shikasar7/CicaTavern 的 scripts/creator-kit-cli.mjs、scripts/creator-kit.mjs 和 server/。
// 用法：node cica-workshop.mjs check <文件或文件夹> [--json]；node cica-workshop.mjs 看全部命令。
import { createRequire as __kitRequire } from 'node:module'
const require = __kitRequire(import.meta.url)
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: true }) : target2,
  mod
));

// ../workshop-m1/node_modules/yaml/dist/nodes/identity.js
var require_identity = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/identity.js"(exports) {
    "use strict";
    var ALIAS = /* @__PURE__ */ Symbol.for("yaml.alias");
    var DOC = /* @__PURE__ */ Symbol.for("yaml.document");
    var MAP = /* @__PURE__ */ Symbol.for("yaml.map");
    var PAIR = /* @__PURE__ */ Symbol.for("yaml.pair");
    var SCALAR = /* @__PURE__ */ Symbol.for("yaml.scalar");
    var SEQ = /* @__PURE__ */ Symbol.for("yaml.seq");
    var NODE_TYPE = /* @__PURE__ */ Symbol.for("yaml.node.type");
    var isAlias = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === ALIAS;
    var isDocument = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === DOC;
    var isMap = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === MAP;
    var isPair = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === PAIR;
    var isScalar = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SCALAR;
    var isSeq = (node) => !!node && typeof node === "object" && node[NODE_TYPE] === SEQ;
    function isCollection(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case MAP:
          case SEQ:
            return true;
        }
      return false;
    }
    function isNode(node) {
      if (node && typeof node === "object")
        switch (node[NODE_TYPE]) {
          case ALIAS:
          case MAP:
          case SCALAR:
          case SEQ:
            return true;
        }
      return false;
    }
    var hasAnchor = (node) => (isScalar(node) || isCollection(node)) && !!node.anchor;
    exports.ALIAS = ALIAS;
    exports.DOC = DOC;
    exports.MAP = MAP;
    exports.NODE_TYPE = NODE_TYPE;
    exports.PAIR = PAIR;
    exports.SCALAR = SCALAR;
    exports.SEQ = SEQ;
    exports.hasAnchor = hasAnchor;
    exports.isAlias = isAlias;
    exports.isCollection = isCollection;
    exports.isDocument = isDocument;
    exports.isMap = isMap;
    exports.isNode = isNode;
    exports.isPair = isPair;
    exports.isScalar = isScalar;
    exports.isSeq = isSeq;
  }
});

// ../workshop-m1/node_modules/yaml/dist/visit.js
var require_visit = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/visit.js"(exports) {
    "use strict";
    var identity = require_identity();
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP2 = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove node");
    function visit(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = visit_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        visit_(null, node, visitor_, Object.freeze([]));
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP2;
    visit.REMOVE = REMOVE;
    function visit_(key, node, visitor, path4) {
      const ctrl = callVisitor(key, node, visitor, path4);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path4, ctrl);
        return visit_(key, ctrl, visitor, path4);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path4 = Object.freeze(path4.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = visit_(i, node.items[i], visitor, path4);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path4 = Object.freeze(path4.concat(node));
          const ck = visit_("key", node.key, visitor, path4);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = visit_("value", node.value, visitor, path4);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    async function visitAsync(node, visitor) {
      const visitor_ = initVisitor(visitor);
      if (identity.isDocument(node)) {
        const cd = await visitAsync_(null, node.contents, visitor_, Object.freeze([node]));
        if (cd === REMOVE)
          node.contents = null;
      } else
        await visitAsync_(null, node, visitor_, Object.freeze([]));
    }
    visitAsync.BREAK = BREAK;
    visitAsync.SKIP = SKIP2;
    visitAsync.REMOVE = REMOVE;
    async function visitAsync_(key, node, visitor, path4) {
      const ctrl = await callVisitor(key, node, visitor, path4);
      if (identity.isNode(ctrl) || identity.isPair(ctrl)) {
        replaceNode(key, path4, ctrl);
        return visitAsync_(key, ctrl, visitor, path4);
      }
      if (typeof ctrl !== "symbol") {
        if (identity.isCollection(node)) {
          path4 = Object.freeze(path4.concat(node));
          for (let i = 0; i < node.items.length; ++i) {
            const ci = await visitAsync_(i, node.items[i], visitor, path4);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              node.items.splice(i, 1);
              i -= 1;
            }
          }
        } else if (identity.isPair(node)) {
          path4 = Object.freeze(path4.concat(node));
          const ck = await visitAsync_("key", node.key, visitor, path4);
          if (ck === BREAK)
            return BREAK;
          else if (ck === REMOVE)
            node.key = null;
          const cv = await visitAsync_("value", node.value, visitor, path4);
          if (cv === BREAK)
            return BREAK;
          else if (cv === REMOVE)
            node.value = null;
        }
      }
      return ctrl;
    }
    function initVisitor(visitor) {
      if (typeof visitor === "object" && (visitor.Collection || visitor.Node || visitor.Value)) {
        return Object.assign({
          Alias: visitor.Node,
          Map: visitor.Node,
          Scalar: visitor.Node,
          Seq: visitor.Node
        }, visitor.Value && {
          Map: visitor.Value,
          Scalar: visitor.Value,
          Seq: visitor.Value
        }, visitor.Collection && {
          Map: visitor.Collection,
          Seq: visitor.Collection
        }, visitor);
      }
      return visitor;
    }
    function callVisitor(key, node, visitor, path4) {
      if (typeof visitor === "function")
        return visitor(key, node, path4);
      if (identity.isMap(node))
        return visitor.Map?.(key, node, path4);
      if (identity.isSeq(node))
        return visitor.Seq?.(key, node, path4);
      if (identity.isPair(node))
        return visitor.Pair?.(key, node, path4);
      if (identity.isScalar(node))
        return visitor.Scalar?.(key, node, path4);
      if (identity.isAlias(node))
        return visitor.Alias?.(key, node, path4);
      return void 0;
    }
    function replaceNode(key, path4, node) {
      const parent = path4[path4.length - 1];
      if (identity.isCollection(parent)) {
        parent.items[key] = node;
      } else if (identity.isPair(parent)) {
        if (key === "key")
          parent.key = node;
        else
          parent.value = node;
      } else if (identity.isDocument(parent)) {
        parent.contents = node;
      } else {
        const pt = identity.isAlias(parent) ? "alias" : "scalar";
        throw new Error(`Cannot replace node with ${pt} parent`);
      }
    }
    exports.visit = visit;
    exports.visitAsync = visitAsync;
  }
});

// ../workshop-m1/node_modules/yaml/dist/doc/directives.js
var require_directives = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/doc/directives.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    var escapeChars = {
      "!": "%21",
      ",": "%2C",
      "[": "%5B",
      "]": "%5D",
      "{": "%7B",
      "}": "%7D"
    };
    var escapeTagName = (tn) => tn.replace(/[!,[\]{}]/g, (ch) => escapeChars[ch]);
    var Directives = class _Directives {
      constructor(yaml, tags) {
        this.docStart = null;
        this.docEnd = false;
        this.yaml = Object.assign({}, _Directives.defaultYaml, yaml);
        this.tags = Object.assign({}, _Directives.defaultTags, tags);
      }
      clone() {
        const copy = new _Directives(this.yaml, this.tags);
        copy.docStart = this.docStart;
        return copy;
      }
      /**
       * During parsing, get a Directives instance for the current document and
       * update the stream state according to the current version's spec.
       */
      atDocument() {
        const res = new _Directives(this.yaml, this.tags);
        switch (this.yaml.version) {
          case "1.1":
            this.atNextDocument = true;
            break;
          case "1.2":
            this.atNextDocument = false;
            this.yaml = {
              explicit: _Directives.defaultYaml.explicit,
              version: "1.2"
            };
            this.tags = Object.assign({}, _Directives.defaultTags);
            break;
        }
        return res;
      }
      /**
       * @param onError - May be called even if the action was successful
       * @returns `true` on success
       */
      add(line2, onError) {
        if (this.atNextDocument) {
          this.yaml = { explicit: _Directives.defaultYaml.explicit, version: "1.1" };
          this.tags = Object.assign({}, _Directives.defaultTags);
          this.atNextDocument = false;
        }
        const parts = line2.trim().split(/[ \t]+/);
        const name2 = parts.shift();
        switch (name2) {
          case "%TAG": {
            if (parts.length !== 2) {
              onError(0, "%TAG directive should contain exactly two parts");
              if (parts.length < 2)
                return false;
            }
            const [handle, prefix] = parts;
            this.tags[handle] = prefix;
            return true;
          }
          case "%YAML": {
            this.yaml.explicit = true;
            if (parts.length !== 1) {
              onError(0, "%YAML directive should contain exactly one part");
              return false;
            }
            const [version] = parts;
            if (version === "1.1" || version === "1.2") {
              this.yaml.version = version;
              return true;
            } else {
              const isValid = /^\d+\.\d+$/.test(version);
              onError(6, `Unsupported YAML version ${version}`, isValid);
              return false;
            }
          }
          default:
            onError(0, `Unknown directive ${name2}`, true);
            return false;
        }
      }
      /**
       * Resolves a tag, matching handles to those defined in %TAG directives.
       *
       * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
       *   `'!local'` tag, or `null` if unresolvable.
       */
      tagName(source, onError) {
        if (source === "!")
          return "!";
        if (source[0] !== "!") {
          onError(`Not a valid tag: ${source}`);
          return null;
        }
        if (source[1] === "<") {
          const verbatim = source.slice(2, -1);
          if (verbatim === "!" || verbatim === "!!") {
            onError(`Verbatim tags aren't resolved, so ${source} is invalid.`);
            return null;
          }
          if (source[source.length - 1] !== ">")
            onError("Verbatim tags must end with a >");
          return verbatim;
        }
        const [, handle, suffix] = source.match(/^(.*!)([^!]*)$/s);
        if (!suffix)
          onError(`The ${source} tag has no suffix`);
        const prefix = this.tags[handle];
        if (prefix) {
          try {
            return prefix + decodeURIComponent(suffix);
          } catch (error) {
            onError(String(error));
            return null;
          }
        }
        if (handle === "!")
          return source;
        onError(`Could not resolve tag: ${source}`);
        return null;
      }
      /**
       * Given a fully resolved tag, returns its printable string form,
       * taking into account current tag prefixes and defaults.
       */
      tagString(tag) {
        for (const [handle, prefix] of Object.entries(this.tags)) {
          if (tag.startsWith(prefix))
            return handle + escapeTagName(tag.substring(prefix.length));
        }
        return tag[0] === "!" ? tag : `!<${tag}>`;
      }
      toString(doc) {
        const lines = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [];
        const tagEntries = Object.entries(this.tags);
        let tagNames;
        if (doc && tagEntries.length > 0 && identity.isNode(doc.contents)) {
          const tags = {};
          visit.visit(doc.contents, (_key, node) => {
            if (identity.isNode(node) && node.tag)
              tags[node.tag] = true;
          });
          tagNames = Object.keys(tags);
        } else
          tagNames = [];
        for (const [handle, prefix] of tagEntries) {
          if (handle === "!!" && prefix === "tag:yaml.org,2002:")
            continue;
          if (!doc || tagNames.some((tn) => tn.startsWith(prefix)))
            lines.push(`%TAG ${handle} ${prefix}`);
        }
        return lines.join("\n");
      }
    };
    Directives.defaultYaml = { explicit: false, version: "1.2" };
    Directives.defaultTags = { "!!": "tag:yaml.org,2002:" };
    exports.Directives = Directives;
  }
});

// ../workshop-m1/node_modules/yaml/dist/doc/anchors.js
var require_anchors = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/doc/anchors.js"(exports) {
    "use strict";
    var identity = require_identity();
    var visit = require_visit();
    function anchorIsValid(anchor) {
      if (/[\x00-\x19\s,[\]{}]/.test(anchor)) {
        const sa = JSON.stringify(anchor);
        const msg2 = `Anchor must not contain whitespace or control characters: ${sa}`;
        throw new Error(msg2);
      }
      return true;
    }
    function anchorNames(root) {
      const anchors = /* @__PURE__ */ new Set();
      visit.visit(root, {
        Value(_key, node) {
          if (node.anchor)
            anchors.add(node.anchor);
        }
      });
      return anchors;
    }
    function findNewAnchor(prefix, exclude) {
      for (let i = 1; true; ++i) {
        const name2 = `${prefix}${i}`;
        if (!exclude.has(name2))
          return name2;
      }
    }
    function createNodeAnchors(doc, prefix) {
      const aliasObjects = [];
      const sourceObjects = /* @__PURE__ */ new Map();
      let prevAnchors = null;
      return {
        onAnchor: (source) => {
          aliasObjects.push(source);
          prevAnchors ?? (prevAnchors = anchorNames(doc));
          const anchor = findNewAnchor(prefix, prevAnchors);
          prevAnchors.add(anchor);
          return anchor;
        },
        /**
         * With circular references, the source node is only resolved after all
         * of its child nodes are. This is why anchors are set only after all of
         * the nodes have been created.
         */
        setAnchors: () => {
          for (const source of aliasObjects) {
            const ref = sourceObjects.get(source);
            if (typeof ref === "object" && ref.anchor && (identity.isScalar(ref.node) || identity.isCollection(ref.node))) {
              ref.node.anchor = ref.anchor;
            } else {
              const error = new Error("Failed to resolve repeated object (this should not happen)");
              error.source = source;
              throw error;
            }
          }
        },
        sourceObjects
      };
    }
    exports.anchorIsValid = anchorIsValid;
    exports.anchorNames = anchorNames;
    exports.createNodeAnchors = createNodeAnchors;
    exports.findNewAnchor = findNewAnchor;
  }
});

// ../workshop-m1/node_modules/yaml/dist/doc/applyReviver.js
var require_applyReviver = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/doc/applyReviver.js"(exports) {
    "use strict";
    function applyReviver(reviver, obj, key, val) {
      if (val && typeof val === "object") {
        if (Array.isArray(val)) {
          for (let i = 0, len = val.length; i < len; ++i) {
            const v0 = val[i];
            const v1 = applyReviver(reviver, val, String(i), v0);
            if (v1 === void 0)
              delete val[i];
            else if (v1 !== v0)
              val[i] = v1;
          }
        } else if (val instanceof Map) {
          for (const k of Array.from(val.keys())) {
            const v0 = val.get(k);
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              val.delete(k);
            else if (v1 !== v0)
              val.set(k, v1);
          }
        } else if (val instanceof Set) {
          for (const v0 of Array.from(val)) {
            const v1 = applyReviver(reviver, val, v0, v0);
            if (v1 === void 0)
              val.delete(v0);
            else if (v1 !== v0) {
              val.delete(v0);
              val.add(v1);
            }
          }
        } else {
          for (const [k, v0] of Object.entries(val)) {
            const v1 = applyReviver(reviver, val, k, v0);
            if (v1 === void 0)
              delete val[k];
            else if (v1 !== v0)
              val[k] = v1;
          }
        }
      }
      return reviver.call(obj, key, val);
    }
    exports.applyReviver = applyReviver;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/toJS.js
var require_toJS = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/toJS.js"(exports) {
    "use strict";
    var identity = require_identity();
    function toJS(value, arg, ctx) {
      if (Array.isArray(value))
        return value.map((v, i) => toJS(v, String(i), ctx));
      if (value && typeof value.toJSON === "function") {
        if (!ctx || !identity.hasAnchor(value))
          return value.toJSON(arg, ctx);
        const data = { aliasCount: 0, count: 1, res: void 0 };
        ctx.anchors.set(value, data);
        ctx.onCreate = (res2) => {
          data.res = res2;
          delete ctx.onCreate;
        };
        const res = value.toJSON(arg, ctx);
        if (ctx.onCreate)
          ctx.onCreate(res);
        return res;
      }
      if (typeof value === "bigint" && !ctx?.keep)
        return Number(value);
      return value;
    }
    exports.toJS = toJS;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/Node.js
var require_Node = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/Node.js"(exports) {
    "use strict";
    var applyReviver = require_applyReviver();
    var identity = require_identity();
    var toJS = require_toJS();
    var NodeBase = class {
      constructor(type) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: type });
      }
      /** Create a copy of this node.  */
      clone() {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** A plain JavaScript representation of this node. */
      toJS(doc, { mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        if (!identity.isDocument(doc))
          throw new TypeError("A document argument is required");
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc,
          keep: true,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this, "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
    };
    exports.NodeBase = NodeBase;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/Alias.js
var require_Alias = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/Alias.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var visit = require_visit();
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var Alias = class extends Node.NodeBase {
      constructor(source) {
        super(identity.ALIAS);
        this.source = source;
        Object.defineProperty(this, "tag", {
          set() {
            throw new Error("Alias nodes cannot have tags");
          }
        });
      }
      /**
       * Resolve the value of this alias within `doc`, finding the last
       * instance of the `source` anchor before this node.
       */
      resolve(doc, ctx) {
        if (ctx?.maxAliasCount === 0)
          throw new ReferenceError("Alias resolution is disabled");
        let nodes;
        if (ctx?.aliasResolveCache) {
          nodes = ctx.aliasResolveCache;
        } else {
          nodes = [];
          visit.visit(doc, {
            Node: (_key, node) => {
              if (identity.isAlias(node) || identity.hasAnchor(node))
                nodes.push(node);
            }
          });
          if (ctx)
            ctx.aliasResolveCache = nodes;
        }
        let found = void 0;
        for (const node of nodes) {
          if (node === this)
            break;
          if (node.anchor === this.source)
            found = node;
        }
        if (found && ctx) {
          const { anchors: anchors2, doc: doc2, maxAliasCount } = ctx;
          let data = anchors2.get(found);
          if (!data) {
            toJS.toJS(found, null, ctx);
            data = anchors2.get(found);
          }
          if (data?.res === void 0) {
            const msg2 = "This should not happen: Alias anchor was not resolved?";
            throw new ReferenceError(msg2);
          }
          if (maxAliasCount >= 0) {
            data.count += 1;
            if (data.aliasCount === 0)
              data.aliasCount = getAliasCount(doc2, found, anchors2);
            if (data.count * data.aliasCount > maxAliasCount) {
              const msg2 = "Excessive alias count indicates a resource exhaustion attack";
              throw new ReferenceError(msg2);
            }
          }
        }
        return found;
      }
      toJSON(_arg, ctx) {
        if (!ctx)
          return { source: this.source };
        const source = this.resolve(ctx.doc, ctx);
        if (!source) {
          const msg2 = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
          throw new ReferenceError(msg2);
        }
        return ctx.anchors.get(source).res;
      }
      toString(ctx, _onComment, _onChompKeep) {
        const src = `*${this.source}`;
        if (ctx) {
          anchors.anchorIsValid(this.source);
          if (ctx.options.verifyAliasOrder && !ctx.anchors.has(this.source)) {
            const msg2 = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
            throw new Error(msg2);
          }
          if (ctx.implicitKey)
            return `${src} `;
        }
        return src;
      }
    };
    function getAliasCount(doc, node, anchors2) {
      if (identity.isAlias(node)) {
        const source = node.resolve(doc);
        const anchor = anchors2 && source && anchors2.get(source);
        return anchor ? anchor.count * anchor.aliasCount : 0;
      } else if (identity.isCollection(node)) {
        let count = 0;
        for (const item of node.items) {
          const c = getAliasCount(doc, item, anchors2);
          if (c > count)
            count = c;
        }
        return count;
      } else if (identity.isPair(node)) {
        const kc = getAliasCount(doc, node.key, anchors2);
        const vc = getAliasCount(doc, node.value, anchors2);
        return Math.max(kc, vc);
      }
      return 1;
    }
    exports.Alias = Alias;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/Scalar.js
var require_Scalar = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/Scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Node = require_Node();
    var toJS = require_toJS();
    var isScalarValue = (value) => !value || typeof value !== "function" && typeof value !== "object";
    var Scalar = class extends Node.NodeBase {
      constructor(value) {
        super(identity.SCALAR);
        this.value = value;
      }
      toJSON(arg, ctx) {
        return ctx?.keep ? this.value : toJS.toJS(this.value, arg, ctx);
      }
      toString() {
        return String(this.value);
      }
    };
    Scalar.BLOCK_FOLDED = "BLOCK_FOLDED";
    Scalar.BLOCK_LITERAL = "BLOCK_LITERAL";
    Scalar.PLAIN = "PLAIN";
    Scalar.QUOTE_DOUBLE = "QUOTE_DOUBLE";
    Scalar.QUOTE_SINGLE = "QUOTE_SINGLE";
    exports.Scalar = Scalar;
    exports.isScalarValue = isScalarValue;
  }
});

// ../workshop-m1/node_modules/yaml/dist/doc/createNode.js
var require_createNode = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/doc/createNode.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var defaultTagPrefix = "tag:yaml.org,2002:";
    function findTagObject(value, tagName, tags) {
      if (tagName) {
        const match = tags.filter((t) => t.tag === tagName);
        const tagObj = match.find((t) => !t.format) ?? match[0];
        if (!tagObj)
          throw new Error(`Tag ${tagName} not found`);
        return tagObj;
      }
      return tags.find((t) => t.identify?.(value) && !t.format);
    }
    function createNode(value, tagName, ctx) {
      if (identity.isDocument(value))
        value = value.contents;
      if (identity.isNode(value))
        return value;
      if (identity.isPair(value)) {
        const map = ctx.schema[identity.MAP].createNode?.(ctx.schema, null, ctx);
        map.items.push(value);
        return map;
      }
      if (value instanceof String || value instanceof Number || value instanceof Boolean || typeof BigInt !== "undefined" && value instanceof BigInt) {
        value = value.valueOf();
      }
      const { aliasDuplicateObjects, onAnchor, onTagObj, schema, sourceObjects } = ctx;
      let ref = void 0;
      if (aliasDuplicateObjects && value && typeof value === "object") {
        ref = sourceObjects.get(value);
        if (ref) {
          ref.anchor ?? (ref.anchor = onAnchor(value));
          return new Alias.Alias(ref.anchor);
        } else {
          ref = { anchor: null, node: null };
          sourceObjects.set(value, ref);
        }
      }
      if (tagName?.startsWith("!!"))
        tagName = defaultTagPrefix + tagName.slice(2);
      let tagObj = findTagObject(value, tagName, schema.tags);
      if (!tagObj) {
        if (value && typeof value.toJSON === "function") {
          value = value.toJSON();
        }
        if (!value || typeof value !== "object") {
          const node2 = new Scalar.Scalar(value);
          if (ref)
            ref.node = node2;
          return node2;
        }
        tagObj = value instanceof Map ? schema[identity.MAP] : Symbol.iterator in Object(value) ? schema[identity.SEQ] : schema[identity.MAP];
      }
      if (onTagObj) {
        onTagObj(tagObj);
        delete ctx.onTagObj;
      }
      const node = tagObj?.createNode ? tagObj.createNode(ctx.schema, value, ctx) : typeof tagObj?.nodeClass?.from === "function" ? tagObj.nodeClass.from(ctx.schema, value, ctx) : new Scalar.Scalar(value);
      if (tagName)
        node.tag = tagName;
      else if (!tagObj.default)
        node.tag = tagObj.tag;
      if (ref)
        ref.node = node;
      return node;
    }
    exports.createNode = createNode;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/Collection.js
var require_Collection = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/Collection.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var identity = require_identity();
    var Node = require_Node();
    function collectionFromPath(schema, path4, value) {
      let v = value;
      for (let i = path4.length - 1; i >= 0; --i) {
        const k = path4[i];
        if (typeof k === "number" && Number.isInteger(k) && k >= 0) {
          const a = [];
          a[k] = v;
          v = a;
        } else {
          v = /* @__PURE__ */ new Map([[k, v]]);
        }
      }
      return createNode.createNode(v, void 0, {
        aliasDuplicateObjects: false,
        keepUndefined: false,
        onAnchor: () => {
          throw new Error("This should not happen, please report a bug.");
        },
        schema,
        sourceObjects: /* @__PURE__ */ new Map()
      });
    }
    var isEmptyPath = (path4) => path4 == null || typeof path4 === "object" && !!path4[Symbol.iterator]().next().done;
    var Collection = class extends Node.NodeBase {
      constructor(type, schema) {
        super(type);
        Object.defineProperty(this, "schema", {
          value: schema,
          configurable: true,
          enumerable: false,
          writable: true
        });
      }
      /**
       * Create a copy of this collection.
       *
       * @param schema - If defined, overwrites the original's schema
       */
      clone(schema) {
        const copy = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
        if (schema)
          copy.schema = schema;
        copy.items = copy.items.map((it) => identity.isNode(it) || identity.isPair(it) ? it.clone(schema) : it);
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /**
       * Adds a value to the collection. For `!!map` and `!!omap` the value must
       * be a Pair instance or a `{ key, value }` object, which may not have a key
       * that already exists in the map.
       */
      addIn(path4, value) {
        if (isEmptyPath(path4))
          this.add(value);
        else {
          const [key, ...rest] = path4;
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.addIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
      /**
       * Removes a value from the collection.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path4) {
        const [key, ...rest] = path4;
        if (rest.length === 0)
          return this.delete(key);
        const node = this.get(key, true);
        if (identity.isCollection(node))
          return node.deleteIn(rest);
        else
          throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path4, keepScalar) {
        const [key, ...rest] = path4;
        const node = this.get(key, true);
        if (rest.length === 0)
          return !keepScalar && identity.isScalar(node) ? node.value : node;
        else
          return identity.isCollection(node) ? node.getIn(rest, keepScalar) : void 0;
      }
      hasAllNullValues(allowScalar) {
        return this.items.every((node) => {
          if (!identity.isPair(node))
            return false;
          const n = node.value;
          return n == null || allowScalar && identity.isScalar(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
        });
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       */
      hasIn(path4) {
        const [key, ...rest] = path4;
        if (rest.length === 0)
          return this.has(key);
        const node = this.get(key, true);
        return identity.isCollection(node) ? node.hasIn(rest) : false;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path4, value) {
        const [key, ...rest] = path4;
        if (rest.length === 0) {
          this.set(key, value);
        } else {
          const node = this.get(key, true);
          if (identity.isCollection(node))
            node.setIn(rest, value);
          else if (node === void 0 && this.schema)
            this.set(key, collectionFromPath(this.schema, rest, value));
          else
            throw new Error(`Expected YAML collection at ${key}. Remaining path: ${rest}`);
        }
      }
    };
    exports.Collection = Collection;
    exports.collectionFromPath = collectionFromPath;
    exports.isEmptyPath = isEmptyPath;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/stringifyComment.js
var require_stringifyComment = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/stringifyComment.js"(exports) {
    "use strict";
    var stringifyComment = (str8) => str8.replace(/^(?!$)(?: $)?/gm, "#");
    function indentComment(comment, indent) {
      if (/^\n+$/.test(comment))
        return comment.substring(1);
      return indent ? comment.replace(/^(?! *$)/gm, indent) : comment;
    }
    var lineComment = (str8, indent, comment) => str8.endsWith("\n") ? indentComment(comment, indent) : comment.includes("\n") ? "\n" + indentComment(comment, indent) : (str8.endsWith(" ") ? "" : " ") + comment;
    exports.indentComment = indentComment;
    exports.lineComment = lineComment;
    exports.stringifyComment = stringifyComment;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/foldFlowLines.js
var require_foldFlowLines = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/foldFlowLines.js"(exports) {
    "use strict";
    var FOLD_FLOW = "flow";
    var FOLD_BLOCK2 = "block";
    var FOLD_QUOTED = "quoted";
    function foldFlowLines(text3, indent, mode = "flow", { indentAtStart, lineWidth = 80, minContentWidth = 20, onFold, onOverflow } = {}) {
      if (!lineWidth || lineWidth < 0)
        return text3;
      if (lineWidth < minContentWidth)
        minContentWidth = 0;
      const endStep = Math.max(1 + minContentWidth, 1 + lineWidth - indent.length);
      if (text3.length <= endStep)
        return text3;
      const folds = [];
      const escapedFolds = {};
      let end = lineWidth - indent.length;
      if (typeof indentAtStart === "number") {
        if (indentAtStart > lineWidth - Math.max(2, minContentWidth))
          folds.push(0);
        else
          end = lineWidth - indentAtStart;
      }
      let split = void 0;
      let prev = void 0;
      let overflow = false;
      let i = -1;
      let escStart = -1;
      let escEnd = -1;
      if (mode === FOLD_BLOCK2) {
        i = consumeMoreIndentedLines(text3, i, indent.length);
        if (i !== -1)
          end = i + endStep;
      }
      for (let ch; ch = text3[i += 1]; ) {
        if (mode === FOLD_QUOTED && ch === "\\") {
          escStart = i;
          switch (text3[i + 1]) {
            case "x":
              i += 3;
              break;
            case "u":
              i += 5;
              break;
            case "U":
              i += 9;
              break;
            default:
              i += 1;
          }
          escEnd = i;
        }
        if (ch === "\n") {
          if (mode === FOLD_BLOCK2)
            i = consumeMoreIndentedLines(text3, i, indent.length);
          end = i + indent.length + endStep;
          split = void 0;
        } else {
          if (ch === " " && prev && prev !== " " && prev !== "\n" && prev !== "	") {
            const next = text3[i + 1];
            if (next && next !== " " && next !== "\n" && next !== "	")
              split = i;
          }
          if (i >= end) {
            if (split) {
              folds.push(split);
              end = split + endStep;
              split = void 0;
            } else if (mode === FOLD_QUOTED) {
              while (prev === " " || prev === "	") {
                prev = ch;
                ch = text3[i += 1];
                overflow = true;
              }
              const j = i > escEnd + 1 ? i - 2 : escStart - 1;
              if (escapedFolds[j])
                return text3;
              folds.push(j);
              escapedFolds[j] = true;
              end = j + endStep;
              split = void 0;
            } else {
              overflow = true;
            }
          }
        }
        prev = ch;
      }
      if (overflow && onOverflow)
        onOverflow();
      if (folds.length === 0)
        return text3;
      if (onFold)
        onFold();
      let res = text3.slice(0, folds[0]);
      for (let i2 = 0; i2 < folds.length; ++i2) {
        const fold = folds[i2];
        const end2 = folds[i2 + 1] || text3.length;
        if (fold === 0)
          res = `
${indent}${text3.slice(0, end2)}`;
        else {
          if (mode === FOLD_QUOTED && escapedFolds[fold])
            res += `${text3[fold]}\\`;
          res += `
${indent}${text3.slice(fold + 1, end2)}`;
        }
      }
      return res;
    }
    function consumeMoreIndentedLines(text3, i, indent) {
      let end = i;
      let start = i + 1;
      let ch = text3[start];
      while (ch === " " || ch === "	") {
        if (i < start + indent) {
          ch = text3[++i];
        } else {
          do {
            ch = text3[++i];
          } while (ch && ch !== "\n");
          end = i;
          start = i + 1;
          ch = text3[start];
        }
      }
      return end;
    }
    exports.FOLD_BLOCK = FOLD_BLOCK2;
    exports.FOLD_FLOW = FOLD_FLOW;
    exports.FOLD_QUOTED = FOLD_QUOTED;
    exports.foldFlowLines = foldFlowLines;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/stringifyString.js
var require_stringifyString = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/stringifyString.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var foldFlowLines = require_foldFlowLines();
    var getFoldOptions = (ctx, isBlock) => ({
      indentAtStart: isBlock ? ctx.indent.length : ctx.indentAtStart,
      lineWidth: ctx.options.lineWidth,
      minContentWidth: ctx.options.minContentWidth
    });
    var containsDocumentMarker = (str8) => /^(%|---|\.\.\.)/m.test(str8);
    function lineLengthOverLimit(str8, lineWidth, indentLength) {
      if (!lineWidth || lineWidth < 0)
        return false;
      const limit = lineWidth - indentLength;
      const strLen = str8.length;
      if (strLen <= limit)
        return false;
      for (let i = 0, start = 0; i < strLen; ++i) {
        if (str8[i] === "\n") {
          if (i - start > limit)
            return true;
          start = i + 1;
          if (strLen - start <= limit)
            return false;
        }
      }
      return true;
    }
    function doubleQuotedString(value, ctx) {
      const json = JSON.stringify(value);
      if (ctx.options.doubleQuotedAsJSON)
        return json;
      const { implicitKey } = ctx;
      const minMultiLineLength = ctx.options.doubleQuotedMinMultiLineLength;
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      let str8 = "";
      let start = 0;
      for (let i = 0, ch = json[i]; ch; ch = json[++i]) {
        if (ch === " " && json[i + 1] === "\\" && json[i + 2] === "n") {
          str8 += json.slice(start, i) + "\\ ";
          i += 1;
          start = i;
          ch = "\\";
        }
        if (ch === "\\")
          switch (json[i + 1]) {
            case "u":
              {
                str8 += json.slice(start, i);
                const code = json.substr(i + 2, 4);
                switch (code) {
                  case "0000":
                    str8 += "\\0";
                    break;
                  case "0007":
                    str8 += "\\a";
                    break;
                  case "000b":
                    str8 += "\\v";
                    break;
                  case "001b":
                    str8 += "\\e";
                    break;
                  case "0085":
                    str8 += "\\N";
                    break;
                  case "00a0":
                    str8 += "\\_";
                    break;
                  case "2028":
                    str8 += "\\L";
                    break;
                  case "2029":
                    str8 += "\\P";
                    break;
                  default:
                    if (code.substr(0, 2) === "00")
                      str8 += "\\x" + code.substr(2);
                    else
                      str8 += json.substr(i, 6);
                }
                i += 5;
                start = i + 1;
              }
              break;
            case "n":
              if (implicitKey || json[i + 2] === '"' || json.length < minMultiLineLength) {
                i += 1;
              } else {
                str8 += json.slice(start, i) + "\n\n";
                while (json[i + 2] === "\\" && json[i + 3] === "n" && json[i + 4] !== '"') {
                  str8 += "\n";
                  i += 2;
                }
                str8 += indent;
                if (json[i + 2] === " ")
                  str8 += "\\";
                i += 1;
                start = i + 1;
              }
              break;
            default:
              i += 1;
          }
      }
      str8 = start ? str8 + json.slice(start) : json;
      return implicitKey ? str8 : foldFlowLines.foldFlowLines(str8, indent, foldFlowLines.FOLD_QUOTED, getFoldOptions(ctx, false));
    }
    function singleQuotedString(value, ctx) {
      if (ctx.options.singleQuote === false || ctx.implicitKey && value.includes("\n") || /[ \t]\n|\n[ \t]/.test(value))
        return doubleQuotedString(value, ctx);
      const indent = ctx.indent || (containsDocumentMarker(value) ? "  " : "");
      const res = "'" + value.replace(/'/g, "''").replace(/\n+/g, `$&
${indent}`) + "'";
      return ctx.implicitKey ? res : foldFlowLines.foldFlowLines(res, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function quotedString(value, ctx) {
      const { singleQuote } = ctx.options;
      let qs;
      if (singleQuote === false)
        qs = doubleQuotedString;
      else {
        const hasDouble = value.includes('"');
        const hasSingle = value.includes("'");
        if (hasDouble && !hasSingle)
          qs = singleQuotedString;
        else if (hasSingle && !hasDouble)
          qs = doubleQuotedString;
        else
          qs = singleQuote ? singleQuotedString : doubleQuotedString;
      }
      return qs(value, ctx);
    }
    var blockEndNewlines;
    try {
      blockEndNewlines = new RegExp("(^|(?<!\n))\n+(?!\n|$)", "g");
    } catch {
      blockEndNewlines = /\n+(?!\n|$)/g;
    }
    function blockString({ comment, type, value }, ctx, onComment, onChompKeep) {
      const { blockQuote, commentString, lineWidth } = ctx.options;
      if (!blockQuote || /\n[\t ]+$/.test(value)) {
        return quotedString(value, ctx);
      }
      const indent = ctx.indent || (ctx.forceBlockIndent || containsDocumentMarker(value) ? "  " : "");
      const literal = blockQuote === "literal" ? true : blockQuote === "folded" || type === Scalar.Scalar.BLOCK_FOLDED ? false : type === Scalar.Scalar.BLOCK_LITERAL ? true : !lineLengthOverLimit(value, lineWidth, indent.length);
      if (!value)
        return literal ? "|\n" : ">\n";
      let chomp;
      let endStart;
      for (endStart = value.length; endStart > 0; --endStart) {
        const ch = value[endStart - 1];
        if (ch !== "\n" && ch !== "	" && ch !== " ")
          break;
      }
      let end = value.substring(endStart);
      const endNlPos = end.indexOf("\n");
      if (endNlPos === -1) {
        chomp = "-";
      } else if (value === end || endNlPos !== end.length - 1) {
        chomp = "+";
        if (onChompKeep)
          onChompKeep();
      } else {
        chomp = "";
      }
      if (end) {
        value = value.slice(0, -end.length);
        if (end[end.length - 1] === "\n")
          end = end.slice(0, -1);
        end = end.replace(blockEndNewlines, `$&${indent}`);
      }
      let startWithSpace = false;
      let startEnd;
      let startNlPos = -1;
      for (startEnd = 0; startEnd < value.length; ++startEnd) {
        const ch = value[startEnd];
        if (ch === " ")
          startWithSpace = true;
        else if (ch === "\n")
          startNlPos = startEnd;
        else
          break;
      }
      let start = value.substring(0, startNlPos < startEnd ? startNlPos + 1 : startEnd);
      if (start) {
        value = value.substring(start.length);
        start = start.replace(/\n+/g, `$&${indent}`);
      }
      const indentSize = indent ? "2" : "1";
      let header = (startWithSpace ? indentSize : "") + chomp;
      if (comment) {
        header += " " + commentString(comment.replace(/ ?[\r\n]+/g, " "));
        if (onComment)
          onComment();
      }
      if (!literal) {
        const foldedValue = value.replace(/\n+/g, "\n$&").replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${indent}`);
        let literalFallback = false;
        const foldOptions = getFoldOptions(ctx, true);
        if (blockQuote !== "folded" && type !== Scalar.Scalar.BLOCK_FOLDED) {
          foldOptions.onOverflow = () => {
            literalFallback = true;
          };
        }
        const body = foldFlowLines.foldFlowLines(`${start}${foldedValue}${end}`, indent, foldFlowLines.FOLD_BLOCK, foldOptions);
        if (!literalFallback)
          return `>${header}
${indent}${body}`;
      }
      value = value.replace(/\n+/g, `$&${indent}`);
      return `|${header}
${indent}${start}${value}${end}`;
    }
    function plainString(item, ctx, onComment, onChompKeep) {
      const { type, value } = item;
      const { actualString, implicitKey, indent, indentStep, inFlow } = ctx;
      if (implicitKey && value.includes("\n") || inFlow && /[[\]{},]/.test(value)) {
        return quotedString(value, ctx);
      }
      if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(value)) {
        return implicitKey || inFlow || !value.includes("\n") ? quotedString(value, ctx) : blockString(item, ctx, onComment, onChompKeep);
      }
      if (!implicitKey && !inFlow && type !== Scalar.Scalar.PLAIN && value.includes("\n")) {
        return blockString(item, ctx, onComment, onChompKeep);
      }
      if (containsDocumentMarker(value)) {
        if (indent === "") {
          ctx.forceBlockIndent = true;
          return blockString(item, ctx, onComment, onChompKeep);
        } else if (implicitKey && indent === indentStep) {
          return quotedString(value, ctx);
        }
      }
      const str8 = value.replace(/\n+/g, `$&
${indent}`);
      if (actualString) {
        const test = (tag) => tag.default && tag.tag !== "tag:yaml.org,2002:str" && tag.test?.test(str8);
        const { compat, tags } = ctx.doc.schema;
        if (tags.some(test) || compat?.some(test))
          return quotedString(value, ctx);
      }
      return implicitKey ? str8 : foldFlowLines.foldFlowLines(str8, indent, foldFlowLines.FOLD_FLOW, getFoldOptions(ctx, false));
    }
    function stringifyString(item, ctx, onComment, onChompKeep) {
      const { implicitKey, inFlow } = ctx;
      const ss = typeof item.value === "string" ? item : Object.assign({}, item, { value: String(item.value) });
      let { type } = item;
      if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
        if (/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(ss.value))
          type = Scalar.Scalar.QUOTE_DOUBLE;
      }
      const _stringify = (_type) => {
        switch (_type) {
          case Scalar.Scalar.BLOCK_FOLDED:
          case Scalar.Scalar.BLOCK_LITERAL:
            return implicitKey || inFlow ? quotedString(ss.value, ctx) : blockString(ss, ctx, onComment, onChompKeep);
          case Scalar.Scalar.QUOTE_DOUBLE:
            return doubleQuotedString(ss.value, ctx);
          case Scalar.Scalar.QUOTE_SINGLE:
            return singleQuotedString(ss.value, ctx);
          case Scalar.Scalar.PLAIN:
            return plainString(ss, ctx, onComment, onChompKeep);
          default:
            return null;
        }
      };
      let res = _stringify(type);
      if (res === null) {
        const { defaultKeyType, defaultStringType } = ctx.options;
        const t = implicitKey && defaultKeyType || defaultStringType;
        res = _stringify(t);
        if (res === null)
          throw new Error(`Unsupported default string type ${t}`);
      }
      return res;
    }
    exports.stringifyString = stringifyString;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/stringify.js
var require_stringify = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/stringify.js"(exports) {
    "use strict";
    var anchors = require_anchors();
    var identity = require_identity();
    var stringifyComment = require_stringifyComment();
    var stringifyString = require_stringifyString();
    function createStringifyContext(doc, options2) {
      const opt = Object.assign({
        blockQuote: true,
        commentString: stringifyComment.stringifyComment,
        defaultKeyType: null,
        defaultStringType: "PLAIN",
        directives: null,
        doubleQuotedAsJSON: false,
        doubleQuotedMinMultiLineLength: 40,
        falseStr: "false",
        flowCollectionPadding: true,
        indentSeq: true,
        lineWidth: 80,
        minContentWidth: 20,
        nullStr: "null",
        simpleKeys: false,
        singleQuote: null,
        trailingComma: false,
        trueStr: "true",
        verifyAliasOrder: true
      }, doc.schema.toStringOptions, options2);
      let inFlow;
      switch (opt.collectionStyle) {
        case "block":
          inFlow = false;
          break;
        case "flow":
          inFlow = true;
          break;
        default:
          inFlow = null;
      }
      return {
        anchors: /* @__PURE__ */ new Set(),
        doc,
        flowCollectionPadding: opt.flowCollectionPadding ? " " : "",
        indent: "",
        indentStep: typeof opt.indent === "number" ? " ".repeat(opt.indent) : "  ",
        inFlow,
        options: opt
      };
    }
    function getTagObject(tags, item) {
      if (item.tag) {
        const match = tags.filter((t) => t.tag === item.tag);
        if (match.length > 0)
          return match.find((t) => t.format === item.format) ?? match[0];
      }
      let tagObj = void 0;
      let obj;
      if (identity.isScalar(item)) {
        obj = item.value;
        let match = tags.filter((t) => t.identify?.(obj));
        if (match.length > 1) {
          const testMatch = match.filter((t) => t.test);
          if (testMatch.length > 0)
            match = testMatch;
        }
        tagObj = match.find((t) => t.format === item.format) ?? match.find((t) => !t.format);
      } else {
        obj = item;
        tagObj = tags.find((t) => t.nodeClass && obj instanceof t.nodeClass);
      }
      if (!tagObj) {
        const name2 = obj?.constructor?.name ?? (obj === null ? "null" : typeof obj);
        throw new Error(`Tag not resolved for ${name2} value`);
      }
      return tagObj;
    }
    function stringifyProps(node, tagObj, { anchors: anchors$1, doc }) {
      if (!doc.directives)
        return "";
      const props = [];
      const anchor = (identity.isScalar(node) || identity.isCollection(node)) && node.anchor;
      if (anchor && anchors.anchorIsValid(anchor)) {
        anchors$1.add(anchor);
        props.push(`&${anchor}`);
      }
      const tag = node.tag ?? (tagObj.default ? null : tagObj.tag);
      if (tag)
        props.push(doc.directives.tagString(tag));
      return props.join(" ");
    }
    function stringify(item, ctx, onComment, onChompKeep) {
      if (identity.isPair(item))
        return item.toString(ctx, onComment, onChompKeep);
      if (identity.isAlias(item)) {
        if (ctx.doc.directives)
          return item.toString(ctx);
        if (ctx.resolvedAliases?.has(item)) {
          throw new TypeError(`Cannot stringify circular structure without alias nodes`);
        } else {
          if (ctx.resolvedAliases)
            ctx.resolvedAliases.add(item);
          else
            ctx.resolvedAliases = /* @__PURE__ */ new Set([item]);
          item = item.resolve(ctx.doc);
        }
      }
      let tagObj = void 0;
      const node = identity.isNode(item) ? item : ctx.doc.createNode(item, { onTagObj: (o) => tagObj = o });
      tagObj ?? (tagObj = getTagObject(ctx.doc.schema.tags, node));
      const props = stringifyProps(node, tagObj, ctx);
      if (props.length > 0)
        ctx.indentAtStart = (ctx.indentAtStart ?? 0) + props.length + 1;
      const str8 = typeof tagObj.stringify === "function" ? tagObj.stringify(node, ctx, onComment, onChompKeep) : identity.isScalar(node) ? stringifyString.stringifyString(node, ctx, onComment, onChompKeep) : node.toString(ctx, onComment, onChompKeep);
      if (!props)
        return str8;
      return identity.isScalar(node) || str8[0] === "{" || str8[0] === "[" ? `${props} ${str8}` : `${props}
${ctx.indent}${str8}`;
    }
    exports.createStringifyContext = createStringifyContext;
    exports.stringify = stringify;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/stringifyPair.js
var require_stringifyPair = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/stringifyPair.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyPair({ key, value }, ctx, onComment, onChompKeep) {
      const { allNullValues, doc, indent, indentStep, options: { commentString, indentSeq, simpleKeys } } = ctx;
      let keyComment = identity.isNode(key) && key.comment || null;
      if (simpleKeys) {
        if (keyComment) {
          throw new Error("With simple keys, key nodes cannot have comments");
        }
        if (identity.isCollection(key) || !identity.isNode(key) && typeof key === "object") {
          const msg2 = "With simple keys, collection cannot be used as a key value";
          throw new Error(msg2);
        }
      }
      let explicitKey = !simpleKeys && (!key || keyComment && value == null && !ctx.inFlow || identity.isCollection(key) || (identity.isScalar(key) ? key.type === Scalar.Scalar.BLOCK_FOLDED || key.type === Scalar.Scalar.BLOCK_LITERAL : typeof key === "object"));
      ctx = Object.assign({}, ctx, {
        allNullValues: false,
        implicitKey: !explicitKey && (simpleKeys || !allNullValues),
        indent: indent + indentStep
      });
      let keyCommentDone = false;
      let chompKeep = false;
      let str8 = stringify.stringify(key, ctx, () => keyCommentDone = true, () => chompKeep = true);
      if (!explicitKey && !ctx.inFlow && str8.length > 1024) {
        if (simpleKeys)
          throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
        explicitKey = true;
      }
      if (ctx.inFlow) {
        if (allNullValues || value == null) {
          if (keyCommentDone && onComment)
            onComment();
          return str8 === "" ? "?" : explicitKey ? `? ${str8}` : str8;
        }
      } else if (allNullValues && !simpleKeys || value == null && explicitKey) {
        str8 = `? ${str8}`;
        if (keyComment && !keyCommentDone) {
          str8 += stringifyComment.lineComment(str8, ctx.indent, commentString(keyComment));
        } else if (chompKeep && onChompKeep)
          onChompKeep();
        return str8;
      }
      if (keyCommentDone)
        keyComment = null;
      if (explicitKey) {
        if (keyComment)
          str8 += stringifyComment.lineComment(str8, ctx.indent, commentString(keyComment));
        str8 = `? ${str8}
${indent}:`;
      } else {
        str8 = `${str8}:`;
        if (keyComment)
          str8 += stringifyComment.lineComment(str8, ctx.indent, commentString(keyComment));
      }
      let vsb, vcb, valueComment;
      if (identity.isNode(value)) {
        vsb = !!value.spaceBefore;
        vcb = value.commentBefore;
        valueComment = value.comment;
      } else {
        vsb = false;
        vcb = null;
        valueComment = null;
        if (value && typeof value === "object")
          value = doc.createNode(value);
      }
      ctx.implicitKey = false;
      if (!explicitKey && !keyComment && identity.isScalar(value))
        ctx.indentAtStart = str8.length + 1;
      chompKeep = false;
      if (!indentSeq && indentStep.length >= 2 && !ctx.inFlow && !explicitKey && identity.isSeq(value) && !value.flow && !value.tag && !value.anchor) {
        ctx.indent = ctx.indent.substring(2);
      }
      let valueCommentDone = false;
      const valueStr = stringify.stringify(value, ctx, () => valueCommentDone = true, () => chompKeep = true);
      let ws = " ";
      if (keyComment || vsb || vcb) {
        ws = vsb ? "\n" : "";
        if (vcb) {
          const cs = commentString(vcb);
          ws += `
${stringifyComment.indentComment(cs, ctx.indent)}`;
        }
        if (valueStr === "" && !ctx.inFlow) {
          if (ws === "\n" && valueComment)
            ws = "\n\n";
        } else {
          ws += `
${ctx.indent}`;
        }
      } else if (!explicitKey && identity.isCollection(value)) {
        const vs0 = valueStr[0];
        const nl0 = valueStr.indexOf("\n");
        const hasNewline = nl0 !== -1;
        const flow = ctx.inFlow ?? value.flow ?? value.items.length === 0;
        if (hasNewline || !flow) {
          let hasPropsLine = false;
          if (hasNewline && (vs0 === "&" || vs0 === "!")) {
            let sp0 = valueStr.indexOf(" ");
            if (vs0 === "&" && sp0 !== -1 && sp0 < nl0 && valueStr[sp0 + 1] === "!") {
              sp0 = valueStr.indexOf(" ", sp0 + 1);
            }
            if (sp0 === -1 || nl0 < sp0)
              hasPropsLine = true;
          }
          if (!hasPropsLine)
            ws = `
${ctx.indent}`;
        }
      } else if (valueStr === "" || valueStr[0] === "\n") {
        ws = "";
      }
      str8 += ws + valueStr;
      if (ctx.inFlow) {
        if (valueCommentDone && onComment)
          onComment();
      } else if (valueComment && !valueCommentDone) {
        str8 += stringifyComment.lineComment(str8, ctx.indent, commentString(valueComment));
      } else if (chompKeep && onChompKeep) {
        onChompKeep();
      }
      return str8;
    }
    exports.stringifyPair = stringifyPair;
  }
});

// ../workshop-m1/node_modules/yaml/dist/log.js
var require_log = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/log.js"(exports) {
    "use strict";
    var node_process = __require("process");
    function debug(logLevel, ...messages) {
      if (logLevel === "debug")
        console.log(...messages);
    }
    function warn(logLevel, warning) {
      if (logLevel === "debug" || logLevel === "warn") {
        if (typeof node_process.emitWarning === "function")
          node_process.emitWarning(warning);
        else
          console.warn(warning);
      }
    }
    exports.debug = debug;
    exports.warn = warn;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/merge.js
var require_merge = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/merge.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var MERGE_KEY = "<<";
    var merge = {
      identify: (value) => value === MERGE_KEY || typeof value === "symbol" && value.description === MERGE_KEY,
      default: "key",
      tag: "tag:yaml.org,2002:merge",
      test: /^<<$/,
      resolve: () => Object.assign(new Scalar.Scalar(Symbol(MERGE_KEY)), {
        addToJSMap: addMergeToJSMap
      }),
      stringify: () => MERGE_KEY
    };
    var isMergeKey = (ctx, key) => (merge.identify(key) || identity.isScalar(key) && (!key.type || key.type === Scalar.Scalar.PLAIN) && merge.identify(key.value)) && ctx?.doc.schema.tags.some((tag) => tag.tag === merge.tag && tag.default);
    function addMergeToJSMap(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (identity.isSeq(source))
        for (const it of source.items)
          mergeValue(ctx, map, it);
      else if (Array.isArray(source))
        for (const it of source)
          mergeValue(ctx, map, it);
      else
        mergeValue(ctx, map, source);
    }
    function mergeValue(ctx, map, value) {
      const source = resolveAliasValue(ctx, value);
      if (!identity.isMap(source))
        throw new Error("Merge sources must be maps or map aliases");
      const srcMap = source.toJSON(null, ctx, Map);
      for (const [key, value2] of srcMap) {
        if (map instanceof Map) {
          if (!map.has(key))
            map.set(key, value2);
        } else if (map instanceof Set) {
          map.add(key);
        } else if (!Object.prototype.hasOwnProperty.call(map, key)) {
          Object.defineProperty(map, key, {
            value: value2,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      }
      return map;
    }
    function resolveAliasValue(ctx, value) {
      return ctx && identity.isAlias(value) ? value.resolve(ctx.doc, ctx) : value;
    }
    exports.addMergeToJSMap = addMergeToJSMap;
    exports.isMergeKey = isMergeKey;
    exports.merge = merge;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/addPairToJSMap.js
var require_addPairToJSMap = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/addPairToJSMap.js"(exports) {
    "use strict";
    var log = require_log();
    var merge = require_merge();
    var stringify = require_stringify();
    var identity = require_identity();
    var toJS = require_toJS();
    function addPairToJSMap(ctx, map, { key, value }) {
      if (identity.isNode(key) && key.addToJSMap)
        key.addToJSMap(ctx, map, value);
      else if (merge.isMergeKey(ctx, key))
        merge.addMergeToJSMap(ctx, map, value);
      else {
        const jsKey = toJS.toJS(key, "", ctx);
        if (map instanceof Map) {
          map.set(jsKey, toJS.toJS(value, jsKey, ctx));
        } else if (map instanceof Set) {
          map.add(jsKey);
        } else {
          const stringKey = stringifyKey(key, jsKey, ctx);
          const jsValue = toJS.toJS(value, stringKey, ctx);
          if (stringKey in map)
            Object.defineProperty(map, stringKey, {
              value: jsValue,
              writable: true,
              enumerable: true,
              configurable: true
            });
          else
            map[stringKey] = jsValue;
        }
      }
      return map;
    }
    function stringifyKey(key, jsKey, ctx) {
      if (jsKey === null)
        return "";
      if (typeof jsKey !== "object")
        return String(jsKey);
      if (identity.isNode(key) && ctx?.doc) {
        const strCtx = stringify.createStringifyContext(ctx.doc, {});
        strCtx.anchors = /* @__PURE__ */ new Set();
        for (const node of ctx.anchors.keys())
          strCtx.anchors.add(node.anchor);
        strCtx.inFlow = true;
        strCtx.inStringifyKey = true;
        const strKey = key.toString(strCtx);
        if (!ctx.mapKeyWarned) {
          let jsonStr = JSON.stringify(strKey);
          if (jsonStr.length > 40)
            jsonStr = jsonStr.substring(0, 36) + '..."';
          log.warn(ctx.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${jsonStr}. Set mapAsMap: true to use object keys.`);
          ctx.mapKeyWarned = true;
        }
        return strKey;
      }
      return JSON.stringify(jsKey);
    }
    exports.addPairToJSMap = addPairToJSMap;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/Pair.js
var require_Pair = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/Pair.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyPair = require_stringifyPair();
    var addPairToJSMap = require_addPairToJSMap();
    var identity = require_identity();
    function createPair(key, value, ctx) {
      const k = createNode.createNode(key, void 0, ctx);
      const v = createNode.createNode(value, void 0, ctx);
      return new Pair(k, v);
    }
    var Pair = class _Pair {
      constructor(key, value = null) {
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.PAIR });
        this.key = key;
        this.value = value;
      }
      clone(schema) {
        let { key, value } = this;
        if (identity.isNode(key))
          key = key.clone(schema);
        if (identity.isNode(value))
          value = value.clone(schema);
        return new _Pair(key, value);
      }
      toJSON(_, ctx) {
        const pair = ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        return addPairToJSMap.addPairToJSMap(ctx, pair, this);
      }
      toString(ctx, onComment, onChompKeep) {
        return ctx?.doc ? stringifyPair.stringifyPair(this, ctx, onComment, onChompKeep) : JSON.stringify(this);
      }
    };
    exports.Pair = Pair;
    exports.createPair = createPair;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/stringifyCollection.js
var require_stringifyCollection = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/stringifyCollection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyCollection(collection, ctx, options2) {
      const flow = ctx.inFlow ?? collection.flow;
      const stringify2 = flow ? stringifyFlowCollection : stringifyBlockCollection;
      return stringify2(collection, ctx, options2);
    }
    function stringifyBlockCollection({ comment, items }, ctx, { blockItemPrefix, flowChars, itemIndent, onChompKeep, onComment }) {
      const { indent, options: { commentString } } = ctx;
      const itemCtx = Object.assign({}, ctx, { indent: itemIndent, type: null });
      let chompKeep = false;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment2 = null;
        if (identity.isNode(item)) {
          if (!chompKeep && item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, chompKeep);
          if (item.comment)
            comment2 = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (!chompKeep && ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, chompKeep);
          }
        }
        chompKeep = false;
        let str9 = stringify.stringify(item, itemCtx, () => comment2 = null, () => chompKeep = true);
        if (comment2)
          str9 += stringifyComment.lineComment(str9, itemIndent, commentString(comment2));
        if (chompKeep && comment2)
          chompKeep = false;
        lines.push(blockItemPrefix + str9);
      }
      let str8;
      if (lines.length === 0) {
        str8 = flowChars.start + flowChars.end;
      } else {
        str8 = lines[0];
        for (let i = 1; i < lines.length; ++i) {
          const line2 = lines[i];
          str8 += line2 ? `
${indent}${line2}` : "\n";
        }
      }
      if (comment) {
        str8 += "\n" + stringifyComment.indentComment(commentString(comment), indent);
        if (onComment)
          onComment();
      } else if (chompKeep && onChompKeep)
        onChompKeep();
      return str8;
    }
    function stringifyFlowCollection({ items }, ctx, { flowChars, itemIndent }) {
      const { indent, indentStep, flowCollectionPadding: fcPadding, options: { commentString } } = ctx;
      itemIndent += indentStep;
      const itemCtx = Object.assign({}, ctx, {
        indent: itemIndent,
        inFlow: true,
        type: null
      });
      let reqNewline = false;
      let linesAtValue = 0;
      const lines = [];
      for (let i = 0; i < items.length; ++i) {
        const item = items[i];
        let comment = null;
        if (identity.isNode(item)) {
          if (item.spaceBefore)
            lines.push("");
          addCommentBefore(ctx, lines, item.commentBefore, false);
          if (item.comment)
            comment = item.comment;
        } else if (identity.isPair(item)) {
          const ik = identity.isNode(item.key) ? item.key : null;
          if (ik) {
            if (ik.spaceBefore)
              lines.push("");
            addCommentBefore(ctx, lines, ik.commentBefore, false);
            if (ik.comment)
              reqNewline = true;
          }
          const iv = identity.isNode(item.value) ? item.value : null;
          if (iv) {
            if (iv.comment)
              comment = iv.comment;
            if (iv.commentBefore)
              reqNewline = true;
          } else if (item.value == null && ik?.comment) {
            comment = ik.comment;
          }
        }
        if (comment)
          reqNewline = true;
        let str8 = stringify.stringify(item, itemCtx, () => comment = null);
        reqNewline || (reqNewline = lines.length > linesAtValue || str8.includes("\n"));
        if (i < items.length - 1) {
          str8 += ",";
        } else if (ctx.options.trailingComma) {
          if (ctx.options.lineWidth > 0) {
            reqNewline || (reqNewline = lines.reduce((sum, line2) => sum + line2.length + 2, 2) + (str8.length + 2) > ctx.options.lineWidth);
          }
          if (reqNewline) {
            str8 += ",";
          }
        }
        if (comment)
          str8 += stringifyComment.lineComment(str8, itemIndent, commentString(comment));
        lines.push(str8);
        linesAtValue = lines.length;
      }
      const { start, end } = flowChars;
      if (lines.length === 0) {
        return start + end;
      } else {
        if (!reqNewline) {
          const len = lines.reduce((sum, line2) => sum + line2.length + 2, 2);
          reqNewline = ctx.options.lineWidth > 0 && len > ctx.options.lineWidth;
        }
        if (reqNewline) {
          let str8 = start;
          for (const line2 of lines)
            str8 += line2 ? `
${indentStep}${indent}${line2}` : "\n";
          return `${str8}
${indent}${end}`;
        } else {
          return `${start}${fcPadding}${lines.join(" ")}${fcPadding}${end}`;
        }
      }
    }
    function addCommentBefore({ indent, options: { commentString } }, lines, comment, chompKeep) {
      if (comment && chompKeep)
        comment = comment.replace(/^\n+/, "");
      if (comment) {
        const ic = stringifyComment.indentComment(commentString(comment), indent);
        lines.push(ic.trimStart());
      }
    }
    exports.stringifyCollection = stringifyCollection;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/YAMLMap.js
var require_YAMLMap = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/YAMLMap.js"(exports) {
    "use strict";
    var stringifyCollection = require_stringifyCollection();
    var addPairToJSMap = require_addPairToJSMap();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    function findPair(items, key) {
      const k = identity.isScalar(key) ? key.value : key;
      for (const it of items) {
        if (identity.isPair(it)) {
          if (it.key === key || it.key === k)
            return it;
          if (identity.isScalar(it.key) && it.key.value === k)
            return it;
        }
      }
      return void 0;
    }
    var YAMLMap = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:map";
      }
      constructor(schema) {
        super(identity.MAP, schema);
        this.items = [];
      }
      /**
       * A generic collection parsing method that can be extended
       * to other node classes that inherit from YAMLMap
       */
      static from(schema, obj, ctx) {
        const { keepUndefined, replacer } = ctx;
        const map = new this(schema);
        const add = (key, value) => {
          if (typeof replacer === "function")
            value = replacer.call(obj, key, value);
          else if (Array.isArray(replacer) && !replacer.includes(key))
            return;
          if (value !== void 0 || keepUndefined)
            map.items.push(Pair.createPair(key, value, ctx));
        };
        if (obj instanceof Map) {
          for (const [key, value] of obj)
            add(key, value);
        } else if (obj && typeof obj === "object") {
          for (const key of Object.keys(obj))
            add(key, obj[key]);
        }
        if (typeof schema.sortMapEntries === "function") {
          map.items.sort(schema.sortMapEntries);
        }
        return map;
      }
      /**
       * Adds a value to the collection.
       *
       * @param overwrite - If not set `true`, using a key that is already in the
       *   collection will throw. Otherwise, overwrites the previous value.
       */
      add(pair, overwrite) {
        let _pair;
        if (identity.isPair(pair))
          _pair = pair;
        else if (!pair || typeof pair !== "object" || !("key" in pair)) {
          _pair = new Pair.Pair(pair, pair?.value);
        } else
          _pair = new Pair.Pair(pair.key, pair.value);
        const prev = findPair(this.items, _pair.key);
        const sortEntries = this.schema?.sortMapEntries;
        if (prev) {
          if (!overwrite)
            throw new Error(`Key ${_pair.key} already set`);
          if (identity.isScalar(prev.value) && Scalar.isScalarValue(_pair.value))
            prev.value.value = _pair.value;
          else
            prev.value = _pair.value;
        } else if (sortEntries) {
          const i = this.items.findIndex((item) => sortEntries(_pair, item) < 0);
          if (i === -1)
            this.items.push(_pair);
          else
            this.items.splice(i, 0, _pair);
        } else {
          this.items.push(_pair);
        }
      }
      delete(key) {
        const it = findPair(this.items, key);
        if (!it)
          return false;
        const del = this.items.splice(this.items.indexOf(it), 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const it = findPair(this.items, key);
        const node = it?.value;
        return (!keepScalar && identity.isScalar(node) ? node.value : node) ?? void 0;
      }
      has(key) {
        return !!findPair(this.items, key);
      }
      set(key, value) {
        this.add(new Pair.Pair(key, value), true);
      }
      /**
       * @param ctx - Conversion context, originally set in Document#toJS()
       * @param {Class} Type - If set, forces the returned collection type
       * @returns Instance of Type, Map, or Object
       */
      toJSON(_, ctx, Type) {
        const map = Type ? new Type() : ctx?.mapAsMap ? /* @__PURE__ */ new Map() : {};
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const item of this.items)
          addPairToJSMap.addPairToJSMap(ctx, map, item);
        return map;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        for (const item of this.items) {
          if (!identity.isPair(item))
            throw new Error(`Map items must all be pairs; found ${JSON.stringify(item)} instead`);
        }
        if (!ctx.allNullValues && this.hasAllNullValues(false))
          ctx = Object.assign({}, ctx, { allNullValues: true });
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "",
          flowChars: { start: "{", end: "}" },
          itemIndent: ctx.indent || "",
          onChompKeep,
          onComment
        });
      }
    };
    exports.YAMLMap = YAMLMap;
    exports.findPair = findPair;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/common/map.js
var require_map = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/common/map.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLMap = require_YAMLMap();
    var map = {
      collection: "map",
      default: true,
      nodeClass: YAMLMap.YAMLMap,
      tag: "tag:yaml.org,2002:map",
      resolve(map2, onError) {
        if (!identity.isMap(map2))
          onError("Expected a mapping for this tag");
        return map2;
      },
      createNode: (schema, obj, ctx) => YAMLMap.YAMLMap.from(schema, obj, ctx)
    };
    exports.map = map;
  }
});

// ../workshop-m1/node_modules/yaml/dist/nodes/YAMLSeq.js
var require_YAMLSeq = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/nodes/YAMLSeq.js"(exports) {
    "use strict";
    var createNode = require_createNode();
    var stringifyCollection = require_stringifyCollection();
    var Collection = require_Collection();
    var identity = require_identity();
    var Scalar = require_Scalar();
    var toJS = require_toJS();
    var YAMLSeq = class extends Collection.Collection {
      static get tagName() {
        return "tag:yaml.org,2002:seq";
      }
      constructor(schema) {
        super(identity.SEQ, schema);
        this.items = [];
      }
      add(value) {
        this.items.push(value);
      }
      /**
       * Removes a value from the collection.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       *
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return false;
        const del = this.items.splice(idx, 1);
        return del.length > 0;
      }
      get(key, keepScalar) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          return void 0;
        const it = this.items[idx];
        return !keepScalar && identity.isScalar(it) ? it.value : it;
      }
      /**
       * Checks if the collection includes a value with the key `key`.
       *
       * `key` must contain a representation of an integer for this to succeed.
       * It may be wrapped in a `Scalar`.
       */
      has(key) {
        const idx = asItemIndex(key);
        return typeof idx === "number" && idx < this.items.length;
      }
      /**
       * Sets a value in this collection. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       *
       * If `key` does not contain a representation of an integer, this will throw.
       * It may be wrapped in a `Scalar`.
       */
      set(key, value) {
        const idx = asItemIndex(key);
        if (typeof idx !== "number")
          throw new Error(`Expected a valid index, not ${key}.`);
        const prev = this.items[idx];
        if (identity.isScalar(prev) && Scalar.isScalarValue(value))
          prev.value = value;
        else
          this.items[idx] = value;
      }
      toJSON(_, ctx) {
        const seq = [];
        if (ctx?.onCreate)
          ctx.onCreate(seq);
        let i = 0;
        for (const item of this.items)
          seq.push(toJS.toJS(item, String(i++), ctx));
        return seq;
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        return stringifyCollection.stringifyCollection(this, ctx, {
          blockItemPrefix: "- ",
          flowChars: { start: "[", end: "]" },
          itemIndent: (ctx.indent || "") + "  ",
          onChompKeep,
          onComment
        });
      }
      static from(schema, obj, ctx) {
        const { replacer } = ctx;
        const seq = new this(schema);
        if (obj && Symbol.iterator in Object(obj)) {
          let i = 0;
          for (let it of obj) {
            if (typeof replacer === "function") {
              const key = obj instanceof Set ? it : String(i++);
              it = replacer.call(obj, key, it);
            }
            seq.items.push(createNode.createNode(it, void 0, ctx));
          }
        }
        return seq;
      }
    };
    function asItemIndex(key) {
      let idx = identity.isScalar(key) ? key.value : key;
      if (idx && typeof idx === "string")
        idx = Number(idx);
      return typeof idx === "number" && Number.isInteger(idx) && idx >= 0 ? idx : null;
    }
    exports.YAMLSeq = YAMLSeq;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/common/seq.js
var require_seq = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/common/seq.js"(exports) {
    "use strict";
    var identity = require_identity();
    var YAMLSeq = require_YAMLSeq();
    var seq = {
      collection: "seq",
      default: true,
      nodeClass: YAMLSeq.YAMLSeq,
      tag: "tag:yaml.org,2002:seq",
      resolve(seq2, onError) {
        if (!identity.isSeq(seq2))
          onError("Expected a sequence for this tag");
        return seq2;
      },
      createNode: (schema, obj, ctx) => YAMLSeq.YAMLSeq.from(schema, obj, ctx)
    };
    exports.seq = seq;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/common/string.js
var require_string = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/common/string.js"(exports) {
    "use strict";
    var stringifyString = require_stringifyString();
    var string = {
      identify: (value) => typeof value === "string",
      default: true,
      tag: "tag:yaml.org,2002:str",
      resolve: (str8) => str8,
      stringify(item, ctx, onComment, onChompKeep) {
        ctx = Object.assign({ actualString: true }, ctx);
        return stringifyString.stringifyString(item, ctx, onComment, onChompKeep);
      }
    };
    exports.string = string;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/common/null.js
var require_null = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/common/null.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var nullTag = {
      identify: (value) => value == null,
      createNode: () => new Scalar.Scalar(null),
      default: true,
      tag: "tag:yaml.org,2002:null",
      test: /^(?:~|[Nn]ull|NULL)?$/,
      resolve: () => new Scalar.Scalar(null),
      stringify: ({ source }, ctx) => typeof source === "string" && nullTag.test.test(source) ? source : ctx.options.nullStr
    };
    exports.nullTag = nullTag;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/core/bool.js
var require_bool = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/core/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var boolTag = {
      identify: (value) => typeof value === "boolean",
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
      resolve: (str8) => new Scalar.Scalar(str8[0] === "t" || str8[0] === "T"),
      stringify({ source, value }, ctx) {
        if (source && boolTag.test.test(source)) {
          const sv = source[0] === "t" || source[0] === "T";
          if (value === sv)
            return source;
        }
        return value ? ctx.options.trueStr : ctx.options.falseStr;
      }
    };
    exports.boolTag = boolTag;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/stringifyNumber.js
var require_stringifyNumber = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/stringifyNumber.js"(exports) {
    "use strict";
    function stringifyNumber({ format, minFractionDigits, tag, value }) {
      if (typeof value === "bigint")
        return String(value);
      const num2 = typeof value === "number" ? value : Number(value);
      if (!isFinite(num2))
        return isNaN(num2) ? ".nan" : num2 < 0 ? "-.inf" : ".inf";
      let n = Object.is(value, -0) ? "-0" : JSON.stringify(value);
      if (!format && minFractionDigits && (!tag || tag === "tag:yaml.org,2002:float") && /^-?\d/.test(n) && !n.includes("e")) {
        let i = n.indexOf(".");
        if (i < 0) {
          i = n.length;
          n += ".";
        }
        let d = minFractionDigits - (n.length - i - 1);
        while (d-- > 0)
          n += "0";
      }
      return n;
    }
    exports.stringifyNumber = stringifyNumber;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/core/float.js
var require_float = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/core/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str8) => str8.slice(-3).toLowerCase() === "nan" ? NaN : str8[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
      resolve: (str8) => parseFloat(str8),
      stringify(node) {
        const num2 = Number(node.value);
        return isFinite(num2) ? num2.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
      resolve(str8) {
        const node = new Scalar.Scalar(parseFloat(str8));
        const dot = str8.indexOf(".");
        if (dot !== -1 && str8[str8.length - 1] === "0")
          node.minFractionDigits = str8.length - dot - 1;
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/core/int.js
var require_int = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/core/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    var intResolve = (str8, offset, radix, { intAsBigInt }) => intAsBigInt ? BigInt(str8) : parseInt(str8.substring(offset), radix);
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value) && value >= 0)
        return prefix + value.toString(radix);
      return stringifyNumber.stringifyNumber(node);
    }
    var intOct = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^0o[0-7]+$/,
      resolve: (str8, _onError, opt) => intResolve(str8, 2, 8, opt),
      stringify: (node) => intStringify(node, 8, "0o")
    };
    var int2 = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9]+$/,
      resolve: (str8, _onError, opt) => intResolve(str8, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: (value) => intIdentify(value) && value >= 0,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^0x[0-9a-fA-F]+$/,
      resolve: (str8, _onError, opt) => intResolve(str8, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int2;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/core/schema.js
var require_schema = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/core/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int2 = require_int();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.boolTag,
      int2.intOct,
      int2.int,
      int2.intHex,
      float.floatNaN,
      float.floatExp,
      float.float
    ];
    exports.schema = schema;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/json/schema.js
var require_schema2 = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/json/schema.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var map = require_map();
    var seq = require_seq();
    function intIdentify(value) {
      return typeof value === "bigint" || Number.isInteger(value);
    }
    var stringifyJSON = ({ value }) => JSON.stringify(value);
    var jsonScalars = [
      {
        identify: (value) => typeof value === "string",
        default: true,
        tag: "tag:yaml.org,2002:str",
        resolve: (str8) => str8,
        stringify: stringifyJSON
      },
      {
        identify: (value) => value == null,
        createNode: () => new Scalar.Scalar(null),
        default: true,
        tag: "tag:yaml.org,2002:null",
        test: /^null$/,
        resolve: () => null,
        stringify: stringifyJSON
      },
      {
        identify: (value) => typeof value === "boolean",
        default: true,
        tag: "tag:yaml.org,2002:bool",
        test: /^true$|^false$/,
        resolve: (str8) => str8 === "true",
        stringify: stringifyJSON
      },
      {
        identify: intIdentify,
        default: true,
        tag: "tag:yaml.org,2002:int",
        test: /^-?(?:0|[1-9][0-9]*)$/,
        resolve: (str8, _onError, { intAsBigInt }) => intAsBigInt ? BigInt(str8) : parseInt(str8, 10),
        stringify: ({ value }) => intIdentify(value) ? value.toString() : JSON.stringify(value)
      },
      {
        identify: (value) => typeof value === "number",
        default: true,
        tag: "tag:yaml.org,2002:float",
        test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
        resolve: (str8) => parseFloat(str8),
        stringify: stringifyJSON
      }
    ];
    var jsonError = {
      default: true,
      tag: "",
      test: /^/,
      resolve(str8, onError) {
        onError(`Unresolved plain scalar ${JSON.stringify(str8)}`);
        return str8;
      }
    };
    var schema = [map.map, seq.seq].concat(jsonScalars, jsonError);
    exports.schema = schema;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/binary.js
var require_binary = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/binary.js"(exports) {
    "use strict";
    var node_buffer = __require("buffer");
    var Scalar = require_Scalar();
    var stringifyString = require_stringifyString();
    var binary = {
      identify: (value) => value instanceof Uint8Array,
      // Buffer inherits from Uint8Array
      default: false,
      tag: "tag:yaml.org,2002:binary",
      /**
       * Returns a Buffer in node and an Uint8Array in browsers
       *
       * To use the resulting buffer as an image, you'll want to do something like:
       *
       *   const blob = new Blob([buffer], { type: 'image/jpeg' })
       *   document.querySelector('#photo').src = URL.createObjectURL(blob)
       */
      resolve(src, onError) {
        if (typeof node_buffer.Buffer === "function") {
          return node_buffer.Buffer.from(src, "base64");
        } else if (typeof atob === "function") {
          const str8 = atob(src.replace(/[\n\r]/g, ""));
          const buffer = new Uint8Array(str8.length);
          for (let i = 0; i < str8.length; ++i)
            buffer[i] = str8.charCodeAt(i);
          return buffer;
        } else {
          onError("This environment does not support reading binary tags; either Buffer or atob is required");
          return src;
        }
      },
      stringify({ comment, type, value }, ctx, onComment, onChompKeep) {
        if (!value)
          return "";
        const buf = value;
        let str8;
        if (typeof node_buffer.Buffer === "function") {
          str8 = buf instanceof node_buffer.Buffer ? buf.toString("base64") : node_buffer.Buffer.from(buf.buffer).toString("base64");
        } else if (typeof btoa === "function") {
          let s = "";
          for (let i = 0; i < buf.length; ++i)
            s += String.fromCharCode(buf[i]);
          str8 = btoa(s);
        } else {
          throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
        }
        type ?? (type = Scalar.Scalar.BLOCK_LITERAL);
        if (type !== Scalar.Scalar.QUOTE_DOUBLE) {
          const lineWidth = Math.max(ctx.options.lineWidth - ctx.indent.length, ctx.options.minContentWidth);
          const n = Math.ceil(str8.length / lineWidth);
          const lines = new Array(n);
          for (let i = 0, o = 0; i < n; ++i, o += lineWidth) {
            lines[i] = str8.substr(o, lineWidth);
          }
          str8 = lines.join(type === Scalar.Scalar.BLOCK_LITERAL ? "\n" : " ");
        }
        return stringifyString.stringifyString({ comment, type, value: str8 }, ctx, onComment, onChompKeep);
      }
    };
    exports.binary = binary;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/pairs.js
var require_pairs = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/pairs.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLSeq = require_YAMLSeq();
    function resolvePairs(seq, onError) {
      if (identity.isSeq(seq)) {
        for (let i = 0; i < seq.items.length; ++i) {
          let item = seq.items[i];
          if (identity.isPair(item))
            continue;
          else if (identity.isMap(item)) {
            if (item.items.length > 1)
              onError("Each pair must have its own sequence indicator");
            const pair = item.items[0] || new Pair.Pair(new Scalar.Scalar(null));
            if (item.commentBefore)
              pair.key.commentBefore = pair.key.commentBefore ? `${item.commentBefore}
${pair.key.commentBefore}` : item.commentBefore;
            if (item.comment) {
              const cn = pair.value ?? pair.key;
              cn.comment = cn.comment ? `${item.comment}
${cn.comment}` : item.comment;
            }
            item = pair;
          }
          seq.items[i] = identity.isPair(item) ? item : new Pair.Pair(item);
        }
      } else
        onError("Expected a sequence for this tag");
      return seq;
    }
    function createPairs(schema, iterable, ctx) {
      const { replacer } = ctx;
      const pairs2 = new YAMLSeq.YAMLSeq(schema);
      pairs2.tag = "tag:yaml.org,2002:pairs";
      let i = 0;
      if (iterable && Symbol.iterator in Object(iterable))
        for (let it of iterable) {
          if (typeof replacer === "function")
            it = replacer.call(iterable, String(i++), it);
          let key, value;
          if (Array.isArray(it)) {
            if (it.length === 2) {
              key = it[0];
              value = it[1];
            } else
              throw new TypeError(`Expected [key, value] tuple: ${it}`);
          } else if (it && it instanceof Object) {
            const keys = Object.keys(it);
            if (keys.length === 1) {
              key = keys[0];
              value = it[key];
            } else {
              throw new TypeError(`Expected tuple with one key, not ${keys.length} keys`);
            }
          } else {
            key = it;
          }
          pairs2.items.push(Pair.createPair(key, value, ctx));
        }
      return pairs2;
    }
    var pairs = {
      collection: "seq",
      default: false,
      tag: "tag:yaml.org,2002:pairs",
      resolve: resolvePairs,
      createNode: createPairs
    };
    exports.createPairs = createPairs;
    exports.pairs = pairs;
    exports.resolvePairs = resolvePairs;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/omap.js
var require_omap = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/omap.js"(exports) {
    "use strict";
    var identity = require_identity();
    var toJS = require_toJS();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var pairs = require_pairs();
    var YAMLOMap = class _YAMLOMap extends YAMLSeq.YAMLSeq {
      constructor() {
        super();
        this.add = YAMLMap.YAMLMap.prototype.add.bind(this);
        this.delete = YAMLMap.YAMLMap.prototype.delete.bind(this);
        this.get = YAMLMap.YAMLMap.prototype.get.bind(this);
        this.has = YAMLMap.YAMLMap.prototype.has.bind(this);
        this.set = YAMLMap.YAMLMap.prototype.set.bind(this);
        this.tag = _YAMLOMap.tag;
      }
      /**
       * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
       * but TypeScript won't allow widening the signature of a child method.
       */
      toJSON(_, ctx) {
        if (!ctx)
          return super.toJSON(_);
        const map = /* @__PURE__ */ new Map();
        if (ctx?.onCreate)
          ctx.onCreate(map);
        for (const pair of this.items) {
          let key, value;
          if (identity.isPair(pair)) {
            key = toJS.toJS(pair.key, "", ctx);
            value = toJS.toJS(pair.value, key, ctx);
          } else {
            key = toJS.toJS(pair, "", ctx);
          }
          if (map.has(key))
            throw new Error("Ordered maps must not include duplicate keys");
          map.set(key, value);
        }
        return map;
      }
      static from(schema, iterable, ctx) {
        const pairs$1 = pairs.createPairs(schema, iterable, ctx);
        const omap2 = new this();
        omap2.items = pairs$1.items;
        return omap2;
      }
    };
    YAMLOMap.tag = "tag:yaml.org,2002:omap";
    var omap = {
      collection: "seq",
      identify: (value) => value instanceof Map,
      nodeClass: YAMLOMap,
      default: false,
      tag: "tag:yaml.org,2002:omap",
      resolve(seq, onError) {
        const pairs$1 = pairs.resolvePairs(seq, onError);
        const seenKeys = [];
        for (const { key } of pairs$1.items) {
          if (identity.isScalar(key)) {
            if (seenKeys.includes(key.value)) {
              onError(`Ordered maps must not include duplicate keys: ${key.value}`);
            } else {
              seenKeys.push(key.value);
            }
          }
        }
        return Object.assign(new YAMLOMap(), pairs$1);
      },
      createNode: (schema, iterable, ctx) => YAMLOMap.from(schema, iterable, ctx)
    };
    exports.YAMLOMap = YAMLOMap;
    exports.omap = omap;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/bool.js
var require_bool2 = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/bool.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function boolStringify({ value, source }, ctx) {
      const boolObj = value ? trueTag : falseTag;
      if (source && boolObj.test.test(source))
        return source;
      return value ? ctx.options.trueStr : ctx.options.falseStr;
    }
    var trueTag = {
      identify: (value) => value === true,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
      resolve: () => new Scalar.Scalar(true),
      stringify: boolStringify
    };
    var falseTag = {
      identify: (value) => value === false,
      default: true,
      tag: "tag:yaml.org,2002:bool",
      test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
      resolve: () => new Scalar.Scalar(false),
      stringify: boolStringify
    };
    exports.falseTag = falseTag;
    exports.trueTag = trueTag;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/float.js
var require_float2 = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/float.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var stringifyNumber = require_stringifyNumber();
    var floatNaN = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
      resolve: (str8) => str8.slice(-3).toLowerCase() === "nan" ? NaN : str8[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
      stringify: stringifyNumber.stringifyNumber
    };
    var floatExp = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "EXP",
      test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
      resolve: (str8) => parseFloat(str8.replace(/_/g, "")),
      stringify(node) {
        const num2 = Number(node.value);
        return isFinite(num2) ? num2.toExponential() : stringifyNumber.stringifyNumber(node);
      }
    };
    var float = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
      resolve(str8) {
        const node = new Scalar.Scalar(parseFloat(str8.replace(/_/g, "")));
        const dot = str8.indexOf(".");
        if (dot !== -1) {
          const f = str8.substring(dot + 1).replace(/_/g, "");
          if (f[f.length - 1] === "0")
            node.minFractionDigits = f.length;
        }
        return node;
      },
      stringify: stringifyNumber.stringifyNumber
    };
    exports.float = float;
    exports.floatExp = floatExp;
    exports.floatNaN = floatNaN;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/int.js
var require_int2 = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/int.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    var intIdentify = (value) => typeof value === "bigint" || Number.isInteger(value);
    function intResolve(str8, offset, radix, { intAsBigInt }) {
      const sign = str8[0];
      if (sign === "-" || sign === "+")
        offset += 1;
      str8 = str8.substring(offset).replace(/_/g, "");
      if (intAsBigInt) {
        switch (radix) {
          case 2:
            str8 = `0b${str8}`;
            break;
          case 8:
            str8 = `0o${str8}`;
            break;
          case 16:
            str8 = `0x${str8}`;
            break;
        }
        const n2 = BigInt(str8);
        return sign === "-" ? BigInt(-1) * n2 : n2;
      }
      const n = parseInt(str8, radix);
      return sign === "-" ? -1 * n : n;
    }
    function intStringify(node, radix, prefix) {
      const { value } = node;
      if (intIdentify(value)) {
        const str8 = value.toString(radix);
        return value < 0 ? "-" + prefix + str8.substr(1) : prefix + str8;
      }
      return stringifyNumber.stringifyNumber(node);
    }
    var intBin = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "BIN",
      test: /^[-+]?0b[0-1_]+$/,
      resolve: (str8, _onError, opt) => intResolve(str8, 2, 2, opt),
      stringify: (node) => intStringify(node, 2, "0b")
    };
    var intOct = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "OCT",
      test: /^[-+]?0[0-7_]+$/,
      resolve: (str8, _onError, opt) => intResolve(str8, 1, 8, opt),
      stringify: (node) => intStringify(node, 8, "0")
    };
    var int2 = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      test: /^[-+]?[0-9][0-9_]*$/,
      resolve: (str8, _onError, opt) => intResolve(str8, 0, 10, opt),
      stringify: stringifyNumber.stringifyNumber
    };
    var intHex = {
      identify: intIdentify,
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "HEX",
      test: /^[-+]?0x[0-9a-fA-F_]+$/,
      resolve: (str8, _onError, opt) => intResolve(str8, 2, 16, opt),
      stringify: (node) => intStringify(node, 16, "0x")
    };
    exports.int = int2;
    exports.intBin = intBin;
    exports.intHex = intHex;
    exports.intOct = intOct;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/set.js
var require_set = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/set.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSet = class _YAMLSet extends YAMLMap.YAMLMap {
      constructor(schema) {
        super(schema);
        this.tag = _YAMLSet.tag;
      }
      add(key) {
        let pair;
        if (identity.isPair(key))
          pair = key;
        else if (key && typeof key === "object" && "key" in key && "value" in key && key.value === null)
          pair = new Pair.Pair(key.key, null);
        else
          pair = new Pair.Pair(key, null);
        const prev = YAMLMap.findPair(this.items, pair.key);
        if (!prev)
          this.items.push(pair);
      }
      /**
       * If `keepPair` is `true`, returns the Pair matching `key`.
       * Otherwise, returns the value of that Pair's key.
       */
      get(key, keepPair) {
        const pair = YAMLMap.findPair(this.items, key);
        return !keepPair && identity.isPair(pair) ? identity.isScalar(pair.key) ? pair.key.value : pair.key : pair;
      }
      set(key, value) {
        if (typeof value !== "boolean")
          throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof value}`);
        const prev = YAMLMap.findPair(this.items, key);
        if (prev && !value) {
          this.items.splice(this.items.indexOf(prev), 1);
        } else if (!prev && value) {
          this.items.push(new Pair.Pair(key));
        }
      }
      toJSON(_, ctx) {
        return super.toJSON(_, ctx, Set);
      }
      toString(ctx, onComment, onChompKeep) {
        if (!ctx)
          return JSON.stringify(this);
        if (this.hasAllNullValues(true))
          return super.toString(Object.assign({}, ctx, { allNullValues: true }), onComment, onChompKeep);
        else
          throw new Error("Set items must all have null values");
      }
      static from(schema, iterable, ctx) {
        const { replacer } = ctx;
        const set2 = new this(schema);
        if (iterable && Symbol.iterator in Object(iterable))
          for (let value of iterable) {
            if (typeof replacer === "function")
              value = replacer.call(iterable, value, value);
            set2.items.push(Pair.createPair(value, null, ctx));
          }
        return set2;
      }
    };
    YAMLSet.tag = "tag:yaml.org,2002:set";
    var set = {
      collection: "map",
      identify: (value) => value instanceof Set,
      nodeClass: YAMLSet,
      default: false,
      tag: "tag:yaml.org,2002:set",
      createNode: (schema, iterable, ctx) => YAMLSet.from(schema, iterable, ctx),
      resolve(map, onError) {
        if (identity.isMap(map)) {
          if (map.hasAllNullValues(true))
            return Object.assign(new YAMLSet(), map);
          else
            onError("Set items must all have null values");
        } else
          onError("Expected a mapping for this tag");
        return map;
      }
    };
    exports.YAMLSet = YAMLSet;
    exports.set = set;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/timestamp.js
var require_timestamp = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/timestamp.js"(exports) {
    "use strict";
    var stringifyNumber = require_stringifyNumber();
    function parseSexagesimal(str8, asBigInt) {
      const sign = str8[0];
      const parts = sign === "-" || sign === "+" ? str8.substring(1) : str8;
      const num2 = (n) => asBigInt ? BigInt(n) : Number(n);
      const res = parts.replace(/_/g, "").split(":").reduce((res2, p) => res2 * num2(60) + num2(p), num2(0));
      return sign === "-" ? num2(-1) * res : res;
    }
    function stringifySexagesimal(node) {
      let { value } = node;
      let num2 = (n) => n;
      if (typeof value === "bigint")
        num2 = (n) => BigInt(n);
      else if (isNaN(value) || !isFinite(value))
        return stringifyNumber.stringifyNumber(node);
      let sign = "";
      if (value < 0) {
        sign = "-";
        value *= num2(-1);
      }
      const _60 = num2(60);
      const parts = [value % _60];
      if (value < 60) {
        parts.unshift(0);
      } else {
        value = (value - parts[0]) / _60;
        parts.unshift(value % _60);
        if (value >= 60) {
          value = (value - parts[0]) / _60;
          parts.unshift(value);
        }
      }
      return sign + parts.map((n) => String(n).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
    }
    var intTime = {
      identify: (value) => typeof value === "bigint" || Number.isInteger(value),
      default: true,
      tag: "tag:yaml.org,2002:int",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
      resolve: (str8, _onError, { intAsBigInt }) => parseSexagesimal(str8, intAsBigInt),
      stringify: stringifySexagesimal
    };
    var floatTime = {
      identify: (value) => typeof value === "number",
      default: true,
      tag: "tag:yaml.org,2002:float",
      format: "TIME",
      test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
      resolve: (str8) => parseSexagesimal(str8, false),
      stringify: stringifySexagesimal
    };
    var timestamp = {
      identify: (value) => value instanceof Date,
      default: true,
      tag: "tag:yaml.org,2002:timestamp",
      // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
      // may be omitted altogether, resulting in a date format. In such a case, the time part is
      // assumed to be 00:00:00Z (start of day, UTC).
      test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
      resolve(str8) {
        const match = str8.match(timestamp.test);
        if (!match)
          throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
        const [, year, month, day, hour, minute, second] = match.map(Number);
        const millisec = match[7] ? Number((match[7] + "00").substr(1, 3)) : 0;
        let date = Date.UTC(year, month - 1, day, hour || 0, minute || 0, second || 0, millisec);
        const tz = match[8];
        if (tz && tz !== "Z") {
          let d = parseSexagesimal(tz, false);
          if (Math.abs(d) < 30)
            d *= 60;
          date -= 6e4 * d;
        }
        return new Date(date);
      },
      stringify: ({ value }) => value?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
    };
    exports.floatTime = floatTime;
    exports.intTime = intTime;
    exports.timestamp = timestamp;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/schema.js
var require_schema3 = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/yaml-1.1/schema.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var binary = require_binary();
    var bool = require_bool2();
    var float = require_float2();
    var int2 = require_int2();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var set = require_set();
    var timestamp = require_timestamp();
    var schema = [
      map.map,
      seq.seq,
      string.string,
      _null.nullTag,
      bool.trueTag,
      bool.falseTag,
      int2.intBin,
      int2.intOct,
      int2.int,
      int2.intHex,
      float.floatNaN,
      float.floatExp,
      float.float,
      binary.binary,
      merge.merge,
      omap.omap,
      pairs.pairs,
      set.set,
      timestamp.intTime,
      timestamp.floatTime,
      timestamp.timestamp
    ];
    exports.schema = schema;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/tags.js
var require_tags = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/tags.js"(exports) {
    "use strict";
    var map = require_map();
    var _null = require_null();
    var seq = require_seq();
    var string = require_string();
    var bool = require_bool();
    var float = require_float();
    var int2 = require_int();
    var schema = require_schema();
    var schema$1 = require_schema2();
    var binary = require_binary();
    var merge = require_merge();
    var omap = require_omap();
    var pairs = require_pairs();
    var schema$2 = require_schema3();
    var set = require_set();
    var timestamp = require_timestamp();
    var schemas = /* @__PURE__ */ new Map([
      ["core", schema.schema],
      ["failsafe", [map.map, seq.seq, string.string]],
      ["json", schema$1.schema],
      ["yaml11", schema$2.schema],
      ["yaml-1.1", schema$2.schema]
    ]);
    var tagsByName = {
      binary: binary.binary,
      bool: bool.boolTag,
      float: float.float,
      floatExp: float.floatExp,
      floatNaN: float.floatNaN,
      floatTime: timestamp.floatTime,
      int: int2.int,
      intHex: int2.intHex,
      intOct: int2.intOct,
      intTime: timestamp.intTime,
      map: map.map,
      merge: merge.merge,
      null: _null.nullTag,
      omap: omap.omap,
      pairs: pairs.pairs,
      seq: seq.seq,
      set: set.set,
      timestamp: timestamp.timestamp
    };
    var coreKnownTags = {
      "tag:yaml.org,2002:binary": binary.binary,
      "tag:yaml.org,2002:merge": merge.merge,
      "tag:yaml.org,2002:omap": omap.omap,
      "tag:yaml.org,2002:pairs": pairs.pairs,
      "tag:yaml.org,2002:set": set.set,
      "tag:yaml.org,2002:timestamp": timestamp.timestamp
    };
    function getTags(customTags, schemaName, addMergeTag) {
      const schemaTags = schemas.get(schemaName);
      if (schemaTags && !customTags) {
        return addMergeTag && !schemaTags.includes(merge.merge) ? schemaTags.concat(merge.merge) : schemaTags.slice();
      }
      let tags = schemaTags;
      if (!tags) {
        if (Array.isArray(customTags))
          tags = [];
        else {
          const keys = Array.from(schemas.keys()).filter((key) => key !== "yaml11").map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown schema "${schemaName}"; use one of ${keys} or define customTags array`);
        }
      }
      if (Array.isArray(customTags)) {
        for (const tag of customTags)
          tags = tags.concat(tag);
      } else if (typeof customTags === "function") {
        tags = customTags(tags.slice());
      }
      if (addMergeTag)
        tags = tags.concat(merge.merge);
      return tags.reduce((tags2, tag) => {
        const tagObj = typeof tag === "string" ? tagsByName[tag] : tag;
        if (!tagObj) {
          const tagName = JSON.stringify(tag);
          const keys = Object.keys(tagsByName).map((key) => JSON.stringify(key)).join(", ");
          throw new Error(`Unknown custom tag ${tagName}; use one of ${keys}`);
        }
        if (!tags2.includes(tagObj))
          tags2.push(tagObj);
        return tags2;
      }, []);
    }
    exports.coreKnownTags = coreKnownTags;
    exports.getTags = getTags;
  }
});

// ../workshop-m1/node_modules/yaml/dist/schema/Schema.js
var require_Schema = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/schema/Schema.js"(exports) {
    "use strict";
    var identity = require_identity();
    var map = require_map();
    var seq = require_seq();
    var string = require_string();
    var tags = require_tags();
    var sortMapEntriesByKey = (a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    var Schema = class _Schema {
      constructor({ compat, customTags, merge, resolveKnownTags, schema, sortMapEntries, toStringDefaults }) {
        this.compat = Array.isArray(compat) ? tags.getTags(compat, "compat") : compat ? tags.getTags(null, compat) : null;
        this.name = typeof schema === "string" && schema || "core";
        this.knownTags = resolveKnownTags ? tags.coreKnownTags : {};
        this.tags = tags.getTags(customTags, this.name, merge);
        this.toStringOptions = toStringDefaults ?? null;
        Object.defineProperty(this, identity.MAP, { value: map.map });
        Object.defineProperty(this, identity.SCALAR, { value: string.string });
        Object.defineProperty(this, identity.SEQ, { value: seq.seq });
        this.sortMapEntries = typeof sortMapEntries === "function" ? sortMapEntries : sortMapEntries === true ? sortMapEntriesByKey : null;
      }
      clone() {
        const copy = Object.create(_Schema.prototype, Object.getOwnPropertyDescriptors(this));
        copy.tags = this.tags.slice();
        return copy;
      }
    };
    exports.Schema = Schema;
  }
});

// ../workshop-m1/node_modules/yaml/dist/stringify/stringifyDocument.js
var require_stringifyDocument = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/stringify/stringifyDocument.js"(exports) {
    "use strict";
    var identity = require_identity();
    var stringify = require_stringify();
    var stringifyComment = require_stringifyComment();
    function stringifyDocument(doc, options2) {
      const lines = [];
      let hasDirectives = options2.directives === true;
      if (options2.directives !== false && doc.directives) {
        const dir = doc.directives.toString(doc);
        if (dir) {
          lines.push(dir);
          hasDirectives = true;
        } else if (doc.directives.docStart)
          hasDirectives = true;
      }
      if (hasDirectives)
        lines.push("---");
      const ctx = stringify.createStringifyContext(doc, options2);
      const { commentString } = ctx.options;
      if (doc.commentBefore) {
        if (lines.length !== 1)
          lines.unshift("");
        const cs = commentString(doc.commentBefore);
        lines.unshift(stringifyComment.indentComment(cs, ""));
      }
      let chompKeep = false;
      let contentComment = null;
      if (doc.contents) {
        if (identity.isNode(doc.contents)) {
          if (doc.contents.spaceBefore && hasDirectives)
            lines.push("");
          if (doc.contents.commentBefore) {
            const cs = commentString(doc.contents.commentBefore);
            lines.push(stringifyComment.indentComment(cs, ""));
          }
          ctx.forceBlockIndent = !!doc.comment;
          contentComment = doc.contents.comment;
        }
        const onChompKeep = contentComment ? void 0 : () => chompKeep = true;
        let body = stringify.stringify(doc.contents, ctx, () => contentComment = null, onChompKeep);
        if (contentComment)
          body += stringifyComment.lineComment(body, "", commentString(contentComment));
        if ((body[0] === "|" || body[0] === ">") && lines[lines.length - 1] === "---") {
          lines[lines.length - 1] = `--- ${body}`;
        } else
          lines.push(body);
      } else {
        lines.push(stringify.stringify(doc.contents, ctx));
      }
      if (doc.directives?.docEnd) {
        if (doc.comment) {
          const cs = commentString(doc.comment);
          if (cs.includes("\n")) {
            lines.push("...");
            lines.push(stringifyComment.indentComment(cs, ""));
          } else {
            lines.push(`... ${cs}`);
          }
        } else {
          lines.push("...");
        }
      } else {
        let dc = doc.comment;
        if (dc && chompKeep)
          dc = dc.replace(/^\n+/, "");
        if (dc) {
          if ((!chompKeep || contentComment) && lines[lines.length - 1] !== "")
            lines.push("");
          lines.push(stringifyComment.indentComment(commentString(dc), ""));
        }
      }
      return lines.join("\n") + "\n";
    }
    exports.stringifyDocument = stringifyDocument;
  }
});

// ../workshop-m1/node_modules/yaml/dist/doc/Document.js
var require_Document = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/doc/Document.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var Collection = require_Collection();
    var identity = require_identity();
    var Pair = require_Pair();
    var toJS = require_toJS();
    var Schema = require_Schema();
    var stringifyDocument = require_stringifyDocument();
    var anchors = require_anchors();
    var applyReviver = require_applyReviver();
    var createNode = require_createNode();
    var directives = require_directives();
    var Document = class _Document {
      constructor(value, replacer, options2) {
        this.commentBefore = null;
        this.comment = null;
        this.errors = [];
        this.warnings = [];
        Object.defineProperty(this, identity.NODE_TYPE, { value: identity.DOC });
        let _replacer = null;
        if (typeof replacer === "function" || Array.isArray(replacer)) {
          _replacer = replacer;
        } else if (options2 === void 0 && replacer) {
          options2 = replacer;
          replacer = void 0;
        }
        const opt = Object.assign({
          intAsBigInt: false,
          keepSourceTokens: false,
          logLevel: "warn",
          prettyErrors: true,
          strict: true,
          stringKeys: false,
          uniqueKeys: true,
          version: "1.2"
        }, options2);
        this.options = opt;
        let { version } = opt;
        if (options2?._directives) {
          this.directives = options2._directives.atDocument();
          if (this.directives.yaml.explicit)
            version = this.directives.yaml.version;
        } else
          this.directives = new directives.Directives({ version });
        this.setSchema(version, options2);
        this.contents = value === void 0 ? null : this.createNode(value, _replacer, options2);
      }
      /**
       * Create a deep copy of this Document and its contents.
       *
       * Custom Node values that inherit from `Object` still refer to their original instances.
       */
      clone() {
        const copy = Object.create(_Document.prototype, {
          [identity.NODE_TYPE]: { value: identity.DOC }
        });
        copy.commentBefore = this.commentBefore;
        copy.comment = this.comment;
        copy.errors = this.errors.slice();
        copy.warnings = this.warnings.slice();
        copy.options = Object.assign({}, this.options);
        if (this.directives)
          copy.directives = this.directives.clone();
        copy.schema = this.schema.clone();
        copy.contents = identity.isNode(this.contents) ? this.contents.clone(copy.schema) : this.contents;
        if (this.range)
          copy.range = this.range.slice();
        return copy;
      }
      /** Adds a value to the document. */
      add(value) {
        if (assertCollection(this.contents))
          this.contents.add(value);
      }
      /** Adds a value to the document. */
      addIn(path4, value) {
        if (assertCollection(this.contents))
          this.contents.addIn(path4, value);
      }
      /**
       * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
       *
       * If `node` already has an anchor, `name` is ignored.
       * Otherwise, the `node.anchor` value will be set to `name`,
       * or if an anchor with that name is already present in the document,
       * `name` will be used as a prefix for a new unique anchor.
       * If `name` is undefined, the generated anchor will use 'a' as a prefix.
       */
      createAlias(node, name2) {
        if (!node.anchor) {
          const prev = anchors.anchorNames(this);
          node.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          !name2 || prev.has(name2) ? anchors.findNewAnchor(name2 || "a", prev) : name2;
        }
        return new Alias.Alias(node.anchor);
      }
      createNode(value, replacer, options2) {
        let _replacer = void 0;
        if (typeof replacer === "function") {
          value = replacer.call({ "": value }, "", value);
          _replacer = replacer;
        } else if (Array.isArray(replacer)) {
          const keyToStr = (v) => typeof v === "number" || v instanceof String || v instanceof Number;
          const asStr = replacer.filter(keyToStr).map(String);
          if (asStr.length > 0)
            replacer = replacer.concat(asStr);
          _replacer = replacer;
        } else if (options2 === void 0 && replacer) {
          options2 = replacer;
          replacer = void 0;
        }
        const { aliasDuplicateObjects, anchorPrefix, flow, keepUndefined, onTagObj, tag } = options2 ?? {};
        const { onAnchor, setAnchors, sourceObjects } = anchors.createNodeAnchors(
          this,
          // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
          anchorPrefix || "a"
        );
        const ctx = {
          aliasDuplicateObjects: aliasDuplicateObjects ?? true,
          keepUndefined: keepUndefined ?? false,
          onAnchor,
          onTagObj,
          replacer: _replacer,
          schema: this.schema,
          sourceObjects
        };
        const node = createNode.createNode(value, tag, ctx);
        if (flow && identity.isCollection(node))
          node.flow = true;
        setAnchors();
        return node;
      }
      /**
       * Convert a key and a value into a `Pair` using the current schema,
       * recursively wrapping all values as `Scalar` or `Collection` nodes.
       */
      createPair(key, value, options2 = {}) {
        const k = this.createNode(key, null, options2);
        const v = this.createNode(value, null, options2);
        return new Pair.Pair(k, v);
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      delete(key) {
        return assertCollection(this.contents) ? this.contents.delete(key) : false;
      }
      /**
       * Removes a value from the document.
       * @returns `true` if the item was found and removed.
       */
      deleteIn(path4) {
        if (Collection.isEmptyPath(path4)) {
          if (this.contents == null)
            return false;
          this.contents = null;
          return true;
        }
        return assertCollection(this.contents) ? this.contents.deleteIn(path4) : false;
      }
      /**
       * Returns item at `key`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      get(key, keepScalar) {
        return identity.isCollection(this.contents) ? this.contents.get(key, keepScalar) : void 0;
      }
      /**
       * Returns item at `path`, or `undefined` if not found. By default unwraps
       * scalar values from their surrounding node; to disable set `keepScalar` to
       * `true` (collections are always returned intact).
       */
      getIn(path4, keepScalar) {
        if (Collection.isEmptyPath(path4))
          return !keepScalar && identity.isScalar(this.contents) ? this.contents.value : this.contents;
        return identity.isCollection(this.contents) ? this.contents.getIn(path4, keepScalar) : void 0;
      }
      /**
       * Checks if the document includes a value with the key `key`.
       */
      has(key) {
        return identity.isCollection(this.contents) ? this.contents.has(key) : false;
      }
      /**
       * Checks if the document includes a value at `path`.
       */
      hasIn(path4) {
        if (Collection.isEmptyPath(path4))
          return this.contents !== void 0;
        return identity.isCollection(this.contents) ? this.contents.hasIn(path4) : false;
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      set(key, value) {
        if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, [key], value);
        } else if (assertCollection(this.contents)) {
          this.contents.set(key, value);
        }
      }
      /**
       * Sets a value in this document. For `!!set`, `value` needs to be a
       * boolean to add/remove the item from the set.
       */
      setIn(path4, value) {
        if (Collection.isEmptyPath(path4)) {
          this.contents = value;
        } else if (this.contents == null) {
          this.contents = Collection.collectionFromPath(this.schema, Array.from(path4), value);
        } else if (assertCollection(this.contents)) {
          this.contents.setIn(path4, value);
        }
      }
      /**
       * Change the YAML version and schema used by the document.
       * A `null` version disables support for directives, explicit tags, anchors, and aliases.
       * It also requires the `schema` option to be given as a `Schema` instance value.
       *
       * Overrides all previously set schema options.
       */
      setSchema(version, options2 = {}) {
        if (typeof version === "number")
          version = String(version);
        let opt;
        switch (version) {
          case "1.1":
            if (this.directives)
              this.directives.yaml.version = "1.1";
            else
              this.directives = new directives.Directives({ version: "1.1" });
            opt = { resolveKnownTags: false, schema: "yaml-1.1" };
            break;
          case "1.2":
          case "next":
            if (this.directives)
              this.directives.yaml.version = version;
            else
              this.directives = new directives.Directives({ version });
            opt = { resolveKnownTags: true, schema: "core" };
            break;
          case null:
            if (this.directives)
              delete this.directives;
            opt = null;
            break;
          default: {
            const sv = JSON.stringify(version);
            throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${sv}`);
          }
        }
        if (options2.schema instanceof Object)
          this.schema = options2.schema;
        else if (opt)
          this.schema = new Schema.Schema(Object.assign(opt, options2));
        else
          throw new Error(`With a null YAML version, the { schema: Schema } option is required`);
      }
      // json & jsonArg are only used from toJSON()
      toJS({ json, jsonArg, mapAsMap, maxAliasCount, onAnchor, reviver } = {}) {
        const ctx = {
          anchors: /* @__PURE__ */ new Map(),
          doc: this,
          keep: !json,
          mapAsMap: mapAsMap === true,
          mapKeyWarned: false,
          maxAliasCount: typeof maxAliasCount === "number" ? maxAliasCount : 100
        };
        const res = toJS.toJS(this.contents, jsonArg ?? "", ctx);
        if (typeof onAnchor === "function")
          for (const { count, res: res2 } of ctx.anchors.values())
            onAnchor(res2, count);
        return typeof reviver === "function" ? applyReviver.applyReviver(reviver, { "": res }, "", res) : res;
      }
      /**
       * A JSON representation of the document `contents`.
       *
       * @param jsonArg Used by `JSON.stringify` to indicate the array index or
       *   property name.
       */
      toJSON(jsonArg, onAnchor) {
        return this.toJS({ json: true, jsonArg, mapAsMap: false, onAnchor });
      }
      /** A YAML representation of the document. */
      toString(options2 = {}) {
        if (this.errors.length > 0)
          throw new Error("Document with errors cannot be stringified");
        if ("indent" in options2 && (!Number.isInteger(options2.indent) || Number(options2.indent) <= 0)) {
          const s = JSON.stringify(options2.indent);
          throw new Error(`"indent" option must be a positive integer, not ${s}`);
        }
        return stringifyDocument.stringifyDocument(this, options2);
      }
    };
    function assertCollection(contents) {
      if (identity.isCollection(contents))
        return true;
      throw new Error("Expected a YAML collection as document contents");
    }
    exports.Document = Document;
  }
});

// ../workshop-m1/node_modules/yaml/dist/errors.js
var require_errors = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/errors.js"(exports) {
    "use strict";
    var YAMLError = class extends Error {
      constructor(name2, pos, code, message) {
        super();
        this.name = name2;
        this.code = code;
        this.message = message;
        this.pos = pos;
      }
    };
    var YAMLParseError = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLParseError", pos, code, message);
      }
    };
    var YAMLWarning = class extends YAMLError {
      constructor(pos, code, message) {
        super("YAMLWarning", pos, code, message);
      }
    };
    var prettifyError = (src, lc) => (error) => {
      if (error.pos[0] === -1)
        return;
      error.linePos = error.pos.map((pos) => lc.linePos(pos));
      const { line: line2, col } = error.linePos[0];
      error.message += ` at line ${line2}, column ${col}`;
      let ci = col - 1;
      let lineStr = src.substring(lc.lineStarts[line2 - 1], lc.lineStarts[line2]).replace(/[\n\r]+$/, "");
      if (ci >= 60 && lineStr.length > 80) {
        const trimStart = Math.min(ci - 39, lineStr.length - 79);
        lineStr = "\u2026" + lineStr.substring(trimStart);
        ci -= trimStart - 1;
      }
      if (lineStr.length > 80)
        lineStr = lineStr.substring(0, 79) + "\u2026";
      if (line2 > 1 && /^ *$/.test(lineStr.substring(0, ci))) {
        let prev = src.substring(lc.lineStarts[line2 - 2], lc.lineStarts[line2 - 1]);
        if (prev.length > 80)
          prev = prev.substring(0, 79) + "\u2026\n";
        lineStr = prev + lineStr;
      }
      if (/[^ ]/.test(lineStr)) {
        let count = 1;
        const end = error.linePos[1];
        if (end?.line === line2 && end.col > col) {
          count = Math.max(1, Math.min(end.col - col, 80 - ci));
        }
        const pointer = " ".repeat(ci) + "^".repeat(count);
        error.message += `:

${lineStr}
${pointer}
`;
      }
    };
    exports.YAMLError = YAMLError;
    exports.YAMLParseError = YAMLParseError;
    exports.YAMLWarning = YAMLWarning;
    exports.prettifyError = prettifyError;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/resolve-props.js
var require_resolve_props = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/resolve-props.js"(exports) {
    "use strict";
    function resolveProps(tokens, { flow, indicator, next, offset, onError, parentIndent, startOnNewline }) {
      let spaceBefore = false;
      let atNewline = startOnNewline;
      let hasSpace = startOnNewline;
      let comment = "";
      let commentSep = "";
      let hasNewline = false;
      let reqSpace = false;
      let tab = null;
      let anchor = null;
      let tag = null;
      let newlineAfterProp = null;
      let comma = null;
      let found = null;
      let start = null;
      for (const token of tokens) {
        if (reqSpace) {
          if (token.type !== "space" && token.type !== "newline" && token.type !== "comma")
            onError(token.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
          reqSpace = false;
        }
        if (tab) {
          if (atNewline && token.type !== "comment" && token.type !== "newline") {
            onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
          }
          tab = null;
        }
        switch (token.type) {
          case "space":
            if (!flow && (indicator !== "doc-start" || next?.type !== "flow-collection") && token.source.includes("	")) {
              tab = token;
            }
            hasSpace = true;
            break;
          case "comment": {
            if (!hasSpace)
              onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const cb = token.source.substring(1) || " ";
            if (!comment)
              comment = cb;
            else
              comment += commentSep + cb;
            commentSep = "";
            atNewline = false;
            break;
          }
          case "newline":
            if (atNewline) {
              if (comment)
                comment += token.source;
              else if (!found || indicator !== "seq-item-ind")
                spaceBefore = true;
            } else
              commentSep += token.source;
            atNewline = true;
            hasNewline = true;
            if (anchor || tag)
              newlineAfterProp = token;
            hasSpace = true;
            break;
          case "anchor":
            if (anchor)
              onError(token, "MULTIPLE_ANCHORS", "A node can have at most one anchor");
            if (token.source.endsWith(":"))
              onError(token.offset + token.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", true);
            anchor = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          case "tag": {
            if (tag)
              onError(token, "MULTIPLE_TAGS", "A node can have at most one tag");
            tag = token;
            start ?? (start = token.offset);
            atNewline = false;
            hasSpace = false;
            reqSpace = true;
            break;
          }
          case indicator:
            if (anchor || tag)
              onError(token, "BAD_PROP_ORDER", `Anchors and tags must be after the ${token.source} indicator`);
            if (found)
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.source} in ${flow ?? "collection"}`);
            found = token;
            atNewline = indicator === "seq-item-ind" || indicator === "explicit-key-ind";
            hasSpace = false;
            break;
          case "comma":
            if (flow) {
              if (comma)
                onError(token, "UNEXPECTED_TOKEN", `Unexpected , in ${flow}`);
              comma = token;
              atNewline = false;
              hasSpace = false;
              break;
            }
          // else fallthrough
          default:
            onError(token, "UNEXPECTED_TOKEN", `Unexpected ${token.type} token`);
            atNewline = false;
            hasSpace = false;
        }
      }
      const last = tokens[tokens.length - 1];
      const end = last ? last.offset + last.source.length : offset;
      if (reqSpace && next && next.type !== "space" && next.type !== "newline" && next.type !== "comma" && (next.type !== "scalar" || next.source !== "")) {
        onError(next.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space");
      }
      if (tab && (atNewline && tab.indent <= parentIndent || next?.type === "block-map" || next?.type === "block-seq"))
        onError(tab, "TAB_AS_INDENT", "Tabs are not allowed as indentation");
      return {
        comma,
        found,
        spaceBefore,
        comment,
        hasNewline,
        anchor,
        tag,
        newlineAfterProp,
        end,
        start: start ?? end
      };
    }
    exports.resolveProps = resolveProps;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/util-contains-newline.js
var require_util_contains_newline = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/util-contains-newline.js"(exports) {
    "use strict";
    function containsNewline(key) {
      if (!key)
        return null;
      switch (key.type) {
        case "alias":
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          if (key.source.includes("\n"))
            return true;
          if (key.end) {
            for (const st of key.end)
              if (st.type === "newline")
                return true;
          }
          return false;
        case "flow-collection":
          for (const it of key.items) {
            for (const st of it.start)
              if (st.type === "newline")
                return true;
            if (it.sep) {
              for (const st of it.sep)
                if (st.type === "newline")
                  return true;
            }
            if (containsNewline(it.key) || containsNewline(it.value))
              return true;
          }
          return false;
        default:
          return true;
      }
    }
    exports.containsNewline = containsNewline;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/util-flow-indent-check.js
var require_util_flow_indent_check = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/util-flow-indent-check.js"(exports) {
    "use strict";
    var utilContainsNewline = require_util_contains_newline();
    function flowIndentCheck(indent, fc, onError) {
      if (fc?.type === "flow-collection") {
        const end = fc.end[0];
        if (end.indent === indent && (end.source === "]" || end.source === "}") && utilContainsNewline.containsNewline(fc)) {
          const msg2 = "Flow end indicator should be more indented than parent";
          onError(end, "BAD_INDENT", msg2, true);
        }
      }
    }
    exports.flowIndentCheck = flowIndentCheck;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/util-map-includes.js
var require_util_map_includes = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/util-map-includes.js"(exports) {
    "use strict";
    var identity = require_identity();
    function mapIncludes(ctx, items, search) {
      const { uniqueKeys } = ctx.options;
      if (uniqueKeys === false)
        return false;
      const isEqual = typeof uniqueKeys === "function" ? uniqueKeys : (a, b) => a === b || identity.isScalar(a) && identity.isScalar(b) && a.value === b.value;
      return items.some((pair) => isEqual(pair.key, search));
    }
    exports.mapIncludes = mapIncludes;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/resolve-block-map.js
var require_resolve_block_map = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/resolve-block-map.js"(exports) {
    "use strict";
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    var utilMapIncludes = require_util_map_includes();
    var startColMsg = "All mapping items must start at the same column";
    function resolveBlockMap({ composeNode, composeEmptyNode }, ctx, bm, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLMap.YAMLMap;
      const map = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      let offset = bm.offset;
      let commentEnd = null;
      for (const collItem of bm.items) {
        const { start, key, sep, value } = collItem;
        const keyProps = resolveProps.resolveProps(start, {
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: bm.indent,
          startOnNewline: true
        });
        const implicitKey = !keyProps.found;
        if (implicitKey) {
          if (key) {
            if (key.type === "block-seq")
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key");
            else if ("indent" in key && key.indent !== bm.indent)
              onError(offset, "BAD_INDENT", startColMsg);
          }
          if (!keyProps.anchor && !keyProps.tag && !sep) {
            commentEnd = keyProps.end;
            if (keyProps.comment) {
              if (map.comment)
                map.comment += "\n" + keyProps.comment;
              else
                map.comment = keyProps.comment;
            }
            continue;
          }
          if (keyProps.newlineAfterProp || utilContainsNewline.containsNewline(key)) {
            onError(key ?? start[start.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
          }
        } else if (keyProps.found?.indent !== bm.indent) {
          onError(offset, "BAD_INDENT", startColMsg);
        }
        ctx.atKey = true;
        const keyStart = keyProps.end;
        const keyNode = key ? composeNode(ctx, key, keyProps, onError) : composeEmptyNode(ctx, keyStart, start, null, keyProps, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bm.indent, key, onError);
        ctx.atKey = false;
        if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
          onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
        const valueProps = resolveProps.resolveProps(sep ?? [], {
          indicator: "map-value-ind",
          next: value,
          offset: keyNode.range[2],
          onError,
          parentIndent: bm.indent,
          startOnNewline: !key || key.type === "block-scalar"
        });
        offset = valueProps.end;
        if (valueProps.found) {
          if (implicitKey) {
            if (value?.type === "block-map" && !valueProps.hasNewline)
              onError(offset, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings");
            if (ctx.options.strict && keyProps.start < valueProps.found.offset - 1024)
              onError(keyNode.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key");
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : composeEmptyNode(ctx, offset, sep, null, valueProps, onError);
          if (ctx.schema.compat)
            utilFlowIndentCheck.flowIndentCheck(bm.indent, value, onError);
          offset = valueNode.range[2];
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        } else {
          if (implicitKey)
            onError(keyNode.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values");
          if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          map.items.push(pair);
        }
      }
      if (commentEnd && commentEnd < offset)
        onError(commentEnd, "IMPOSSIBLE", "Map comment with trailing content");
      map.range = [bm.offset, offset, commentEnd ?? offset];
      return map;
    }
    exports.resolveBlockMap = resolveBlockMap;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/resolve-block-seq.js
var require_resolve_block_seq = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/resolve-block-seq.js"(exports) {
    "use strict";
    var YAMLSeq = require_YAMLSeq();
    var resolveProps = require_resolve_props();
    var utilFlowIndentCheck = require_util_flow_indent_check();
    function resolveBlockSeq({ composeNode, composeEmptyNode }, ctx, bs, onError, tag) {
      const NodeClass = tag?.nodeClass ?? YAMLSeq.YAMLSeq;
      const seq = new NodeClass(ctx.schema);
      if (ctx.atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = bs.offset;
      let commentEnd = null;
      for (const { start, value } of bs.items) {
        const props = resolveProps.resolveProps(start, {
          indicator: "seq-item-ind",
          next: value,
          offset,
          onError,
          parentIndent: bs.indent,
          startOnNewline: true
        });
        if (!props.found) {
          if (props.anchor || props.tag || value) {
            if (value?.type === "block-seq")
              onError(props.end, "BAD_INDENT", "All sequence items must start at the same column");
            else
              onError(offset, "MISSING_CHAR", "Sequence item without - indicator");
          } else {
            commentEnd = props.end;
            if (props.comment)
              seq.comment = props.comment;
            continue;
          }
        }
        const node = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, start, null, props, onError);
        if (ctx.schema.compat)
          utilFlowIndentCheck.flowIndentCheck(bs.indent, value, onError);
        offset = node.range[2];
        seq.items.push(node);
      }
      seq.range = [bs.offset, offset, commentEnd ?? offset];
      return seq;
    }
    exports.resolveBlockSeq = resolveBlockSeq;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/resolve-end.js
var require_resolve_end = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/resolve-end.js"(exports) {
    "use strict";
    function resolveEnd(end, offset, reqSpace, onError) {
      let comment = "";
      if (end) {
        let hasSpace = false;
        let sep = "";
        for (const token of end) {
          const { source, type } = token;
          switch (type) {
            case "space":
              hasSpace = true;
              break;
            case "comment": {
              if (reqSpace && !hasSpace)
                onError(token, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
              const cb = source.substring(1) || " ";
              if (!comment)
                comment = cb;
              else
                comment += sep + cb;
              sep = "";
              break;
            }
            case "newline":
              if (comment)
                sep += source;
              hasSpace = true;
              break;
            default:
              onError(token, "UNEXPECTED_TOKEN", `Unexpected ${type} at node end`);
          }
          offset += source.length;
        }
      }
      return { comment, offset };
    }
    exports.resolveEnd = resolveEnd;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/resolve-flow-collection.js
var require_resolve_flow_collection = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/resolve-flow-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Pair = require_Pair();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    var utilContainsNewline = require_util_contains_newline();
    var utilMapIncludes = require_util_map_includes();
    var blockMsg = "Block collections are not allowed within flow collections";
    var isBlock = (token) => token && (token.type === "block-map" || token.type === "block-seq");
    function resolveFlowCollection({ composeNode, composeEmptyNode }, ctx, fc, onError, tag) {
      const isMap = fc.start.source === "{";
      const fcName = isMap ? "flow map" : "flow sequence";
      const NodeClass = tag?.nodeClass ?? (isMap ? YAMLMap.YAMLMap : YAMLSeq.YAMLSeq);
      const coll = new NodeClass(ctx.schema);
      coll.flow = true;
      const atRoot = ctx.atRoot;
      if (atRoot)
        ctx.atRoot = false;
      if (ctx.atKey)
        ctx.atKey = false;
      let offset = fc.offset + fc.start.source.length;
      for (let i = 0; i < fc.items.length; ++i) {
        const collItem = fc.items[i];
        const { start, key, sep, value } = collItem;
        const props = resolveProps.resolveProps(start, {
          flow: fcName,
          indicator: "explicit-key-ind",
          next: key ?? sep?.[0],
          offset,
          onError,
          parentIndent: fc.indent,
          startOnNewline: false
        });
        if (!props.found) {
          if (!props.anchor && !props.tag && !sep && !value) {
            if (i === 0 && props.comma)
              onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
            else if (i < fc.items.length - 1)
              onError(props.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${fcName}`);
            if (props.comment) {
              if (coll.comment)
                coll.comment += "\n" + props.comment;
              else
                coll.comment = props.comment;
            }
            offset = props.end;
            continue;
          }
          if (!isMap && ctx.options.strict && utilContainsNewline.containsNewline(key))
            onError(
              key,
              // checked by containsNewline()
              "MULTILINE_IMPLICIT_KEY",
              "Implicit keys of flow sequence pairs need to be on a single line"
            );
        }
        if (i === 0) {
          if (props.comma)
            onError(props.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${fcName}`);
        } else {
          if (!props.comma)
            onError(props.start, "MISSING_CHAR", `Missing , between ${fcName} items`);
          if (props.comment) {
            let prevItemComment = "";
            loop: for (const st of start) {
              switch (st.type) {
                case "comma":
                case "space":
                  break;
                case "comment":
                  prevItemComment = st.source.substring(1);
                  break loop;
                default:
                  break loop;
              }
            }
            if (prevItemComment) {
              let prev = coll.items[coll.items.length - 1];
              if (identity.isPair(prev))
                prev = prev.value ?? prev.key;
              if (prev.comment)
                prev.comment += "\n" + prevItemComment;
              else
                prev.comment = prevItemComment;
              props.comment = props.comment.substring(prevItemComment.length + 1);
            }
          }
        }
        if (!isMap && !sep && !props.found) {
          const valueNode = value ? composeNode(ctx, value, props, onError) : composeEmptyNode(ctx, props.end, sep, null, props, onError);
          coll.items.push(valueNode);
          offset = valueNode.range[2];
          if (isBlock(value))
            onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
        } else {
          ctx.atKey = true;
          const keyStart = props.end;
          const keyNode = key ? composeNode(ctx, key, props, onError) : composeEmptyNode(ctx, keyStart, start, null, props, onError);
          if (isBlock(key))
            onError(keyNode.range, "BLOCK_IN_FLOW", blockMsg);
          ctx.atKey = false;
          const valueProps = resolveProps.resolveProps(sep ?? [], {
            flow: fcName,
            indicator: "map-value-ind",
            next: value,
            offset: keyNode.range[2],
            onError,
            parentIndent: fc.indent,
            startOnNewline: false
          });
          if (valueProps.found) {
            if (!isMap && !props.found && ctx.options.strict) {
              if (sep)
                for (const st of sep) {
                  if (st === valueProps.found)
                    break;
                  if (st.type === "newline") {
                    onError(st, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                    break;
                  }
                }
              if (props.start < valueProps.found.offset - 1024)
                onError(valueProps.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
            }
          } else if (value) {
            if ("source" in value && value.source?.[0] === ":")
              onError(value, "MISSING_CHAR", `Missing space after : in ${fcName}`);
            else
              onError(valueProps.start, "MISSING_CHAR", `Missing , or : between ${fcName} items`);
          }
          const valueNode = value ? composeNode(ctx, value, valueProps, onError) : valueProps.found ? composeEmptyNode(ctx, valueProps.end, sep, null, valueProps, onError) : null;
          if (valueNode) {
            if (isBlock(value))
              onError(valueNode.range, "BLOCK_IN_FLOW", blockMsg);
          } else if (valueProps.comment) {
            if (keyNode.comment)
              keyNode.comment += "\n" + valueProps.comment;
            else
              keyNode.comment = valueProps.comment;
          }
          const pair = new Pair.Pair(keyNode, valueNode);
          if (ctx.options.keepSourceTokens)
            pair.srcToken = collItem;
          if (isMap) {
            const map = coll;
            if (utilMapIncludes.mapIncludes(ctx, map.items, keyNode))
              onError(keyStart, "DUPLICATE_KEY", "Map keys must be unique");
            map.items.push(pair);
          } else {
            const map = new YAMLMap.YAMLMap(ctx.schema);
            map.flow = true;
            map.items.push(pair);
            const endRange = (valueNode ?? keyNode).range;
            map.range = [keyNode.range[0], endRange[1], endRange[2]];
            coll.items.push(map);
          }
          offset = valueNode ? valueNode.range[2] : valueProps.end;
        }
      }
      const expectedEnd = isMap ? "}" : "]";
      const [ce, ...ee] = fc.end;
      let cePos = offset;
      if (ce?.source === expectedEnd)
        cePos = ce.offset + ce.source.length;
      else {
        const name2 = fcName[0].toUpperCase() + fcName.substring(1);
        const msg2 = atRoot ? `${name2} must end with a ${expectedEnd}` : `${name2} in block collection must be sufficiently indented and end with a ${expectedEnd}`;
        onError(offset, atRoot ? "MISSING_CHAR" : "BAD_INDENT", msg2);
        if (ce && ce.source.length !== 1)
          ee.unshift(ce);
      }
      if (ee.length > 0) {
        const end = resolveEnd.resolveEnd(ee, cePos, ctx.options.strict, onError);
        if (end.comment) {
          if (coll.comment)
            coll.comment += "\n" + end.comment;
          else
            coll.comment = end.comment;
        }
        coll.range = [fc.offset, cePos, end.offset];
      } else {
        coll.range = [fc.offset, cePos, cePos];
      }
      return coll;
    }
    exports.resolveFlowCollection = resolveFlowCollection;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/compose-collection.js
var require_compose_collection = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/compose-collection.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var resolveBlockMap = require_resolve_block_map();
    var resolveBlockSeq = require_resolve_block_seq();
    var resolveFlowCollection = require_resolve_flow_collection();
    function resolveCollection(CN, ctx, token, onError, tagName, tag) {
      const coll = token.type === "block-map" ? resolveBlockMap.resolveBlockMap(CN, ctx, token, onError, tag) : token.type === "block-seq" ? resolveBlockSeq.resolveBlockSeq(CN, ctx, token, onError, tag) : resolveFlowCollection.resolveFlowCollection(CN, ctx, token, onError, tag);
      const Coll = coll.constructor;
      if (tagName === "!" || tagName === Coll.tagName) {
        coll.tag = Coll.tagName;
        return coll;
      }
      if (tagName)
        coll.tag = tagName;
      return coll;
    }
    function composeCollection(CN, ctx, token, props, onError) {
      const tagToken = props.tag;
      const tagName = !tagToken ? null : ctx.directives.tagName(tagToken.source, (msg2) => onError(tagToken, "TAG_RESOLVE_FAILED", msg2));
      if (token.type === "block-seq") {
        const { anchor, newlineAfterProp: nl } = props;
        const lastProp = anchor && tagToken ? anchor.offset > tagToken.offset ? anchor : tagToken : anchor ?? tagToken;
        if (lastProp && (!nl || nl.offset < lastProp.offset)) {
          const message = "Missing newline after block sequence props";
          onError(lastProp, "MISSING_CHAR", message);
        }
      }
      const expType = token.type === "block-map" ? "map" : token.type === "block-seq" ? "seq" : token.start.source === "{" ? "map" : "seq";
      if (!tagToken || !tagName || tagName === "!" || tagName === YAMLMap.YAMLMap.tagName && expType === "map" || tagName === YAMLSeq.YAMLSeq.tagName && expType === "seq") {
        return resolveCollection(CN, ctx, token, onError, tagName);
      }
      let tag = ctx.schema.tags.find((t) => t.tag === tagName && t.collection === expType);
      if (!tag) {
        const kt = ctx.schema.knownTags[tagName];
        if (kt?.collection === expType) {
          ctx.schema.tags.push(Object.assign({}, kt, { default: false }));
          tag = kt;
        } else {
          if (kt) {
            onError(tagToken, "BAD_COLLECTION_TYPE", `${kt.tag} used for ${expType} collection, but expects ${kt.collection ?? "scalar"}`, true);
          } else {
            onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, true);
          }
          return resolveCollection(CN, ctx, token, onError, tagName);
        }
      }
      const coll = resolveCollection(CN, ctx, token, onError, tagName, tag);
      const res = tag.resolve?.(coll, (msg2) => onError(tagToken, "TAG_RESOLVE_FAILED", msg2), ctx.options) ?? coll;
      const node = identity.isNode(res) ? res : new Scalar.Scalar(res);
      node.range = coll.range;
      node.tag = tagName;
      if (tag?.format)
        node.format = tag.format;
      return node;
    }
    exports.composeCollection = composeCollection;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/resolve-block-scalar.js
var require_resolve_block_scalar = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/resolve-block-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    function resolveBlockScalar(ctx, scalar, onError) {
      const start = scalar.offset;
      const header = parseBlockScalarHeader(scalar, ctx.options.strict, onError);
      if (!header)
        return { value: "", type: null, comment: "", range: [start, start, start] };
      const type = header.mode === ">" ? Scalar.Scalar.BLOCK_FOLDED : Scalar.Scalar.BLOCK_LITERAL;
      const lines = scalar.source ? splitLines(scalar.source) : [];
      let chompStart = lines.length;
      for (let i = lines.length - 1; i >= 0; --i) {
        const content = lines[i][1];
        if (content === "" || content === "\r")
          chompStart = i;
        else
          break;
      }
      if (chompStart === 0) {
        const value2 = header.chomp === "+" && lines.length > 0 ? "\n".repeat(Math.max(1, lines.length - 1)) : "";
        let end2 = start + header.length;
        if (scalar.source)
          end2 += scalar.source.length;
        return { value: value2, type, comment: header.comment, range: [start, end2, end2] };
      }
      let trimIndent = scalar.indent + header.indent;
      let offset = scalar.offset + header.length;
      let contentStart = 0;
      for (let i = 0; i < chompStart; ++i) {
        const [indent, content] = lines[i];
        if (content === "" || content === "\r") {
          if (header.indent === 0 && indent.length > trimIndent)
            trimIndent = indent.length;
        } else {
          if (indent.length < trimIndent) {
            const message = "Block scalars with more-indented leading empty lines must use an explicit indentation indicator";
            onError(offset + indent.length, "MISSING_CHAR", message);
          }
          if (header.indent === 0)
            trimIndent = indent.length;
          contentStart = i;
          if (trimIndent === 0 && !ctx.atRoot) {
            const message = "Block scalar values in collections must be indented";
            onError(offset, "BAD_INDENT", message);
          }
          break;
        }
        offset += indent.length + content.length + 1;
      }
      for (let i = lines.length - 1; i >= chompStart; --i) {
        if (lines[i][0].length > trimIndent)
          chompStart = i + 1;
      }
      let value = "";
      let sep = "";
      let prevMoreIndented = false;
      for (let i = 0; i < contentStart; ++i)
        value += lines[i][0].slice(trimIndent) + "\n";
      for (let i = contentStart; i < chompStart; ++i) {
        let [indent, content] = lines[i];
        offset += indent.length + content.length + 1;
        const crlf = content[content.length - 1] === "\r";
        if (crlf)
          content = content.slice(0, -1);
        if (content && indent.length < trimIndent) {
          const src = header.indent ? "explicit indentation indicator" : "first line";
          const message = `Block scalar lines must not be less indented than their ${src}`;
          onError(offset - content.length - (crlf ? 2 : 1), "BAD_INDENT", message);
          indent = "";
        }
        if (type === Scalar.Scalar.BLOCK_LITERAL) {
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
        } else if (indent.length > trimIndent || content[0] === "	") {
          if (sep === " ")
            sep = "\n";
          else if (!prevMoreIndented && sep === "\n")
            sep = "\n\n";
          value += sep + indent.slice(trimIndent) + content;
          sep = "\n";
          prevMoreIndented = true;
        } else if (content === "") {
          if (sep === "\n")
            value += "\n";
          else
            sep = "\n";
        } else {
          value += sep + content;
          sep = " ";
          prevMoreIndented = false;
        }
      }
      switch (header.chomp) {
        case "-":
          break;
        case "+":
          for (let i = chompStart; i < lines.length; ++i)
            value += "\n" + lines[i][0].slice(trimIndent);
          if (value[value.length - 1] !== "\n")
            value += "\n";
          break;
        default:
          value += "\n";
      }
      const end = start + header.length + scalar.source.length;
      return { value, type, comment: header.comment, range: [start, end, end] };
    }
    function parseBlockScalarHeader({ offset, props }, strict, onError) {
      if (props[0].type !== "block-scalar-header") {
        onError(props[0], "IMPOSSIBLE", "Block scalar header not found");
        return null;
      }
      const { source } = props[0];
      const mode = source[0];
      let indent = 0;
      let chomp = "";
      let error = -1;
      for (let i = 1; i < source.length; ++i) {
        const ch = source[i];
        if (!chomp && (ch === "-" || ch === "+"))
          chomp = ch;
        else {
          const n = Number(ch);
          if (!indent && n)
            indent = n;
          else if (error === -1)
            error = offset + i;
        }
      }
      if (error !== -1)
        onError(error, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${source}`);
      let hasSpace = false;
      let comment = "";
      let length = source.length;
      for (let i = 1; i < props.length; ++i) {
        const token = props[i];
        switch (token.type) {
          case "space":
            hasSpace = true;
          // fallthrough
          case "newline":
            length += token.source.length;
            break;
          case "comment":
            if (strict && !hasSpace) {
              const message = "Comments must be separated from other tokens by white space characters";
              onError(token, "MISSING_CHAR", message);
            }
            length += token.source.length;
            comment = token.source.substring(1);
            break;
          case "error":
            onError(token, "UNEXPECTED_TOKEN", token.message);
            length += token.source.length;
            break;
          /* istanbul ignore next should not happen */
          default: {
            const message = `Unexpected token in block scalar header: ${token.type}`;
            onError(token, "UNEXPECTED_TOKEN", message);
            const ts = token.source;
            if (ts && typeof ts === "string")
              length += ts.length;
          }
        }
      }
      return { mode, indent, chomp, comment, length };
    }
    function splitLines(source) {
      const split = source.split(/\n( *)/);
      const first = split[0];
      const m = first.match(/^( *)/);
      const line0 = m?.[1] ? [m[1], first.slice(m[1].length)] : ["", first];
      const lines = [line0];
      for (let i = 1; i < split.length; i += 2)
        lines.push([split[i], split[i + 1]]);
      return lines;
    }
    exports.resolveBlockScalar = resolveBlockScalar;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/resolve-flow-scalar.js
var require_resolve_flow_scalar = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/resolve-flow-scalar.js"(exports) {
    "use strict";
    var Scalar = require_Scalar();
    var resolveEnd = require_resolve_end();
    function resolveFlowScalar(scalar, strict, onError) {
      const { offset, type, source, end } = scalar;
      let _type;
      let value;
      const _onError = (rel, code, msg2) => onError(offset + rel, code, msg2);
      switch (type) {
        case "scalar":
          _type = Scalar.Scalar.PLAIN;
          value = plainValue(source, _onError);
          break;
        case "single-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_SINGLE;
          value = singleQuotedValue(source, _onError);
          break;
        case "double-quoted-scalar":
          _type = Scalar.Scalar.QUOTE_DOUBLE;
          value = doubleQuotedValue(source, _onError);
          break;
        /* istanbul ignore next should not happen */
        default:
          onError(scalar, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${type}`);
          return {
            value: "",
            type: null,
            comment: "",
            range: [offset, offset + source.length, offset + source.length]
          };
      }
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, strict, onError);
      return {
        value,
        type: _type,
        comment: re.comment,
        range: [offset, valueEnd, re.offset]
      };
    }
    function plainValue(source, onError) {
      let badChar = "";
      switch (source[0]) {
        /* istanbul ignore next should not happen */
        case "	":
          badChar = "a tab character";
          break;
        case ",":
          badChar = "flow indicator character ,";
          break;
        case "%":
          badChar = "directive indicator character %";
          break;
        case "|":
        case ">": {
          badChar = `block scalar indicator ${source[0]}`;
          break;
        }
        case "@":
        case "`": {
          badChar = `reserved character ${source[0]}`;
          break;
        }
      }
      if (badChar)
        onError(0, "BAD_SCALAR_START", `Plain value cannot start with ${badChar}`);
      return unfoldLines(source);
    }
    function singleQuotedValue(source, onError) {
      if (source[source.length - 1] !== "'" || source.length === 1)
        onError(source.length, "MISSING_CHAR", "Missing closing 'quote");
      return unfoldLines(source.slice(1, -1)).replace(/''/g, "'");
    }
    function unfoldLines(source) {
      const line2 = /(.*?)\r?\n/sy;
      let match = line2.exec(source);
      if (!match)
        return source;
      let trimEnd, trimBoth;
      try {
        trimEnd = new RegExp("(?<![ 	])[ 	]+$");
        trimBoth = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
      } catch {
        trimEnd = /[ \t]+$/;
        trimBoth = /^[ \t]+|[ \t]+$/g;
      }
      let res = match[1].replace(trimEnd, "");
      let sep = " ";
      let pos = line2.lastIndex;
      while (match = line2.exec(source)) {
        const lm = match[1].replace(trimBoth, "");
        if (lm === "") {
          if (sep === "\n")
            res += sep;
          else
            sep = "\n";
        } else {
          res += sep + lm;
          sep = " ";
        }
        pos = line2.lastIndex;
      }
      const last = /[ \t]*(.*)/sy;
      last.lastIndex = pos;
      match = last.exec(source);
      return res + sep + (match?.[1] ?? "");
    }
    function doubleQuotedValue(source, onError) {
      let res = "";
      for (let i = 1; i < source.length - 1; ++i) {
        const ch = source[i];
        if (ch === "\r" && source[i + 1] === "\n")
          continue;
        if (ch === "\n") {
          const { fold, offset } = foldNewline(source, i);
          res += fold;
          i = offset;
        } else if (ch === "\\") {
          let next = source[++i];
          const cc = escapeCodes[next];
          if (cc)
            res += cc;
          else if (next === "\n") {
            next = source[i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "\r" && source[i + 1] === "\n") {
            next = source[++i + 1];
            while (next === " " || next === "	")
              next = source[++i + 1];
          } else if (next === "x" || next === "u" || next === "U") {
            const length = next === "x" ? 2 : next === "u" ? 4 : 8;
            res += parseCharCode(source, i + 1, length, onError);
            i += length;
          } else {
            const raw = source.substr(i - 1, 2);
            onError(i - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
            res += raw;
          }
        } else if (ch === " " || ch === "	") {
          const wsStart = i;
          let next = source[i + 1];
          while (next === " " || next === "	")
            next = source[++i + 1];
          if (next !== "\n" && !(next === "\r" && source[i + 2] === "\n"))
            res += i > wsStart ? source.slice(wsStart, i + 1) : ch;
        } else {
          res += ch;
        }
      }
      if (source[source.length - 1] !== '"' || source.length === 1)
        onError(source.length, "MISSING_CHAR", 'Missing closing "quote');
      return res;
    }
    function foldNewline(source, offset) {
      let fold = "";
      let ch = source[offset + 1];
      while (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
        if (ch === "\r" && source[offset + 2] !== "\n")
          break;
        if (ch === "\n")
          fold += "\n";
        offset += 1;
        ch = source[offset + 1];
      }
      if (!fold)
        fold = " ";
      return { fold, offset };
    }
    var escapeCodes = {
      "0": "\0",
      // null character
      a: "\x07",
      // bell character
      b: "\b",
      // backspace
      e: "\x1B",
      // escape character
      f: "\f",
      // form feed
      n: "\n",
      // line feed
      r: "\r",
      // carriage return
      t: "	",
      // horizontal tab
      v: "\v",
      // vertical tab
      N: "\x85",
      // Unicode next line
      _: "\xA0",
      // Unicode non-breaking space
      L: "\u2028",
      // Unicode line separator
      P: "\u2029",
      // Unicode paragraph separator
      " ": " ",
      '"': '"',
      "/": "/",
      "\\": "\\",
      "	": "	"
    };
    function parseCharCode(source, offset, length, onError) {
      const cc = source.substr(offset, length);
      const ok = cc.length === length && /^[0-9a-fA-F]+$/.test(cc);
      const code = ok ? parseInt(cc, 16) : NaN;
      try {
        return String.fromCodePoint(code);
      } catch {
        const raw = source.substr(offset - 2, length + 2);
        onError(offset - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${raw}`);
        return raw;
      }
    }
    exports.resolveFlowScalar = resolveFlowScalar;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/compose-scalar.js
var require_compose_scalar = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/compose-scalar.js"(exports) {
    "use strict";
    var identity = require_identity();
    var Scalar = require_Scalar();
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    function composeScalar(ctx, token, tagToken, onError) {
      const { value, type, comment, range } = token.type === "block-scalar" ? resolveBlockScalar.resolveBlockScalar(ctx, token, onError) : resolveFlowScalar.resolveFlowScalar(token, ctx.options.strict, onError);
      const tagName = tagToken ? ctx.directives.tagName(tagToken.source, (msg2) => onError(tagToken, "TAG_RESOLVE_FAILED", msg2)) : null;
      let tag;
      if (ctx.options.stringKeys && ctx.atKey) {
        tag = ctx.schema[identity.SCALAR];
      } else if (tagName)
        tag = findScalarTagByName(ctx.schema, value, tagName, tagToken, onError);
      else if (token.type === "scalar")
        tag = findScalarTagByTest(ctx, value, token, onError);
      else
        tag = ctx.schema[identity.SCALAR];
      let scalar;
      try {
        const res = tag.resolve(value, (msg2) => onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg2), ctx.options);
        scalar = identity.isScalar(res) ? res : new Scalar.Scalar(res);
      } catch (error) {
        const msg2 = error instanceof Error ? error.message : String(error);
        onError(tagToken ?? token, "TAG_RESOLVE_FAILED", msg2);
        scalar = new Scalar.Scalar(value);
      }
      scalar.range = range;
      scalar.source = value;
      if (type)
        scalar.type = type;
      if (tagName)
        scalar.tag = tagName;
      if (tag.format)
        scalar.format = tag.format;
      if (comment)
        scalar.comment = comment;
      return scalar;
    }
    function findScalarTagByName(schema, value, tagName, tagToken, onError) {
      if (tagName === "!")
        return schema[identity.SCALAR];
      const matchWithTest = [];
      for (const tag of schema.tags) {
        if (!tag.collection && tag.tag === tagName) {
          if (tag.default && tag.test)
            matchWithTest.push(tag);
          else
            return tag;
        }
      }
      for (const tag of matchWithTest)
        if (tag.test?.test(value))
          return tag;
      const kt = schema.knownTags[tagName];
      if (kt && !kt.collection) {
        schema.tags.push(Object.assign({}, kt, { default: false, test: void 0 }));
        return kt;
      }
      onError(tagToken, "TAG_RESOLVE_FAILED", `Unresolved tag: ${tagName}`, tagName !== "tag:yaml.org,2002:str");
      return schema[identity.SCALAR];
    }
    function findScalarTagByTest({ atKey, directives, schema }, value, token, onError) {
      const tag = schema.tags.find((tag2) => (tag2.default === true || atKey && tag2.default === "key") && tag2.test?.test(value)) || schema[identity.SCALAR];
      if (schema.compat) {
        const compat = schema.compat.find((tag2) => tag2.default && tag2.test?.test(value)) ?? schema[identity.SCALAR];
        if (tag.tag !== compat.tag) {
          const ts = directives.tagString(tag.tag);
          const cs = directives.tagString(compat.tag);
          const msg2 = `Value may be parsed as either ${ts} or ${cs}`;
          onError(token, "TAG_RESOLVE_FAILED", msg2, true);
        }
      }
      return tag;
    }
    exports.composeScalar = composeScalar;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/util-empty-scalar-position.js
var require_util_empty_scalar_position = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/util-empty-scalar-position.js"(exports) {
    "use strict";
    function emptyScalarPosition(offset, before, pos) {
      if (before) {
        pos ?? (pos = before.length);
        for (let i = pos - 1; i >= 0; --i) {
          let st = before[i];
          switch (st.type) {
            case "space":
            case "comment":
            case "newline":
              offset -= st.source.length;
              continue;
          }
          st = before[++i];
          while (st?.type === "space") {
            offset += st.source.length;
            st = before[++i];
          }
          break;
        }
      }
      return offset;
    }
    exports.emptyScalarPosition = emptyScalarPosition;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/compose-node.js
var require_compose_node = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/compose-node.js"(exports) {
    "use strict";
    var Alias = require_Alias();
    var identity = require_identity();
    var composeCollection = require_compose_collection();
    var composeScalar = require_compose_scalar();
    var resolveEnd = require_resolve_end();
    var utilEmptyScalarPosition = require_util_empty_scalar_position();
    var CN = { composeNode, composeEmptyNode };
    function composeNode(ctx, token, props, onError) {
      const atKey = ctx.atKey;
      const { spaceBefore, comment, anchor, tag } = props;
      let node;
      let isSrcToken = true;
      switch (token.type) {
        case "alias":
          node = composeAlias(ctx, token, onError);
          if (anchor || tag)
            onError(token, "ALIAS_PROPS", "An alias node must not specify any properties");
          break;
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "block-scalar":
          node = composeScalar.composeScalar(ctx, token, tag, onError);
          if (anchor)
            node.anchor = anchor.source.substring(1);
          break;
        case "block-map":
        case "block-seq":
        case "flow-collection":
          try {
            node = composeCollection.composeCollection(CN, ctx, token, props, onError);
            if (anchor)
              node.anchor = anchor.source.substring(1);
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            onError(token, "RESOURCE_EXHAUSTION", message);
          }
          break;
        default: {
          const message = token.type === "error" ? token.message : `Unsupported token (type: ${token.type})`;
          onError(token, "UNEXPECTED_TOKEN", message);
          isSrcToken = false;
        }
      }
      node ?? (node = composeEmptyNode(ctx, token.offset, void 0, null, props, onError));
      if (anchor && node.anchor === "")
        onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      if (atKey && ctx.options.stringKeys && (!identity.isScalar(node) || typeof node.value !== "string" || node.tag && node.tag !== "tag:yaml.org,2002:str")) {
        const msg2 = "With stringKeys, all keys must be strings";
        onError(tag ?? token, "NON_STRING_KEY", msg2);
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        if (token.type === "scalar" && token.source === "")
          node.comment = comment;
        else
          node.commentBefore = comment;
      }
      if (ctx.options.keepSourceTokens && isSrcToken)
        node.srcToken = token;
      return node;
    }
    function composeEmptyNode(ctx, offset, before, pos, { spaceBefore, comment, anchor, tag, end }, onError) {
      const token = {
        type: "scalar",
        offset: utilEmptyScalarPosition.emptyScalarPosition(offset, before, pos),
        indent: -1,
        source: ""
      };
      const node = composeScalar.composeScalar(ctx, token, tag, onError);
      if (anchor) {
        node.anchor = anchor.source.substring(1);
        if (node.anchor === "")
          onError(anchor, "BAD_ALIAS", "Anchor cannot be an empty string");
      }
      if (spaceBefore)
        node.spaceBefore = true;
      if (comment) {
        node.comment = comment;
        node.range[2] = end;
      }
      return node;
    }
    function composeAlias({ options: options2 }, { offset, source, end }, onError) {
      const alias = new Alias.Alias(source.substring(1));
      if (alias.source === "")
        onError(offset, "BAD_ALIAS", "Alias cannot be an empty string");
      if (alias.source.endsWith(":"))
        onError(offset + source.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", true);
      const valueEnd = offset + source.length;
      const re = resolveEnd.resolveEnd(end, valueEnd, options2.strict, onError);
      alias.range = [offset, valueEnd, re.offset];
      if (re.comment)
        alias.comment = re.comment;
      return alias;
    }
    exports.composeEmptyNode = composeEmptyNode;
    exports.composeNode = composeNode;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/compose-doc.js
var require_compose_doc = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/compose-doc.js"(exports) {
    "use strict";
    var Document = require_Document();
    var composeNode = require_compose_node();
    var resolveEnd = require_resolve_end();
    var resolveProps = require_resolve_props();
    function composeDoc(options2, directives, { offset, start, value, end }, onError) {
      const opts = Object.assign({ _directives: directives }, options2);
      const doc = new Document.Document(void 0, opts);
      const ctx = {
        atKey: false,
        atRoot: true,
        directives: doc.directives,
        options: doc.options,
        schema: doc.schema
      };
      const props = resolveProps.resolveProps(start, {
        indicator: "doc-start",
        next: value ?? end?.[0],
        offset,
        onError,
        parentIndent: 0,
        startOnNewline: true
      });
      if (props.found) {
        doc.directives.docStart = true;
        if (value && (value.type === "block-map" || value.type === "block-seq") && !props.hasNewline)
          onError(props.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker");
      }
      doc.contents = value ? composeNode.composeNode(ctx, value, props, onError) : composeNode.composeEmptyNode(ctx, props.end, start, null, props, onError);
      const contentEnd = doc.contents.range[2];
      const re = resolveEnd.resolveEnd(end, contentEnd, false, onError);
      if (re.comment)
        doc.comment = re.comment;
      doc.range = [offset, contentEnd, re.offset];
      return doc;
    }
    exports.composeDoc = composeDoc;
  }
});

// ../workshop-m1/node_modules/yaml/dist/compose/composer.js
var require_composer = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/compose/composer.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var directives = require_directives();
    var Document = require_Document();
    var errors = require_errors();
    var identity = require_identity();
    var composeDoc = require_compose_doc();
    var resolveEnd = require_resolve_end();
    function getErrorPos(src) {
      if (typeof src === "number")
        return [src, src + 1];
      if (Array.isArray(src))
        return src.length === 2 ? src : [src[0], src[1]];
      const { offset, source } = src;
      return [offset, offset + (typeof source === "string" ? source.length : 1)];
    }
    function parsePrelude(prelude) {
      let comment = "";
      let atComment = false;
      let afterEmptyLine = false;
      for (let i = 0; i < prelude.length; ++i) {
        const source = prelude[i];
        switch (source[0]) {
          case "#":
            comment += (comment === "" ? "" : afterEmptyLine ? "\n\n" : "\n") + (source.substring(1) || " ");
            atComment = true;
            afterEmptyLine = false;
            break;
          case "%":
            if (prelude[i + 1]?.[0] !== "#")
              i += 1;
            atComment = false;
            break;
          default:
            if (!atComment)
              afterEmptyLine = true;
            atComment = false;
        }
      }
      return { comment, afterEmptyLine };
    }
    var Composer = class {
      constructor(options2 = {}) {
        this.doc = null;
        this.atDirectives = false;
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
        this.onError = (source, code, message, warning) => {
          const pos = getErrorPos(source);
          if (warning)
            this.warnings.push(new errors.YAMLWarning(pos, code, message));
          else
            this.errors.push(new errors.YAMLParseError(pos, code, message));
        };
        this.directives = new directives.Directives({ version: options2.version || "1.2" });
        this.options = options2;
      }
      decorate(doc, afterDoc) {
        const { comment, afterEmptyLine } = parsePrelude(this.prelude);
        if (comment) {
          const dc = doc.contents;
          if (afterDoc) {
            doc.comment = doc.comment ? `${doc.comment}
${comment}` : comment;
          } else if (afterEmptyLine || doc.directives.docStart || !dc) {
            doc.commentBefore = comment;
          } else if (identity.isCollection(dc) && !dc.flow && dc.items.length > 0) {
            let it = dc.items[0];
            if (identity.isPair(it))
              it = it.key;
            const cb = it.commentBefore;
            it.commentBefore = cb ? `${comment}
${cb}` : comment;
          } else {
            const cb = dc.commentBefore;
            dc.commentBefore = cb ? `${comment}
${cb}` : comment;
          }
        }
        if (afterDoc) {
          for (let i = 0; i < this.errors.length; ++i)
            doc.errors.push(this.errors[i]);
          for (let i = 0; i < this.warnings.length; ++i)
            doc.warnings.push(this.warnings[i]);
        } else {
          doc.errors = this.errors;
          doc.warnings = this.warnings;
        }
        this.prelude = [];
        this.errors = [];
        this.warnings = [];
      }
      /**
       * Current stream status information.
       *
       * Mostly useful at the end of input for an empty stream.
       */
      streamInfo() {
        return {
          comment: parsePrelude(this.prelude).comment,
          directives: this.directives,
          errors: this.errors,
          warnings: this.warnings
        };
      }
      /**
       * Compose tokens into documents.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *compose(tokens, forceDoc = false, endOffset = -1) {
        for (const token of tokens)
          yield* this.next(token);
        yield* this.end(forceDoc, endOffset);
      }
      /** Advance the composer by one CST token. */
      *next(token) {
        if (node_process.env.LOG_STREAM)
          console.dir(token, { depth: null });
        switch (token.type) {
          case "directive":
            this.directives.add(token.source, (offset, message, warning) => {
              const pos = getErrorPos(token);
              pos[0] += offset;
              this.onError(pos, "BAD_DIRECTIVE", message, warning);
            });
            this.prelude.push(token.source);
            this.atDirectives = true;
            break;
          case "document": {
            const doc = composeDoc.composeDoc(this.options, this.directives, token, this.onError);
            if (this.atDirectives && !doc.directives.docStart)
              this.onError(token, "MISSING_CHAR", "Missing directives-end/doc-start indicator line");
            this.decorate(doc, false);
            if (this.doc)
              yield this.doc;
            this.doc = doc;
            this.atDirectives = false;
            break;
          }
          case "byte-order-mark":
          case "space":
            break;
          case "comment":
          case "newline":
            this.prelude.push(token.source);
            break;
          case "error": {
            const msg2 = token.source ? `${token.message}: ${JSON.stringify(token.source)}` : token.message;
            const error = new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg2);
            if (this.atDirectives || !this.doc)
              this.errors.push(error);
            else
              this.doc.errors.push(error);
            break;
          }
          case "doc-end": {
            if (!this.doc) {
              const msg2 = "Unexpected doc-end without preceding document";
              this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", msg2));
              break;
            }
            this.doc.directives.docEnd = true;
            const end = resolveEnd.resolveEnd(token.end, token.offset + token.source.length, this.doc.options.strict, this.onError);
            this.decorate(this.doc, true);
            if (end.comment) {
              const dc = this.doc.comment;
              this.doc.comment = dc ? `${dc}
${end.comment}` : end.comment;
            }
            this.doc.range[2] = end.offset;
            break;
          }
          default:
            this.errors.push(new errors.YAMLParseError(getErrorPos(token), "UNEXPECTED_TOKEN", `Unsupported token ${token.type}`));
        }
      }
      /**
       * Call at end of input to yield any remaining document.
       *
       * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
       * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
       */
      *end(forceDoc = false, endOffset = -1) {
        if (this.doc) {
          this.decorate(this.doc, true);
          yield this.doc;
          this.doc = null;
        } else if (forceDoc) {
          const opts = Object.assign({ _directives: this.directives }, this.options);
          const doc = new Document.Document(void 0, opts);
          if (this.atDirectives)
            this.onError(endOffset, "MISSING_CHAR", "Missing directives-end indicator line");
          doc.range = [0, endOffset, endOffset];
          this.decorate(doc, false);
          yield doc;
        }
      }
    };
    exports.Composer = Composer;
  }
});

// ../workshop-m1/node_modules/yaml/dist/parse/cst-scalar.js
var require_cst_scalar = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/parse/cst-scalar.js"(exports) {
    "use strict";
    var resolveBlockScalar = require_resolve_block_scalar();
    var resolveFlowScalar = require_resolve_flow_scalar();
    var errors = require_errors();
    var stringifyString = require_stringifyString();
    function resolveAsScalar(token, strict = true, onError) {
      if (token) {
        const _onError = (pos, code, message) => {
          const offset = typeof pos === "number" ? pos : Array.isArray(pos) ? pos[0] : pos.offset;
          if (onError)
            onError(offset, code, message);
          else
            throw new errors.YAMLParseError([offset, offset + 1], code, message);
        };
        switch (token.type) {
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return resolveFlowScalar.resolveFlowScalar(token, strict, _onError);
          case "block-scalar":
            return resolveBlockScalar.resolveBlockScalar({ options: { strict } }, token, _onError);
        }
      }
      return null;
    }
    function createScalarToken(value, context) {
      const { implicitKey = false, indent, inFlow = false, offset = -1, type = "PLAIN" } = context;
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey,
        indent: indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      const end = context.end ?? [
        { type: "newline", offset: -1, indent, source: "\n" }
      ];
      switch (source[0]) {
        case "|":
        case ">": {
          const he = source.indexOf("\n");
          const head = source.substring(0, he);
          const body = source.substring(he + 1) + "\n";
          const props = [
            { type: "block-scalar-header", offset, indent, source: head }
          ];
          if (!addEndtoBlockProps(props, end))
            props.push({ type: "newline", offset: -1, indent, source: "\n" });
          return { type: "block-scalar", offset, indent, props, source: body };
        }
        case '"':
          return { type: "double-quoted-scalar", offset, indent, source, end };
        case "'":
          return { type: "single-quoted-scalar", offset, indent, source, end };
        default:
          return { type: "scalar", offset, indent, source, end };
      }
    }
    function setScalarValue(token, value, context = {}) {
      let { afterKey = false, implicitKey = false, inFlow = false, type } = context;
      let indent = "indent" in token ? token.indent : null;
      if (afterKey && typeof indent === "number")
        indent += 2;
      if (!type)
        switch (token.type) {
          case "single-quoted-scalar":
            type = "QUOTE_SINGLE";
            break;
          case "double-quoted-scalar":
            type = "QUOTE_DOUBLE";
            break;
          case "block-scalar": {
            const header = token.props[0];
            if (header.type !== "block-scalar-header")
              throw new Error("Invalid block scalar header");
            type = header.source[0] === ">" ? "BLOCK_FOLDED" : "BLOCK_LITERAL";
            break;
          }
          default:
            type = "PLAIN";
        }
      const source = stringifyString.stringifyString({ type, value }, {
        implicitKey: implicitKey || indent === null,
        indent: indent !== null && indent > 0 ? " ".repeat(indent) : "",
        inFlow,
        options: { blockQuote: true, lineWidth: -1 }
      });
      switch (source[0]) {
        case "|":
        case ">":
          setBlockScalarValue(token, source);
          break;
        case '"':
          setFlowScalarValue(token, source, "double-quoted-scalar");
          break;
        case "'":
          setFlowScalarValue(token, source, "single-quoted-scalar");
          break;
        default:
          setFlowScalarValue(token, source, "scalar");
      }
    }
    function setBlockScalarValue(token, source) {
      const he = source.indexOf("\n");
      const head = source.substring(0, he);
      const body = source.substring(he + 1) + "\n";
      if (token.type === "block-scalar") {
        const header = token.props[0];
        if (header.type !== "block-scalar-header")
          throw new Error("Invalid block scalar header");
        header.source = head;
        token.source = body;
      } else {
        const { offset } = token;
        const indent = "indent" in token ? token.indent : -1;
        const props = [
          { type: "block-scalar-header", offset, indent, source: head }
        ];
        if (!addEndtoBlockProps(props, "end" in token ? token.end : void 0))
          props.push({ type: "newline", offset: -1, indent, source: "\n" });
        for (const key of Object.keys(token))
          if (key !== "type" && key !== "offset")
            delete token[key];
        Object.assign(token, { type: "block-scalar", indent, props, source: body });
      }
    }
    function addEndtoBlockProps(props, end) {
      if (end)
        for (const st of end)
          switch (st.type) {
            case "space":
            case "comment":
              props.push(st);
              break;
            case "newline":
              props.push(st);
              return true;
          }
      return false;
    }
    function setFlowScalarValue(token, source, type) {
      switch (token.type) {
        case "scalar":
        case "double-quoted-scalar":
        case "single-quoted-scalar":
          token.type = type;
          token.source = source;
          break;
        case "block-scalar": {
          const end = token.props.slice(1);
          let oa = source.length;
          if (token.props[0].type === "block-scalar-header")
            oa -= token.props[0].source.length;
          for (const tok of end)
            tok.offset += oa;
          delete token.props;
          Object.assign(token, { type, source, end });
          break;
        }
        case "block-map":
        case "block-seq": {
          const offset = token.offset + source.length;
          const nl = { type: "newline", offset, indent: token.indent, source: "\n" };
          delete token.items;
          Object.assign(token, { type, source, end: [nl] });
          break;
        }
        default: {
          const indent = "indent" in token ? token.indent : -1;
          const end = "end" in token && Array.isArray(token.end) ? token.end.filter((st) => st.type === "space" || st.type === "comment" || st.type === "newline") : [];
          for (const key of Object.keys(token))
            if (key !== "type" && key !== "offset")
              delete token[key];
          Object.assign(token, { type, indent, source, end });
        }
      }
    }
    exports.createScalarToken = createScalarToken;
    exports.resolveAsScalar = resolveAsScalar;
    exports.setScalarValue = setScalarValue;
  }
});

// ../workshop-m1/node_modules/yaml/dist/parse/cst-stringify.js
var require_cst_stringify = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/parse/cst-stringify.js"(exports) {
    "use strict";
    var stringify = (cst) => "type" in cst ? stringifyToken(cst) : stringifyItem(cst);
    function stringifyToken(token) {
      switch (token.type) {
        case "block-scalar": {
          let res = "";
          for (const tok of token.props)
            res += stringifyToken(tok);
          return res + token.source;
        }
        case "block-map":
        case "block-seq": {
          let res = "";
          for (const item of token.items)
            res += stringifyItem(item);
          return res;
        }
        case "flow-collection": {
          let res = token.start.source;
          for (const item of token.items)
            res += stringifyItem(item);
          for (const st of token.end)
            res += st.source;
          return res;
        }
        case "document": {
          let res = stringifyItem(token);
          if (token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
        default: {
          let res = token.source;
          if ("end" in token && token.end)
            for (const st of token.end)
              res += st.source;
          return res;
        }
      }
    }
    function stringifyItem({ start, key, sep, value }) {
      let res = "";
      for (const st of start)
        res += st.source;
      if (key)
        res += stringifyToken(key);
      if (sep)
        for (const st of sep)
          res += st.source;
      if (value)
        res += stringifyToken(value);
      return res;
    }
    exports.stringify = stringify;
  }
});

// ../workshop-m1/node_modules/yaml/dist/parse/cst-visit.js
var require_cst_visit = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/parse/cst-visit.js"(exports) {
    "use strict";
    var BREAK = /* @__PURE__ */ Symbol("break visit");
    var SKIP2 = /* @__PURE__ */ Symbol("skip children");
    var REMOVE = /* @__PURE__ */ Symbol("remove item");
    function visit(cst, visitor) {
      if ("type" in cst && cst.type === "document")
        cst = { start: cst.start, value: cst.value };
      _visit(Object.freeze([]), cst, visitor);
    }
    visit.BREAK = BREAK;
    visit.SKIP = SKIP2;
    visit.REMOVE = REMOVE;
    visit.itemAtPath = (cst, path4) => {
      let item = cst;
      for (const [field, index] of path4) {
        const tok = item?.[field];
        if (tok && "items" in tok) {
          item = tok.items[index];
        } else
          return void 0;
      }
      return item;
    };
    visit.parentCollection = (cst, path4) => {
      const parent = visit.itemAtPath(cst, path4.slice(0, -1));
      const field = path4[path4.length - 1][0];
      const coll = parent?.[field];
      if (coll && "items" in coll)
        return coll;
      throw new Error("Parent collection not found");
    };
    function _visit(path4, item, visitor) {
      let ctrl = visitor(item, path4);
      if (typeof ctrl === "symbol")
        return ctrl;
      for (const field of ["key", "value"]) {
        const token = item[field];
        if (token && "items" in token) {
          for (let i = 0; i < token.items.length; ++i) {
            const ci = _visit(Object.freeze(path4.concat([[field, i]])), token.items[i], visitor);
            if (typeof ci === "number")
              i = ci - 1;
            else if (ci === BREAK)
              return BREAK;
            else if (ci === REMOVE) {
              token.items.splice(i, 1);
              i -= 1;
            }
          }
          if (typeof ctrl === "function" && field === "key")
            ctrl = ctrl(item, path4);
        }
      }
      return typeof ctrl === "function" ? ctrl(item, path4) : ctrl;
    }
    exports.visit = visit;
  }
});

// ../workshop-m1/node_modules/yaml/dist/parse/cst.js
var require_cst = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/parse/cst.js"(exports) {
    "use strict";
    var cstScalar = require_cst_scalar();
    var cstStringify = require_cst_stringify();
    var cstVisit = require_cst_visit();
    var BOM = "\uFEFF";
    var DOCUMENT = "";
    var FLOW_END = "";
    var SCALAR = "";
    var isCollection = (token) => !!token && "items" in token;
    var isScalar = (token) => !!token && (token.type === "scalar" || token.type === "single-quoted-scalar" || token.type === "double-quoted-scalar" || token.type === "block-scalar");
    function prettyToken(token) {
      switch (token) {
        case BOM:
          return "<BOM>";
        case DOCUMENT:
          return "<DOC>";
        case FLOW_END:
          return "<FLOW_END>";
        case SCALAR:
          return "<SCALAR>";
        default:
          return JSON.stringify(token);
      }
    }
    function tokenType(source) {
      switch (source) {
        case BOM:
          return "byte-order-mark";
        case DOCUMENT:
          return "doc-mode";
        case FLOW_END:
          return "flow-error-end";
        case SCALAR:
          return "scalar";
        case "---":
          return "doc-start";
        case "...":
          return "doc-end";
        case "":
        case "\n":
        case "\r\n":
          return "newline";
        case "-":
          return "seq-item-ind";
        case "?":
          return "explicit-key-ind";
        case ":":
          return "map-value-ind";
        case "{":
          return "flow-map-start";
        case "}":
          return "flow-map-end";
        case "[":
          return "flow-seq-start";
        case "]":
          return "flow-seq-end";
        case ",":
          return "comma";
      }
      switch (source[0]) {
        case " ":
        case "	":
          return "space";
        case "#":
          return "comment";
        case "%":
          return "directive-line";
        case "*":
          return "alias";
        case "&":
          return "anchor";
        case "!":
          return "tag";
        case "'":
          return "single-quoted-scalar";
        case '"':
          return "double-quoted-scalar";
        case "|":
        case ">":
          return "block-scalar-header";
      }
      return null;
    }
    exports.createScalarToken = cstScalar.createScalarToken;
    exports.resolveAsScalar = cstScalar.resolveAsScalar;
    exports.setScalarValue = cstScalar.setScalarValue;
    exports.stringify = cstStringify.stringify;
    exports.visit = cstVisit.visit;
    exports.BOM = BOM;
    exports.DOCUMENT = DOCUMENT;
    exports.FLOW_END = FLOW_END;
    exports.SCALAR = SCALAR;
    exports.isCollection = isCollection;
    exports.isScalar = isScalar;
    exports.prettyToken = prettyToken;
    exports.tokenType = tokenType;
  }
});

// ../workshop-m1/node_modules/yaml/dist/parse/lexer.js
var require_lexer = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/parse/lexer.js"(exports) {
    "use strict";
    var cst = require_cst();
    function isEmpty(ch) {
      switch (ch) {
        case void 0:
        case " ":
        case "\n":
        case "\r":
        case "	":
          return true;
        default:
          return false;
      }
    }
    var hexDigits = new Set("0123456789ABCDEFabcdef");
    var tagChars = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()");
    var flowIndicatorChars = new Set(",[]{}");
    var invalidAnchorChars = new Set(" ,[]{}\n\r	");
    var isNotAnchorChar = (ch) => !ch || invalidAnchorChars.has(ch);
    var Lexer = class {
      constructor() {
        this.atEnd = false;
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        this.buffer = "";
        this.flowKey = false;
        this.flowLevel = 0;
        this.indentNext = 0;
        this.indentValue = 0;
        this.lineEndPos = null;
        this.next = null;
        this.pos = 0;
      }
      /**
       * Generate YAML tokens from the `source` string. If `incomplete`,
       * a part of the last line may be left as a buffer for the next call.
       *
       * @returns A generator of lexical tokens
       */
      *lex(source, incomplete = false) {
        if (source) {
          if (typeof source !== "string")
            throw TypeError("source is not a string");
          this.buffer = this.buffer ? this.buffer + source : source;
          this.lineEndPos = null;
        }
        this.atEnd = !incomplete;
        let next = this.next ?? "stream";
        while (next && (incomplete || this.hasChars(1)))
          next = yield* this.parseNext(next);
      }
      atLineEnd() {
        let i = this.pos;
        let ch = this.buffer[i];
        while (ch === " " || ch === "	")
          ch = this.buffer[++i];
        if (!ch || ch === "#" || ch === "\n")
          return true;
        if (ch === "\r")
          return this.buffer[i + 1] === "\n";
        return false;
      }
      charAt(n) {
        return this.buffer[this.pos + n];
      }
      continueScalar(offset) {
        let ch = this.buffer[offset];
        if (this.indentNext > 0) {
          let indent = 0;
          while (ch === " ")
            ch = this.buffer[++indent + offset];
          if (ch === "\r") {
            const next = this.buffer[indent + offset + 1];
            if (next === "\n" || !next && !this.atEnd)
              return offset + indent + 1;
          }
          return ch === "\n" || indent >= this.indentNext || !ch && !this.atEnd ? offset + indent : -1;
        }
        if (ch === "-" || ch === ".") {
          const dt = this.buffer.substr(offset, 3);
          if ((dt === "---" || dt === "...") && isEmpty(this.buffer[offset + 3]))
            return -1;
        }
        return offset;
      }
      getLine() {
        let end = this.lineEndPos;
        if (typeof end !== "number" || end !== -1 && end < this.pos) {
          end = this.buffer.indexOf("\n", this.pos);
          this.lineEndPos = end;
        }
        if (end === -1)
          return this.atEnd ? this.buffer.substring(this.pos) : null;
        if (this.buffer[end - 1] === "\r")
          end -= 1;
        return this.buffer.substring(this.pos, end);
      }
      hasChars(n) {
        return this.pos + n <= this.buffer.length;
      }
      setNext(state) {
        this.buffer = this.buffer.substring(this.pos);
        this.pos = 0;
        this.lineEndPos = null;
        this.next = state;
        return null;
      }
      peek(n) {
        return this.buffer.substr(this.pos, n);
      }
      *parseNext(next) {
        switch (next) {
          case "stream":
            return yield* this.parseStream();
          case "line-start":
            return yield* this.parseLineStart();
          case "block-start":
            return yield* this.parseBlockStart();
          case "doc":
            return yield* this.parseDocument();
          case "flow":
            return yield* this.parseFlowCollection();
          case "quoted-scalar":
            return yield* this.parseQuotedScalar();
          case "block-scalar":
            return yield* this.parseBlockScalar();
          case "plain-scalar":
            return yield* this.parsePlainScalar();
        }
      }
      *parseStream() {
        let line2 = this.getLine();
        if (line2 === null)
          return this.setNext("stream");
        if (line2[0] === cst.BOM) {
          yield* this.pushCount(1);
          line2 = line2.substring(1);
        }
        if (line2[0] === "%") {
          let dirEnd = line2.length;
          let cs = line2.indexOf("#");
          while (cs !== -1) {
            const ch = line2[cs - 1];
            if (ch === " " || ch === "	") {
              dirEnd = cs - 1;
              break;
            } else {
              cs = line2.indexOf("#", cs + 1);
            }
          }
          while (true) {
            const ch = line2[dirEnd - 1];
            if (ch === " " || ch === "	")
              dirEnd -= 1;
            else
              break;
          }
          const n = (yield* this.pushCount(dirEnd)) + (yield* this.pushSpaces(true));
          yield* this.pushCount(line2.length - n);
          this.pushNewline();
          return "stream";
        }
        if (this.atLineEnd()) {
          const sp = yield* this.pushSpaces(true);
          yield* this.pushCount(line2.length - sp);
          yield* this.pushNewline();
          return "stream";
        }
        yield cst.DOCUMENT;
        return yield* this.parseLineStart();
      }
      *parseLineStart() {
        const ch = this.charAt(0);
        if (!ch && !this.atEnd)
          return this.setNext("line-start");
        if (ch === "-" || ch === ".") {
          if (!this.atEnd && !this.hasChars(4))
            return this.setNext("line-start");
          const s = this.peek(3);
          if ((s === "---" || s === "...") && isEmpty(this.charAt(3))) {
            yield* this.pushCount(3);
            this.indentValue = 0;
            this.indentNext = 0;
            return s === "---" ? "doc" : "stream";
          }
        }
        this.indentValue = yield* this.pushSpaces(false);
        if (this.indentNext > this.indentValue && !isEmpty(this.charAt(1)))
          this.indentNext = this.indentValue;
        return yield* this.parseBlockStart();
      }
      *parseBlockStart() {
        const [ch0, ch1] = this.peek(2);
        if (!ch1 && !this.atEnd)
          return this.setNext("block-start");
        if ((ch0 === "-" || ch0 === "?" || ch0 === ":") && isEmpty(ch1)) {
          const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(true));
          this.indentNext = this.indentValue + 1;
          this.indentValue += n;
          return "block-start";
        }
        return "doc";
      }
      *parseDocument() {
        yield* this.pushSpaces(true);
        const line2 = this.getLine();
        if (line2 === null)
          return this.setNext("doc");
        let n = yield* this.pushIndicators();
        switch (line2[n]) {
          case "#":
            yield* this.pushCount(line2.length - n);
          // fallthrough
          case void 0:
            yield* this.pushNewline();
            return yield* this.parseLineStart();
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel = 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            return "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "doc";
          case '"':
          case "'":
            return yield* this.parseQuotedScalar();
          case "|":
          case ">":
            n += yield* this.parseBlockScalarHeader();
            n += yield* this.pushSpaces(true);
            yield* this.pushCount(line2.length - n);
            yield* this.pushNewline();
            return yield* this.parseBlockScalar();
          default:
            return yield* this.parsePlainScalar();
        }
      }
      *parseFlowCollection() {
        let nl, sp;
        let indent = -1;
        do {
          nl = yield* this.pushNewline();
          if (nl > 0) {
            sp = yield* this.pushSpaces(false);
            this.indentValue = indent = sp;
          } else {
            sp = 0;
          }
          sp += yield* this.pushSpaces(true);
        } while (nl + sp > 0);
        const line2 = this.getLine();
        if (line2 === null)
          return this.setNext("flow");
        if (indent !== -1 && indent < this.indentNext && line2[0] !== "#" || indent === 0 && (line2.startsWith("---") || line2.startsWith("...")) && isEmpty(line2[3])) {
          const atFlowEndMarker = indent === this.indentNext - 1 && this.flowLevel === 1 && (line2[0] === "]" || line2[0] === "}");
          if (!atFlowEndMarker) {
            this.flowLevel = 0;
            yield cst.FLOW_END;
            return yield* this.parseLineStart();
          }
        }
        let n = 0;
        while (line2[n] === ",") {
          n += yield* this.pushCount(1);
          n += yield* this.pushSpaces(true);
          this.flowKey = false;
        }
        n += yield* this.pushIndicators();
        switch (line2[n]) {
          case void 0:
            return "flow";
          case "#":
            yield* this.pushCount(line2.length - n);
            return "flow";
          case "{":
          case "[":
            yield* this.pushCount(1);
            this.flowKey = false;
            this.flowLevel += 1;
            return "flow";
          case "}":
          case "]":
            yield* this.pushCount(1);
            this.flowKey = true;
            this.flowLevel -= 1;
            return this.flowLevel ? "flow" : "doc";
          case "*":
            yield* this.pushUntil(isNotAnchorChar);
            return "flow";
          case '"':
          case "'":
            this.flowKey = true;
            return yield* this.parseQuotedScalar();
          case ":": {
            const next = this.charAt(1);
            if (this.flowKey || isEmpty(next) || next === ",") {
              this.flowKey = false;
              yield* this.pushCount(1);
              yield* this.pushSpaces(true);
              return "flow";
            }
          }
          // fallthrough
          default:
            this.flowKey = false;
            return yield* this.parsePlainScalar();
        }
      }
      *parseQuotedScalar() {
        const quote = this.charAt(0);
        let end = this.buffer.indexOf(quote, this.pos + 1);
        if (quote === "'") {
          while (end !== -1 && this.buffer[end + 1] === "'")
            end = this.buffer.indexOf("'", end + 2);
        } else {
          while (end !== -1) {
            let n = 0;
            while (this.buffer[end - 1 - n] === "\\")
              n += 1;
            if (n % 2 === 0)
              break;
            end = this.buffer.indexOf('"', end + 1);
          }
        }
        const qb = this.buffer.substring(0, end);
        let nl = qb.indexOf("\n", this.pos);
        if (nl !== -1) {
          while (nl !== -1) {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = qb.indexOf("\n", cs);
          }
          if (nl !== -1) {
            end = nl - (qb[nl - 1] === "\r" ? 2 : 1);
          }
        }
        if (end === -1) {
          if (!this.atEnd)
            return this.setNext("quoted-scalar");
          end = this.buffer.length;
        }
        yield* this.pushToIndex(end + 1, false);
        return this.flowLevel ? "flow" : "doc";
      }
      *parseBlockScalarHeader() {
        this.blockScalarIndent = -1;
        this.blockScalarKeep = false;
        let i = this.pos;
        while (true) {
          const ch = this.buffer[++i];
          if (ch === "+")
            this.blockScalarKeep = true;
          else if (ch > "0" && ch <= "9")
            this.blockScalarIndent = Number(ch) - 1;
          else if (ch !== "-")
            break;
        }
        return yield* this.pushUntil((ch) => isEmpty(ch) || ch === "#");
      }
      *parseBlockScalar() {
        let nl = this.pos - 1;
        let indent = 0;
        let ch;
        loop: for (let i2 = this.pos; ch = this.buffer[i2]; ++i2) {
          switch (ch) {
            case " ":
              indent += 1;
              break;
            case "\n":
              nl = i2;
              indent = 0;
              break;
            case "\r": {
              const next = this.buffer[i2 + 1];
              if (!next && !this.atEnd)
                return this.setNext("block-scalar");
              if (next === "\n")
                break;
            }
            // fallthrough
            default:
              break loop;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("block-scalar");
        if (indent >= this.indentNext) {
          if (this.blockScalarIndent === -1)
            this.indentNext = indent;
          else {
            this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
          }
          do {
            const cs = this.continueScalar(nl + 1);
            if (cs === -1)
              break;
            nl = this.buffer.indexOf("\n", cs);
          } while (nl !== -1);
          if (nl === -1) {
            if (!this.atEnd)
              return this.setNext("block-scalar");
            nl = this.buffer.length;
          }
        }
        let i = nl + 1;
        ch = this.buffer[i];
        while (ch === " ")
          ch = this.buffer[++i];
        if (ch === "	") {
          while (ch === "	" || ch === " " || ch === "\r" || ch === "\n")
            ch = this.buffer[++i];
          nl = i - 1;
        } else if (!this.blockScalarKeep) {
          do {
            let i2 = nl - 1;
            let ch2 = this.buffer[i2];
            if (ch2 === "\r")
              ch2 = this.buffer[--i2];
            const lastChar = i2;
            while (ch2 === " ")
              ch2 = this.buffer[--i2];
            if (ch2 === "\n" && i2 >= this.pos && i2 + 1 + indent > lastChar)
              nl = i2;
            else
              break;
          } while (true);
        }
        yield cst.SCALAR;
        yield* this.pushToIndex(nl + 1, true);
        return yield* this.parseLineStart();
      }
      *parsePlainScalar() {
        const inFlow = this.flowLevel > 0;
        let end = this.pos - 1;
        let i = this.pos - 1;
        let ch;
        while (ch = this.buffer[++i]) {
          if (ch === ":") {
            const next = this.buffer[i + 1];
            if (isEmpty(next) || inFlow && flowIndicatorChars.has(next))
              break;
            end = i;
          } else if (isEmpty(ch)) {
            let next = this.buffer[i + 1];
            if (ch === "\r") {
              if (next === "\n") {
                i += 1;
                ch = "\n";
                next = this.buffer[i + 1];
              } else
                end = i;
            }
            if (next === "#" || inFlow && flowIndicatorChars.has(next))
              break;
            if (ch === "\n") {
              const cs = this.continueScalar(i + 1);
              if (cs === -1)
                break;
              i = Math.max(i, cs - 2);
            }
          } else {
            if (inFlow && flowIndicatorChars.has(ch))
              break;
            end = i;
          }
        }
        if (!ch && !this.atEnd)
          return this.setNext("plain-scalar");
        yield cst.SCALAR;
        yield* this.pushToIndex(end + 1, true);
        return inFlow ? "flow" : "doc";
      }
      *pushCount(n) {
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos += n;
          return n;
        }
        return 0;
      }
      *pushToIndex(i, allowEmpty) {
        const s = this.buffer.slice(this.pos, i);
        if (s) {
          yield s;
          this.pos += s.length;
          return s.length;
        } else if (allowEmpty)
          yield "";
        return 0;
      }
      *pushIndicators() {
        let n = 0;
        loop: while (true) {
          switch (this.charAt(0)) {
            case "!":
              n += yield* this.pushTag();
              n += yield* this.pushSpaces(true);
              continue loop;
            case "&":
              n += yield* this.pushUntil(isNotAnchorChar);
              n += yield* this.pushSpaces(true);
              continue loop;
            case "-":
            // this is an error
            case "?":
            // this is an error outside flow collections
            case ":": {
              const inFlow = this.flowLevel > 0;
              const ch1 = this.charAt(1);
              if (isEmpty(ch1) || inFlow && flowIndicatorChars.has(ch1)) {
                if (!inFlow)
                  this.indentNext = this.indentValue + 1;
                else if (this.flowKey)
                  this.flowKey = false;
                n += yield* this.pushCount(1);
                n += yield* this.pushSpaces(true);
                continue loop;
              }
            }
          }
          break loop;
        }
        return n;
      }
      *pushTag() {
        if (this.charAt(1) === "<") {
          let i = this.pos + 2;
          let ch = this.buffer[i];
          while (!isEmpty(ch) && ch !== ">")
            ch = this.buffer[++i];
          return yield* this.pushToIndex(ch === ">" ? i + 1 : i, false);
        } else {
          let i = this.pos + 1;
          let ch = this.buffer[i];
          while (ch) {
            if (tagChars.has(ch))
              ch = this.buffer[++i];
            else if (ch === "%" && hexDigits.has(this.buffer[i + 1]) && hexDigits.has(this.buffer[i + 2])) {
              ch = this.buffer[i += 3];
            } else
              break;
          }
          return yield* this.pushToIndex(i, false);
        }
      }
      *pushNewline() {
        const ch = this.buffer[this.pos];
        if (ch === "\n")
          return yield* this.pushCount(1);
        else if (ch === "\r" && this.charAt(1) === "\n")
          return yield* this.pushCount(2);
        else
          return 0;
      }
      *pushSpaces(allowTabs) {
        let i = this.pos - 1;
        let ch;
        do {
          ch = this.buffer[++i];
        } while (ch === " " || allowTabs && ch === "	");
        const n = i - this.pos;
        if (n > 0) {
          yield this.buffer.substr(this.pos, n);
          this.pos = i;
        }
        return n;
      }
      *pushUntil(test) {
        let i = this.pos;
        let ch = this.buffer[i];
        while (!test(ch))
          ch = this.buffer[++i];
        return yield* this.pushToIndex(i, false);
      }
    };
    exports.Lexer = Lexer;
  }
});

// ../workshop-m1/node_modules/yaml/dist/parse/line-counter.js
var require_line_counter = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/parse/line-counter.js"(exports) {
    "use strict";
    var LineCounter = class {
      constructor() {
        this.lineStarts = [];
        this.addNewLine = (offset) => this.lineStarts.push(offset);
        this.linePos = (offset) => {
          let low = 0;
          let high = this.lineStarts.length;
          while (low < high) {
            const mid = low + high >> 1;
            if (this.lineStarts[mid] < offset)
              low = mid + 1;
            else
              high = mid;
          }
          if (this.lineStarts[low] === offset)
            return { line: low + 1, col: 1 };
          if (low === 0)
            return { line: 0, col: offset };
          const start = this.lineStarts[low - 1];
          return { line: low, col: offset - start + 1 };
        };
      }
    };
    exports.LineCounter = LineCounter;
  }
});

// ../workshop-m1/node_modules/yaml/dist/parse/parser.js
var require_parser = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/parse/parser.js"(exports) {
    "use strict";
    var node_process = __require("process");
    var cst = require_cst();
    var lexer = require_lexer();
    function includesToken(list2, type) {
      for (let i = 0; i < list2.length; ++i)
        if (list2[i].type === type)
          return true;
      return false;
    }
    function findNonEmptyIndex(list2) {
      for (let i = 0; i < list2.length; ++i) {
        switch (list2[i].type) {
          case "space":
          case "comment":
          case "newline":
            break;
          default:
            return i;
        }
      }
      return -1;
    }
    function isFlowToken(token) {
      switch (token?.type) {
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar":
        case "flow-collection":
          return true;
        default:
          return false;
      }
    }
    function getPrevProps(parent) {
      switch (parent.type) {
        case "document":
          return parent.start;
        case "block-map": {
          const it = parent.items[parent.items.length - 1];
          return it.sep ?? it.start;
        }
        case "block-seq":
          return parent.items[parent.items.length - 1].start;
        /* istanbul ignore next should not happen */
        default:
          return [];
      }
    }
    function getFirstKeyStartProps(prev) {
      if (prev.length === 0)
        return [];
      let i = prev.length;
      loop: while (--i >= 0) {
        switch (prev[i].type) {
          case "doc-start":
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
          case "newline":
            break loop;
        }
      }
      while (prev[++i]?.type === "space") {
      }
      return prev.splice(i, prev.length);
    }
    function arrayPushArray(target2, source) {
      if (source.length < 1e5)
        Array.prototype.push.apply(target2, source);
      else
        for (let i = 0; i < source.length; ++i)
          target2.push(source[i]);
    }
    function fixFlowSeqItems(fc) {
      if (fc.start.type === "flow-seq-start") {
        for (const it of fc.items) {
          if (it.sep && !it.value && !includesToken(it.start, "explicit-key-ind") && !includesToken(it.sep, "map-value-ind")) {
            if (it.key)
              it.value = it.key;
            delete it.key;
            if (isFlowToken(it.value)) {
              if (it.value.end)
                arrayPushArray(it.value.end, it.sep);
              else
                it.value.end = it.sep;
            } else
              arrayPushArray(it.start, it.sep);
            delete it.sep;
          }
        }
      }
    }
    var Parser = class {
      /**
       * @param onNewLine - If defined, called separately with the start position of
       *   each new line (in `parse()`, including the start of input).
       */
      constructor(onNewLine) {
        this.atNewLine = true;
        this.atScalar = false;
        this.indent = 0;
        this.offset = 0;
        this.onKeyLine = false;
        this.stack = [];
        this.source = "";
        this.type = "";
        this.lexer = new lexer.Lexer();
        this.onNewLine = onNewLine;
      }
      /**
       * Parse `source` as a YAML stream.
       * If `incomplete`, a part of the last line may be left as a buffer for the next call.
       *
       * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
       *
       * @returns A generator of tokens representing each directive, document, and other structure.
       */
      *parse(source, incomplete = false) {
        if (this.onNewLine && this.offset === 0)
          this.onNewLine(0);
        for (const lexeme of this.lexer.lex(source, incomplete))
          yield* this.next(lexeme);
        if (!incomplete)
          yield* this.end();
      }
      /**
       * Advance the parser by the `source` of one lexical token.
       */
      *next(source) {
        this.source = source;
        if (node_process.env.LOG_TOKENS)
          console.log("|", cst.prettyToken(source));
        if (this.atScalar) {
          this.atScalar = false;
          yield* this.step();
          this.offset += source.length;
          return;
        }
        const type = cst.tokenType(source);
        if (!type) {
          const message = `Not a YAML token: ${source}`;
          yield* this.pop({ type: "error", offset: this.offset, message, source });
          this.offset += source.length;
        } else if (type === "scalar") {
          this.atNewLine = false;
          this.atScalar = true;
          this.type = "scalar";
        } else {
          this.type = type;
          yield* this.step();
          switch (type) {
            case "newline":
              this.atNewLine = true;
              this.indent = 0;
              if (this.onNewLine)
                this.onNewLine(this.offset + source.length);
              break;
            case "space":
              if (this.atNewLine && source[0] === " ")
                this.indent += source.length;
              break;
            case "explicit-key-ind":
            case "map-value-ind":
            case "seq-item-ind":
              if (this.atNewLine)
                this.indent += source.length;
              break;
            case "doc-mode":
            case "flow-error-end":
              return;
            default:
              this.atNewLine = false;
          }
          this.offset += source.length;
        }
      }
      /** Call at end of input to push out any remaining constructions */
      *end() {
        while (this.stack.length > 0)
          yield* this.pop();
      }
      get sourceToken() {
        const st = {
          type: this.type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
        return st;
      }
      *step() {
        const top = this.peek(1);
        if (this.type === "doc-end" && top?.type !== "doc-end") {
          while (this.stack.length > 0)
            yield* this.pop();
          this.stack.push({
            type: "doc-end",
            offset: this.offset,
            source: this.source
          });
          return;
        }
        if (!top)
          return yield* this.stream();
        switch (top.type) {
          case "document":
            return yield* this.document(top);
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return yield* this.scalar(top);
          case "block-scalar":
            return yield* this.blockScalar(top);
          case "block-map":
            return yield* this.blockMap(top);
          case "block-seq":
            return yield* this.blockSequence(top);
          case "flow-collection":
            return yield* this.flowCollection(top);
          case "doc-end":
            return yield* this.documentEnd(top);
        }
        yield* this.pop();
      }
      peek(n) {
        return this.stack[this.stack.length - n];
      }
      *pop(error) {
        const token = error ?? this.stack.pop();
        if (!token) {
          const message = "Tried to pop an empty stack";
          yield { type: "error", offset: this.offset, source: "", message };
        } else if (this.stack.length === 0) {
          yield token;
        } else {
          const top = this.peek(1);
          if (token.type === "block-scalar") {
            token.indent = "indent" in top ? top.indent : 0;
          } else if (token.type === "flow-collection" && top.type === "document") {
            token.indent = 0;
          }
          if (token.type === "flow-collection")
            fixFlowSeqItems(token);
          switch (top.type) {
            case "document":
              top.value = token;
              break;
            case "block-scalar":
              top.props.push(token);
              break;
            case "block-map": {
              const it = top.items[top.items.length - 1];
              if (it.value) {
                top.items.push({ start: [], key: token, sep: [] });
                this.onKeyLine = true;
                return;
              } else if (it.sep) {
                it.value = token;
              } else {
                Object.assign(it, { key: token, sep: [] });
                this.onKeyLine = !it.explicitKey;
                return;
              }
              break;
            }
            case "block-seq": {
              const it = top.items[top.items.length - 1];
              if (it.value)
                top.items.push({ start: [], value: token });
              else
                it.value = token;
              break;
            }
            case "flow-collection": {
              const it = top.items[top.items.length - 1];
              if (!it || it.value)
                top.items.push({ start: [], key: token, sep: [] });
              else if (it.sep)
                it.value = token;
              else
                Object.assign(it, { key: token, sep: [] });
              return;
            }
            /* istanbul ignore next should not happen */
            default:
              yield* this.pop();
              yield* this.pop(token);
          }
          if ((top.type === "document" || top.type === "block-map" || top.type === "block-seq") && (token.type === "block-map" || token.type === "block-seq")) {
            const last = token.items[token.items.length - 1];
            if (last && !last.sep && !last.value && last.start.length > 0 && findNonEmptyIndex(last.start) === -1 && (token.indent === 0 || last.start.every((st) => st.type !== "comment" || st.indent < token.indent))) {
              if (top.type === "document")
                top.end = last.start;
              else
                top.items.push({ start: last.start });
              token.items.splice(-1, 1);
            }
          }
        }
      }
      *stream() {
        switch (this.type) {
          case "directive-line":
            yield { type: "directive", offset: this.offset, source: this.source };
            return;
          case "byte-order-mark":
          case "space":
          case "comment":
          case "newline":
            yield this.sourceToken;
            return;
          case "doc-mode":
          case "doc-start": {
            const doc = {
              type: "document",
              offset: this.offset,
              start: []
            };
            if (this.type === "doc-start")
              doc.start.push(this.sourceToken);
            this.stack.push(doc);
            return;
          }
        }
        yield {
          type: "error",
          offset: this.offset,
          message: `Unexpected ${this.type} token in YAML stream`,
          source: this.source
        };
      }
      *document(doc) {
        if (doc.value)
          return yield* this.lineEnd(doc);
        switch (this.type) {
          case "doc-start": {
            if (findNonEmptyIndex(doc.start) !== -1) {
              yield* this.pop();
              yield* this.step();
            } else
              doc.start.push(this.sourceToken);
            return;
          }
          case "anchor":
          case "tag":
          case "space":
          case "comment":
          case "newline":
            doc.start.push(this.sourceToken);
            return;
        }
        const bv = this.startBlockValue(doc);
        if (bv)
          this.stack.push(bv);
        else {
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
      }
      *scalar(scalar) {
        if (this.type === "map-value-ind") {
          const prev = getPrevProps(this.peek(2));
          const start = getFirstKeyStartProps(prev);
          let sep;
          if (scalar.end) {
            sep = scalar.end;
            sep.push(this.sourceToken);
            delete scalar.end;
          } else
            sep = [this.sourceToken];
          const map = {
            type: "block-map",
            offset: scalar.offset,
            indent: scalar.indent,
            items: [{ start, key: scalar, sep }]
          };
          this.onKeyLine = true;
          this.stack[this.stack.length - 1] = map;
        } else
          yield* this.lineEnd(scalar);
      }
      *blockScalar(scalar) {
        switch (this.type) {
          case "space":
          case "comment":
          case "newline":
            scalar.props.push(this.sourceToken);
            return;
          case "scalar":
            scalar.source = this.source;
            this.atNewLine = true;
            this.indent = 0;
            if (this.onNewLine) {
              let nl = this.source.indexOf("\n") + 1;
              while (nl !== 0) {
                this.onNewLine(this.offset + nl);
                nl = this.source.indexOf("\n", nl) + 1;
              }
            }
            yield* this.pop();
            break;
          /* istanbul ignore next should not happen */
          default:
            yield* this.pop();
            yield* this.step();
        }
      }
      *blockMap(map) {
        const it = map.items[map.items.length - 1];
        switch (this.type) {
          case "newline":
            this.onKeyLine = false;
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              it.start.push(this.sourceToken);
            }
            return;
          case "space":
          case "comment":
            if (it.value) {
              map.items.push({ start: [this.sourceToken] });
            } else if (it.sep) {
              it.sep.push(this.sourceToken);
            } else {
              if (this.atIndentedComment(it.start, map.indent)) {
                const prev = map.items[map.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  map.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
        }
        if (this.indent >= map.indent) {
          const atMapIndent = !this.onKeyLine && this.indent === map.indent;
          const atNextItem = atMapIndent && (it.sep || it.explicitKey) && this.type !== "seq-item-ind";
          let start = [];
          if (atNextItem && it.sep && !it.value) {
            const nl = [];
            for (let i = 0; i < it.sep.length; ++i) {
              const st = it.sep[i];
              switch (st.type) {
                case "newline":
                  nl.push(i);
                  break;
                case "space":
                  break;
                case "comment":
                  if (st.indent > map.indent)
                    nl.length = 0;
                  break;
                default:
                  nl.length = 0;
              }
            }
            if (nl.length >= 2)
              start = it.sep.splice(nl[1]);
          }
          switch (this.type) {
            case "anchor":
            case "tag":
              if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start });
                this.onKeyLine = true;
              } else if (it.sep) {
                it.sep.push(this.sourceToken);
              } else {
                it.start.push(this.sourceToken);
              }
              return;
            case "explicit-key-ind":
              if (!it.sep && !it.explicitKey) {
                it.start.push(this.sourceToken);
                it.explicitKey = true;
              } else if (atNextItem || it.value) {
                start.push(this.sourceToken);
                map.items.push({ start, explicitKey: true });
              } else {
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: [this.sourceToken], explicitKey: true }]
                });
              }
              this.onKeyLine = true;
              return;
            case "map-value-ind":
              if (it.explicitKey) {
                if (!it.sep) {
                  if (includesToken(it.start, "newline")) {
                    Object.assign(it, { key: null, sep: [this.sourceToken] });
                  } else {
                    const start2 = getFirstKeyStartProps(it.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{ start: start2, key: null, sep: [this.sourceToken] }]
                    });
                  }
                } else if (it.value) {
                  map.items.push({ start: [], key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start, key: null, sep: [this.sourceToken] }]
                  });
                } else if (isFlowToken(it.key) && !includesToken(it.sep, "newline")) {
                  const start2 = getFirstKeyStartProps(it.start);
                  const key = it.key;
                  const sep = it.sep;
                  sep.push(this.sourceToken);
                  delete it.key;
                  delete it.sep;
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: start2, key, sep }]
                  });
                } else if (start.length > 0) {
                  it.sep = it.sep.concat(start, this.sourceToken);
                } else {
                  it.sep.push(this.sourceToken);
                }
              } else {
                if (!it.sep) {
                  Object.assign(it, { key: null, sep: [this.sourceToken] });
                } else if (it.value || atNextItem) {
                  map.items.push({ start, key: null, sep: [this.sourceToken] });
                } else if (includesToken(it.sep, "map-value-ind")) {
                  this.stack.push({
                    type: "block-map",
                    offset: this.offset,
                    indent: this.indent,
                    items: [{ start: [], key: null, sep: [this.sourceToken] }]
                  });
                } else {
                  it.sep.push(this.sourceToken);
                }
              }
              this.onKeyLine = true;
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (atNextItem || it.value) {
                map.items.push({ start, key: fs, sep: [] });
                this.onKeyLine = true;
              } else if (it.sep) {
                this.stack.push(fs);
              } else {
                Object.assign(it, { key: fs, sep: [] });
                this.onKeyLine = true;
              }
              return;
            }
            default: {
              const bv = this.startBlockValue(map);
              if (bv) {
                if (bv.type === "block-seq") {
                  if (!it.explicitKey && it.sep && !includesToken(it.sep, "newline")) {
                    yield* this.pop({
                      type: "error",
                      offset: this.offset,
                      message: "Unexpected block-seq-ind on same line with key",
                      source: this.source
                    });
                    return;
                  }
                } else if (atMapIndent) {
                  map.items.push({ start });
                }
                this.stack.push(bv);
                return;
              }
            }
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *blockSequence(seq) {
        const it = seq.items[seq.items.length - 1];
        switch (this.type) {
          case "newline":
            if (it.value) {
              const end = "end" in it.value ? it.value.end : void 0;
              const last = Array.isArray(end) ? end[end.length - 1] : void 0;
              if (last?.type === "comment")
                end?.push(this.sourceToken);
              else
                seq.items.push({ start: [this.sourceToken] });
            } else
              it.start.push(this.sourceToken);
            return;
          case "space":
          case "comment":
            if (it.value)
              seq.items.push({ start: [this.sourceToken] });
            else {
              if (this.atIndentedComment(it.start, seq.indent)) {
                const prev = seq.items[seq.items.length - 2];
                const end = prev?.value?.end;
                if (Array.isArray(end)) {
                  arrayPushArray(end, it.start);
                  end.push(this.sourceToken);
                  seq.items.pop();
                  return;
                }
              }
              it.start.push(this.sourceToken);
            }
            return;
          case "anchor":
          case "tag":
            if (it.value || this.indent <= seq.indent)
              break;
            it.start.push(this.sourceToken);
            return;
          case "seq-item-ind":
            if (this.indent !== seq.indent)
              break;
            if (it.value || includesToken(it.start, "seq-item-ind"))
              seq.items.push({ start: [this.sourceToken] });
            else
              it.start.push(this.sourceToken);
            return;
        }
        if (this.indent > seq.indent) {
          const bv = this.startBlockValue(seq);
          if (bv) {
            this.stack.push(bv);
            return;
          }
        }
        yield* this.pop();
        yield* this.step();
      }
      *flowCollection(fc) {
        const it = fc.items[fc.items.length - 1];
        if (this.type === "flow-error-end") {
          let top;
          do {
            yield* this.pop();
            top = this.peek(1);
          } while (top?.type === "flow-collection");
        } else if (fc.end.length === 0) {
          switch (this.type) {
            case "comma":
            case "explicit-key-ind":
              if (!it || it.sep)
                fc.items.push({ start: [this.sourceToken] });
              else
                it.start.push(this.sourceToken);
              return;
            case "map-value-ind":
              if (!it || it.value)
                fc.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                Object.assign(it, { key: null, sep: [this.sourceToken] });
              return;
            case "space":
            case "comment":
            case "newline":
            case "anchor":
            case "tag":
              if (!it || it.value)
                fc.items.push({ start: [this.sourceToken] });
              else if (it.sep)
                it.sep.push(this.sourceToken);
              else
                it.start.push(this.sourceToken);
              return;
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar": {
              const fs = this.flowScalar(this.type);
              if (!it || it.value)
                fc.items.push({ start: [], key: fs, sep: [] });
              else if (it.sep)
                this.stack.push(fs);
              else
                Object.assign(it, { key: fs, sep: [] });
              return;
            }
            case "flow-map-end":
            case "flow-seq-end":
              fc.end.push(this.sourceToken);
              return;
          }
          const bv = this.startBlockValue(fc);
          if (bv)
            this.stack.push(bv);
          else {
            yield* this.pop();
            yield* this.step();
          }
        } else {
          const parent = this.peek(2);
          if (parent.type === "block-map" && (this.type === "map-value-ind" && parent.indent === fc.indent || this.type === "newline" && !parent.items[parent.items.length - 1].sep)) {
            yield* this.pop();
            yield* this.step();
          } else if (this.type === "map-value-ind" && parent.type !== "flow-collection") {
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            fixFlowSeqItems(fc);
            const sep = fc.end.splice(1, fc.end.length);
            sep.push(this.sourceToken);
            const map = {
              type: "block-map",
              offset: fc.offset,
              indent: fc.indent,
              items: [{ start, key: fc, sep }]
            };
            this.onKeyLine = true;
            this.stack[this.stack.length - 1] = map;
          } else {
            yield* this.lineEnd(fc);
          }
        }
      }
      flowScalar(type) {
        if (this.onNewLine) {
          let nl = this.source.indexOf("\n") + 1;
          while (nl !== 0) {
            this.onNewLine(this.offset + nl);
            nl = this.source.indexOf("\n", nl) + 1;
          }
        }
        return {
          type,
          offset: this.offset,
          indent: this.indent,
          source: this.source
        };
      }
      startBlockValue(parent) {
        switch (this.type) {
          case "alias":
          case "scalar":
          case "single-quoted-scalar":
          case "double-quoted-scalar":
            return this.flowScalar(this.type);
          case "block-scalar-header":
            return {
              type: "block-scalar",
              offset: this.offset,
              indent: this.indent,
              props: [this.sourceToken],
              source: ""
            };
          case "flow-map-start":
          case "flow-seq-start":
            return {
              type: "flow-collection",
              offset: this.offset,
              indent: this.indent,
              start: this.sourceToken,
              items: [],
              end: []
            };
          case "seq-item-ind":
            return {
              type: "block-seq",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [this.sourceToken] }]
            };
          case "explicit-key-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            start.push(this.sourceToken);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, explicitKey: true }]
            };
          }
          case "map-value-ind": {
            this.onKeyLine = true;
            const prev = getPrevProps(parent);
            const start = getFirstKeyStartProps(prev);
            return {
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start, key: null, sep: [this.sourceToken] }]
            };
          }
        }
        return null;
      }
      atIndentedComment(start, indent) {
        if (this.type !== "comment")
          return false;
        if (this.indent <= indent)
          return false;
        return start.every((st) => st.type === "newline" || st.type === "space");
      }
      *documentEnd(docEnd) {
        if (this.type !== "doc-mode") {
          if (docEnd.end)
            docEnd.end.push(this.sourceToken);
          else
            docEnd.end = [this.sourceToken];
          if (this.type === "newline")
            yield* this.pop();
        }
      }
      *lineEnd(token) {
        switch (this.type) {
          case "comma":
          case "doc-start":
          case "doc-end":
          case "flow-seq-end":
          case "flow-map-end":
          case "map-value-ind":
            yield* this.pop();
            yield* this.step();
            break;
          case "newline":
            this.onKeyLine = false;
          // fallthrough
          case "space":
          case "comment":
          default:
            if (token.end)
              token.end.push(this.sourceToken);
            else
              token.end = [this.sourceToken];
            if (this.type === "newline")
              yield* this.pop();
        }
      }
    };
    exports.Parser = Parser;
  }
});

// ../workshop-m1/node_modules/yaml/dist/public-api.js
var require_public_api = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/public-api.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var errors = require_errors();
    var log = require_log();
    var identity = require_identity();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    function parseOptions(options2) {
      const prettyErrors = options2.prettyErrors !== false;
      const lineCounter$1 = options2.lineCounter || prettyErrors && new lineCounter.LineCounter() || null;
      return { lineCounter: lineCounter$1, prettyErrors };
    }
    function parseAllDocuments(source, options2 = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options2);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options2);
      const docs = Array.from(composer$1.compose(parser$1.parse(source)));
      if (prettyErrors && lineCounter2)
        for (const doc of docs) {
          doc.errors.forEach(errors.prettifyError(source, lineCounter2));
          doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
        }
      if (docs.length > 0)
        return docs;
      return Object.assign([], { empty: true }, composer$1.streamInfo());
    }
    function parseDocument(source, options2 = {}) {
      const { lineCounter: lineCounter2, prettyErrors } = parseOptions(options2);
      const parser$1 = new parser.Parser(lineCounter2?.addNewLine);
      const composer$1 = new composer.Composer(options2);
      let doc = null;
      for (const _doc of composer$1.compose(parser$1.parse(source), true, source.length)) {
        if (!doc)
          doc = _doc;
        else if (doc.options.logLevel !== "silent") {
          doc.errors.push(new errors.YAMLParseError(_doc.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
          break;
        }
      }
      if (prettyErrors && lineCounter2) {
        doc.errors.forEach(errors.prettifyError(source, lineCounter2));
        doc.warnings.forEach(errors.prettifyError(source, lineCounter2));
      }
      return doc;
    }
    function parse(src, reviver, options2) {
      let _reviver = void 0;
      if (typeof reviver === "function") {
        _reviver = reviver;
      } else if (options2 === void 0 && reviver && typeof reviver === "object") {
        options2 = reviver;
      }
      const doc = parseDocument(src, options2);
      if (!doc)
        return null;
      doc.warnings.forEach((warning) => log.warn(doc.options.logLevel, warning));
      if (doc.errors.length > 0) {
        if (doc.options.logLevel !== "silent")
          throw doc.errors[0];
        else
          doc.errors = [];
      }
      return doc.toJS(Object.assign({ reviver: _reviver }, options2));
    }
    function stringify(value, replacer, options2) {
      let _replacer = null;
      if (typeof replacer === "function" || Array.isArray(replacer)) {
        _replacer = replacer;
      } else if (options2 === void 0 && replacer) {
        options2 = replacer;
      }
      if (typeof options2 === "string")
        options2 = options2.length;
      if (typeof options2 === "number") {
        const indent = Math.round(options2);
        options2 = indent < 1 ? void 0 : indent > 8 ? { indent: 8 } : { indent };
      }
      if (value === void 0) {
        const { keepUndefined } = options2 ?? replacer ?? {};
        if (!keepUndefined)
          return void 0;
      }
      if (identity.isDocument(value) && !_replacer)
        return value.toString(options2);
      return new Document.Document(value, _replacer, options2).toString(options2);
    }
    exports.parse = parse;
    exports.parseAllDocuments = parseAllDocuments;
    exports.parseDocument = parseDocument;
    exports.stringify = stringify;
  }
});

// ../workshop-m1/node_modules/yaml/dist/index.js
var require_dist = __commonJS({
  "../workshop-m1/node_modules/yaml/dist/index.js"(exports) {
    "use strict";
    var composer = require_composer();
    var Document = require_Document();
    var Schema = require_Schema();
    var errors = require_errors();
    var Alias = require_Alias();
    var identity = require_identity();
    var Pair = require_Pair();
    var Scalar = require_Scalar();
    var YAMLMap = require_YAMLMap();
    var YAMLSeq = require_YAMLSeq();
    var cst = require_cst();
    var lexer = require_lexer();
    var lineCounter = require_line_counter();
    var parser = require_parser();
    var publicApi = require_public_api();
    var visit = require_visit();
    exports.Composer = composer.Composer;
    exports.Document = Document.Document;
    exports.Schema = Schema.Schema;
    exports.YAMLError = errors.YAMLError;
    exports.YAMLParseError = errors.YAMLParseError;
    exports.YAMLWarning = errors.YAMLWarning;
    exports.Alias = Alias.Alias;
    exports.isAlias = identity.isAlias;
    exports.isCollection = identity.isCollection;
    exports.isDocument = identity.isDocument;
    exports.isMap = identity.isMap;
    exports.isNode = identity.isNode;
    exports.isPair = identity.isPair;
    exports.isScalar = identity.isScalar;
    exports.isSeq = identity.isSeq;
    exports.Pair = Pair.Pair;
    exports.Scalar = Scalar.Scalar;
    exports.YAMLMap = YAMLMap.YAMLMap;
    exports.YAMLSeq = YAMLSeq.YAMLSeq;
    exports.CST = cst;
    exports.Lexer = lexer.Lexer;
    exports.LineCounter = lineCounter.LineCounter;
    exports.Parser = parser.Parser;
    exports.parse = publicApi.parse;
    exports.parseAllDocuments = publicApi.parseAllDocuments;
    exports.parseDocument = publicApi.parseDocument;
    exports.stringify = publicApi.stringify;
    exports.visit = visit.visit;
    exports.visitAsync = visit.visitAsync;
  }
});

// scripts/creator-kit-cli.mjs
import { createHash as createHash4 } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile as readFile2, stat as stat2, writeFile } from "node:fs/promises";
import path3 from "node:path";

// kit:kit:embedded
var APP_VERSION = "3.0.0";
var KIT_FORMAT = 1;
var SCHEMAS = { "card": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/card.schema.json", "title": "CicaTavern \u89D2\u8272\u5361", "description": "\u89D2\u8272\u5361", "type": "object", "properties": { "spec": { "description": "\u5199 chara_card_v2", "type": "string", "const": "chara_card_v2" }, "spec_version": { "description": "\u5199 2.0", "type": "string" }, "data": { "description": "\u5361\u7684\u5185\u5BB9", "type": "object", "properties": { "name": { "description": "\u89D2\u8272\u540D", "type": "string" }, "description": { "description": "\u89D2\u8272\u63CF\u8FF0", "type": "string" }, "personality": { "description": "\u6027\u683C", "type": "string" }, "scenario": { "description": "\u573A\u666F", "type": "string" }, "first_mes": { "description": "\u7B2C\u4E00\u6761\u5F00\u573A\u767D", "type": "string" }, "alternate_greetings": { "description": "\u5176\u4ED6\u5F00\u573A\u767D\uFF0C\u73A9\u5BB6\u5F00\u65B0\u5BF9\u8BDD\u65F6\u53EF\u4EE5\u9009", "type": "array", "items": { "description": "\u5F00\u573A\u767D", "type": "string" } }, "mes_example": { "description": "\u5BF9\u8BDD\u793A\u4F8B", "type": "string" }, "system_prompt": { "description": "\u7CFB\u7EDF\u63D0\u793A\uFF08\u8986\u76D6\u9884\u8BBE\u91CC\u7684\uFF09", "type": "string" }, "post_history_instructions": { "description": "\u5386\u53F2\u540E\u6307\u4EE4", "type": "string" }, "creator_notes": { "description": "\u7ED9\u73A9\u5BB6\u770B\u7684\u8BF4\u660E", "type": "string" }, "tags": { "description": "\u6807\u7B7E", "type": "array", "items": { "description": "\u6807\u7B7E", "type": "string" } }, "creator": { "description": "\u4F5C\u8005", "type": "string" }, "character_version": { "description": "\u5361\u7684\u7248\u672C", "type": "string" }, "character_book": { "description": "\u5361\u91CC\u7684\u4E16\u754C\u4E66", "type": "object", "properties": { "name": { "description": "\u4E66\u540D", "type": "string" }, "entries": { "description": "\u6761\u76EE", "type": "array", "items": { "description": "\u4E00\u4E2A\u6761\u76EE\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "uid": { "description": "\u7F16\u53F7\uFF0C\u540C\u4E00\u672C\u4E66\u91CC\u4E0D\u91CD\u590D", "type": "integer" }, "key": { "description": "\u5173\u952E\u8BCD\uFF1A\u5BF9\u8BDD\u91CC\u51FA\u73B0\u4EFB\u610F\u4E00\u4E2A\u5C31\u7528\u4E0A\u8FD9\u6761", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "keysecondary": { "description": "\u6B21\u8981\u5173\u952E\u8BCD\uFF08\u548C selective \u4E00\u8D77\u7528\uFF09", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "content": { "description": "\u6761\u76EE\u7684\u5185\u5BB9\uFF0C\u7528\u4E0A\u65F6\u653E\u8FDB\u63D0\u793A\u8BCD", "type": "string" }, "comment": { "description": "\u6807\u9898\uFF0C\u53EA\u7ED9\u4EBA\u770B", "type": "string" }, "constant": { "description": "\u5E38\u9A7B\uFF1A\u4E0D\u770B\u5173\u952E\u8BCD\uFF0C\u4E00\u76F4\u7528\u4E0A", "type": "boolean" }, "disable": { "description": "\u5148\u5173\u7740", "type": "boolean" }, "order": { "description": "\u6392\u5728\u7B2C\u51E0\uFF08\u5C0F\u7684\u5728\u524D\uFF09", "type": "integer" }, "position": { "description": "\u653E\u5728\u63D0\u793A\u8BCD\u7684\u54EA\u91CC\uFF08SillyTavern \u7684\u4F4D\u7F6E\u7F16\u53F7\uFF09", "type": "integer" }, "depth": { "description": "\u63D2\u5165\u7684\u6DF1\u5EA6\uFF08position \u4E3A 4 \u65F6\uFF09", "type": "integer" } } } } } }, "extensions": { "description": "\u6269\u5C55\u6570\u636E", "type": "object", "properties": { "regex_scripts": { "description": "\u5361\u81EA\u5E26\u7684\u6B63\u5219", "type": "array", "items": { "description": "\u4E00\u6761\u6B63\u5219\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "id": { "description": "\u7F16\u53F7\uFF0C\u540C\u4E00\u4E2A\u6B63\u5219\u96C6\u91CC\u4E0D\u91CD\u590D", "type": "string" }, "scriptName": { "description": "\u540D\u5B57\uFF0C\u663E\u793A\u5728\u6B63\u5219\u5217\u8868\u91CC", "type": "string" }, "findRegex": { "description": "\u67E5\u627E\u7684\u8868\u8FBE\u5F0F\uFF0C\u5199\u6210 /\u8868\u8FBE\u5F0F/\u6807\u5FD7\uFF1B\u80FD\u7F16\u8BD1\u624D\u7B97\u6570", "type": "string" }, "replaceString": { "description": "\u6362\u6210\u4EC0\u4E48\uFF1B$1 \u662F\u7B2C\u4E00\u4E2A\u62EC\u53F7\u91CC\u7684\u5185\u5BB9", "type": "string" }, "placement": { "description": "\u4F5C\u7528\u5728\u54EA\u91CC\uFF1A1 \u73A9\u5BB6\u7684\u6D88\u606F\uFF0C2 \u56DE\u590D", "type": "array", "items": { "description": "\u4F4D\u7F6E", "type": "integer" } }, "markdownOnly": { "description": "\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u6539\u53D1\u7ED9\u6A21\u578B\u7684\u6587\u5B57", "type": "boolean" }, "promptOnly": { "description": "\u53EA\u6539\u53D1\u7ED9\u6A21\u578B\u7684\u6587\u5B57\uFF0C\u4E0D\u6539\u663E\u793A", "type": "boolean" }, "disabled": { "description": "\u5148\u5173\u7740", "type": "boolean" }, "minDepth": { "description": "\u6700\u6D45\u4F5C\u7528\u5230\u7B2C\u51E0\u5C42\uFF08\u7A7A\uFF1A\u4E0D\u9650\uFF09", "type": "integer" }, "maxDepth": { "description": "\u6700\u6DF1\u4F5C\u7528\u5230\u7B2C\u51E0\u5C42\uFF08\u7A7A\uFF1A\u4E0D\u9650\uFF09", "type": "integer" } }, "required": ["findRegex"] } }, "tavern_helper": { "description": "\u9152\u9986\u52A9\u624B\u811A\u672C\uFF08scripts \u5217\u8868\uFF1B\u80FD\u8C03\u7528\u7684\u51FD\u6570\u89C1 api/tavern-helper.md\uFF09", "type": "object" }, "cicatavern": { "description": "CicaTavern \u81EA\u5DF1\u7684\u8BBE\u7F6E", "type": "object", "properties": { "status_bar": { "description": "\u72B6\u6001\u680F\uFF1A\u663E\u793A\u54EA\u4E9B\u53D8\u91CF\u3001\u600E\u4E48\u663E\u793A\uFF08spec \u91CC\u6CA1\u5C55\u5F00\uFF0C\u7528\u5E94\u7528\u91CC\u7684\u72B6\u6001\u680F\u7F16\u8F91\u5668\u505A\u597D\u518D\u5BFC\u51FA\u6700\u7A33\uFF09", "type": "object" }, "cover": { "description": "\u5F00\u573A\u9875", "type": "object" }, "user_name": { "description": "\u5EFA\u8BAE\u73A9\u5BB6\u7528\u7684\u540D\u5B57", "type": "string", "maxLength": 24 }, "read_only": { "description": "\u53EA\u8BFB\u7684\u90E8\u5206", "type": "array", "items": { "description": "\u90E8\u5206", "type": "string" } }, "plots": { "description": "\u5267\u672C", "type": "array", "items": { "description": "\u4E00\u4E2A\u5267\u672C", "type": "object" } }, "default_plot": { "description": "\u9ED8\u8BA4\u7684\u5267\u672C", "type": "string" }, "game": { "description": "\u6E38\u620F\u89C4\u5219\uFF08\u89C4\u5219\u4E66\uFF09", "type": "object" } } } } } }, "required": ["name"] } }, "required": ["data"] }, "cicapack": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/cicapack.schema.json", "title": "CicaTavern \u6587\u4EF6\u5305\uFF08\u5E26\u7D20\u6750\u7684\u5361\uFF09", "description": "cicatavern-pack.json", "type": "object", "properties": { "format": { "description": "\u5199 cicatavern-card-pack", "type": "string", "const": "cicatavern-card-pack" }, "version": { "description": "\u683C\u5F0F\u7248\u672C\uFF0C\u5199 1", "type": "integer", "const": 1 }, "name": { "description": "\u5361\u540D", "type": "string" }, "card": { "description": "\u5361\u7684\u6587\u4EF6\uFF1Acard.png \u6216 card.json", "type": "string", "enum": ["card.png", "card.json"] }, "parts": { "description": "\u5E26\u4E86\u54EA\u4E9B\u90E8\u5206", "type": "array", "items": { "description": "\u90E8\u5206", "type": "string", "enum": ["roster", "sprites", "scenes", "cgs", "stickers", "cover", "look", "images", "rules", "foes", "skills", "regex", "settings"] } }, "sprites": { "description": "\u7ACB\u7ED8\u548C\u8868\u60C5\uFF08parts \u91CC\u6709 sprites \u65F6\uFF09", "type": "object" }, "scenes": { "description": "\u573A\u666F\u56FE\uFF08parts \u91CC\u6709 scenes \u65F6\uFF09", "type": "array", "items": { "description": "\u4E00\u5F20\u573A\u666F\u56FE", "type": "object" } }, "cgs": { "description": "CG \u5206\u7EC4\uFF08parts \u91CC\u6709 cgs \u65F6\uFF09", "type": "array", "items": { "description": "\u4E00\u7EC4 CG", "type": "object" } }, "images": { "description": "\u754C\u9762\u56FE\uFF1A\u540D\u5B57 \u2192 \u6587\u4EF6\u540D\uFF08parts \u91CC\u6709 images \u65F6\uFF09\uFF1B\u5361\u7247\u754C\u9762\u7528 CicaTavern.assetUrl({ image }) \u53D6", "type": "object" } }, "required": ["format"] }, "mod": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/mod.schema.json", "title": "CicaTavern mod", "description": "mod.json", "type": "object", "properties": { "format": { "description": "\u5199 cicatavern-mod", "type": "string", "const": "cicatavern-mod" }, "version": { "description": "\u683C\u5F0F\u7248\u672C\uFF0C\u5199 1", "type": "integer", "const": 1 }, "for": { "description": "\u7ED9\u54EA\u5F20\u5361\uFF1A\u5DE5\u574A\u91CC\u7684\u6761\u76EE\u7F16\u53F7\u300C\u4F5C\u8005\u77ED\u540D.\u6761\u76EE\u540D\u300D", "type": "string", "pattern": "^[a-z0-9][a-z0-9-]{1,31}\\.[a-z0-9-]{1,48}$" }, "id": { "description": "\u8FD9\u4E2A mod \u81EA\u5DF1\u5728\u5DE5\u574A\u7684\u7F16\u53F7\u300C\u4F5C\u8005\u77ED\u540D.\u6761\u76EE\u540D\u300D\uFF08\u53EF\u9009\uFF09\uFF1A\u5199\u4E86\u7684\u8BDD\uFF0C\u300C\u4ECE\u6587\u4EF6\u88C5 mod\u300D\u8BD5\u88C5\u7684\u548C\u4EE5\u540E\u4ECE\u5DE5\u574A\u88C5\u7684\u8BA4\u4F5C\u540C\u4E00\u4E2A\uFF0C\u540E\u88C5\u7684\u66FF\u6362\u524D\u4E00\u4E2A", "type": "string", "pattern": "^[a-z0-9][a-z0-9-]{1,31}\\.[a-z0-9-]{1,48}$" }, "forVersion": { "description": "\u9002\u7528\u539F\u5361\u7684\u54EA\u4E9B\u7248\u672C\uFF0C\u6BD4\u5982 >=1.0.0\uFF08\u53EF\u9009\uFF09\uFF1A\u4ECE\u6587\u4EF6\u8BD5\u88C5\u65F6\u53EA\u63D0\u793A\u3001\u4E0D\u62E6\uFF1B\u6295\u7A3F\u65F6\u5728\u5E94\u7528\u91CC\u518D\u586B", "type": "string" }, "entries": { "description": "\u4E16\u754C\u4E66\u6761\u76EE", "type": "object", "properties": { "add": { "description": "\u52A0\u7684\u6761\u76EE\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "array", "maxItems": 2e3, "items": { "description": "\u4E00\u4E2A\u6761\u76EE\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "uid": { "description": "\u7F16\u53F7\uFF0C\u540C\u4E00\u672C\u4E66\u91CC\u4E0D\u91CD\u590D", "type": "integer" }, "key": { "description": "\u5173\u952E\u8BCD\uFF1A\u5BF9\u8BDD\u91CC\u51FA\u73B0\u4EFB\u610F\u4E00\u4E2A\u5C31\u7528\u4E0A\u8FD9\u6761", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "keysecondary": { "description": "\u6B21\u8981\u5173\u952E\u8BCD\uFF08\u548C selective \u4E00\u8D77\u7528\uFF09", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "content": { "description": "\u6761\u76EE\u7684\u5185\u5BB9\uFF0C\u7528\u4E0A\u65F6\u653E\u8FDB\u63D0\u793A\u8BCD", "type": "string" }, "comment": { "description": "\u6807\u9898\uFF0C\u53EA\u7ED9\u4EBA\u770B", "type": "string" }, "constant": { "description": "\u5E38\u9A7B\uFF1A\u4E0D\u770B\u5173\u952E\u8BCD\uFF0C\u4E00\u76F4\u7528\u4E0A", "type": "boolean" }, "disable": { "description": "\u5148\u5173\u7740", "type": "boolean" }, "order": { "description": "\u6392\u5728\u7B2C\u51E0\uFF08\u5C0F\u7684\u5728\u524D\uFF09", "type": "integer" }, "position": { "description": "\u653E\u5728\u63D0\u793A\u8BCD\u7684\u54EA\u91CC\uFF08SillyTavern \u7684\u4F4D\u7F6E\u7F16\u53F7\uFF09", "type": "integer" }, "depth": { "description": "\u63D2\u5165\u7684\u6DF1\u5EA6\uFF08position \u4E3A 4 \u65F6\uFF09", "type": "integer" } } } }, "replace": { "description": "\u66FF\u6362\u7684\u6761\u76EE", "type": "array", "maxItems": 2e3, "items": { "description": "\u4E00\u6761\u66FF\u6362", "type": "object", "properties": { "uid": { "description": "\u539F\u5361\u6761\u76EE\u7684 uid", "type": "string" }, "title": { "description": "\u539F\u5361\u6761\u76EE\u7684\u6807\u9898\uFF08\u5BF9\u5F97\u4E0A\u624D\u6362\uFF09", "type": "string" }, "entry": { "description": "\u4E00\u4E2A\u6761\u76EE\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "uid": { "description": "\u7F16\u53F7\uFF0C\u540C\u4E00\u672C\u4E66\u91CC\u4E0D\u91CD\u590D", "type": "integer" }, "key": { "description": "\u5173\u952E\u8BCD\uFF1A\u5BF9\u8BDD\u91CC\u51FA\u73B0\u4EFB\u610F\u4E00\u4E2A\u5C31\u7528\u4E0A\u8FD9\u6761", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "keysecondary": { "description": "\u6B21\u8981\u5173\u952E\u8BCD\uFF08\u548C selective \u4E00\u8D77\u7528\uFF09", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "content": { "description": "\u6761\u76EE\u7684\u5185\u5BB9\uFF0C\u7528\u4E0A\u65F6\u653E\u8FDB\u63D0\u793A\u8BCD", "type": "string" }, "comment": { "description": "\u6807\u9898\uFF0C\u53EA\u7ED9\u4EBA\u770B", "type": "string" }, "constant": { "description": "\u5E38\u9A7B\uFF1A\u4E0D\u770B\u5173\u952E\u8BCD\uFF0C\u4E00\u76F4\u7528\u4E0A", "type": "boolean" }, "disable": { "description": "\u5148\u5173\u7740", "type": "boolean" }, "order": { "description": "\u6392\u5728\u7B2C\u51E0\uFF08\u5C0F\u7684\u5728\u524D\uFF09", "type": "integer" }, "position": { "description": "\u653E\u5728\u63D0\u793A\u8BCD\u7684\u54EA\u91CC\uFF08SillyTavern \u7684\u4F4D\u7F6E\u7F16\u53F7\uFF09", "type": "integer" }, "depth": { "description": "\u63D2\u5165\u7684\u6DF1\u5EA6\uFF08position \u4E3A 4 \u65F6\uFF09", "type": "integer" } } } }, "required": ["uid", "entry"] } }, "off": { "description": "\u5173\u6389\u7684\u6761\u76EE", "type": "array", "maxItems": 2e3, "items": { "description": "\u4E00\u6761", "type": "object", "properties": { "uid": { "description": "\u539F\u5361\u6761\u76EE\u7684 uid", "type": "string" }, "title": { "description": "\u539F\u5361\u6761\u76EE\u7684\u6807\u9898", "type": "string" } }, "required": ["uid"] } } } }, "regex": { "description": "\u6B63\u5219", "type": "object", "properties": { "add": { "description": "\u52A0\u7684\u6B63\u5219", "type": "array", "maxItems": 200, "items": { "description": "\u4E00\u6761\u6B63\u5219\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "id": { "description": "\u7F16\u53F7\uFF0C\u540C\u4E00\u4E2A\u6B63\u5219\u96C6\u91CC\u4E0D\u91CD\u590D", "type": "string" }, "scriptName": { "description": "\u540D\u5B57\uFF0C\u663E\u793A\u5728\u6B63\u5219\u5217\u8868\u91CC", "type": "string" }, "findRegex": { "description": "\u67E5\u627E\u7684\u8868\u8FBE\u5F0F\uFF0C\u5199\u6210 /\u8868\u8FBE\u5F0F/\u6807\u5FD7\uFF1B\u80FD\u7F16\u8BD1\u624D\u7B97\u6570", "type": "string" }, "replaceString": { "description": "\u6362\u6210\u4EC0\u4E48\uFF1B$1 \u662F\u7B2C\u4E00\u4E2A\u62EC\u53F7\u91CC\u7684\u5185\u5BB9", "type": "string" }, "placement": { "description": "\u4F5C\u7528\u5728\u54EA\u91CC\uFF1A1 \u73A9\u5BB6\u7684\u6D88\u606F\uFF0C2 \u56DE\u590D", "type": "array", "items": { "description": "\u4F4D\u7F6E", "type": "integer" } }, "markdownOnly": { "description": "\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u6539\u53D1\u7ED9\u6A21\u578B\u7684\u6587\u5B57", "type": "boolean" }, "promptOnly": { "description": "\u53EA\u6539\u53D1\u7ED9\u6A21\u578B\u7684\u6587\u5B57\uFF0C\u4E0D\u6539\u663E\u793A", "type": "boolean" }, "disabled": { "description": "\u5148\u5173\u7740", "type": "boolean" }, "minDepth": { "description": "\u6700\u6D45\u4F5C\u7528\u5230\u7B2C\u51E0\u5C42\uFF08\u7A7A\uFF1A\u4E0D\u9650\uFF09", "type": "integer" }, "maxDepth": { "description": "\u6700\u6DF1\u4F5C\u7528\u5230\u7B2C\u51E0\u5C42\uFF08\u7A7A\uFF1A\u4E0D\u9650\uFF09", "type": "integer" } }, "required": ["findRegex"] } }, "off": { "description": "\u5173\u6389\u7684\u6B63\u5219\uFF1A{ id } \u6216 { name }", "type": "array", "maxItems": 200, "items": { "description": "\u4E00\u6761", "type": "object", "properties": { "id": { "description": "\u7F16\u53F7", "type": "string" }, "name": { "description": "\u540D\u5B57", "type": "string" } } } } } }, "scripts": { "description": "\u9152\u9986\u52A9\u624B\u811A\u672C", "type": "object", "properties": { "add": { "description": "\u52A0\u7684\u811A\u672C", "type": "array", "maxItems": 100, "items": { "description": "\u4E00\u6BB5\u811A\u672C", "type": "object" } }, "off": { "description": "\u5173\u6389\u7684\u811A\u672C\uFF1A{ id } \u6216 { name }", "type": "array", "maxItems": 100, "items": { "description": "\u4E00\u6BB5", "type": "object", "properties": { "id": { "description": "\u7F16\u53F7", "type": "string" }, "name": { "description": "\u540D\u5B57", "type": "string" } } } } } }, "openings": { "description": "\u5F00\u573A", "type": "object", "properties": { "add": { "description": "\u52A0\u7684\u5F00\u573A\u767D", "type": "array", "maxItems": 50, "items": { "description": "\u5F00\u573A\u767D", "type": "string" } } } }, "fields": { "description": "\u6539\u51E0\u6BB5\u6587\u5B57\uFF1Adescription\u3001personality\u3001scenario\u3001systemPrompt\u3001postHistory\u3001firstMes\u3001depthPrompt\uFF0C\u6BCF\u6BB5 { append } \u6216 { replace }", "type": "object", "properties": { "description": { "description": "description", "type": "object", "properties": { "append": { "description": "\u63A5\u5728\u540E\u9762", "type": "string", "maxLength": 2e5 }, "replace": { "description": "\u6574\u6BB5\u6362\u6389", "type": "string", "maxLength": 2e5 } } }, "personality": { "description": "personality", "type": "object", "properties": { "append": { "description": "\u63A5\u5728\u540E\u9762", "type": "string", "maxLength": 2e5 }, "replace": { "description": "\u6574\u6BB5\u6362\u6389", "type": "string", "maxLength": 2e5 } } }, "scenario": { "description": "scenario", "type": "object", "properties": { "append": { "description": "\u63A5\u5728\u540E\u9762", "type": "string", "maxLength": 2e5 }, "replace": { "description": "\u6574\u6BB5\u6362\u6389", "type": "string", "maxLength": 2e5 } } }, "systemPrompt": { "description": "systemPrompt", "type": "object", "properties": { "append": { "description": "\u63A5\u5728\u540E\u9762", "type": "string", "maxLength": 2e5 }, "replace": { "description": "\u6574\u6BB5\u6362\u6389", "type": "string", "maxLength": 2e5 } } }, "postHistory": { "description": "postHistory", "type": "object", "properties": { "append": { "description": "\u63A5\u5728\u540E\u9762", "type": "string", "maxLength": 2e5 }, "replace": { "description": "\u6574\u6BB5\u6362\u6389", "type": "string", "maxLength": 2e5 } } }, "firstMes": { "description": "firstMes", "type": "object", "properties": { "append": { "description": "\u63A5\u5728\u540E\u9762", "type": "string", "maxLength": 2e5 }, "replace": { "description": "\u6574\u6BB5\u6362\u6389", "type": "string", "maxLength": 2e5 } } }, "depthPrompt": { "description": "depthPrompt", "type": "object", "properties": { "append": { "description": "\u63A5\u5728\u540E\u9762", "type": "string", "maxLength": 2e5 }, "replace": { "description": "\u6574\u6BB5\u6362\u6389", "type": "string", "maxLength": 2e5 } } } } }, "statusBar": { "description": "\u6362\u6389\u5361\u7684\u72B6\u6001\u680F\uFF08\u6574\u4E2A\uFF09", "type": "object" }, "pack": { "description": "\u5E26\u7684\u56FE\u548C\u89C4\u5219\uFF08\u6587\u4EF6\u5305\u6E05\u5355\u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "parts": { "description": "\u5E26\u4E86\u54EA\u4E9B\u90E8\u5206", "type": "array", "items": { "description": "\u90E8\u5206", "type": "string", "enum": ["roster", "sprites", "scenes", "cgs", "stickers", "rules", "foes", "skills"] } } } } }, "required": ["format", "version", "for"] }, "plugin": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/plugin.schema.json", "title": "CicaTavern \u63D2\u4EF6", "description": "plugin.json", "type": "object", "properties": { "format": { "description": "\u5199 cicatavern-plugin", "type": "string", "const": "cicatavern-plugin" }, "version": { "description": "\u683C\u5F0F\u7248\u672C\uFF0C\u5199 1", "type": "integer", "const": 1 }, "name": { "description": "\u63D2\u4EF6\u540D", "type": "string", "maxLength": 40 }, "about": { "description": "\u4E00\u6BB5\u8BF4\u660E", "type": "string", "maxLength": 1e3 }, "scripts": { "description": "\u811A\u672C\uFF08\u9152\u9986\u52A9\u624B\u811A\u672C\u7684\u683C\u5F0F\uFF1Aname\u3001content\uFF09", "type": "array", "maxItems": 10, "items": { "description": "\u4E00\u6BB5\u811A\u672C", "type": "object", "properties": { "name": { "description": "\u540D\u5B57", "type": "string" }, "content": { "description": "\u4EE3\u7801", "type": "string" } } } }, "pages": { "description": "\u9875\u9762", "type": "object", "properties": { "panel": { "description": "\u53F3\u680F\u7684\u9762\u677F", "type": "object", "properties": { "title": { "description": "\u6807\u9898", "type": "string", "maxLength": 30 }, "html": { "description": "\u6574\u9875\u7684 HTML\uFF08\u811A\u672C\u5199\u5728\u91CC\u9762\uFF09", "type": "string", "maxLength": 5e5 } }, "required": ["html"] }, "settings": { "description": "\u8BBE\u7F6E\u9875", "type": "object", "properties": { "title": { "description": "\u6807\u9898", "type": "string", "maxLength": 30 }, "html": { "description": "\u6574\u9875\u7684 HTML", "type": "string", "maxLength": 5e5 } }, "required": ["html"] } } } }, "required": ["format"] }, "palette": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/palette.schema.json", "title": "CicaTavern \u754C\u9762\u914D\u8272", "description": "palette.json", "type": "object", "properties": { "format": { "description": "\u5199 cicatavern-palette", "type": "string", "const": "cicatavern-palette" }, "version": { "description": "\u683C\u5F0F\u7248\u672C\uFF0C\u5199 1", "type": "integer", "const": 1 }, "name": { "description": "\u914D\u8272\u540D", "type": "string" }, "light": { "description": "\u6D45\u8272", "type": "object", "properties": { "bg": { "description": "\u989C\u8272 bg\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "pane": { "description": "\u989C\u8272 pane\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "surface": { "description": "\u989C\u8272 surface\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "raised": { "description": "\u989C\u8272 raised\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "line": { "description": "\u989C\u8272 line\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "line-soft": { "description": "\u989C\u8272 line-soft\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "ink": { "description": "\u989C\u8272 ink\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "muted": { "description": "\u989C\u8272 muted\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "faint": { "description": "\u989C\u8272 faint\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "accent": { "description": "\u989C\u8272 accent\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "accent-ink": { "description": "\u989C\u8272 accent-ink\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "lamp": { "description": "\u989C\u8272 lamp\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" } }, "required": ["bg", "pane", "surface", "raised", "line", "line-soft", "ink", "muted", "faint", "accent", "accent-ink", "lamp"] }, "dark": { "description": "\u6DF1\u8272", "type": "object", "properties": { "bg": { "description": "\u989C\u8272 bg\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "pane": { "description": "\u989C\u8272 pane\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "surface": { "description": "\u989C\u8272 surface\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "raised": { "description": "\u989C\u8272 raised\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "line": { "description": "\u989C\u8272 line\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "line-soft": { "description": "\u989C\u8272 line-soft\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "ink": { "description": "\u989C\u8272 ink\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "muted": { "description": "\u989C\u8272 muted\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "faint": { "description": "\u989C\u8272 faint\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "accent": { "description": "\u989C\u8272 accent\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "accent-ink": { "description": "\u989C\u8272 accent-ink\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" }, "lamp": { "description": "\u989C\u8272 lamp\uFF0C\u5199\u6210 #rrggbb", "type": "string", "pattern": "^#[0-9a-fA-F]{6}$" } }, "required": ["bg", "pane", "surface", "raised", "line", "line-soft", "ink", "muted", "faint", "accent", "accent-ink", "lamp"] }, "backdrop": { "description": "\u80CC\u666F\u56FE\uFF0Cdata URL\uFF08\u6700\u5927 12 MB\uFF09", "type": "string", "pattern": "^data:image/(png|jpeg|webp);base64," }, "backdropOpacity": { "description": "\u80CC\u666F\u56FE\u7684\u4E0D\u900F\u660E\u5EA6\uFF0C0 \u5230 1", "type": "number", "maximum": 1, "minimum": 0 } }, "required": ["light", "dark"] }, "look": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/look.schema.json", "title": "CicaTavern \u72B6\u6001\u680F\u5916\u89C2", "description": "look.json", "type": "object", "properties": { "format": { "description": "\u5199 cicatavern-look", "type": "string", "const": "cicatavern-look" }, "version": { "description": "\u683C\u5F0F\u7248\u672C\uFF0C\u5199 1", "type": "integer", "const": 1 }, "name": { "description": "\u5916\u89C2\u540D", "type": "string" }, "skin": { "description": "\u6837\u5F0F", "type": "object", "properties": { "name": { "description": "\u6837\u5F0F\u540D", "type": "string" }, "css": { "description": "\u53EA\u5199\u72B6\u6001\u680F\u91CC\u7684\u6837\u5F0F\uFF1B\u88C5\u9970\u56FE\u7528 var(--pic-\u2026) \u5F15\u7528", "type": "string" } }, "required": ["css"] }, "palette": { "description": "\u72B6\u6001\u680F\u7684\u914D\u8272", "type": "object" }, "pictures": { "description": "\u88C5\u9970\u56FE\uFF1A\u540D\u5B57\u5199\u6210 --pic-decor-\u2026\uFF0C\u503C\u662F data URL\uFF08\u6BCF\u5F20\u6700\u5927 2 MB\uFF09", "type": "object", "additionalProperties": { "description": "data URL", "type": "string", "pattern": "^data:image/(png|jpeg|webp);base64," } } }, "required": ["skin"] }, "genre": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/genre.schema.json", "title": "CicaTavern \u9898\u6750\u5305", "description": "genre.json", "type": "object", "properties": { "format": { "description": "\u5199 cicatavern-genre", "type": "string", "const": "cicatavern-genre" }, "version": { "description": "\u683C\u5F0F\u7248\u672C\uFF0C\u5199 1", "type": "integer", "const": 1 }, "name": { "description": "\u9898\u6750\u5305\u7684\u540D\u5B57", "type": "string", "maxLength": 80 }, "about": { "description": "\u8BF4\u660E", "type": "string", "maxLength": 600 }, "pack": { "description": "\u6539\u54EA\u4E9B\u8BBE\u7F6E\uFF08\u81F3\u5C11\u4E00\u4E2A\u6709\u6548\u7684\uFF09", "type": "object", "properties": { "energyName": { "description": "\u300C\u5185\u529B\u300D\u6539\u53EB\u4EC0\u4E48", "type": "string" }, "words": { "description": "\u5176\u4ED6\u53EB\u6CD5\uFF1A\u539F\u6765\u7684\u8BF4\u6CD5 \u2192 \u65B0\u7684\u8BF4\u6CD5", "type": "object" }, "skills": { "description": "\u5F00\u5C40\u7684\u6280\u80FD\uFF1A\u6280\u80FD\u540D \u2192 \u79CD\u7C7B", "type": "object" }, "types": { "description": "\u5C5E\u6027\u514B\u5236", "type": "object" }, "forms": { "description": "\u5F62\u6001", "type": "object" }, "growth": { "description": "\u517B\u6210", "type": "object" }, "look": { "description": "\u5916\u89C2\u98CE\u683C", "type": "string" }, "lead": { "description": "\u8C01\u5E26\u961F\uFF1Aself \u6216 command", "type": "string", "enum": ["self", "command"] }, "tame": { "description": "\u80FD\u4E0D\u80FD\u6536\u670D", "type": "boolean" }, "level": { "description": "\u89C4\u5219\u7684\u5B8C\u6574\u7A0B\u5EA6", "type": "string" } } } }, "required": ["format", "version", "name", "pack"] }, "preset": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/preset.schema.json", "title": "CicaTavern \u9884\u8BBE", "description": "preset.json\uFF08SillyTavern \u683C\u5F0F\uFF09", "type": "object", "properties": { "prompts": { "description": "\u63D0\u793A\u8BCD", "type": "array", "items": { "description": "\u4E00\u6BB5\u63D0\u793A\u8BCD", "type": "object", "properties": { "identifier": { "description": "\u7F16\u53F7", "type": "string" }, "name": { "description": "\u540D\u5B57", "type": "string" }, "role": { "description": "system\u3001user \u6216 assistant", "type": "string", "enum": ["system", "user", "assistant"] }, "content": { "description": "\u5185\u5BB9", "type": "string" } }, "required": ["identifier"] } }, "prompt_order": { "description": "\u987A\u5E8F\u548C\u5F00\u5173", "type": "array", "items": { "description": "\u4E00\u7EC4\u987A\u5E8F", "type": "object", "properties": { "character_id": { "description": "100001 \u662F SillyTavern \u901A\u7528\u7684\u90A3\u7EC4", "type": "integer" }, "order": { "description": "\u987A\u5E8F", "type": "array", "items": { "description": "\u4E00\u9879", "type": "object", "properties": { "identifier": { "description": "\u7F16\u53F7", "type": "string" }, "enabled": { "description": "\u5F00\u7740", "type": "boolean" } } } } } } } }, "required": ["prompts"] }, "regex": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/regex.schema.json", "title": "CicaTavern \u6B63\u5219\u96C6", "description": "regex.json", "type": "array", "maxItems": 200, "items": { "description": "\u4E00\u6761\u6B63\u5219\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "id": { "description": "\u7F16\u53F7\uFF0C\u540C\u4E00\u4E2A\u6B63\u5219\u96C6\u91CC\u4E0D\u91CD\u590D", "type": "string" }, "scriptName": { "description": "\u540D\u5B57\uFF0C\u663E\u793A\u5728\u6B63\u5219\u5217\u8868\u91CC", "type": "string" }, "findRegex": { "description": "\u67E5\u627E\u7684\u8868\u8FBE\u5F0F\uFF0C\u5199\u6210 /\u8868\u8FBE\u5F0F/\u6807\u5FD7\uFF1B\u80FD\u7F16\u8BD1\u624D\u7B97\u6570", "type": "string" }, "replaceString": { "description": "\u6362\u6210\u4EC0\u4E48\uFF1B$1 \u662F\u7B2C\u4E00\u4E2A\u62EC\u53F7\u91CC\u7684\u5185\u5BB9", "type": "string" }, "placement": { "description": "\u4F5C\u7528\u5728\u54EA\u91CC\uFF1A1 \u73A9\u5BB6\u7684\u6D88\u606F\uFF0C2 \u56DE\u590D", "type": "array", "items": { "description": "\u4F4D\u7F6E", "type": "integer" } }, "markdownOnly": { "description": "\u53EA\u6539\u663E\u793A\uFF0C\u4E0D\u6539\u53D1\u7ED9\u6A21\u578B\u7684\u6587\u5B57", "type": "boolean" }, "promptOnly": { "description": "\u53EA\u6539\u53D1\u7ED9\u6A21\u578B\u7684\u6587\u5B57\uFF0C\u4E0D\u6539\u663E\u793A", "type": "boolean" }, "disabled": { "description": "\u5148\u5173\u7740", "type": "boolean" }, "minDepth": { "description": "\u6700\u6D45\u4F5C\u7528\u5230\u7B2C\u51E0\u5C42\uFF08\u7A7A\uFF1A\u4E0D\u9650\uFF09", "type": "integer" }, "maxDepth": { "description": "\u6700\u6DF1\u4F5C\u7528\u5230\u7B2C\u51E0\u5C42\uFF08\u7A7A\uFF1A\u4E0D\u9650\uFF09", "type": "integer" } }, "required": ["findRegex"] } }, "worldbook": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/worldbook.schema.json", "title": "CicaTavern \u4E16\u754C\u4E66", "description": "worldbook.json", "type": "object", "properties": { "name": { "description": "\u4E66\u540D", "type": "string" }, "entries": { "description": "\u6761\u76EE\uFF1A\u7F16\u53F7 \u2192 \u6761\u76EE", "type": "object", "additionalProperties": { "description": "\u4E00\u4E2A\u6761\u76EE\uFF08SillyTavern \u7684\u683C\u5F0F\uFF09", "type": "object", "properties": { "uid": { "description": "\u7F16\u53F7\uFF0C\u540C\u4E00\u672C\u4E66\u91CC\u4E0D\u91CD\u590D", "type": "integer" }, "key": { "description": "\u5173\u952E\u8BCD\uFF1A\u5BF9\u8BDD\u91CC\u51FA\u73B0\u4EFB\u610F\u4E00\u4E2A\u5C31\u7528\u4E0A\u8FD9\u6761", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "keysecondary": { "description": "\u6B21\u8981\u5173\u952E\u8BCD\uFF08\u548C selective \u4E00\u8D77\u7528\uFF09", "type": "array", "items": { "description": "\u5173\u952E\u8BCD", "type": "string" } }, "content": { "description": "\u6761\u76EE\u7684\u5185\u5BB9\uFF0C\u7528\u4E0A\u65F6\u653E\u8FDB\u63D0\u793A\u8BCD", "type": "string" }, "comment": { "description": "\u6807\u9898\uFF0C\u53EA\u7ED9\u4EBA\u770B", "type": "string" }, "constant": { "description": "\u5E38\u9A7B\uFF1A\u4E0D\u770B\u5173\u952E\u8BCD\uFF0C\u4E00\u76F4\u7528\u4E0A", "type": "boolean" }, "disable": { "description": "\u5148\u5173\u7740", "type": "boolean" }, "order": { "description": "\u6392\u5728\u7B2C\u51E0\uFF08\u5C0F\u7684\u5728\u524D\uFF09", "type": "integer" }, "position": { "description": "\u653E\u5728\u63D0\u793A\u8BCD\u7684\u54EA\u91CC\uFF08SillyTavern \u7684\u4F4D\u7F6E\u7F16\u53F7\uFF09", "type": "integer" }, "depth": { "description": "\u63D2\u5165\u7684\u6DF1\u5EA6\uFF08position \u4E3A 4 \u65F6\uFF09", "type": "integer" } } } } }, "required": ["entries"] }, "style": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/style.schema.json", "title": "CicaTavern \u6587\u98CE", "description": "style.json", "type": "object", "properties": { "name": { "description": "\u6587\u98CE\u540D", "type": "string" }, "content": { "description": "\u5199\u4F5C\u8981\u6C42\u7684\u6B63\u6587\uFF08\u4E5F\u53EF\u4EE5\u53EB text\uFF09", "type": "string" } }, "required": ["content"] }, "item": { "$schema": "https://json-schema.org/draft/2020-12/schema", "$id": "https://cicatavern.com/creator-kit/schema/item.schema.json", "title": "CicaTavern \u6295\u7A3F\u65F6\u586B\u7684\u4FE1\u606F", "description": "\u6295\u7A3F\u4FE1\u606F", "type": "object", "properties": { "slug": { "description": "\u6761\u76EE\u540D\uFF1A\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u548C\u8FDE\u5B57\u7B26\uFF1B\u7F16\u53F7\u662F\u300C\u4F5C\u8005\u77ED\u540D.\u6761\u76EE\u540D\u300D\uFF0C\u5B9A\u4E86\u4E0D\u6539", "type": "string", "pattern": "^[a-z0-9][a-z0-9-]*$", "maxLength": 48 }, "name": { "description": "\u540D\u5B57", "type": "string", "maxLength": 80 }, "summary": { "description": "\u4E00\u53E5\u8BDD\u7B80\u4ECB", "type": "string", "maxLength": 200 }, "description": { "description": "\u8BE6\u7EC6\u4ECB\u7ECD", "type": "string", "maxLength": 2e3 }, "version": { "description": "\u7248\u672C\u53F7\uFF0C\u5199\u6210 1.0.0\uFF1B\u66F4\u65B0\u65F6\u8981\u6BD4\u4E0A\u4E00\u7248\u5927", "type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+" }, "rating": { "description": "\u5206\u7EA7", "type": "string", "enum": ["all", "15", "18"] }, "zone": { "description": "\u5206\u533A\uFF1A\u5168\u5E74\u9F84\u548C 15+ \u53EA\u80FD\u662F sfw\uFF1B18+ \u5728 nsfw-all\u3001nsfw-m\u3001nsfw-f \u91CC\u9009\u4E00\u4E2A\u3002abyss\uFF08\u6DF1\u6E0A\u533A\uFF09\u6682\u672A\u5F00\u653E\uFF0C\u9009\u4E86\u4F1A\u62A5 abyss-closed", "type": "string", "enum": ["sfw", "nsfw-all", "nsfw-m", "nsfw-f", "abyss"] }, "ratingWhy": { "description": "\u5206\u7EA7\u7406\u7531", "type": "array", "maxItems": 6, "items": { "description": "\u7406\u7531", "type": "string", "maxLength": 20 } }, "tags": { "description": "\u6807\u7B7E", "type": "array", "maxItems": 8, "items": { "description": "\u6807\u7B7E", "type": "string", "maxLength": 20 } }, "terms": { "description": "\u8BB8\u53EF", "type": "object", "properties": { "repost": { "description": "\u5141\u8BB8\u8F6C\u8F7D", "type": "boolean" }, "remix": { "description": "\u5141\u8BB8\u6539\u7F16\uFF08\u522B\u4EBA\u505A mod \u8981\u8FD9\u4E00\u9879\uFF09", "type": "boolean" }, "credit": { "description": "\u8F6C\u8F7D\u3001\u6539\u7F16\u8981\u7F72\u540D", "type": "boolean" }, "source": { "description": "\u6765\u6E90\uFF1A\u539F\u521B\u3001\u540C\u4EBA\uFF08\u539F\u4F5C\u540D\uFF09\u6216\u83B7\u6388\u6743\u8F6C\u8F7D", "type": "string", "maxLength": 80 }, "basedOn": { "description": "\u6539\u7F16\u81EA\u54EA\u4E2A\u5DE5\u574A\u6761\u76EE", "type": "string" } }, "required": ["repost", "remix", "credit", "source"] }, "scriptsWhy": { "description": "\u4EE3\u7801\u7528\u5230\u7684\u80FD\u529B\u5404\u5199\u4E00\u53E5\u4E3A\u4EC0\u4E48\uFF1Asend\uFF08\u81EA\u5DF1\u53D1\u9001\uFF09\u3001model\uFF08\u8C03\u6A21\u578B\uFF09\u3001net\uFF08\u8054\u7F51\uFF09", "type": "object", "additionalProperties": { "description": "\u7406\u7531", "type": "string", "maxLength": 300 } }, "changes": { "description": "\u8FD9\u6B21\u6539\u4E86\u4EC0\u4E48\uFF08\u66F4\u65B0\u65F6\uFF09", "type": "string", "maxLength": 600 } }, "required": ["slug", "name", "summary", "version", "rating", "zone", "terms"] } };
var TEMPLATES = { "card-basic": { "card.json": "ew0KICAic3BlYyI6ICJjaGFyYV9jYXJkX3YzIiwNCiAgInNwZWNfdmVyc2lvbiI6ICIzLjAiLA0KICAiZGF0YSI6IHsNCiAgICAibmFtZSI6ICLmnpflsI/mu6EiLA0KICAgICJkZXNjcmlwdGlvbiI6ICJ7e2NoYXJ9fSDmmK/plYfkuIrml6fkuablupfnmoTlupflkZjvvIzkuozljYHlm5vlsoHvvIzor7Tor53mhaLvvIzniLHnrJHjgILkuablupflnKjkuIDmnaHkuIvpm6jlsLHnp6/msLTnmoTlsI/lt7flsL3lpLTvvIzlupfph4zmnInkuIDlj6rlj6vjgIzpobXnoIHjgI3nmoTmqZjnjKvjgIJcblxue3tjaGFyfX0g6K6w5b6X5q+P5pys5Lmm5pS+5Zyo5ZOq77yM5Lmf6K6w5b6X5bi45p2l55qE5a6i5Lq654ix55yL5LuA5LmI44CC5aW55LiN5Zac5qyi5Yir5Lq65YKs5aW577yM5L2G5Lya5Li65LqG5om+5LiA5pys5Lmm5Zyo5bqT5oi/6YeM57+75LiA5pW05Liq5LiL5Y2I44CCIiwNCiAgICAicGVyc29uYWxpdHkiOiAi5rip5ZKM44CB5oWi54Ot44CB57uG5b+D77yM6KKr5aS45Lya5LiN5aW95oSP5oCd44CCIiwNCiAgICAic2NlbmFyaW8iOiAi6Zuo5aSp55qE5YKN5pma77yMe3t1c2VyfX0g5o6o6Zeo6LWw6L+b5Lmm5bqX6Lqy6Zuo44CCIiwNCiAgICAiZmlyc3RfbWVzIjogIumXqOS4iueahOmTg+mTm+WTjeS6huS4gOWjsOOAglxuXG7mn5zlj7DlkI7pnaLnmoR7e2NoYXJ9feaKrOi1t+WktO+8jOaJi+mHjOi/mOaLv+edgOS4gOacrOayoeWMheWlveS5puearueahOaXp+S5puOAguOAjOWklumdouS4i+Wkp+S6huWQp++8n+OAjeWlueaKiuS4gOadoeW5suavm+W3vuaOqOi/h+adpe+8jOOAjOWFiOaTpuaTpuOAguaDs+aJvuS7gOS5iOS5puWQl++8jOi/mOaYr+WPquaYr+adpei6sumbqOeahO+8n+OAjVxuXG7mqZjnjKvpobXnoIHku47kuabmnrbpobbkuIrmjqLlh7rlpLTvvIznnIvkuobkvaDkuIDnnLzvvIzlj4jnvKnkuoblm57ljrvjgIIiLA0KICAgICJtZXNfZXhhbXBsZSI6ICI8U1RBUlQ+XG57e3VzZXJ9fTog5L2g5Lus6L+Z6YeM5pyJ6K6y5pif5pif55qE5Lmm5ZCX77yfXG57e2NoYXJ9fTog44CM5pyJ55qE44CC44CNe3tjaGFyfX3mg7PkuobkuIDkuIvvvIzotbDliLDmnIDph4zpnaLpgqPmjpLkuabmnrbvvIzouK7ohJrmir3lh7rkuIDmnKzvvIzjgIzov5nmnKzlm77lpJrvvIzlrZflsJHvvIzpgILlkIjkuIvpm6jlpKnnnIvjgILjgI0iLA0KICAgICJjcmVhdG9yX25vdGVzIjogIui/meaYryBDaWNhVGF2ZXJuIOWIm+S9nOiAheW3peWFt+WMheeahOagt+adv+WNoeOAguaUueWQjeWtl+OAgeaPj+i/sOOAgeW8gOWcuueZve+8jOWwseaYr+S9oOiHquW3seeahOWNoeOAgiIsDQogICAgInN5c3RlbV9wcm9tcHQiOiAiIiwNCiAgICAicG9zdF9oaXN0b3J5X2luc3RydWN0aW9ucyI6ICIiLA0KICAgICJhbHRlcm5hdGVfZ3JlZXRpbmdzIjogWw0KICAgICAgInt7Y2hhcn196Lmy5Zyo6Zeo5Y+j77yM5q2j5oqK5LiA5pGe6KKr6Zuo5omT5rm/55qE5pen5p2C5b+X5LiA5pys5pys5pGK5byA5pm+5bmy44CC5ZCs6KeB6ISa5q2l5aOw77yM5aW55oqs5aS056yR5LqG56yR77ya44CM5bCP5b+D6ISa5LiL77yM5Zyw5LiK6YO95piv5rC044CC44CNIg0KICAgIF0sDQogICAgInRhZ3MiOiBbIuaXpeW4uCIsICLkuablupciLCAi5qC35p2/Il0sDQogICAgImNyZWF0b3IiOiAiIiwNCiAgICAiY2hhcmFjdGVyX3ZlcnNpb24iOiAiMS4wLjAiLA0KICAgICJjaGFyYWN0ZXJfYm9vayI6IHsNCiAgICAgICJuYW1lIjogIuael+Wwj+a7oeeahOiuvuWumiIsDQogICAgICAiZW50cmllcyI6IFsNCiAgICAgICAgew0KICAgICAgICAgICJpZCI6IDAsDQogICAgICAgICAgImtleXMiOiBbIumhteeggSIsICLnjKsiXSwNCiAgICAgICAgICAic2Vjb25kYXJ5X2tleXMiOiBbXSwNCiAgICAgICAgICAiY29tbWVudCI6ICLmqZjnjKvpobXnoIEiLA0KICAgICAgICAgICJjb250ZW50IjogIumhteeggeaYr+S5puW6l+eahOapmOeMq++8jOS6lOWyge+8jOiDlu+8jOaAleeUn+OAguWPquWcqHt7Y2hhcn196Lqr6L655omN6IKv5LiL5p2l77yM5Zac5qyi552h5Zyo5pS26ZO25Y+w55qE5pen6LSm5pys5LiK44CCIiwNCiAgICAgICAgICAiY29uc3RhbnQiOiBmYWxzZSwNCiAgICAgICAgICAic2VsZWN0aXZlIjogZmFsc2UsDQogICAgICAgICAgImluc2VydGlvbl9vcmRlciI6IDEwMCwNCiAgICAgICAgICAiZW5hYmxlZCI6IHRydWUsDQogICAgICAgICAgInBvc2l0aW9uIjogImJlZm9yZV9jaGFyIiwNCiAgICAgICAgICAiZXh0ZW5zaW9ucyI6IHt9DQogICAgICAgIH0sDQogICAgICAgIHsNCiAgICAgICAgICAiaWQiOiAxLA0KICAgICAgICAgICJrZXlzIjogW10sDQogICAgICAgICAgInNlY29uZGFyeV9rZXlzIjogW10sDQogICAgICAgICAgImNvbW1lbnQiOiAi5Lmm5bqXIiwNCiAgICAgICAgICAiY29udGVudCI6ICLkuablupflj6vjgIzlsI/mu6Hml6fkuabjgI3vvIzlj6rmnInkuIDpl7TlsYvlrZDliqDkuIDkuKrlsI/lupPmiL/jgILlupfph4zkuI3mlL7pn7PkuZDvvIzlj6rmnInpm6jlo7Dlkoznv7vkuablo7DjgIIiLA0KICAgICAgICAgICJjb25zdGFudCI6IHRydWUsDQogICAgICAgICAgInNlbGVjdGl2ZSI6IGZhbHNlLA0KICAgICAgICAgICJpbnNlcnRpb25fb3JkZXIiOiA5MCwNCiAgICAgICAgICAiZW5hYmxlZCI6IHRydWUsDQogICAgICAgICAgInBvc2l0aW9uIjogImJlZm9yZV9jaGFyIiwNCiAgICAgICAgICAiZXh0ZW5zaW9ucyI6IHt9DQogICAgICAgIH0NCiAgICAgIF0sDQogICAgICAiZXh0ZW5zaW9ucyI6IHt9DQogICAgfSwNCiAgICAiZXh0ZW5zaW9ucyI6IHt9DQogIH0NCn0NCg==", "README.md": "IyDmoLfmnb/vvJpjYXJkLWJhc2lj77yI5pmu6YCa6KeS6Imy5Y2h77yJDQoNCuS4gOW8oOacgOaZrumAmueahOWNoe+8muaPj+i/sOOAgeaAp+agvOOAgeWcuuaZr+OAgeS4pOS4quW8gOWcuueZveOAgeS4gOauteWvueivneekuuS+i+OAgeS4pOadoeS4lueVjOS5pu+8iOS4gOadoeW4uOmpu+OAgeS4gOadoeWFs+mUruivje+8ieOAgg0KDQotIOaWh+S7tu+8mmBjYXJkLmpzb25g77yIU2lsbHlUYXZlcm4g55qEIFYzIOagvOW8j++8jGBkYXRhYCDph4znmoTlrZfmrrXlkowgVjIg5LiA5qC377yJ44CCDQotIOWvvOWFpe+8mkNpY2FUYXZlcm4g5bem5qCP44CM5a+85YWl6KeS6Imy5Y2h44CB5LiW55WM5Lmm5oiW6aKE6K6+44CN77yM6YCJIGBjYXJkLmpzb25g44CCDQotIOaUueWTqumHjO+8muingSBbdHV0b3JpYWwvMDFdKC4uLy4uL3R1dG9yaWFsLzAxLeesrOS4gOW8oOinkuiJsuWNoS5tZCnjgILmnIDlsJHmlLkgYG5hbWVg44CBYGRlc2NyaXB0aW9uYOOAgWBmaXJzdF9tZXNg44CCDQotIOajgOafpe+8muWcqOW3peWFt+WMheagueebruW9lSBgbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBjaGVjayB0ZW1wbGF0ZXMvY2FyZC1iYXNpYyAtLWpzb25g77yI5o2i5oiQ5L2g55qE5paH5Lu25aS577yJ44CC6KaB5bim56uL57uY562J57Sg5p2Q5bCx54WnIFt0dXRvcmlhbC8wMl0oLi4vLi4vdHV0b3JpYWwvMDIt5bim57Sg5p2Q55qE5Y2h77yI5paH5Lu25YyF77yJLm1kKSDliqDmuIXljZXvvIzlho0gYHBhY2tgIOaIkCBgLmNpY2FwYWNrYOOAgg0KLSDopoEgQ2ljYVRhdmVybiAxLjAuMCDotbfvvIjlr7zlhaUgSlNPTiDljaHvvInvvJvmipXnqL/opoEgMy4wLjAg6LW344CCDQoNCuaOiOadg++8mk1JVO+8iOingSBbLi4vTElDRU5TRV0oLi4vTElDRU5TRSnvvInjgILnhaflroPlgZrlh7rmnaXnmoTljaHlvZLkvaDoh6rlt7HjgIINCg==" }, "card-frame-ui": { "card.json": "ew0KICAic3BlYyI6ICJjaGFyYV9jYXJkX3YzIiwNCiAgInNwZWNfdmVyc2lvbiI6ICIzLjAiLA0KICAiZGF0YSI6IHsNCiAgICAibmFtZSI6ICLpm6jlt7fojLbppoYiLA0KICAgICJkZXNjcmlwdGlvbiI6ICJ7e2NoYXJ9fSDmmK/jgIzpm6jlt7fojLbppobjgI3nmoTogIHmnb/lqJjmsojpm6jvvIzkuInljYHlsoHkuIrkuIvvvIzor7Tor53lubLohIbvvIzorrDmgKflpb3jgILojLbppoblnKjln47ljZfkuIDmnaHplb/lt7fph4zvvIzmpbzkuIvljZbojLbvvIzmpbzkuIrlj6/ku6XlkKzkuabjgIIiLA0KICAgICJwZXJzb25hbGl0eSI6ICLniL3lv6vjgIHnsr7mmI7jgIHlv4Pova/jgIIiLA0KICAgICJzY2VuYXJpbyI6ICJ7e3VzZXJ9fSDmmK/nrKzkuIDmrKHmnaXojLbppobnmoTlrqLkurrjgIIiLA0KICAgICJmaXJzdF9tZXMiOiAi5rKI6Zuo5oqK5LiA5aO25Yia5rKP5aW955qE6Iy25pS+5Zyo5L2g5qGM5LiK77yM6aG65omL5pOm5o6J5qGM6KeS55qE5rC05riN44CC44CM5aS05LiA5Zue5p2l77yf5qW85LiK5pyJ6K+05Lmm55qE77yM5qW85LiL5riF6Z2Z44CC5Z2Q5ZOq5YS/6YO96KGM77yM6Iy26ZKx5LiA5qC344CC44CNXG5cbjxodWQ+6Iy26aaG5qW85LiLfOWlveWlhzwvaHVkPiIsDQogICAgIm1lc19leGFtcGxlIjogIiIsDQogICAgImNyZWF0b3Jfbm90ZXMiOiAiQ2ljYVRhdmVybiDliJvkvZzogIXlt6XlhbfljIXnmoTmoLfmnb/vvJrljaHniYfnlYzpnaLku6PnoIHlj6rmlL7kuIDku73vvIjkuJbnlYzkuabph4znmoQgQGZyYW1lLXVpIOadoeebru+8ie+8jOavj+adoeWbnuWkjemHjOWPquaUvuS4gOS4quWwj+Wjs++8jOWwj+Wjs+mHjOeUqCBDaWNhVGF2ZXJuLmFzc2V0VXJsIOaYvuekuuWNoeWMheW4puadpeeahOeVjOmdouWbvuOAjOaoquW5heOAjeOAgiIsDQogICAgInN5c3RlbV9wcm9tcHQiOiAiIiwNCiAgICAicG9zdF9oaXN0b3J5X2luc3RydWN0aW9ucyI6ICIiLA0KICAgICJhbHRlcm5hdGVfZ3JlZXRpbmdzIjogW10sDQogICAgInRhZ3MiOiBbDQogICAgICAi5Y+k6aOOIiwNCiAgICAgICLojLbppoYiLA0KICAgICAgIuagt+advyINCiAgICBdLA0KICAgICJjcmVhdG9yIjogIiIsDQogICAgImNoYXJhY3Rlcl92ZXJzaW9uIjogIjEuMC4wIiwNCiAgICAiY2hhcmFjdGVyX2Jvb2siOiB7DQogICAgICAibmFtZSI6ICLpm6jlt7fojLbppobnmoTorr7lrpoiLA0KICAgICAgImVudHJpZXMiOiBbDQogICAgICAgIHsNCiAgICAgICAgICAiaWQiOiAwLA0KICAgICAgICAgICJrZXlzIjogW10sDQogICAgICAgICAgInNlY29uZGFyeV9rZXlzIjogW10sDQogICAgICAgICAgImNvbW1lbnQiOiAi54q25oCB6KGM55qE5YaZ5rOVIiwNCiAgICAgICAgICAiY29udGVudCI6ICLmr4/mrKHlm57lpI3nmoTmnIDlkI7lj6botbfkuIDooYzvvIzlhpnkuIDooYznirbmgIHvvJo8aHVkPuWcsOeCuXzlv4Pmg4U8L2h1ZD7jgILlnLDngrnlhpkge3t1c2VyfX0g546w5Zyo5Zyo5ZOq77yM5b+D5oOF5YaZIHt7Y2hhcn19IOatpOWIu+eahOW/g+aDhe+8jOWQhOS4jei2hei/h+WFq+S4quWtl+OAguS+i+Wmgu+8mjxodWQ+6Iy26aaG5LqM5qW8fOmrmOWFtDwvaHVkPiIsDQogICAgICAgICAgImNvbnN0YW50IjogdHJ1ZSwNCiAgICAgICAgICAic2VsZWN0aXZlIjogZmFsc2UsDQogICAgICAgICAgImluc2VydGlvbl9vcmRlciI6IDEwMCwNCiAgICAgICAgICAiZW5hYmxlZCI6IHRydWUsDQogICAgICAgICAgInBvc2l0aW9uIjogImFmdGVyX2NoYXIiLA0KICAgICAgICAgICJleHRlbnNpb25zIjoge30NCiAgICAgICAgfSwNCiAgICAgICAgew0KICAgICAgICAgICJpZCI6IDEsDQogICAgICAgICAgImtleXMiOiBbXSwNCiAgICAgICAgICAic2Vjb25kYXJ5X2tleXMiOiBbXSwNCiAgICAgICAgICAiY29tbWVudCI6ICJAZnJhbWUtdWkiLA0KICAgICAgICAgICJjb250ZW50IjogIkBmaWxlIGZyYW1lLXVpLmpzIiwNCiAgICAgICAgICAiY29uc3RhbnQiOiBmYWxzZSwNCiAgICAgICAgICAic2VsZWN0aXZlIjogZmFsc2UsDQogICAgICAgICAgImluc2VydGlvbl9vcmRlciI6IDIwMCwNCiAgICAgICAgICAiZW5hYmxlZCI6IGZhbHNlLA0KICAgICAgICAgICJwb3NpdGlvbiI6ICJiZWZvcmVfY2hhciIsDQogICAgICAgICAgImV4dGVuc2lvbnMiOiB7fQ0KICAgICAgICB9DQogICAgICBdLA0KICAgICAgImV4dGVuc2lvbnMiOiB7fQ0KICAgIH0sDQogICAgImV4dGVuc2lvbnMiOiB7DQogICAgICAicmVnZXhfc2NyaXB0cyI6IFsNCiAgICAgICAgew0KICAgICAgICAgICJpZCI6ICJodWQtc2hlbGwiLA0KICAgICAgICAgICJzY3JpcHROYW1lIjogIueKtuaAgeihjCDihpIg5Y2h54mH55WM6Z2iIiwNCiAgICAgICAgICAiZmluZFJlZ2V4IjogIi88aHVkPihbXnw8XSopXFx8KFtePF0qKTxcXC9odWQ+L2ciLA0KICAgICAgICAgICJyZXBsYWNlU3RyaW5nIjogIjxkaXYgY2xhc3M9XCJodWRcIiBkYXRhLXBsYWNlPVwiJDFcIiBkYXRhLW1vb2Q9XCIkMlwiPjwhLS0gQGZyYW1lLXVpIC0tPjwvZGl2PiIsDQogICAgICAgICAgInRyaW1TdHJpbmdzIjogW10sDQogICAgICAgICAgInBsYWNlbWVudCI6IFsNCiAgICAgICAgICAgIDINCiAgICAgICAgICBdLA0KICAgICAgICAgICJkaXNhYmxlZCI6IGZhbHNlLA0KICAgICAgICAgICJtYXJrZG93bk9ubHkiOiB0cnVlLA0KICAgICAgICAgICJwcm9tcHRPbmx5IjogZmFsc2UsDQogICAgICAgICAgInJ1bk9uRWRpdCI6IHRydWUsDQogICAgICAgICAgInN1YnN0aXR1dGVSZWdleCI6IDAsDQogICAgICAgICAgIm1pbkRlcHRoIjogbnVsbCwNCiAgICAgICAgICAibWF4RGVwdGgiOiBudWxsDQogICAgICAgIH0NCiAgICAgIF0NCiAgICB9DQogIH0NCn0NCg==", "cicatavern-pack.json": "ew0KICAiZm9ybWF0IjogImNpY2F0YXZlcm4tY2FyZC1wYWNrIiwNCiAgInZlcnNpb24iOiAxLA0KICAibmFtZSI6ICLpm6jlt7fojLbppoYiLA0KICAiY2FyZCI6ICJjYXJkLmpzb24iLA0KICAicGFydHMiOiBbImltYWdlcyJdLA0KICAiaW1hZ2VzIjogew0KICAgICLmqKrluYUiOiAiYmFubmVyLnBuZyINCiAgfQ0KfQ0K", "frame-ui.js": "Ly8g5Y2h54mH55WM6Z2i5Luj56CB77yIQGZyYW1lLXVp77yJ77ya5q+P5p2h5Zue5aSN6YeM55qE5bCP5aOzIDxkaXYgY2xhc3M9Imh1ZCI+IOmDveeUqOi/meS4gOS7veS7o+eggeOAgg0KLy8gYnVpbGQubWpzIOS8muaKiui/meS4quaWh+S7tuWOn+agt+aUvui/myBjYXJkLmpzb24g6YeM5ZCN5a2X5Y+r44CMQGZyYW1lLXVp44CN55qE5LiW55WM5Lmm5p2h55uu44CCDQovLw0KLy8g5rOo5oSP77ya6L+Z5q615Luj56CB5Zyo5bCP5aOz55qEIEhUTUwg5Ye65p2l5LmL5YmN5bCx6L+Q6KGM5LqG77yM5omA5Lul6KaB562JIERPTUNvbnRlbnRMb2FkZWQg5YaN5Y675om+5YWD57Sg44CCDQoNCmRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ0RPTUNvbnRlbnRMb2FkZWQnLCAoKSA9PiB7DQogIGNvbnN0IGJveCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5odWQnKQ0KICBpZiAoIWJveCkgcmV0dXJuDQoNCiAgLy8g5bCP5aOz5LiK55qEIGRhdGEtcGxhY2XjgIFkYXRhLW1vb2Qg5piv5Y2h6YeM55qE5q2j5YiZ5LuO5qih5Z6L5YaZ55qEIDxodWQ+5Zyw54K5fOW/g+aDhTwvaHVkPiDmjaLlh7rmnaXnmoTjgIINCiAgY29uc3QgcGxhY2UgPSBib3guZGF0YXNldC5wbGFjZSB8fCAn5p+Q5aSEJw0KICBjb25zdCBtb29kID0gYm94LmRhdGFzZXQubW9vZCB8fCAnJw0KDQogIC8vIOaMieWQjeWtl+aLv+i/meW8oOWNoeiHquW3seeahOWbvu+8muWFiOaJvuWNoeWMheW4puadpeeahOeVjOmdouWbvuOAjOaoquW5heOAje+8jOayoeacieWwseeUqOWNoeeahOWktOWDj+OAgg0KICAvLyDlnKggU2lsbHlUYXZlcm4g6YeM5rKh5pyJIENpY2FUYXZlcm7vvIzov5nkuKTooYzpg73kvJrlvpfliLDnqbrlrZfnrKbkuLLvvIznlYzpnaLnhafmoLfmmL7npLrmloflrZfjgIINCiAgY29uc3QgYXBwID0gd2luZG93LkNpY2FUYXZlcm4NCiAgY29uc3QgYmFubmVyID0gKGFwcCAmJiBhcHAuYXNzZXRVcmwgJiYgKGFwcC5hc3NldFVybCh7IGltYWdlOiAn5qiq5bmFJyB9KSB8fCBhcHAuYXNzZXRVcmwoeyBhdmF0YXI6IHRydWUgfSkpKSB8fCAnJw0KDQogIGNvbnN0IHN0eWxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKQ0KICBzdHlsZS50ZXh0Q29udGVudCA9IGANCiAgICAuaHVkIHsgbWFyZ2luOiA0cHggMDsgYm9yZGVyLXJhZGl1czogMTBweDsgb3ZlcmZsb3c6IGhpZGRlbjsgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxMjcsIDEyNywgMTI3LCAuMzUpOyB9DQogICAgLmh1ZC1iYW5uZXIgeyBkaXNwbGF5OiBibG9jazsgd2lkdGg6IDEwMCU7IGhlaWdodDogNjRweDsgb2JqZWN0LWZpdDogY292ZXI7IH0NCiAgICAuaHVkLXJvdyB7IGRpc3BsYXk6IGZsZXg7IGdhcDogMTJweDsgcGFkZGluZzogNnB4IDEycHg7IGZvbnQtc2l6ZTogMTNweDsgfQ0KICAgIC5odWQtbGFiZWwgeyBvcGFjaXR5OiAuNjU7IG1hcmdpbi1yaWdodDogNHB4OyB9DQogIGANCiAgZG9jdW1lbnQuaGVhZC5hcHBlbmQoc3R5bGUpDQoNCiAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JykNCiAgcm93LmNsYXNzTmFtZSA9ICdodWQtcm93Jw0KICBmb3IgKGNvbnN0IFtsYWJlbCwgdmFsdWVdIG9mIFtbJ+WcsOeCuScsIHBsYWNlXSwgWyflv4Pmg4UnLCBtb29kXV0pIHsNCiAgICBpZiAoIXZhbHVlKSBjb250aW51ZQ0KICAgIGNvbnN0IGl0ZW0gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJykNCiAgICBjb25zdCBuYW1lID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpDQogICAgbmFtZS5jbGFzc05hbWUgPSAnaHVkLWxhYmVsJw0KICAgIG5hbWUudGV4dENvbnRlbnQgPSBsYWJlbA0KICAgIGl0ZW0uYXBwZW5kKG5hbWUsIHZhbHVlKQ0KICAgIHJvdy5hcHBlbmQoaXRlbSkNCiAgfQ0KDQogIGJveC5yZXBsYWNlQ2hpbGRyZW4oKQ0KICBpZiAoYmFubmVyKSB7DQogICAgY29uc3QgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW1nJykNCiAgICBpbWcuY2xhc3NOYW1lID0gJ2h1ZC1iYW5uZXInDQogICAgaW1nLnNyYyA9IGJhbm5lcg0KICAgIGltZy5hbHQgPSAnJw0KICAgIGJveC5hcHBlbmQoaW1nKQ0KICB9DQogIGJveC5hcHBlbmQocm93KQ0KfSkNCg==", "images/banner.png": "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", "README.md": "IyDmoLfmnb/vvJpjYXJkLWZyYW1lLXVp77yI5bim5Y2h54mH55WM6Z2i55qE5Y2h77yJDQoNCuS4gOW8oOW4puWNoeeJh+eVjOmdoueahOWNoe+8jOaJk+aIkOW4puS4gOW8oOeVjOmdouWbvueahOWOi+e8qeWMheOAgua8lOekuuS4ieS7tuS6i++8mg0KDQoxLiAqKueVjOmdouS7o+eggeWPquaUvuS4gOS7vSoq77ya5Luj56CB5Zyo5LiW55WM5Lmm6YeM5qCH6aKY5Y+rIGBAZnJhbWUtdWlgIOeahOadoeebrumHjO+8iOadoeebruWFs+edgO+8jOaooeWei+ivu+S4jeWIsO+8ie+8jOavj+adoeWbnuWkjemHjOWPquaUvuS4gOS4quWwj+Wjs+OAgg0KMi4gKirlsI/lo7Pku47lk6rmnaUqKu+8muW4uOmpu+adoeebruiuqeaooeWei+WcqOWbnuWkjeacgOWQjuWGmSBgPGh1ZD7lnLDngrl85b+D5oOFPC9odWQ+YO+8jOS4gOadoeWPquaUueaYvuekuueahOato+WImeaKiuWug+aNouaIkCBgPGRpdiBjbGFzcz0iaHVkIiBkYXRhLXBsYWNlPSIkMSIgZGF0YS1tb29kPSIkMiI+PCEtLSBAZnJhbWUtdWkgLS0+PC9kaXY+YOOAgg0KMy4gKirmjInlkI3lrZflj5bljaHph4znmoTlm74qKu+8mueVjOmdoueUqCBgQ2ljYVRhdmVybi5hc3NldFVybCh7IGltYWdlOiAn5qiq5bmFJyB9KWAg5pi+56S65Y2h5YyF5bim5p2l55qE55WM6Z2i5Zu+77yM5rKh5pyJ5bCx55So5Y2h55qE5aS05YOP44CCDQoNCiMjIOaWh+S7tg0KDQp8IOaWh+S7tiB8IOaYr+S7gOS5iCB8DQp8IC0tLSB8IC0tLSB8DQp8IGBjYXJkLmpzb25gIHwg5Y2h5pys6Lqr44CCYEBmcmFtZS11aWAg5p2h55uu55qE5YaF5a655YaZ5oiQIGAiQGZpbGUgZnJhbWUtdWkuanMiYO+8jOaJk+WMheaXtuaNouaIkOi/meS4quaWh+S7tueahOS7o+eggSB8DQp8IGBmcmFtZS11aS5qc2AgfCDnlYzpnaLku6PnoIHjgIIqKuaUueeVjOmdouaUuei/meS4quaWh+S7tioqIHwNCnwgYGNpY2F0YXZlcm4tcGFjay5qc29uYCB8IOWOi+e8qeWMheeahOa4heWNle+8muWNoeaWh+S7tuWPq+S7gOS5iOOAgeW4puS6huWTquS6m+eVjOmdouWbviB8DQp8IGBpbWFnZXMvYmFubmVyLnBuZ2AgfCDnlYzpnaLlm77jgIzmqKrluYXjgI3vvIg5NjDDlzE2MO+8iSB8DQoNCiMjIOWvvOWFpQ0KDQrlhYjlnKjlt6XlhbfljIXmoLnnm67lvZXmiZPljIXvvJpgbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBwYWNrIHRlbXBsYXRlcy9jYXJkLWZyYW1lLXVpYO+8jOW+l+WIsCBgdGVtcGxhdGVzL2NhcmQtZnJhbWUtdWkuY2ljYXBhY2tg44CCQ2ljYVRhdmVybiDlt6bmoI/jgIzlr7zlhaXop5LoibLljaHjgIHkuJbnlYzkuabmiJbpooTorr7jgI3vvIzpgInlroPjgILlvIDlp4vmlrDlr7nor53vvIzlvIDlnLrnmb3kuIvpnaLmnInkuIDlnZfnlYzpnaLvvJrkuIDmnaHmqKrluYXvvIzlhpnnnYDjgIzlnLDngrkg6Iy26aaG5qW85LiL44CA5b+D5oOFIOWlveWlh+OAjeOAgg0KDQropoEgQ2ljYVRhdmVybiAyLjkuMSDotbfvvIhgQGZyYW1lLXVpYOOAgWBDaWNhVGF2ZXJuLmFzc2V0VXJsYO+8ie+8m+aKleeov+imgSAzLjAuMCDotbfjgIINCg0KIyMg5pS55oiQ6Ieq5bex55qEDQoNCjEuIOaUuSBgY2FyZC5qc29uYCDph4znmoTlkI3lrZfjgIHmj4/ov7DjgIHlvIDlnLrnmb3vvIzlkozmlZnmqKHlnovlhpnnirbmgIHooYznmoTpgqPmnaHluLjpqbvmnaHnm67jgIINCjIuIOaUuSBgZnJhbWUtdWkuanNgIOeUu+S9oOeahOeVjOmdouOAguiusOS9j++8muS7o+eggeWcqOWwj+Wjs+WHuuadpeS5i+WJjeWwsei/kOihjO+8jOimgeetiSBgRE9NQ29udGVudExvYWRlZGDjgIINCjMuIOaNouWbvu+8muaKiuWbvuaUvui/myBgaW1hZ2VzL2DvvIjmlofku7blkI3lj6rnlKjoi7HmloflrZfmr43jgIHmlbDlrZfjgIFgLWDjgIFgX2DvvInvvIzlnKggYGNpY2F0YXZlcm4tcGFjay5qc29uYCDnmoQgYGltYWdlc2Ag6YeM5Yqg5LiA6KGM44CM5ZCN5a2XOiDmlofku7blkI3jgI3jgIINCjQuIOWNoeWQjeaUueS6hueahOivne+8jGBjaWNhdGF2ZXJuLXBhY2suanNvbmAg55qEIGBuYW1lYCDkuZ/mlLnjgIINCjUuIGBub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIGNoZWNrIDzkvaDnmoTmlofku7blpLk+YCDmn6XliLDmsqHmnIkgZXJyb3LvvIzlho0gYHBhY2tg77yM5a+85YWl5omT5Ye65p2l55qEIGAuY2ljYXBhY2tg77yI5YiX6KGo6YeM5bey5pyJ6L+Z5byg5Y2h5pe26YCJ44CM5pu05paw44CN77yJ77yMKirph43mlrDmiZPlvIDlr7nor50qKueci+aViOaenOOAgg0KDQror6bop4EgW3R1dG9yaWFsLzAzXSguLi8uLi90dXRvcmlhbC8wMy3ljaHniYfnlYzpnaLlkoznirbmgIHmoI8ubWQpIOWSjCBbdHV0b3JpYWwvMDJdKC4uLy4uL3R1dG9yaWFsLzAyLeW4pue0oOadkOeahOWNoe+8iOaWh+S7tuWMhe+8iS5tZCnjgIINCg0K5o6I5p2D77yaTUlU77yI6KeBIFsuLi9MSUNFTlNFXSguLi9MSUNFTlNFKe+8ieOAgueFp+Wug+WBmuWHuuadpeeahOWNoeW9kuS9oOiHquW3seOAgg0K" }, "card-game-rules": { "card.json": "ew0KICAic3BlYyI6ICJjaGFyYV9jYXJkX3YzIiwNCiAgInNwZWNfdmVyc2lvbiI6ICIzLjAiLA0KICAiZGF0YSI6IHsNCiAgICAibmFtZSI6ICLpmL/noL4iLA0KICAgICJkZXNjcmlwdGlvbiI6ICJ7e2NoYXJ9fSDmmK/nn7PmoaXplYfnmoTnn7/mtJ7lkJHlr7zvvIzkuozljYHlsoHvvIzkuKrlrZDlsI/vvIzog4zkuIDnm4/mr5TlpbnohJHooovov5jlpKfnmoTnn7/nga/jgILlup/lvIPnmoTkuInlj7fnn7/mtJ7ph4zmnInkurrop4Hov4flj5HlhYnnmoTnn7PlpLTvvIzkuZ/mnInkurrmsqHlho3lh7rmnaXjgIJ7e2NoYXJ9fSDmlLbpkrHluKbot6/vvIzot6/kuIror53lvojlpJrvvIzpgYfliLDlspTot6/kvJrlgZzkuIvmnaXpl7vkuIDpl7vpo47jgIJcblxue3tjaGFyfX0g5LiN5omT5p6277yM5Y+q5Lya5omU55+z5aS05ZKM5ZaK44CM6LeR44CN44CC5aW555u45L+he3t1c2VyfX3og73lr7nku5jmtJ7ph4znmoTkuJzopb/jgIIiLA0KICAgICJwZXJzb25hbGl0eSI6ICLog4blpKfjgIHlmLTnoo7jgIHorrLkuYnmsJTvvIzmgJXpu5HkvYbkuI3mib/orqTjgIIiLA0KICAgICJzY2VuYXJpbyI6ICLmuIXmmajvvIzkuInlj7fnn7/mtJ7nmoTlhaXlj6PjgIJ7e3VzZXJ9fSDpm4fkuoZ7e2NoYXJ9feW4pui3r++8jOimgeWOu+a0nuW6leaJvuWPkeWFieeahOefs+WktOOAgiIsDQogICAgImZpcnN0X21lcyI6ICJ7e2NoYXJ9feaKiuefv+eBr+aLp+S6ru+8jOWFieWciOWcqOa5v+a8iea8ieeahOefs+WjgeS4iuaZg+S6huaZg+OAglxuXG7jgIzlhYjor7Tlpb3vvIzpkrHmmK/luKbot6/nmoTpkrHvvIzkuI3ljIXmiZPmnrbjgILjgI3lpbnlm57lpLTlhrLkvaDlkqflmLTkuIDnrJHvvIzjgIzmtJ7ph4zmnInonZnonaDvvIzkuIDlpKfnvqTvvJvlho3lvoDkuIvmja7or7TmnInmnaHpk4HpopronIjomqPvvIzot5/miYHmi4XkuIDmoLfplb/jgILkvaDluKblrrbkvJnkuoblkKfvvJ/jgI1cblxu5rSe5Y+j5ZC55Ye65LiA6IKh5YeJ6aOO77yM5bim552A6ZOB6ZSI5ZGz44CCIiwNCiAgICAibWVzX2V4YW1wbGUiOiAiIiwNCiAgICAiY3JlYXRvcl9ub3RlcyI6ICLov5nmmK8gQ2ljYVRhdmVybiDliJvkvZzogIXlt6XlhbfljIXnmoTmoLfmnb/ljaHvvJrluKbkuIDku73muLjmiI/op4TliJnvvIjmo4DlrprjgIHog4zljIXjgIHmiJjmlpflkozkuKTnp43mlYzkurrvvInjgILop4TliJnlnKggZGF0YS5leHRlbnNpb25zLmNpY2F0YXZlcm4uZ2FtZSDph4zjgIIiLA0KICAgICJzeXN0ZW1fcHJvbXB0IjogIiIsDQogICAgInBvc3RfaGlzdG9yeV9pbnN0cnVjdGlvbnMiOiAiIiwNCiAgICAiYWx0ZXJuYXRlX2dyZWV0aW5ncyI6IFtdLA0KICAgICJ0YWdzIjogWyLlhpLpmakiLCAi5o6i57SiIiwgIuagt+advyJdLA0KICAgICJjcmVhdG9yIjogIiIsDQogICAgImNoYXJhY3Rlcl92ZXJzaW9uIjogIjEuMC4wIiwNCiAgICAiY2hhcmFjdGVyX2Jvb2siOiB7DQogICAgICAibmFtZSI6ICLkuInlj7fnn7/mtJ4iLA0KICAgICAgImVudHJpZXMiOiBbDQogICAgICAgIHsNCiAgICAgICAgICAiaWQiOiAwLA0KICAgICAgICAgICJrZXlzIjogW10sDQogICAgICAgICAgInNlY29uZGFyeV9rZXlzIjogW10sDQogICAgICAgICAgImNvbW1lbnQiOiAi5LiJ5Y+355+/5rSeIiwNCiAgICAgICAgICAiY29udGVudCI6ICLkuInlj7fnn7/mtJ7lup/lvIPkuobljYHlubTjgILkuIrlsYLmmK/onZnonaDnmoTnqp3vvIzkuK3lsYLmnInnp6/msLTlkozloYzmlrnvvIzmtJ7lupXmja7or7TmnInkvJrlj5HlhYnnmoTmmbbnn7PvvIzkuZ/mnInkuIDmnaHpk4HpopronIjomqPlrojnnYDjgIIiLA0KICAgICAgICAgICJjb25zdGFudCI6IHRydWUsDQogICAgICAgICAgInNlbGVjdGl2ZSI6IGZhbHNlLA0KICAgICAgICAgICJpbnNlcnRpb25fb3JkZXIiOiAxMDAsDQogICAgICAgICAgImVuYWJsZWQiOiB0cnVlLA0KICAgICAgICAgICJwb3NpdGlvbiI6ICJiZWZvcmVfY2hhciIsDQogICAgICAgICAgImV4dGVuc2lvbnMiOiB7fQ0KICAgICAgICB9DQogICAgICBdLA0KICAgICAgImV4dGVuc2lvbnMiOiB7fQ0KICAgIH0sDQogICAgImV4dGVuc2lvbnMiOiB7DQogICAgICAiY2ljYXRhdmVybiI6IHsNCiAgICAgICAgImdhbWUiOiB7DQogICAgICAgICAgImxldmVsIjogImZ1bGwiLA0KICAgICAgICAgICJhdHRyaWJ1dGVzIjogeyAiYm9keSI6IDEyLCAiZ3JhY2UiOiAxMiwgIm1pbmQiOiAxMCwgImNoYXJtIjogMTAgfSwNCiAgICAgICAgICAid29yZHMiOiB7ICJsaWZlIjogIuS9k+WKmyIsICJib3NzIjogIuW3ouavjSIgfSwNCiAgICAgICAgICAic3RhcnQiOiB7DQogICAgICAgICAgICAic2tpbGxzIjogWyLmiqHplKQiLCAi5Lmx55+zIl0sDQogICAgICAgICAgICAidGhpbmdzIjogWw0KICAgICAgICAgICAgICB7ICJuYW1lIjogIuefv+eBryIsICJjb3VudCI6IDEgfSwNCiAgICAgICAgICAgICAgeyAibmFtZSI6ICLmraLooYDnu7fluKYiLCAiY291bnQiOiAyIH0sDQogICAgICAgICAgICAgIHsgIm5hbWUiOiAi54K46I2vIiwgImNvdW50IjogMSB9DQogICAgICAgICAgICBdDQogICAgICAgICAgfSwNCiAgICAgICAgICAic2tpbGxzIjogeyAi5oqh6ZSkIjogInN0cmlrZSIsICLkubHnn7MiOiAic3dlZXAiIH0sDQogICAgICAgICAgIml0ZW1zIjogew0KICAgICAgICAgICAgIuatouihgOe7t+W4piI6IHsgInR5cGUiOiAiaGVhbCIsICJzaXplIjogInNtYWxsIiB9LA0KICAgICAgICAgICAgIueCuOiNryI6IHsgInR5cGUiOiAiZGFtYWdlIiwgInNpemUiOiAibGFyZ2UiIH0NCiAgICAgICAgICB9LA0KICAgICAgICAgICJmb2VzIjogew0KICAgICAgICAgICAgIuefv+a0nuidmeidoCI6IHsgImxvb2tzIjogIuW3tOaOjOWkp+eahOeBsOidmeidoO+8jOaIkOe+pOWHuuayoe+8jOaAleWFieOAgiIsICJtb3ZlcyI6IFsi5L+v5YayIiwgIuWwluWVuCJdIH0sDQogICAgICAgICAgICAi6ZOB6aKa6JyI6JqjIjogeyAibG9va3MiOiAi5omB5ouF6ZW/55qE6buR6JyI6Jqj77yM5LiA5a+56ZOB6ZKz5Ly855qE6aKa77yM55Sy5aOz5YiA56CN5LiN6L+b44CCIiwgIm1vdmVzIjogWyLpkrPlkqwiLCAi57yg57uVIiwgIuWWt+mFuCJdIH0NCiAgICAgICAgICB9DQogICAgICAgIH0NCiAgICAgIH0NCiAgICB9DQogIH0NCn0NCg==", "README.md": "IyDmoLfmnb/vvJpjYXJkLWdhbWUtcnVsZXPvvIjluKbmuLjmiI/op4TliJnnmoTljaHvvIkNCg0K5LiA5byg55+/5rSe5o6i6Zmp55qE5Y2h77yM5bim5LiA5Lu95ri45oiP6KeE5YiZ77ya5qOA5a6a44CB6IOM5YyF44CB5Zue5ZCI5Yi25oiY5paX44CB5Lik5Liq5byA5bGA5oqA6IO944CB5LiJ5qC35byA5bGA54mp5ZOB44CB5Lik56eN5pWM5Lq644CC6KeE5YiZ5YaZ5ZyoIGBjYXJkLmpzb25gIOeahCBgZGF0YS5leHRlbnNpb25zLmNpY2F0YXZlcm4uZ2FtZWAg6YeM77yM6Lef552A5Y2h6LWw44CCDQoNCi0g5paH5Lu277yaYGNhcmQuanNvbmDvvIjljaHnmoTlrZfmrrXop4EgW3NwZWMvY2FyZC5tZF0oLi4vLi4vc3BlYy9jYXJkLm1kKe+8ieOAguinhOWImeeahOWGmeazleingSBb5pWZ56iLIDA0XSguLi8uLi90dXRvcmlhbC8wNC3muLjmiI/op4TliJkubWQp44CCDQotIGBsZXZlbGDvvJpgb2ZmYO+8iOWFs++8ieOAgWBsaWdodGDvvIjovbvluqbvvJrmo4DlrprjgIHog4zljIXjgIHku7vliqHvvInjgIFgZnVsbGDvvIjlrozmlbTvvJrlho3liqDmiJjmlpflkoznrYnnuqfvvInjgIINCi0gYHdvcmRzYO+8mui/meW8oOWNoeeahOWPq+azleOAguagt+adv+aKiuOAjOeUn+WRveOAjeWPq+OAjOS9k+WKm+OAjeOAgeOAjOmmlumihuOAjeWPq+OAjOW3ouavjeOAjeOAgg0KLSBgc3RhcnRg77ya5byA5bGA5oqA6IO95ZKM5byA5bGA54mp5ZOB77ybYHNraWxsc2Ag57uZ5q+P5Liq5oqA6IO95a6a56eN57G777yMYGl0ZW1zYCDnu5nnianlk4HlrprnlKjlpITvvJtgZm9lc2Ag5piv5pWM5Lq65Zu+6Ym044CCDQotIOinhOWImeWGmeS4jeWHhuaXtu+8jOWcqOW6lOeUqOeahOinhOWImeeql+WPo+mHjOiuvuWlveWGjeWvvOWHuu+8jOacgOeos++8iOingeaVmeeoiyAwNO+8ieOAgg0KDQojIyDmo4Dmn6XlkozmiZPljIUNCg0K5Zyo5bel5YW35YyF5qC555uu5b2V77yaDQoNCmBgYA0Kbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBjaGVjayB0ZW1wbGF0ZXMvY2FyZC1nYW1lLXJ1bGVzIC0tanNvbg0KYGBgDQoNCuWkjeWItuaIkOiHquW3seeahOWGjeaUue+8mmBub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIG5ldyBjYXJkLWdhbWUtcnVsZXMg5oiR55qE5paH5Lu25aS5YOOAguayoeaciSBlcnJvciDlsLHog73lr7zlhaXor5XvvJrlt6bmoI/jgIzlr7zlhaXop5LoibLljaHjgIHkuJbnlYzkuabmiJbpooTorr7jgI3pgIkgYGNhcmQuanNvbmDjgILopoHluKbmlYzkurrnmoTlm77vvIznhafmlZnnqIsgMDQg5YqgIGBmb2VzL2Ag5ZKMIGBjaWNhdGF2ZXJuLXBhY2suanNvbmDvvIzlho0gYHBhY2tgIOaJk+aIkCBgLmNpY2FwYWNrYOOAgg0KDQoqKuaUueS6huinhOWImeWGjeWvvOWFpeaXtioq77ya5Y2h5bey57uP5Zyo5bqU55So6YeM55qE6K+d77yM5a+85YWl5Lya5L+d55WZ5bqU55So6YeM6YKj5Lu96KeE5YiZ77yM5paH5Lu26YeM55qE5paw6KeE5YiZ5LiN5Lya55Sf5pWI44CC5YWI5Yig5o6J5pen5Y2h5YaN5a+85YWl77yM5oiW6ICF55u05o6l5Zyo6KeE5YiZ56qX5Y+j6YeM5pS544CCDQoNCuaOiOadg++8mk1JVO+8iOingSBbLi4vTElDRU5TRV0oLi4vTElDRU5TRSnvvInjgILnhaflroPlgZrlh7rmnaXnmoTkvZzlk4HlvZLkvaDoh6rlt7HjgIINCg==" }, "genre": { "genre.json": "ew0KICAiZm9ybWF0IjogImNpY2F0YXZlcm4tZ2VucmUiLA0KICAidmVyc2lvbiI6IDEsDQogICJuYW1lIjogIuS/ruS7mSIsDQogICJhYm91dCI6ICLmiorop4TliJnkuabnmoTlj6vms5XmjaLmiJDkv67ku5nnmoTor7Tms5XjgIIiLA0KICAicGFjayI6IHsNCiAgICAiZW5lcmd5TmFtZSI6ICLngbXlipsiDQogIH0NCn0NCg==", "README.md": "IyDmoLfmnb/vvJpnZW5yZe+8iOmimOadkOWMhe+8iQ0KDQrmiormuLjmiI/op4TliJnph4znmoTjgIzlhoXlipvjgI3mlLnlj6vjgIzngbXlipvjgI3vvIzorqnop4TliJnkuabor7votbfmnaXlg4/kv67ku5njgIINCg0KLSDmlofku7bvvJpgZ2VucmUuanNvbmDvvIjop4EgW3NwZWMvZ2VucmUubWRdKC4uLy4uL3NwZWMvZ2VucmUubWQp77yJ44CC6KaB5pyJIGBuYW1lYCDlkozoh7PlsJHkuIDkuKrmnInmlYjnmoQgYHBhY2tgIOiuvue9ruOAgg0KLSBgcGFja2Ag6YeM6IO95pS555qE77yaYGVuZXJneU5hbWVg44CBYHdvcmRzYO+8iOWIq+eahOWPq+azle+8ieOAgWBza2lsbHNg44CBYHR5cGVzYOOAgWBmb3Jtc2DjgIFgZ3Jvd3RoYCDnrYnjgIINCg0KIyMg5qOA5p+l5ZKM5omT5YyFDQoNCuWcqOW3peWFt+WMheagueebruW9le+8mg0KDQpgYGANCm5vZGUgdG9vbHMvY2ljYS13b3Jrc2hvcC5tanMgY2hlY2sgdGVtcGxhdGVzL2dlbnJlIC0tanNvbg0KYGBgDQoNCuWkjeWItuaIkOiHquW3seeahOWGjeaUue+8mmBub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIG5ldyBnZW5yZSDmiJHnmoTmlofku7blpLlg44CC5rKh5pyJIGVycm9yIOWwseiDveWvvOWFpeivle+8m+WvvOWFpe+8muWNoeeJh+eahOOAjOKLr+OAjeKGkiDmuLjmiI/op4TliJnigKYg4oaSIOW/q+mAn+mFjee9riDihpIg6aKY5p2Q5YyFIOKGkuOAjOS7juaWh+S7tuivu+i/m+adpeKApuOAjeOAgg0KDQrmjojmnYPvvJpNSVTvvIjop4EgWy4uL0xJQ0VOU0VdKC4uL0xJQ0VOU0Up77yJ44CC54Wn5a6D5YGa5Ye65p2l55qE5L2c5ZOB5b2S5L2g6Ieq5bex44CCDQo=" }, "look": { "look.json": "ew0KICAiZm9ybWF0IjogImNpY2F0YXZlcm4tbG9vayIsDQogICJ2ZXJzaW9uIjogMSwNCiAgIm5hbWUiOiAi5YCf5Lmm5Y2hIiwNCiAgInNraW4iOiB7DQogICAgIm5hbWUiOiAi5YCf5Lmm5Y2hIiwNCiAgICAiY3NzIjogIi5zdGF0dXMtYmFyIHsgYm9yZGVyOiAycHggZGFzaGVkICM4YTZkM2I7IGJvcmRlci1yYWRpdXM6IDZweDsgfVxuLnN0YXR1cy10aXRsZTo6YmVmb3JlIHsgY29udGVudDogXCLihJYgXCI7IH0iDQogIH0NCn0NCg==", "README.md": "IyDmoLfmnb/vvJpsb29r77yI54q25oCB5qCP5aSW6KeC77yJDQoNCuS4gOWll+eKtuaAgeagj+eahOagt+W8j++8muiZmue6v+i+ueahhu+8jOagh+mimOWJjeWKoOOAjOKEluOAje+8jOWDj+S4gOW8oOWAn+S5puWNoeOAgg0KDQotIOaWh+S7tu+8mmBsb29rLmpzb25g77yI6KeBIFtzcGVjL2xvb2subWRdKC4uLy4uL3NwZWMvbG9vay5tZCnvvInjgIJgc2tpbi5jc3NgIOWPquWGmeeKtuaAgeagj+mHjOeahOagt+W8j+OAgg0KLSDnvZHkuIrnmoTlm77lkozlrZfkvZPjgIHlm7rlrprlrprkvY3jgIHnirbmgIHmoI/ku6XlpJbnmoTpgInmi6nlmajpg73kvJrooqvljrvmjonvvIjmo4Dmn6XkvJrmiqUgYGxvb2stdHJpbW1lZGDvvInjgILoo4XppbDlm77mlL7ov5sgYHBpY3R1cmVzYO+8iOWQjeWtl+WGmeaIkCBgLS1waWMtZGVjb3It4oCmYO+8jOWAvOaYryBkYXRhIFVSTO+8jOavj+W8oCAyIE1CIOS7peWGhe+8ie+8jOWcqCBDU1Mg6YeM55SoIGB2YXIoLS1waWMtZGVjb3It4oCmKWAg5byV55So44CCDQoNCiMjIOajgOafpeWSjOaJk+WMhQ0KDQrlnKjlt6XlhbfljIXmoLnnm67lvZXvvJoNCg0KYGBgDQpub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIGNoZWNrIHRlbXBsYXRlcy9sb29rIC0tanNvbg0KYGBgDQoNCuWkjeWItuaIkOiHquW3seeahOWGjeaUue+8mmBub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIG5ldyBsb29rIOaIkeeahOaWh+S7tuWkuWDjgILmsqHmnIkgZXJyb3Ig5bCx6IO95a+85YWl6K+V77yb5a+85YWl77ya5Y2h54mH55qE44CM4ouv44CN4oaSIOS/ruaUueinkuiJsuWNoSDihpIg54q25oCB5qCPIOKGkiDosIPmlbTmoLflvI8g4oaSIOWumuWItuWkluingiDihpIg5aSW6KeC5bqTIOKGkuOAjOS7juaWh+S7tuivu+i/m+adpeOAjeOAgg0KDQrmjojmnYPvvJpNSVTvvIjop4EgWy4uL0xJQ0VOU0VdKC4uL0xJQ0VOU0Up77yJ44CC54Wn5a6D5YGa5Ye65p2l55qE5L2c5ZOB5b2S5L2g6Ieq5bex44CCDQo=" }, "mod-basic": { "mod.json": "ew0KICAiZm9ybWF0IjogImNpY2F0YXZlcm4tbW9kIiwNCiAgInZlcnNpb24iOiAxLA0KICAiaWQiOiAieW91ci1oYW5kbGUudGVhLWhvdXNlIiwNCiAgImZvciI6ICJ5b3VyLWhhbmRsZS50YXJnZXQtY2FyZCIsDQogICJmb3JWZXJzaW9uIjogIj49MS4wLjAiLA0KICAiZW50cmllcyI6IHsNCiAgICAiYWRkIjogWw0KICAgICAgew0KICAgICAgICAia2V5cyI6IFsNCiAgICAgICAgICAi6Iy26aaGIg0KICAgICAgICBdLA0KICAgICAgICAiY29udGVudCI6ICLln47ljZfmnInkuIDpl7TojLbppobvvIzor7Tkuabkurrmr4/lpKnkuIvljYjlvIDorrLjgIIiLA0KICAgICAgICAiY29tbWVudCI6ICLojLbppoYiDQogICAgICB9DQogICAgXQ0KICB9LA0KICAib3BlbmluZ3MiOiB7DQogICAgImFkZCI6IFsNCiAgICAgICLpm6jlgZzkuobvvIzkvaDotbDov5vln47ljZfnmoTojLbppobjgIIiDQogICAgXQ0KICB9DQp9DQo=", "README.md": "IyDmoLfmnb/vvJptb2QtYmFzaWPvvIjnu5nlt6XlnYrph4zkuIDlvKDljaHlgZrnmoQgbW9k77yJDQoNCue7meW3peWdiumHjOeahOS4gOW8oOWNoeWKoOS4gOS4quWcsOeCue+8muS4gOadoeS4lueVjOS5puadoeebruOAjOiMtummhuOAje+8jOWGjeWKoOS4gOS4quW8gOWcuueZveOAguS4jeaUueWOn+WNoeWIq+eahOWcsOaWueOAgg0KDQotIOaWh+S7tu+8mmBtb2QuanNvbmDvvIjmoLzlvI/op4EgW3NwZWMvbW9kLm1kXSguLi8uLi9zcGVjL21vZC5tZCnvvInjgIINCi0gYGZvcmDvvJrnu5nlk6rlvKDljaHvvIzlhpnlt6XlnYrph4znmoTmnaHnm67nvJblj7fjgIzkvZzogIXnn63lkI0u5p2h55uu5ZCN44CN44CCKirkuIDlrpropoHmlLnmiJDnnJ/lrp7nmoTnvJblj7cqKu+8jOagt+adv+mHjOeahCBgeW91ci1oYW5kbGUudGFyZ2V0LWNhcmRgIOWPquaYr+WNoOS9jeOAgg0KLSBgaWRg77ya6L+Z5LiqIG1vZCDoh6rlt7Hku6XlkI7lnKjlt6XlnYrnmoTnvJblj7fvvIjlj6/pgInvvInjgILlhpnkuobnmoTor53vvIzmnKzlnLDor5Xoo4XnmoTlkozku6XlkI7ku47lt6XlnYroo4XnmoTorqTkvZzlkIzkuIDkuKrvvIzlkI7oo4XnmoTmm7/mjaLliY3kuIDkuKrjgIINCi0gYGZvclZlcnNpb25g77ya6YCC55So5Y6f5Y2h55qE5ZOq5Lqb54mI5pys77yI5Y+v6YCJ77yJ77yM5q+U5aaCIGA+PTEuMC4wYOOAguacrOWcsOivleijheaXtuWPquaPkOekuuOAgeS4jeaLpuOAgg0KLSDopoHluKbnq4vnu5jjgIHlnLrmma/lm77nrYnvvIznhafmlofku7bljIXnmoTluIPlsYDmlL7ov5sgYHNwcml0ZXMvYOOAgWBzY2VuZXMvYCDnrYnmlofku7blpLnvvIzlubblnKggYG1vZC5qc29uYCDnmoQgYHBhY2tgIOmHjOWGmeaYju+8iOingSBbc3BlYy9tb2QubWRdKC4uLy4uL3NwZWMvbW9kLm1kKe+8ieOAgg0KDQojIyDmo4Dmn6XlkozmiZPljIUNCg0K5Zyo5bel5YW35YyF5qC555uu5b2V77yaDQoNCmBgYA0Kbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBjaGVjayB0ZW1wbGF0ZXMvbW9kLWJhc2ljIC0tanNvbg0KYGBgDQoNCuWkjeWItuaIkOiHquW3seeahOWGjeaUue+8mmBub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIG5ldyBtb2QtYmFzaWMg5oiR55qE5paH5Lu25aS5YOOAguayoeaciSBlcnJvciDlsLHog73lr7zlhaXor5XvvJvopoHkuqTlh7rljrvnmoTmlofku7bvvJpgbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBwYWNrIHRlbXBsYXRlcy9tb2QtYmFzaWNg77yM5b6X5YiwIGBtb2QtYmFzaWMuY2ljYW1vZGDjgIINCg0KIyMg5Zyo5pys5py66K+VDQoNCuWFiOS7juW3peWdiuijheS4iiBgZm9yYCDlhpnnmoTpgqPlvKDljaHvvIzlho3liLAgQ2ljYVRhdmVybiDnmoTjgIzliJvmhI/lt6XlnYog4oaSIOW3suWuieijhSDihpIg5LuO5paH5Lu26KOFIG1vZOKApuOAjemAiSBgLmNpY2Ftb2Rg44CC6KOF5LiK55qE5qCH44CM5pys5ZywIMK3IOacquWuoeaguOOAje+8jOWcqOmCo+W8oOWNoeS4i+mdouiDveW8gOWFs+OAgeWNuOi9ve+8m+aUueS6huWGjeijheS4gOasoeWwseabv+aNouOAguimgSBDaWNhVGF2ZXJuIDMuMC4wIOi1t+OAgg0KDQrlgZogbW9kIOimgeWOn+WNoeeahOiuuOWPr+WFgeiuuOaUuee8lu+8jOS4lOWOn+S9nOiAheayoeacieWFs+aOieOAjOaOpeWPlyBtb2TjgI3jgILmipXnqL/lnKjlupTnlKjph4zpgqPlvKDljaHnmoTjgIzlgZrmiJAgbW9k4oCm44CN6YeM5YGa77yM5a6D5Y+q6K6k5L2g5Zyo5Y2h5LiK55u05o6l5YGa55qE5pS55Yqo77ya5omL5YaZ55qEIGAuY2ljYW1vZGAg546w5Zyo5Y+q6IO955So5p2l5pys5py66K+V77yM5oqV56i/5YmN6KaB5oqK5ZCM5qC355qE5pS55Yqo5Zyo5bqU55So6YeM5YGa5Yiw5Y2h5LiK77yI6KeBIFvmlZnnqIsgMDZdKC4uLy4uL3R1dG9yaWFsLzA2Lee7meW3peWdiumHjOeahOWNoeWBmiUyMG1vZC5tZCnvvInjgIINCg0K5o6I5p2D77yaTUlU77yI6KeBIFsuLi9MSUNFTlNFXSguLi9MSUNFTlNFKe+8ieOAgueFp+Wug+WBmuWHuuadpeeahOS9nOWTgeW9kuS9oOiHquW3seOAgg0K" }, "palette": { "palette.json": "ew0KICAiZm9ybWF0IjogImNpY2F0YXZlcm4tcGFsZXR0ZSIsDQogICJ2ZXJzaW9uIjogMSwNCiAgIm5hbWUiOiAi5pen5Lmm5bqXIiwNCiAgImxpZ2h0Ijogew0KICAgICJiZyI6ICIjZjZmMWU3IiwNCiAgICAicGFuZSI6ICIjZjZmMWU3IiwNCiAgICAic3VyZmFjZSI6ICIjZjZmMWU3IiwNCiAgICAicmFpc2VkIjogIiNmNmYxZTciLA0KICAgICJsaW5lIjogIiM4YTgwNzMiLA0KICAgICJsaW5lLXNvZnQiOiAiI2I1YWI5YyIsDQogICAgImluayI6ICIjMmIyNTIwIiwNCiAgICAibXV0ZWQiOiAiIzVjNTQ0YiIsDQogICAgImZhaW50IjogIiM2ZTY2NWMiLA0KICAgICJhY2NlbnQiOiAiIzhhM2YxZCIsDQogICAgImFjY2VudC1pbmsiOiAiI2ZmZmZmZiIsDQogICAgImxhbXAiOiAiIzhhM2YxZCINCiAgfSwNCiAgImRhcmsiOiB7DQogICAgImJnIjogIiMxYzFhMTciLA0KICAgICJwYW5lIjogIiMxYzFhMTciLA0KICAgICJzdXJmYWNlIjogIiMxYzFhMTciLA0KICAgICJyYWlzZWQiOiAiIzFjMWExNyIsDQogICAgImxpbmUiOiAiIzVjNTU0YiIsDQogICAgImxpbmUtc29mdCI6ICIjNDU0MDNhIiwNCiAgICAiaW5rIjogIiNlY2U0ZDYiLA0KICAgICJtdXRlZCI6ICIjYjhhZDljIiwNCiAgICAiZmFpbnQiOiAiI2EzOTg4NiIsDQogICAgImFjY2VudCI6ICIjZDA4YTVhIiwNCiAgICAiYWNjZW50LWluayI6ICIjMWMxYTE3IiwNCiAgICAibGFtcCI6ICIjZDA4YTVhIg0KICB9DQp9DQo=", "README.md": "IyDmoLfmnb/vvJpwYWxldHRl77yI55WM6Z2i6YWN6Imy77yJDQoNCuS4gOWll+aXp+S5puW6l+iJsuiwg+eahOeVjOmdoumFjeiJsu+8mua1heiJsuOAgea3seiJsuWQhCAxMiDkuKrpopzoibLjgIINCg0KLSDmlofku7bvvJpgcGFsZXR0ZS5qc29uYO+8iOingSBbc3BlYy9wYWxldHRlLm1kXSguLi8uLi9zcGVjL3BhbGV0dGUubWQp77yJ44CCMTIg5Liq6aKc6Imy6YO96KaB5pyJ77yM5YaZ5oiQIGAjcnJnZ2JiYOOAgg0KLSDlrZfopoHnnIvlvpfmuIXvvJrmo4Dmn6XkvJrph4/mr4/np43lrZfnmoTpopzoibLlnKjlroPnmoTlupXoibLkuIrnmoTlr7nmr5TluqbvvIjoh7PlsJEgNC4177yJ77yM5LiN5aSf5Lya5oqlIGBwYWxldHRlLWNvbnRyYXN0YOOAgg0KLSDlj6/ku6XluKbkuIDlvKDog4zmma/lm77vvIhgYmFja2Ryb3Bg77yMZGF0YSBVUkzvvInvvJvog4zmma/lm77mjInlhajlubTpvoTnmoTmoIflh4blrqHmoLjjgIINCg0KIyMg5qOA5p+l5ZKM5omT5YyFDQoNCuWcqOW3peWFt+WMheagueebruW9le+8mg0KDQpgYGANCm5vZGUgdG9vbHMvY2ljYS13b3Jrc2hvcC5tanMgY2hlY2sgdGVtcGxhdGVzL3BhbGV0dGUgLS1qc29uDQpgYGANCg0K5aSN5Yi25oiQ6Ieq5bex55qE5YaN5pS577yaYG5vZGUgdG9vbHMvY2ljYS13b3Jrc2hvcC5tanMgbmV3IHBhbGV0dGUg5oiR55qE5paH5Lu25aS5YOOAguayoeaciSBlcnJvciDlsLHog73lr7zlhaXor5XvvJvlr7zlhaXvvJrlt6bkvqfmoI/lupXpg6gg4oaSIOS4u+mimCDihpIg5oiR55qE6YWN6ImyIOKGkuOAjOS7juaWh+S7tuivu+i/m+adpeOAje+8jOWGjeeCueOAjOeUqOS4iuOAjeOAgg0KDQrmjojmnYPvvJpNSVTvvIjop4EgWy4uL0xJQ0VOU0VdKC4uL0xJQ0VOU0Up77yJ44CC54Wn5a6D5YGa5Ye65p2l55qE5L2c5ZOB5b2S5L2g6Ieq5bex44CCDQo=" }, "plugin-panel": { "plugin.json": "ew0KICAiZm9ybWF0IjogImNpY2F0YXZlcm4tcGx1Z2luIiwNCiAgInZlcnNpb24iOiAxLA0KICAibmFtZSI6ICLlm57lkIjorqHmlbAiLA0KICAiYWJvdXQiOiAi5Zyo5Y+z5qCP5pS+5LiA5Z2X6Z2i5p2/77yM5pi+56S66L+Z5q615a+56K+d5bey57uP6IGK5LqG5Yeg5Zue5ZCI44CC5q+P5q615a+56K+d5ZCE6K6w5ZCE55qE77yM6Z2i5p2/5LiK5Y+v5Lul5riF6Zu244CCIiwNCiAgInNjcmlwdHMiOiBbDQogICAgew0KICAgICAgInR5cGUiOiAic2NyaXB0IiwNCiAgICAgICJpZCI6ICJyb3VuZC1jb3VudGVyLW1haW4iLA0KICAgICAgIm5hbWUiOiAi6K6h5pWwIiwNCiAgICAgICJlbmFibGVkIjogdHJ1ZSwNCiAgICAgICJjb250ZW50IjogIkBmaWxlIHNyYy9zY3JpcHQuanMiLA0KICAgICAgImluZm8iOiAi5q+P5pS25Yiw5LiA5p2h5Zue5aSN6K6w5LiA5Zue5ZCI77yM5a2Y5Zyo5a+56K+d5Y+Y6YeP44CM5Zue5ZCI6K6h5pWwLuWbnuWQiOOAjemHjOOAgiIsDQogICAgICAiZGF0YSI6IHt9DQogICAgfQ0KICBdLA0KICAicGFnZXMiOiB7DQogICAgInBhbmVsIjogew0KICAgICAgInRpdGxlIjogIuWbnuWQiOiuoeaVsCIsDQogICAgICAiaHRtbCI6ICJAZmlsZSBzcmMvcGFuZWwuaHRtbCINCiAgICB9DQogIH0NCn0NCg==", "README.md": "IyDmoLfmnb/vvJpwbHVnaW4tcGFuZWzvvIjluKblj7PmoI/pnaLmnb/nmoTmj5Lku7bvvIkNCg0K5LiA5Liq5o+S5Lu244CM5Zue5ZCI6K6h5pWw44CN77ya5q+P5pS25Yiw5LiA5p2h5Zue5aSN6K6w5LiA5Zue5ZCI77yM5Y+z5qCP55qE6Z2i5p2/5pi+56S66L+Z5q615a+56K+d6IGK5LqG5Yeg5Zue5ZCI77yM5Y+v5Lul5riF6Zu244CCDQoNCua8lOekuu+8mg0KDQotIOiEmuacrOWQrCBgdGF2ZXJuX2V2ZW50cy5NRVNTQUdFX1JFQ0VJVkVEYO+8jOaKiuaVsOWtl+WtmOi/m+WvueivneWPmOmHj++8iGBpbnNlcnRPckFzc2lnblZhcmlhYmxlcyjigKYsIHsgdHlwZTogJ2NoYXQnIH0pYO+8ie+8mw0KLSDpnaLmnb/miZPlvIDml7bor7vkuIDmrKHlj5jph4/vvIzkuYvlkI7nlKggYENpY2FUYXZlcm4ucGx1Z2luLm9uTWVzc2FnZWAg5ZCs6ISa5pys5Y+R5p2l55qE5paw5pWw5a2X77ybDQotIOmdouadv+S4iueahOaMiemSrueUqCBgQ2ljYVRhdmVybi5wbHVnaW4ucG9zdGAg5ZGK6K+J6ISa5pys5riF6Zu277ybDQotIOmdouadv+iHquW3seWGmeiDjOaZr+iJsuWSjOaWh+Wtl+minOiJsuOAgg0KDQrlupTnlKjor7vku6PnoIHorqTlh7rlroPog73lgZrnmoTkuovvvJrjgIzor7vlhpnov5nmrrXmlYXkuovnmoTnirbmgIHmlbDlgLzjgI3jgIzlnKjlj7PmoI/mlL7kuIDlnZfpnaLmnb/jgI3jgILkuI3ogZTnvZHjgIHkuI3lj5Hmtojmga/jgIHkuI3osIPmqKHlnovvvIzmipXnqL/ml7bkuI3nlKjlhpnnkIbnlLHjgIINCg0KIyMg5paH5Lu2DQoNCnwg5paH5Lu2IHwg5piv5LuA5LmIIHwNCnwgLS0tIHwgLS0tIHwNCnwgYHBsdWdpbi5qc29uYCB8IOaPkuS7tueahOmqqOaetuOAguS7o+eggeeahOS9jee9ruWGmeaIkCBgIkBmaWxlIHNyYy9zY3JpcHQuanMiYO+8jOaJk+WMheaXtuaNouaIkOaWh+S7tuWGheWuuSB8DQp8IGBzcmMvc2NyaXB0LmpzYCB8IOiEmuacrCB8DQp8IGBzcmMvcGFuZWwuaHRtbGAgfCDlj7PmoI/pnaLmnb8gfA0KDQojIyDoo4XkuIoNCg0K5YWI5Zyo5bel5YW35YyF5qC555uu5b2V5omT5YyF77yaYG5vZGUgdG9vbHMvY2ljYS13b3Jrc2hvcC5tanMgcGFjayB0ZW1wbGF0ZXMvcGx1Z2luLXBhbmVsYO+8jOW+l+WIsCBgdGVtcGxhdGVzL3BsdWdpbi1wYW5lbC5qc29uYOOAguiuvue9riDihpIg5pu05aSaIOKGkiDmj5Lku7Yg4oaS44CM5LuO5paH5Lu25a6J6KOF4oCm44CN77yM6YCJ5a6D44CC6KOF5LiK5YWI5YWz552A77yM55yL6L+H5a6D6IO95YGa5LuA5LmI5YaN5omT5byA44CC5byA5LiA5q615a+56K+d77yM5Y+z5qCP44CM54q25oCB44CN5LiL6Z2i5pyJ44CM5Zue5ZCI6K6h5pWw44CN44CCDQoNCuimgSBDaWNhVGF2ZXJuIDMuMC4wIOi1t+OAgg0KDQojIyDmlLnmiJDoh6rlt7HnmoQNCg0KMS4g5pS5IGBwbHVnaW4uanNvbmAg55qEIGBuYW1lYOOAgWBhYm91dGDjgIHohJrmnKznmoQgYGlkYCDlkowgYG5hbWVg44CB6Z2i5p2/55qEIGB0aXRsZWDjgIINCjIuIOaUuSBgc3JjL2Ag6YeM55qE5Luj56CB44CC6KaB6K6+572u6aG155qE6K+d77yM5Yqg5LiA5LiqIGBzcmMvc2V0dGluZ3MuaHRtbGDvvIzlnKggYHBhZ2VzYCDph4zliqAgYCJzZXR0aW5ncyI6IHsgInRpdGxlIjogIuKApiIsICJodG1sIjogIkBmaWxlIHNyYy9zZXR0aW5ncy5odG1sIiB9YOOAgg0KMy4g6KaB5oyJ6ZKu55qE6K+d77yM5Zyo6ISa5pys6YeM5YqgIGAiYnV0dG9uIjogeyAiZW5hYmxlZCI6IHRydWUsICJidXR0b25zIjogW3sgIm5hbWUiOiAi5oyJ6ZKu5ZCNIiwgInZpc2libGUiOiB0cnVlIH1dIH1g77yM5Luj56CB6YeMIGBldmVudE9uKGdldEJ1dHRvbkV2ZW50KCfmjInpkq7lkI0nKSwgZm4pYOOAgg0KNC4gYG5vZGUgdG9vbHMvY2ljYS13b3Jrc2hvcC5tanMgY2hlY2sgPOS9oOeahOaWh+S7tuWkuT5gIOafpeWIsOayoeaciSBlcnJvcu+8jOWGjSBgcGFja2DvvIzjgIzku47mlofku7blronoo4XigKbjgI3miZPlh7rmnaXnmoTmlofku7bvvIzpgInjgIzmm7/mjaLml6fnmoTvvIjkv53nlZnorr7nva7vvInjgI3jgIINCg0K6K+m6KeBIFt0dXRvcmlhbC8wNV0oLi4vLi4vdHV0b3JpYWwvMDUt5o+S5Lu2Lm1kKeOAgg0KDQrmjojmnYPvvJpNSVTvvIjop4EgWy4uL0xJQ0VOU0VdKC4uL0xJQ0VOU0Up77yJ44CC54Wn5a6D5YGa5Ye65p2l55qE5o+S5Lu25b2S5L2g6Ieq5bex44CCDQo=", "src/panel.html": "PCFkb2N0eXBlIGh0bWw+DQo8aHRtbD4NCjxoZWFkPg0KPG1ldGEgY2hhcnNldD0idXRmLTgiPg0KPHN0eWxlPg0KICAvKiDlupTnlKjkuI3kvJrmioroh6rlt7HnmoTphY3oibLkvKDov5vmnaXvvJrog4zmma/lkozmloflrZfpopzoibLoh6rlt7HlhpnvvIzmt7HoibLkuLvpopjkuIvmiY3nnIvlvpfmuIXjgIIgKi8NCiAgYm9keSB7IG1hcmdpbjogMDsgcGFkZGluZzogMTBweCAxMnB4OyBmb250OiAxM3B4LzEuNiBzeXN0ZW0tdWksIHNhbnMtc2VyaWY7IGNvbG9yOiAjMmIyYjJiOyBiYWNrZ3JvdW5kOiAjZjZmNWYxOyB9DQogIC5jb3VudCB7IGZvbnQtc2l6ZTogMjhweDsgZm9udC13ZWlnaHQ6IDYwMDsgfQ0KICAuaGludCB7IG1hcmdpbjogMDsgY29sb3I6ICM3Nzc7IH0NCiAgYnV0dG9uIHsgbWFyZ2luLXRvcDogNnB4OyBmb250OiBpbmhlcml0OyB9DQo8L3N0eWxlPg0KPC9oZWFkPg0KPGJvZHk+DQo8cCBjbGFzcz0iaGludCI+6L+Z5q615a+56K+d5bey57uP6IGK5LqGPC9wPg0KPGRpdj48c3BhbiBpZD0iY291bnQiIGNsYXNzPSJjb3VudCI+MDwvc3Bhbj4g5Zue5ZCIPC9kaXY+DQo8YnV0dG9uIGlkPSJyZXNldCIgdHlwZT0iYnV0dG9uIj7muIXpm7Y8L2J1dHRvbj4NCjxzY3JpcHQ+DQogIGNvbnN0IEtFWSA9ICflm57lkIjorqHmlbAnDQogIGNvbnN0IHNob3duID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvdW50JykNCg0KICAvLyDmiZPlvIDml7blhYjor7vkuIDmrKHlr7nor53lj5jph4/jgIINCiAgY29uc3Qgc2F2ZWQgPSBnZXRWYXJpYWJsZXMoeyB0eXBlOiAnY2hhdCcgfSlbS0VZXQ0KICBzaG93bi50ZXh0Q29udGVudCA9IFN0cmluZyhOdW1iZXIoc2F2ZWQgJiYgc2F2ZWQu5Zue5ZCIKSB8fCAwKQ0KDQogIC8vIOS5i+WQjuWQrOiEmuacrOWPkeadpeeahOaWsOaVsOWtl+OAgg0KICBDaWNhVGF2ZXJuLnBsdWdpbi5vbk1lc3NhZ2UobWVzc2FnZSA9PiB7DQogICAgaWYgKG1lc3NhZ2UgJiYgbWVzc2FnZS50eXBlID09PSAncm91bmRzJykgc2hvd24udGV4dENvbnRlbnQgPSBTdHJpbmcobWVzc2FnZS52YWx1ZSkNCiAgfSkNCg0KICAvLyDmuIXpm7bkuqTnu5nohJrmnKzljrvlgZrvvIzpnaLmnb/lj6rotJ/otKPmmL7npLrjgIINCiAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc2V0Jykub25jbGljayA9ICgpID0+IENpY2FUYXZlcm4ucGx1Z2luLnBvc3QoeyB0eXBlOiAncmVzZXQnIH0pDQo8L3NjcmlwdD4NCjwvYm9keT4NCjwvaHRtbD4NCg==", "src/script.js": "Ly8g5Zue5ZCI6K6h5pWw77ya5q+P5pS25Yiw5LiA5p2h5Zue5aSN77yM5bCx57uZ6L+Z5q615a+56K+d6K6w5LiA5Zue5ZCI44CCDQovLyDlm57lkIjmlbDlrZjlnKjlr7nor53lj5jph4/jgIzlm57lkIjorqHmlbAu5Zue5ZCI44CN6YeM77yM5q+P5q615a+56K+d5ZCE6K6w5ZCE55qE44CCDQovLyDorrDlrozku6XlkI7nlKggQ2ljYVRhdmVybi5wbHVnaW4ucG9zdCDlkYror4nlj7PmoI/nmoTpnaLmnb/ph43nlLvjgIINCmNvbnN0IEtFWSA9ICflm57lkIjorqHmlbAnDQoNCmZ1bmN0aW9uIHJvdW5kcygpIHsNCiAgY29uc3Qgc2F2ZWQgPSBnZXRWYXJpYWJsZXMoeyB0eXBlOiAnY2hhdCcgfSlbS0VZXQ0KICByZXR1cm4gTnVtYmVyKHNhdmVkICYmIHNhdmVkLuWbnuWQiCkgfHwgMA0KfQ0KDQpldmVudE9uKHRhdmVybl9ldmVudHMuTUVTU0FHRV9SRUNFSVZFRCwgKCkgPT4gew0KICBjb25zdCBuZXh0ID0gcm91bmRzKCkgKyAxDQogIGluc2VydE9yQXNzaWduVmFyaWFibGVzKHsgW0tFWV06IHsg5Zue5ZCIOiBuZXh0IH0gfSwgeyB0eXBlOiAnY2hhdCcgfSkNCiAgQ2ljYVRhdmVybi5wbHVnaW4ucG9zdCh7IHR5cGU6ICdyb3VuZHMnLCB2YWx1ZTogbmV4dCB9KQ0KfSkNCg0KLy8g6Z2i5p2/5LiK54K55LqG44CM5riF6Zu244CN5Lya5Y+R5raI5oGv6L+H5p2l44CCDQpDaWNhVGF2ZXJuLnBsdWdpbi5vbk1lc3NhZ2UobWVzc2FnZSA9PiB7DQogIGlmIChtZXNzYWdlICYmIG1lc3NhZ2UudHlwZSA9PT0gJ3Jlc2V0Jykgew0KICAgIGluc2VydE9yQXNzaWduVmFyaWFibGVzKHsgW0tFWV06IHsg5Zue5ZCIOiAwIH0gfSwgeyB0eXBlOiAnY2hhdCcgfSkNCiAgICBDaWNhVGF2ZXJuLnBsdWdpbi5wb3N0KHsgdHlwZTogJ3JvdW5kcycsIHZhbHVlOiAwIH0pDQogIH0NCn0pDQo=" }, "preset": { "preset.json": "ew0KICAicHJvbXB0cyI6IFsNCiAgICB7DQogICAgICAiaWRlbnRpZmllciI6ICJtYWluIiwNCiAgICAgICJuYW1lIjogIuS4u+aPkOekuiIsDQogICAgICAicm9sZSI6ICJzeXN0ZW0iLA0KICAgICAgImNvbnRlbnQiOiAi5L2g5piv5pWF5LqL55qE5Y+Z6L+w6ICF44CC5YaZ5b6X5YW35L2T77yM5bCR55So5b2i5a656K+N77yM5LiN5pu/546p5a625YGa5Yaz5a6a44CCIiwNCiAgICAgICJzeXN0ZW1fcHJvbXB0IjogdHJ1ZQ0KICAgIH0NCiAgXSwNCiAgInByb21wdF9vcmRlciI6IFsNCiAgICB7DQogICAgICAiY2hhcmFjdGVyX2lkIjogMTAwMDAxLA0KICAgICAgIm9yZGVyIjogWw0KICAgICAgICB7DQogICAgICAgICAgImlkZW50aWZpZXIiOiAibWFpbiIsDQogICAgICAgICAgImVuYWJsZWQiOiB0cnVlDQogICAgICAgIH0NCiAgICAgIF0NCiAgICB9DQogIF0NCn0NCg==", "README.md": "IyDmoLfmnb/vvJpwcmVzZXTvvIjpooTorr7vvIkNCg0K5LiA5Lu95pyA5bCP55qEIFNpbGx5VGF2ZXJuIOmihOiuvu+8muS4gOauteezu+e7n+aPkOekuuivjeOAgg0KDQotIOaWh+S7tu+8mmBwcmVzZXQuanNvbmDvvIhTaWxseVRhdmVybiDlr7zlh7rnmoTpooTorr7moLzlvI/vvJpgcHJvbXB0c2Ag5ZKMIGBwcm9tcHRfb3JkZXJg77yM6KeBIFtzcGVjL3ByZXNldC5tZF0oLi4vLi4vc3BlYy9wcmVzZXQubWQp77yJ44CCDQotIOaUueWTqumHjO+8mmBwcm9tcHRzYCDph4zmr4/mrrXnmoQgYGNvbnRlbnRg77yb6KaB5Yqg5LiA5q615bCx5ZyoIGBwcm9tcHRzYCDph4zliqDkuIDpobnvvIzlho3lnKggYHByb21wdF9vcmRlcmAg55qEIGBvcmRlcmAg6YeM5oyJ6aG65bqP5YiX5LiK5a6D55qEIGBpZGVudGlmaWVyYOOAgg0KLSDkuI3og73luKbohJrmnKzvvIjpooTorr7ph4znmoTphZLppobliqnmiYvohJrmnKzmmoLml7bkuI3og73lj5HluIPliLDlt6XlnYrvvInjgILmj5DnpLror43ph4zkuI3opoHorqnmqKHlnovlhpkgYDxzY3JpcHQ+YOOAgWBvbmNsaWNrYCDmiJbmlbTpobXnvZHpobXvvJrlrqHmoLjml7bkurrkvJror7vjgIINCg0KIyMg5qOA5p+l5ZKM5omT5YyFDQoNCuWcqOW3peWFt+WMheagueebruW9le+8mg0KDQpgYGANCm5vZGUgdG9vbHMvY2ljYS13b3Jrc2hvcC5tanMgY2hlY2sgdGVtcGxhdGVzL3ByZXNldCAtLWpzb24NCmBgYA0KDQrlpI3liLbmiJDoh6rlt7HnmoTlho3mlLnvvJpgbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBuZXcgcHJlc2V0IOaIkeeahOaWh+S7tuWkuWDjgILmsqHmnIkgZXJyb3Ig5bCx6IO95a+85YWl6K+V77yb5a+85YWl77ya6K6+572uIOKGkiDlhpnkvZwg4oaSIOmihOiuviDihpLjgIzlr7zlhaXjgI3vvIzmiJbogIXlt6bmoI/jgIzlr7zlhaXop5LoibLljaHjgIHkuJbnlYzkuabmiJbpooTorr7jgI3jgIINCg0K5o6I5p2D77yaTUlU77yI6KeBIFsuLi9MSUNFTlNFXSguLi9MSUNFTlNFKe+8ieOAgueFp+Wug+WBmuWHuuadpeeahOS9nOWTgeW9kuS9oOiHquW3seOAgg0K" }, "regex": { "README.md": "IyDmoLfmnb/vvJpyZWdleO+8iOato+WImembhu+8iQ0KDQrkuIDmnaHmraPliJnvvJrmiorjgIzjgI3ph4znmoTlr7nnmb3liqDnspfjgILlj6rmlLnmmL7npLrvvIhgbWFya2Rvd25Pbmx5OiB0cnVlYO+8ie+8jOS9nOeUqOWcqOWbnuWkjeS4iu+8iGBwbGFjZW1lbnQ6IFsyXWDvvInjgIINCg0KLSDmlofku7bvvJpgcmVnZXguanNvbmDvvIhTaWxseVRhdmVybiDlr7zlh7rnmoTmraPliJnvvIzkuIDmnaHmiJbkuIDnu4TvvIzop4EgW3NwZWMvcmVnZXgubWRdKC4uLy4uL3NwZWMvcmVnZXgubWQp77yJ44CCDQotIOafpeaJvueahOihqOi+vuW8j+WGmeaIkCBgL+ihqOi+vuW8jy/moIflv5dg77yM6KaB6IO957yW6K+R77yb5LiN6KaB5YaZIGAoYSspK2DjgIFgLiouKmAg6L+Z57G75Lya5Zue5rqv5b6I5LmF55qE5YaZ5rOV44CC5LiA5Liq5q2j5YiZ6ZuG5pyA5aSaIDIwMCDmnaHjgIINCi0g5o2i5oiQIEhUTUwg5pe25Y+q5YGa5qC35byP77yIYDxiPmDjgIFgPHNwYW4gc3R5bGU+YOOAgeihqOagvO+8ie+8m+S8mui/kOihjOeahOS7o+egge+8iGA8c2NyaXB0PmDjgIFgb25jbGlja2DvvInjgIHlpJbpg6jlnLDlnYDpg73kuI3mlLbjgIINCg0KIyMg5qOA5p+l5ZKM5omT5YyFDQoNCuWcqOW3peWFt+WMheagueebruW9le+8mg0KDQpgYGANCm5vZGUgdG9vbHMvY2ljYS13b3Jrc2hvcC5tanMgY2hlY2sgdGVtcGxhdGVzL3JlZ2V4IC0tanNvbg0KYGBgDQoNCuWkjeWItuaIkOiHquW3seeahOWGjeaUue+8mmBub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIG5ldyByZWdleCDmiJHnmoTmlofku7blpLlg44CC5rKh5pyJIGVycm9yIOWwseiDveWvvOWFpeivle+8m+WvvOWFpe+8muiuvue9riDihpIg5YaZ5L2cIOKGkiDmraPliJkg4oaS44CM5a+85YWl44CN77yM5oiW6ICF5bem5qCP44CM5a+85YWl6KeS6Imy5Y2h44CB5LiW55WM5Lmm5oiW6aKE6K6+44CN44CCDQoNCuaOiOadg++8mk1JVO+8iOingSBbLi4vTElDRU5TRV0oLi4vTElDRU5TRSnvvInjgILnhaflroPlgZrlh7rmnaXnmoTkvZzlk4HlvZLkvaDoh6rlt7HjgIINCg==", "regex.json": "Ww0KICB7DQogICAgImlkIjogImRpYWxvZ3VlLWJvbGQiLA0KICAgICJzY3JpcHROYW1lIjogIuWvueeZveWKoOeylyIsDQogICAgImZpbmRSZWdleCI6ICIv44CMKFte44CNXSop44CNL2ciLA0KICAgICJyZXBsYWNlU3RyaW5nIjogIuOAjDxiPiQxPC9iPuOAjSIsDQogICAgInBsYWNlbWVudCI6IFsNCiAgICAgIDINCiAgICBdLA0KICAgICJtYXJrZG93bk9ubHkiOiB0cnVlLA0KICAgICJkaXNhYmxlZCI6IGZhbHNlDQogIH0NCl0NCg==" }, "style": { "README.md": "IyDmoLfmnb/vvJpzdHlsZe+8iOaWh+mjju+8iQ0KDQrkuIDmrrXlhpnkvZzopoHmsYLvvJrnn63lj6XjgIHlpJrlhpnliqjkvZzvvIzlsJHnlKjlvaLlrrnor43jgIINCg0KLSDmlofku7bvvJpgc3R5bGUuanNvbmDvvJpgeyAibmFtZSI6ICLmlofpo47lkI0iLCAiY29udGVudCI6ICLlhpnkvZzopoHmsYIiIH1g77yI6KeBIFtzcGVjL3N0eWxlLm1kXSguLi8uLi9zcGVjL3N0eWxlLm1kKe+8ieOAguS5n+WPr+S7peaYr+S4gOautee6r+aWh+Wtl+eahCBgLnR4dGDjgIINCi0g5YaZ5oiQ57uZ5qih5Z6L55qE6KaB5rGC77yM5YW35L2T5Yiw6IO954Wn552A5YGa77yb5LiN6KaB6K6p5qih5Z6L5YaZIGA8c2NyaXB0PmAg5oiW5pW06aG1572R6aG144CCDQoNCiMjIOajgOafpeWSjOaJk+WMhQ0KDQrlnKjlt6XlhbfljIXmoLnnm67lvZXvvJoNCg0KYGBgDQpub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIGNoZWNrIHRlbXBsYXRlcy9zdHlsZSAtLWpzb24NCmBgYA0KDQrlpI3liLbmiJDoh6rlt7HnmoTlho3mlLnvvJpgbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBuZXcgc3R5bGUg5oiR55qE5paH5Lu25aS5YOOAguayoeaciSBlcnJvciDlsLHog73lr7zlhaXor5XvvJvlr7zlhaXvvJrorr7nva4g4oaSIOWGmeS9nCDihpIg5paH6aOOIOKGkuOAjOWvvOWFpeOAjeOAgg0KDQrmjojmnYPvvJpNSVTvvIjop4EgWy4uL0xJQ0VOU0VdKC4uL0xJQ0VOU0Up77yJ44CC54Wn5a6D5YGa5Ye65p2l55qE5L2c5ZOB5b2S5L2g6Ieq5bex44CCDQo=", "style.json": "ew0KICAibmFtZSI6ICLnmb3mj48iLA0KICAiY29udGVudCI6ICLnn63lj6XvvIzlpJrlhpnliqjkvZzlkoznnIvlvpfop4HnmoTkuJzopb/vvIzlsJHnlKjlvaLlrrnor43lkozmr5TllrvjgIIiDQp9DQo=" }, "worldbook": { "README.md": "IyDmoLfmnb/vvJp3b3JsZGJvb2vvvIjkuJbnlYzkuabvvIkNCg0K5LiA5pys5Y+q5pyJ5LiA5Liq5p2h55uu55qE5LiW55WM5Lmm77ya5a+56K+d6YeM5o+Q5Yiw44CM5YyX5aKD44CN5pe277yM5oqK5YyX5aKD55qE6K6+5a6a5pS+6L+b5o+Q56S66K+N44CCDQoNCi0g5paH5Lu277yaYHdvcmxkYm9vay5qc29uYO+8iFNpbGx5VGF2ZXJuIOWvvOWHuueahOS4lueVjOS5pu+8jOingSBbc3BlYy93b3JsZGJvb2subWRdKC4uLy4uL3NwZWMvd29ybGRib29rLm1kKe+8ieOAgg0KLSDmr4/kuKrmnaHnm67opoHmnInlhbPplK7or43vvIhga2V5YO+8ie+8jOaIluiAheiuvuaIkOW4uOmpu++8iGBjb25zdGFudDogdHJ1ZWDvvInvvIzkuI3nhLbmsLjov5znlKjkuI3kuIrjgIJgY29tbWVudGAg5piv5qCH6aKY77yM5Y+q57uZ5Lq655yL44CCDQotIOS4jeiDveW4puiEmuacrOWSjOWNoeeJh+eVjOmdouS7o+egge+8iGBAZnJhbWUtdWlgIOWPquaUvuWcqOWNoeiHquW3seeahOS4lueVjOS5pumHjO+8ieOAgg0KDQojIyDmo4Dmn6XlkozmiZPljIUNCg0K5Zyo5bel5YW35YyF5qC555uu5b2V77yaDQoNCmBgYA0Kbm9kZSB0b29scy9jaWNhLXdvcmtzaG9wLm1qcyBjaGVjayB0ZW1wbGF0ZXMvd29ybGRib29rIC0tanNvbg0KYGBgDQoNCuWkjeWItuaIkOiHquW3seeahOWGjeaUue+8mmBub2RlIHRvb2xzL2NpY2Etd29ya3Nob3AubWpzIG5ldyB3b3JsZGJvb2sg5oiR55qE5paH5Lu25aS5YOOAguayoeaciSBlcnJvciDlsLHog73lr7zlhaXor5XvvJvlr7zlhaXvvJrlt6bmoI/jgIzlr7zlhaXop5LoibLljaHjgIHkuJbnlYzkuabmiJbpooTorr7jgI3vvIzmiJbogIXkuJbnlYzkuabnqpflj6PnmoTjgIzlr7zlhaXjgI3jgILlr7zlhaXlkI7lnKjljaHkuIrmjILkuIrlroPmiY3kvJrnlKjliLDjgIINCg0K5o6I5p2D77yaTUlU77yI6KeBIFsuLi9MSUNFTlNFXSguLi9MSUNFTlNFKe+8ieOAgueFp+Wug+WBmuWHuuadpeeahOS9nOWTgeW9kuS9oOiHquW3seOAgg0K", "worldbook.json": "ew0KICAibmFtZSI6ICLljJflooPorr7lrprpm4YiLA0KICAiZW50cmllcyI6IHsNCiAgICAiMCI6IHsNCiAgICAgICJ1aWQiOiAwLA0KICAgICAgImtleSI6IFsNCiAgICAgICAgIuWMl+WigyINCiAgICAgIF0sDQogICAgICAiY29udGVudCI6ICLljJflooPluLjlubTkuIvpm6rvvIzln47lopnmmK/pu5Hnn7PnoIznmoTjgIIiLA0KICAgICAgImNvbW1lbnQiOiAi5YyX5aKDIiwNCiAgICAgICJjb25zdGFudCI6IGZhbHNlDQogICAgfQ0KICB9DQp9DQo=" } };

// server/cards.mjs
import { inflateSync } from "node:zlib";

// server/worldbook.mjs
var import_yaml = __toESM(require_dist(), 1);

// scripts/creator-kit-shims/store.mjs
import { randomUUID } from "node:crypto";
function newId() {
  return randomUUID().replace(/-/g, "").slice(0, 16);
}
function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}
var notInTheKit = (name2) => () => {
  throw new Error(`${name2}: not in the creator kit`);
};
var readJsonFile = notInTheKit("readJsonFile");
var writeJson = notInTheKit("writeJson");

// scripts/creator-kit-shims/quickjs.mjs
var name = "quickjs-emscripten";
var real = null;
var getQuickJS = async () => {
  real ??= await import(name).catch(() => null);
  if (!real) throw new Error("QuickJS is not installed");
  return real.getQuickJS();
};
var shouldInterruptAfterDeadline = (deadline) => real ? real.shouldInterruptAfterDeadline(deadline) : () => true;

// server/sandbox-web.mjs
function browserBasics() {
  const g = globalThis;
  const missing = (name2) => typeof g[name2] === "undefined";
  const define = (name2, value) => {
    if (missing(name2)) Object.defineProperty(g, name2, { value, writable: true, configurable: true, enumerable: false });
  };
  const quiet = () => {
  };
  define("console", { log: quiet, info: quiet, debug: quiet, warn: quiet, error: quiet, trace: quiet, table: quiet, dir: quiet, group: quiet, groupCollapsed: quiet, groupEnd: quiet, time: quiet, timeEnd: quiet, assert: quiet, count: quiet });
  define("structuredClone", (value) => {
    const made = /* @__PURE__ */ new Map();
    const copy = (at) => {
      if (typeof at === "function" || typeof at === "symbol") {
        const error = new Error(`${typeof at === "function" ? "function" : "Symbol"} could not be cloned.`);
        error.name = "DataCloneError";
        throw error;
      }
      if (at === null || typeof at !== "object") return at;
      if (made.has(at)) return made.get(at);
      let out;
      if (at instanceof Date) out = new Date(at.getTime());
      else if (at instanceof RegExp) out = new RegExp(at.source, at.flags);
      else if (ArrayBuffer.isView(at)) out = new at.constructor(at);
      else if (at instanceof ArrayBuffer) out = at.slice(0);
      else if (at instanceof Error) {
        out = new Error(at.message);
        out.name = at.name;
      } else if (at instanceof Map) {
        out = /* @__PURE__ */ new Map();
        made.set(at, out);
        for (const [key, item] of at) out.set(copy(key), copy(item));
        return out;
      } else if (at instanceof Set) {
        out = /* @__PURE__ */ new Set();
        made.set(at, out);
        for (const item of at) out.add(copy(item));
        return out;
      } else {
        out = Array.isArray(at) ? [] : {};
        made.set(at, out);
        for (const key of Object.keys(at)) out[key] = copy(at[key]);
        return out;
      }
      made.set(at, out);
      return out;
    };
    return copy(value);
  });
  const LATER_MS = 3e3;
  const MOST_RUNS = 300;
  let nextTimer = 0;
  let clock = 0;
  let since = 0;
  let runs = 0;
  let inTimer = false;
  const timers = /* @__PURE__ */ new Map();
  let draining = false;
  const drain = () => {
    if (draining) return;
    draining = true;
    const after = (turns, fn) => turns ? Promise.resolve().then(() => after(turns - 1, fn)) : fn();
    after(8, () => {
      draining = false;
      const due = [...timers.entries()].sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
      if (!due) return;
      const [id, timer] = due;
      if (timer.at - since > LATER_MS || runs >= MOST_RUNS) {
        timers.clear();
        return;
      }
      timers.delete(id);
      clock = Math.max(clock, timer.at);
      runs += 1;
      inTimer = true;
      try {
        timer.fn(...timer.args);
      } finally {
        inTimer = false;
        if (timers.size) drain();
      }
    });
  };
  define("queueMicrotask", (fn) => {
    Promise.resolve().then(fn);
  });
  define("setTimeout", (fn, ms = 0, ...args) => {
    const id = ++nextTimer;
    if (typeof fn === "function") {
      if (!timers.size && !draining && !inTimer) {
        since = clock;
        runs = 0;
      }
      timers.set(id, { fn, args, at: clock + Math.max(0, Number(ms) || 0) });
      drain();
    }
    return id;
  });
  define("clearTimeout", (id) => {
    timers.delete(id);
  });
  define("setInterval", () => ++nextTimer);
  define("clearInterval", () => {
  });
  define("requestAnimationFrame", (fn) => g.setTimeout(() => fn(Date.now()), 16));
  define("cancelAnimationFrame", (id) => g.clearTimeout(id));
  const started = Date.now();
  define("performance", { now: () => Date.now() - started, timeOrigin: started, mark: quiet, measure: quiet });
  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const invalid = (what) => {
    const error = new Error(what);
    error.name = "InvalidCharacterError";
    return error;
  };
  define("btoa", (input) => {
    const text3 = String(input);
    let out = "";
    for (let i = 0; i < text3.length; i += 3) {
      const a = text3.charCodeAt(i);
      const b = text3.charCodeAt(i + 1);
      const c = text3.charCodeAt(i + 2);
      if (a > 255 || b > 255 || c > 255) throw invalid("The string to be encoded contains characters outside of the Latin1 range.");
      const n = a << 16 | (b || 0) << 8 | (c || 0);
      out += B64[n >> 18 & 63] + B64[n >> 12 & 63] + (i + 1 < text3.length ? B64[n >> 6 & 63] : "=") + (i + 2 < text3.length ? B64[n & 63] : "=");
    }
    return out;
  });
  define("atob", (input) => {
    const text3 = String(input).replace(/[\t\n\f\r ]+/g, "").replace(/={1,2}$/, "");
    if (text3.length % 4 === 1 || /[^A-Za-z0-9+/]/.test(text3)) throw invalid("The string to be decoded is not correctly encoded.");
    let out = "";
    let bits = 0;
    let value = 0;
    for (const ch of text3) {
      value = value << 6 | B64.indexOf(ch);
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out += String.fromCharCode(value >> bits & 255);
      }
    }
    return out;
  });
  define("TextEncoder", class TextEncoder {
    get encoding() {
      return "utf-8";
    }
    encode(input = "") {
      const bytes = [];
      for (const ch of String(input)) {
        let code = ch.codePointAt(0);
        if (code >= 55296 && code <= 57343) code = 65533;
        if (code < 128) bytes.push(code);
        else if (code < 2048) bytes.push(192 | code >> 6, 128 | code & 63);
        else if (code < 65536) bytes.push(224 | code >> 12, 128 | code >> 6 & 63, 128 | code & 63);
        else bytes.push(240 | code >> 18, 128 | code >> 12 & 63, 128 | code >> 6 & 63, 128 | code & 63);
      }
      return new Uint8Array(bytes);
    }
  });
  define("TextDecoder", class TextDecoder {
    constructor(label = "utf-8") {
      if (!/^utf-?8$/i.test(String(label))) throw new RangeError(`The encoding "${label}" is not supported here`);
    }
    get encoding() {
      return "utf-8";
    }
    decode(input) {
      if (input === void 0) return "";
      const bytes = input instanceof ArrayBuffer ? new Uint8Array(input) : new Uint8Array(input.buffer ?? input, input.byteOffset ?? 0, input.byteLength ?? input.length);
      let out = "";
      for (let i = 0; i < bytes.length; ) {
        const a = bytes[i];
        const need = a < 128 ? 0 : a >= 240 && a < 248 ? 3 : a >= 224 ? 2 : a >= 192 ? 1 : -1;
        let code = need === 0 ? a : need === 1 ? a & 31 : need === 2 ? a & 15 : a & 7;
        let ok = need >= 0 && i + need < bytes.length + (need === 0 ? 1 : 0);
        for (let k = 1; ok && k <= need; k++) {
          const next = bytes[i + k];
          if ((next & 192) !== 128) ok = false;
          else code = code << 6 | next & 63;
        }
        if (!ok) {
          out += "\uFFFD";
          i += 1;
          continue;
        }
        out += String.fromCodePoint(code);
        i += need + 1;
      }
      return out;
    }
  });
  define("crypto", {
    getRandomValues(array) {
      const size = array.BYTES_PER_ELEMENT * 8;
      for (let i = 0; i < array.length; i++) {
        const n = Math.floor(Math.random() * 2 ** Math.min(size, 32));
        array[i] = size === 64 ? BigInt(n) : n;
      }
      return array;
    },
    randomUUID() {
      const hex = [...Array(32)].map(() => Math.floor(Math.random() * 16).toString(16));
      hex[12] = "4";
      hex[16] = (parseInt(hex[16], 16) & 3 | 8).toString(16);
      const s = hex.join("");
      return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`;
    }
  });
  const decode = (text3) => {
    try {
      return decodeURIComponent(text3.replace(/\+/g, " "));
    } catch {
      return text3;
    }
  };
  const encode = (text3) => encodeURIComponent(text3).replace(/%20/g, "+").replace(/[!'()~]/g, (ch) => "%" + ch.charCodeAt(0).toString(16).toUpperCase());
  class URLSearchParams2 {
    constructor(init = "") {
      this._list = [];
      if (init instanceof URLSearchParams2) this._list = init._list.map((pair) => [...pair]);
      else if (Array.isArray(init)) for (const [key, value] of init) this._list.push([String(key), String(value)]);
      else if (init && typeof init === "object") for (const key of Object.keys(init)) this._list.push([key, String(init[key])]);
      else
        for (const part of String(init).replace(/^\?/, "").split("&")) {
          if (!part) continue;
          const at = part.indexOf("=");
          this._list.push(at < 0 ? [decode(part), ""] : [decode(part.slice(0, at)), decode(part.slice(at + 1))]);
        }
    }
    get size() {
      return this._list.length;
    }
    append(key, value) {
      this._list.push([String(key), String(value)]);
      this._changed?.();
    }
    delete(key) {
      this._list = this._list.filter(([k]) => k !== String(key));
      this._changed?.();
    }
    get(key) {
      const found = this._list.find(([k]) => k === String(key));
      return found ? found[1] : null;
    }
    getAll(key) {
      return this._list.filter(([k]) => k === String(key)).map(([, v]) => v);
    }
    has(key) {
      return this._list.some(([k]) => k === String(key));
    }
    set(key, value) {
      const at = this._list.findIndex(([k]) => k === String(key));
      if (at < 0) this._list.push([String(key), String(value)]);
      else this._list = this._list.filter(([k], i) => k !== String(key) || i === at).map((pair, i) => i === at ? [String(key), String(value)] : pair);
      this._changed?.();
    }
    sort() {
      this._list.sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);
      this._changed?.();
    }
    forEach(fn, self) {
      for (const [key, value] of this._list) fn.call(self, value, key, this);
    }
    keys() {
      return this._list.map(([k]) => k)[Symbol.iterator]();
    }
    values() {
      return this._list.map(([, v]) => v)[Symbol.iterator]();
    }
    entries() {
      return this._list.map((pair) => [...pair])[Symbol.iterator]();
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    toString() {
      return this._list.map(([k, v]) => `${encode(k)}=${encode(v)}`).join("&");
    }
  }
  define("URLSearchParams", URLSearchParams2);
  const DEFAULT_PORT = { "http:": "80", "https:": "443", "ws:": "80", "wss:": "443", "ftp:": "21" };
  const URL_PARTS = /^([a-zA-Z][a-zA-Z0-9+.-]*:)(?:\/\/(?:([^:@/?#]*)(?::([^@/?#]*))?@)?(\[[^\]]*\]|[^:/?#]*)(?::(\d*))?)?([^?#]*)(\?[^#]*)?(#.*)?$/;
  class URL2 {
    constructor(input, base) {
      let text3 = String(input).trim();
      if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(text3)) {
        if (base === void 0) throw new TypeError(`Invalid URL: ${text3}`);
        const from = new URL2(base);
        if (text3.startsWith("//")) text3 = from.protocol + text3;
        else if (text3.startsWith("/")) text3 = from.origin + text3;
        else if (text3.startsWith("?")) text3 = from.origin + from.pathname + text3;
        else if (text3.startsWith("#")) text3 = from.origin + from.pathname + from.search + text3;
        else text3 = from.origin + from.pathname.replace(/[^/]*$/, "") + text3;
      }
      const m = URL_PARTS.exec(text3);
      if (!m) throw new TypeError(`Invalid URL: ${text3}`);
      this.protocol = m[1].toLowerCase();
      this.username = m[2] ?? "";
      this.password = m[3] ?? "";
      this.hostname = (m[4] ?? "").toLowerCase();
      this.port = m[5] && m[5] !== DEFAULT_PORT[this.protocol] ? m[5] : "";
      const segments = [];
      for (const part of (m[6] || (this.hostname ? "/" : "")).split("/")) {
        if (part === "..") segments.length > 1 && segments.pop();
        else if (part !== ".") segments.push(part);
      }
      this.pathname = segments.join("/") || (this.hostname ? "/" : "");
      this.hash = m[8] && m[8] !== "#" ? m[8] : "";
      this.searchParams = new URLSearchParams2(m[7] ?? "");
      this._search = m[7] && m[7] !== "?" ? m[7] : "";
      this.searchParams._changed = () => {
        const s = this.searchParams.toString();
        this._search = s ? `?${s}` : "";
      };
    }
    get search() {
      return this._search;
    }
    set search(value) {
      const s = String(value);
      this._search = s && s !== "?" ? s.startsWith("?") ? s : `?${s}` : "";
      const own = this.searchParams._changed;
      this.searchParams = new URLSearchParams2(this._search);
      this.searchParams._changed = own;
    }
    get host() {
      return this.hostname + (this.port ? `:${this.port}` : "");
    }
    get origin() {
      return this.hostname ? `${this.protocol}//${this.host}` : "null";
    }
    get href() {
      const auth = this.username ? `${this.username}${this.password ? `:${this.password}` : ""}@` : "";
      return `${this.protocol}${this.hostname || this.protocol === "file:" ? "//" : ""}${auth}${this.host}${this.pathname}${this.search}${this.hash}`;
    }
    toString() {
      return this.href;
    }
    toJSON() {
      return this.href;
    }
    static canParse(input, base) {
      try {
        new URL2(input, base);
        return true;
      } catch {
        return false;
      }
    }
  }
  define("URL", URL2);
  const pad = (n) => String(n).padStart(2, "0");
  const groupDigits = (value, options2 = {}) => {
    const n = Number(value);
    if (!Number.isFinite(n)) return Number.isNaN(n) ? "NaN" : n > 0 ? "\u221E" : "-\u221E";
    const style = options2.style ?? "decimal";
    const scaled = style === "percent" ? n * 100 : n;
    const min = options2.minimumFractionDigits ?? (style === "currency" ? 2 : 0);
    const max = Math.max(min, options2.maximumFractionDigits ?? (style === "currency" ? 2 : style === "percent" ? 0 : 3));
    let text3 = Math.abs(scaled).toFixed(max);
    if (max > min) text3 = text3.replace(new RegExp(`(\\.\\d{${min}}\\d*?)0+$`), "$1").replace(/\.$/, "");
    let [whole, part] = text3.split(".");
    if (options2.useGrouping !== false) whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const body = part ? `${whole}.${part}` : whole;
    const sign = scaled < 0 && Number(text3) !== 0 ? "-" : "";
    if (style === "percent") return `${sign}${body}%`;
    if (style === "currency") {
      const symbol = { CNY: "\xA5", JPY: "JP\xA5", USD: "US$", EUR: "\u20AC", GBP: "\xA3" }[String(options2.currency ?? "").toUpperCase()] ?? `${options2.currency ?? ""} `;
      return `${sign}${symbol}${body}`;
    }
    return sign + body;
  };
  const datePart = (d, options2 = {}) => {
    const parts = [];
    const some = options2.year || options2.month || options2.day || options2.weekday;
    if (!some && !options2.hour && !options2.minute) return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
    if (options2.year || options2.month || options2.day) {
      const y = options2.year ? `${d.getFullYear()}\u5E74` : "";
      const m = options2.month ? `${options2.month === "2-digit" ? pad(d.getMonth() + 1) : d.getMonth() + 1}\u6708` : "";
      const day = options2.day ? `${options2.day === "2-digit" ? pad(d.getDate()) : d.getDate()}\u65E5` : "";
      parts.push(options2.month === "numeric" || options2.month === "2-digit" ? [options2.year ? d.getFullYear() : null, options2.month ? options2.month === "2-digit" ? pad(d.getMonth() + 1) : d.getMonth() + 1 : null, options2.day ? options2.day === "2-digit" ? pad(d.getDate()) : d.getDate() : null].filter((x) => x !== null).join("/") : y + m + day);
    }
    if (options2.weekday) parts.push(`\u661F\u671F${"\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[d.getDay()]}`);
    return parts.join(" ");
  };
  const timePart = (d, options2 = {}) => {
    if (!options2.hour && !options2.minute && !options2.second) return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    return [options2.hour ? pad(d.getHours()) : null, options2.minute ? pad(d.getMinutes()) : null, options2.second ? pad(d.getSeconds()) : null].filter((x) => x !== null).join(":");
  };
  const formatDate = (d, options2 = {}) => {
    if (Number.isNaN(d.getTime())) return "Invalid Date";
    const wantsDate = options2.year || options2.month || options2.day || options2.weekday || options2.dateStyle;
    const wantsTime = options2.hour || options2.minute || options2.second || options2.timeStyle;
    if (!wantsDate && !wantsTime) return `${datePart(d)} ${timePart(d)}`;
    return [wantsDate ? datePart(d, options2.dateStyle ? {} : options2) : null, wantsTime ? timePart(d, options2.timeStyle ? {} : options2) : null].filter(Boolean).join(" ");
  };
  Number.prototype.toLocaleString = function(_locales, options2) {
    return groupDigits(this, options2);
  };
  if (typeof BigInt === "function") BigInt.prototype.toLocaleString = function() {
    return String(this).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };
  Date.prototype.toLocaleDateString = function(_locales, options2 = {}) {
    return Number.isNaN(this.getTime()) ? "Invalid Date" : datePart(this, options2);
  };
  Date.prototype.toLocaleTimeString = function(_locales, options2 = {}) {
    return Number.isNaN(this.getTime()) ? "Invalid Date" : timePart(this, options2);
  };
  Date.prototype.toLocaleString = function(_locales, options2 = {}) {
    return formatDate(this, options2);
  };
  const resolved = (locale) => (Array.isArray(locale) ? locale[0] : locale) || "zh-CN";
  define("Intl", {
    NumberFormat: class NumberFormat {
      constructor(locale, options2 = {}) {
        this._locale = resolved(locale);
        this._options = { ...options2 };
        this.format = (value) => groupDigits(value, this._options);
      }
      formatToParts(value) {
        return [{ type: "literal", value: this.format(value) }];
      }
      resolvedOptions() {
        return { locale: this._locale, numberingSystem: "latn", style: "decimal", ...this._options };
      }
      static supportedLocalesOf(locales) {
        return [].concat(locales ?? []);
      }
    },
    DateTimeFormat: class DateTimeFormat {
      constructor(locale, options2 = {}) {
        this._locale = resolved(locale);
        this._options = { ...options2 };
        this.format = (date = Date.now()) => {
          const d = date instanceof Date ? date : new Date(date);
          const o = this._options;
          return o.year || o.month || o.day || o.weekday || o.hour || o.minute || o.second || o.dateStyle || o.timeStyle ? formatDate(d, o) : datePart(d);
        };
      }
      formatToParts(date) {
        return [{ type: "literal", value: this.format(date) }];
      }
      resolvedOptions() {
        return { locale: this._locale, calendar: "gregory", numberingSystem: "latn", timeZone: "Asia/Shanghai", ...this._options };
      }
      static supportedLocalesOf(locales) {
        return [].concat(locales ?? []);
      }
    },
    Collator: class Collator {
      constructor(locale, options2 = {}) {
        this.compare = (a, b) => {
          const x = String(a);
          const y = String(b);
          if (options2.numeric) {
            const nx = Number(x);
            const ny = Number(y);
            if (Number.isFinite(nx) && Number.isFinite(ny)) return nx - ny;
          }
          return x < y ? -1 : x > y ? 1 : 0;
        };
      }
    },
    PluralRules: class PluralRules {
      select(n) {
        return Number(n) === 1 ? "one" : "other";
      }
    },
    RelativeTimeFormat: class RelativeTimeFormat {
      format(value, unit) {
        const n = Number(value);
        const name2 = { second: "\u79D2", minute: "\u5206\u949F", hour: "\u5C0F\u65F6", day: "\u5929", week: "\u5468", month: "\u4E2A\u6708", year: "\u5E74" }[String(unit).replace(/s$/, "")] ?? String(unit);
        return n < 0 ? `${-n}${name2}\u524D` : `${n}${name2}\u540E`;
      }
    },
    getCanonicalLocales: (locales) => [].concat(locales ?? [])
  });
}

// web/shared/vars.js
var UPDATE_BLOCK = /<(state|update(?:variable)?)>([\s\S]*?)(?:<\/(?:state|update(?:variable)?)>|(?=<(?:state|update(?:variable)?)>)|$)/gi;
function splitPath(path4) {
  const text3 = String(path4 ?? "").trim();
  if (text3.startsWith("/")) return text3.slice(1).split("/").map((k) => k.replace(/~1/g, "/").replace(/~0/g, "~"));
  return text3.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
}
function getPath(root, path4) {
  let cursor = root;
  for (const key of splitPath(path4)) {
    if (cursor === null || typeof cursor !== "object") return void 0;
    cursor = cursor[key];
  }
  return cursor;
}
function isDescribed(value) {
  return Array.isArray(value) && value.length === 2 && typeof value[1] === "string" && (typeof value[0] === "number" || typeof value[0] === "boolean");
}
function unwrap(value) {
  return isDescribed(value) ? value[0] : value;
}
var VAR_MACRO = /\{\{\s*(get|format)_(message|chat|global)_variable::([^}]*?)\s*\}\}|\{\{\s*getvar::([^}]*?)\s*\}\}|\{\{\s*getglobalvar::([^}]*?)\s*\}\}/gi;
function hasVariableMacros(text3) {
  VAR_MACRO.lastIndex = 0;
  return VAR_MACRO.test(String(text3 ?? ""));
}
var WRITE_MACRO = /\{\{\s*(?:set|add|inc|dec|has|delete|flush)(?:global)?var::|\{\{\s*(?:var|globalvar)exists::/i;
var OPEN = "{".repeat(2);
var CLOSE = "}".repeat(2);
function hasWriteMacros(text3) {
  return WRITE_MACRO.test(String(text3 ?? ""));
}
function hasAnyVariableMacros(text3) {
  return hasVariableMacros(text3) || hasWriteMacros(text3);
}

// server/template.mjs
var MEMORY_LIMIT = 32 * 1024 * 1024;
var quickjs = null;
async function initTemplates() {
  quickjs ??= await getQuickJS();
}
function sandboxEngine() {
  if (!quickjs) throw new Error("templates not initialised");
  return quickjs;
}
function hasEjs(text3) {
  const source = String(text3 ?? "");
  const open3 = source.indexOf("<%");
  return open3 >= 0 && source.indexOf("%>", open3 + 2) >= 0;
}
function hasTemplate(text3) {
  return hasEjs(text3) || splitDecorators(text3).condition !== null;
}
function stripTemplates(text3) {
  const source = String(text3 ?? "");
  let out = "";
  let at = 0;
  for (; ; ) {
    const open3 = source.indexOf("<%", at);
    const close2 = open3 < 0 ? -1 : source.indexOf("%>", open3 + 2);
    if (close2 < 0) return out + source.slice(at);
    out += source.slice(at, open3);
    at = close2 + 2;
  }
}
function splitDecorators(text3) {
  const lines = String(text3 ?? "").split("\n");
  const conditions = [];
  while (lines.length) {
    if (/^\s*@@@/.test(lines[0])) {
      lines[0] = lines[0].replace("@@@", "@@");
      break;
    }
    if (!/^\s*@@\w/.test(lines[0])) break;
    const condition = /^\s*@@if\s+(.+?)\s*$/.exec(lines.shift());
    if (condition) conditions.push(`(${condition[1]})`);
  }
  return { body: lines.join("\n"), condition: conditions.length ? conditions.join(" && ") : null };
}
function decoratorsOf(text3) {
  const names = /* @__PURE__ */ new Set();
  const source = String(text3 ?? "");
  if (!/^\s*@@/.test(source)) return names;
  for (const line2 of source.split("\n")) {
    if (/^\s*@@@/.test(line2) || !/^\s*@@\w/.test(line2)) break;
    names.add(line2.trim().split(/\s/)[0]);
  }
  return names;
}
function compileEjs(template) {
  const code = ['let __out = "";', 'const print = (...a) => { __out += a.join(""); };'];
  let last = 0;
  let trimNext = null;
  const pushText = (text3) => {
    if (trimNext === "-") text3 = text3.replace(/^\r?\n/, "");
    if (trimNext === "_") text3 = text3.replace(/^[ \t]*\r?\n?/, "");
    trimNext = null;
    if (text3) code.push(`__out += ${JSON.stringify(text3)};`);
  };
  for (let open3 = template.indexOf("<%"); open3 >= 0; open3 = template.indexOf("<%", last)) {
    const next = template[open3 + 2];
    let kind = next && "%#_=-".includes(next) ? next : void 0;
    let start = open3 + (kind ? 3 : 2);
    let end = template.indexOf("%>", start);
    if (end < 0 && kind) {
      kind = void 0;
      start = open3 + 2;
      end = template.indexOf("%>", start);
    }
    if (end < 0) break;
    const closer = end - 1 >= start && (template[end - 1] === "-" || template[end - 1] === "_") ? template[end - 1] : void 0;
    const body = template.slice(start, closer ? end - 1 : end);
    let text3 = template.slice(last, open3);
    if (kind === "_") text3 = text3.replace(/[ \t]+$/, "");
    pushText(text3);
    last = end + 2;
    if (kind === "%") {
      code.push(`__out += ${JSON.stringify(`<%${body}${closer ?? ""}%>`)};`);
    } else if (kind === "=" || kind === "-") {
      code.push(`__out += __str(${body.trim()});`);
    } else if (kind !== "#") {
      code.push(body);
    }
    trimNext = closer ?? null;
  }
  pushText(template.slice(last));
  code.push("return __out;");
  return code.join("\n");
}
var AsyncFunction = (async () => {
}).constructor;
function templateSyntaxError(template) {
  try {
    AsyncFunction(compileEjs(String(template ?? "")));
    return "";
  } catch (error) {
    return error instanceof SyntaxError ? error.message : String(error?.message ?? error);
  }
}
var DEFAULT_CHAR_DEFINE = [
  "<% if (name) { %><<%- name %>>",
  "<% if (system_prompt) { %>System: <%- system_prompt %>",
  "<% } %>name: <%- name %>",
  "<% if (personality) { %>personality: <%- personality %>",
  "<% } %><% if (description) { %>description: <%- description %>",
  "<% } %><% if (message_example) { %>example:",
  "<%- message_example %>",
  "<% } %><% if (depth_prompt) { %>System: <%- depth_prompt %>",
  "<% } %></<%- name %>><% } %>"
].join("\n");

// web/shared/i18n.js
var keyOf = (strings2) => strings2.reduce((key, part, i) => key + (i ? `{${i - 1}}` : "") + part, "");
var joined = (strings2, args) => strings2.reduce((text3, part, i) => text3 + (i ? String(args[i - 1]) : "") + part, "");
function fill(entry, args) {
  if (typeof entry === "function") return String(entry(...args));
  return args.length ? entry.replace(/\{(\d+)\}/g, (all, i) => i < args.length ? String(args[i]) : all) : entry;
}
function createTag(dict) {
  const entries = /* @__PURE__ */ new WeakMap();
  return function t(strings2, ...args) {
    if (typeof strings2 === "string") return dict && Object.hasOwn(dict, strings2) ? fill(dict[strings2], []) : strings2;
    if (!dict) return joined(strings2, args);
    let entry = entries.get(strings2);
    if (entry === void 0) {
      const key = keyOf(strings2);
      entry = Object.hasOwn(dict, key) ? dict[key] : null;
      entries.set(strings2, entry);
    }
    return entry === null ? joined(strings2, args) : fill(entry, args);
  };
}

// scripts/creator-kit-shims/i18n.mjs
var msg = createTag(null);

// server/regex-guard.mjs
import v8 from "node:v8";

// web/shared/basic.js
var FOLD_TAG = "[\\w~-]*(?:think|draft|reasoning)[\\w~-]*|cot(?:[_~-][\\w~-]*)?|[\\w~-]*[_~-]cot|\u601D\u8003(?:\u8FC7\u7A0B)?|\u601D\u7EF4\u94FE?|\u63A8\u7406(?:\u8FC7\u7A0B)?|\u8349\u7A3F";
var REASONING = new RegExp(`<(${FOLD_TAG})>[\\s\\S]*?</\\1>|<(${FOLD_TAG})>(?![\\s\\S]*</\\2>)[\\s\\S]*$`, "gi");
var REASONING_CLOSED = new RegExp(`<(${FOLD_TAG})>[\\s\\S]*?</\\1>`, "gi");
var BASIC_OPTIONS = Object.freeze({
  person: ["greeting", "second", "third", "first"],
  style: ["natural", "cinematic", "delicate", "light", "classical", "webnovel", "literary", "diary", "realist", "earthy", "calm"],
  cliche: ["off", "on"],
  pace: ["natural", "slow", "steady", "fast"],
  impersonation: ["off", "standard", "strict"],
  knowledge: ["off", "on"],
  repetition: ["off", "on"],
  noQuiz: ["off", "on"],
  selfCheck: ["off", "on"],
  themes: ["standard", "open"],
  jailbreak: ["off", "soft", "strong"],
  intimacy: ["restrained", "natural", "explicit"],
  choices: ["off", "four"],
  timeBox: ["off", "on"],
  statusBar: ["off", "auto"]
});
var BASIC_DEFAULTS = Object.freeze({
  person: "greeting",
  style: "natural",
  cliche: "on",
  pace: "natural",
  impersonation: "standard",
  knowledge: "on",
  repetition: "on",
  // 结尾不抛选择题: characters say what they mean to do, not end on an either-or question for the player to pick.
  noQuiz: "on",
  selfCheck: "off",
  themes: "standard",
  jailbreak: "off",
  intimacy: "natural",
  choices: "four",
  timeBox: "on",
  statusBar: "auto",
  // 正文字数: the range a reply's story picks its length from, in characters; 0 is no bound on that side.
  lengthMin: 0,
  lengthMax: 0
});
var REPLACED = Object.freeze({ style: { plain: "calm" } });
var VN_OPTIONS = Object.freeze({
  ...BASIC_OPTIONS,
  dialogue: ["more", "most", "balanced"],
  narration: ["brief", "minimal", "normal"],
  scenery: ["brief", "normal"],
  paging: ["short", "normal"],
  flavor: ["auto", "galgame", "adventure"]
});
var VN_DEFAULTS = Object.freeze({
  ...BASIC_DEFAULTS,
  dialogue: "more",
  narration: "brief",
  scenery: "brief",
  paging: "short",
  flavor: "auto"
});
var TIME_BOX_SOURCE = "<time_box>(?:([\\s\\S]*?)<\\/time_box>|([^\\n]*?)(?:<\\/[\\w-]+>|$))";
var TIME_BOX = new RegExp(TIME_BOX_SOURCE, "im");
var TIME_BOX_BLOCK = new RegExp(TIME_BOX_SOURCE, "gim");
var CHOICES_BLOCK = /<choices>[\s\S]*?(?:<\/choices>|$)/gi;
var SELF_CHECK_BLOCK = /<self_check>(?:[\s\S]*?<\/self_check>|(?![\s\S]*<\/self_check>)[\s\S]*?(?:\n\s*\n|$))\s*/gi;
var WORD = "A-Za-z\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF";
var EMOJI = "\\u{1F000}-\\u{1FAFF}\\u2190-\\u21FF\\u2300-\\u23FF\\u2460-\\u24FF\\u25A0-\\u27BF\\u2900-\\u297F\\u2B00-\\u2BFF\\u3030\\u303D\\u3297\\u3299\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139";
var LABELLED = new RegExp(`^\\s*[^${WORD}0-9\\s]*\\s*([${WORD}]{1,8}?)\u9009\u9879\\s*[^${WORD}0-9\\s\uFF1A:]*\\s*[\uFF1A:]\\s*(\\S.*)$`, "u");
var HEADING = new RegExp(`^\\s*(?:[#>*\\-\u2014\\s]|[${EMOJI}\\uFE0F\\u200D])*[^\u3002\uFF01\uFF1F!?\\n]{0,16}(\u9009\u62E9|\u9009\u9879|\u884C\u52A8|\u4E0B\u4E00\u6B65|\u63A5\u4E0B\u6765)[^\u3002\uFF01\uFF1F!?\\n]{0,16}[\uFF1A:]\\s*(?:\\*\\*)?\\s*$`, "u");
var BULLET = new RegExp(`^\\s*(?:[-*\u2022\xB7]|[${EMOJI}][${EMOJI}\\uFE0F\\u200D]*)\\s*`, "u");
var HTML_TAGS = new Set("a abbr article aside audio b big blockquote body br button canvas center code col colgroup dd del details div dl dt em figcaption figure font footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input ins kbd label li mark nav ol option p path pre q rp rt ruby s samp script section select small source span strike strong style sub summary sup svg table tbody td textarea tfoot th thead tr tt u ul var video".split(" "));
var HAS_WORD = new RegExp(`[${WORD}0-9]`);

// web/shared/regex.js
var HTML_LIKE = /<(!doctype|html|head|body|style|script|div|table|section|details|svg|canvas|link|iframe|form|button)\b/i;
var PLACEMENT = Object.freeze({ USER_INPUT: 1, AI_OUTPUT: 2, WORLD_INFO: 5 });
function withUniqueIds(scripts) {
  const taken = new Set(scripts.map((s) => s.id).filter(Boolean));
  const seen = /* @__PURE__ */ new Set();
  return scripts.map((script, index) => {
    if (script.id && !seen.has(script.id)) {
      seen.add(script.id);
      return script;
    }
    let id = `script-${index + 1}`;
    for (let n = 2; taken.has(id) || seen.has(id); n++) id = `script-${index + 1}-${n}`;
    seen.add(id);
    return { ...script, id };
  });
}
var withoutMarks = (scripts) => scripts.map((script) => {
  if (!script || typeof script !== "object" || !("workshopPrint" in script)) return script;
  const { workshopPrint: _mark, ...rest } = script;
  return rest;
});
function normalizeScripts(list2) {
  if (!Array.isArray(list2)) return [];
  return list2.filter((s) => s && typeof s === "object" && typeof s.findRegex === "string" && s.findRegex !== "").map((s) => ({
    id: String(s.id ?? ""),
    scriptName: String(s.scriptName ?? ""),
    findRegex: s.findRegex,
    replaceString: typeof s.replaceString === "string" ? s.replaceString : "",
    trimStrings: Array.isArray(s.trimStrings) ? s.trimStrings.filter((t) => typeof t === "string" && t) : [],
    placement: Array.isArray(s.placement) ? s.placement.map(Number) : [],
    disabled: s.disabled === true,
    markdownOnly: s.markdownOnly === true,
    promptOnly: s.promptOnly === true,
    substituteRegex: Number(s.substituteRegex ?? 0),
    minDepth: Number.isFinite(s.minDepth) ? s.minDepth : null,
    maxDepth: Number.isFinite(s.maxDepth) ? s.maxDepth : null,
    // Not read here (it is for editing a message in SillyTavern), kept so an export gives it back.
    ...typeof s.runOnEdit === "boolean" ? { runOnEdit: s.runOnEdit } : {},
    // Copied or moved out of a 正则集, preset or card from the workshop: the SHA-256 of that file. What it builds runs with
    // its scripts off until the player trusts it, as the original does (第六次复核 T2, the player's choice). Kept here so a
    // card or preset saved and read again keeps it. Only the server marks: every file read in drops what it says
    // (withoutMarks), and every file written out leaves it out (第七次复核 U2, U6).
    ...typeof s.workshopPrint === "string" && /^[0-9a-f]{64}$/i.test(s.workshopPrint) ? { workshopPrint: s.workshopPrint.toLowerCase() } : {}
  }));
}
function regexFromString(input) {
  const match = /^\/([\s\S]+)\/([dgimsuvy]*)$/.exec(input);
  try {
    return match ? new RegExp(match[1], match[2]) : new RegExp(input);
  } catch {
    return null;
  }
}
var effectOf = (script) => script.markdownOnly && !script.promptOnly ? "display" : script.promptOnly && !script.markdownOnly ? "prompt" : "both";
function listOfRegexFile(json) {
  const list2 = Array.isArray(json) ? json : Array.isArray(json?.regex_scripts) ? json.regex_scripts : Array.isArray(json?.extensions?.regex_scripts) ? json.extensions.regex_scripts : [json];
  return withoutMarks(list2);
}
function scriptsInFile(json) {
  return listOfRegexFile(json).filter((s) => s && typeof s === "object" && typeof s.findRegex === "string" && s.findRegex);
}

// server/regex-guard.mjs
v8.setFlagsFromString("--enable-experimental-regexp-engine");
v8.setFlagsFromString("--enable-experimental-regexp-engine-on-excessive-backtracks");

// server/worldbook.mjs
var AND_ANY = 0;
var str = (value) => typeof value === "string" ? value : "";
var list = (value) => (Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : []).map((item) => String(item).trim()).filter(Boolean);
var INITVAR = /initvar|初始变量|\[init/i;
var EXTENSIBLE_MARK = "$__META_EXTENSIBLE__$";
var READ = /* @__PURE__ */ new Set(["uid", "id", "comment", "name", "keys", "key", "secondary_keys", "keysecondary", "selective", "selectiveLogic", "content", "constant", "enabled", "disable", "insertion_order", "order", "position", "case_sensitive", "caseSensitive", "matchWholeWords", "probability", "useProbability", "extensions"]);
var READ_EXT = /* @__PURE__ */ new Set(["position", "selectiveLogic", "probability", "useProbability", "case_sensitive", "match_whole_words"]);
var camel = (key) => key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
function extraOf(raw) {
  const extra = {};
  for (const [key, value] of Object.entries(raw)) if (!READ.has(key)) extra[key] = value;
  const ext = raw.extensions && typeof raw.extensions === "object" ? raw.extensions : {};
  for (const [key, value] of Object.entries(ext)) if (!READ_EXT.has(key) && !(camel(key) in extra)) extra[camel(key)] = value;
  if (raw.caseSensitive === null) extra.caseSensitive = null;
  if (raw.matchWholeWords === null) extra.matchWholeWords = null;
  return extra;
}
function recursionOf(raw, position) {
  const ext = raw.extensions && typeof raw.extensions === "object" ? raw.extensions : {};
  const out = {};
  if ((raw.excludeRecursion ?? ext.exclude_recursion) === true) out.excludeRecursion = true;
  if ((raw.preventRecursion ?? ext.prevent_recursion) === true) out.preventRecursion = true;
  const delay = raw.delayUntilRecursion ?? ext.delay_until_recursion;
  if (delay === true || Number.isFinite(delay) && delay >= 1) out.delayUntilRecursion = delay === true ? true : Math.min(10, Math.trunc(delay));
  const depth = Number(raw.depth ?? ext.depth);
  if (position === AT_DEPTH && Number.isFinite(depth)) out.depth = depth;
  if ((raw.cicaSend ?? ext.cica_send) === "near") out.cicaSend = "near";
  return out;
}
var AT_DEPTH = 4;
function normalizeEntry(raw, index, { keep = false } = {}) {
  const ext = raw.extensions && typeof raw.extensions === "object" ? raw.extensions : {};
  const comment = str(raw.comment || raw.name).trim();
  const content = str(raw.content);
  const position = typeof raw.position === "number" ? raw.position : Number.isFinite(ext.position) ? ext.position : raw.position === "after_char" ? 1 : 0;
  const extra = keep ? extraOf(raw) : recursionOf(raw, position);
  return {
    uid: String(raw.uid ?? raw.id ?? index),
    comment,
    keys: list(raw.keys ?? raw.key),
    secondaryKeys: list(raw.secondary_keys ?? raw.keysecondary),
    selective: raw.selective !== false,
    selectiveLogic: Number(raw.selectiveLogic ?? ext.selectiveLogic ?? AND_ANY),
    content,
    constant: raw.constant === true,
    enabled: raw.enabled !== false && raw.disable !== true,
    order: Number(raw.insertion_order ?? raw.order ?? 100),
    position,
    caseSensitive: (raw.case_sensitive ?? raw.caseSensitive ?? ext.case_sensitive) === true,
    wholeWords: (raw.matchWholeWords ?? ext.match_whole_words) === true,
    probability: Number(raw.probability ?? ext.probability ?? 100),
    useProbability: (raw.useProbability ?? ext.useProbability) === true,
    initvar: INITVAR.test(comment) || decoratorsOf(content).has("@@initial_variables"),
    hasScript: hasEjs(content),
    ...Object.keys(extra).length ? { extra } : {}
  };
}
function normalizeBook(input, fallbackName = "\u4E16\u754C\u4E66", { standalone = false } = {}) {
  if (!input || typeof input !== "object") throw httpError(400, msg`世界书格式无效`);
  const rawEntries = Array.isArray(input.entries) ? input.entries : input.entries && typeof input.entries === "object" ? Object.values(input.entries) : null;
  if (!rawEntries) throw httpError(400, msg`世界书里没有 entries`);
  const book = {
    id: newId(),
    name: str(input.name).trim() || fallbackName,
    entries: rawEntries.filter((e) => e && typeof e === "object").map((raw, index) => normalizeEntry(raw, index, { keep: standalone })),
    importedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (!standalone) return book;
  return editBookInfo({ ...book, extras: true }, { description: str(input.description), scanDepth: input.scanDepth ?? null });
}
var cleanBookName = (value) => typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, 100) : "";
function scanDepthOf(value) {
  if (value === null || value === void 0 || value === "") return null;
  const depth = Math.trunc(Number(value));
  return Number.isFinite(depth) && depth >= 1 ? Math.min(100, depth) : null;
}
function editBookInfo(book, change = {}) {
  if (change.name !== void 0) {
    const name2 = cleanBookName(change.name);
    if (!name2) throw httpError(400, msg`名字不能空着`);
    book.name = name2;
  }
  if (typeof change.description === "string") book.description = change.description.slice(0, 4e3);
  if (change.scanDepth !== void 0) book.scanDepth = scanDepthOf(change.scanDepth);
  return book;
}
function entryText(entry) {
  return stripTemplates(splitDecorators(entry.content).body).trim();
}
function isInitvar(entry) {
  return Boolean(entry.initvar) || decoratorsOf(entry.content).has("@@initial_variables");
}
var isPlainObject = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
function mergeDeep(base, change) {
  const out = { ...base };
  for (const [key, value] of Object.entries(change)) out[key] = isPlainObject(value) && isPlainObject(out[key]) ? mergeDeep(out[key], value) : value;
  return out;
}
var isGrowMark = (item) => item === EXTENSIBLE_MARK || isPlainObject(item) && item.$arrayMeta === true;
function withoutGrowMarks(value) {
  if (Array.isArray(value)) return value.filter((item) => !isGrowMark(item)).map(withoutGrowMarks);
  if (!isPlainObject(value)) return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => key !== "$meta").map(([key, item]) => [key, withoutGrowMarks(item)]));
}
function mergedInitvar(entries, render) {
  let state = {};
  for (const entry of entries) {
    try {
      const parsed = import_yaml.default.parse(render(entry));
      if (isPlainObject(parsed)) state = mergeDeep(state, parsed);
    } catch {
    }
  }
  return state;
}
var readInitvar = (entries, render) => withoutGrowMarks(mergedInitvar(entries, render));
function initialState(books, render = entryText) {
  return readInitvar(books.flatMap((book) => book.entries.filter(isInitvar)), render);
}
function isDynamic(entry) {
  return Boolean(entry.preprocessed) || hasTemplate(entry.content) || hasAnyVariableMacros(entry.content) || decoratorsOf(entry.content).has("@@activate");
}
function isConstant(entry) {
  const decorators = decoratorsOf(entry.content);
  if (decorators.has("@@dont_activate")) return false;
  return entry.constant || decorators.has("@@activate");
}
var special = (entry) => isInitvar(entry) || decoratorsOf(entry.content).has("@@only_preload");
var inPrefix = (e) => e.enabled && isConstant(e) && !special(e) && !isDynamic(e);
var RECURSION_MODES = Object.freeze(["off", "keyword", "all"]);
var RECURSION_BUDGET = Object.freeze({ entries: 10, chars: 8e3 });

// web/shared/risu.js
var KINDS = {
  editinput: { placement: [1] },
  editoutput: { placement: [2] },
  editprocess: { placement: [1, 2], promptOnly: true },
  editdisplay: { placement: [1, 2], markdownOnly: true }
};
function risuScripts(list2, known = []) {
  if (!Array.isArray(list2)) return [];
  const seen = new Set(known.map((script) => `${script?.findRegex}\0${script?.replaceString ?? ""}`));
  const out = [];
  list2.forEach((script, i) => {
    const kind = KINDS[String(script?.type ?? "")];
    const pattern = typeof script?.in === "string" ? script.in : "";
    const replacement = typeof script?.out === "string" ? script.out : "";
    if (!kind || !pattern || replacement.trimStart().startsWith("@@")) return;
    const flags = script.ableFlag && typeof script.flag === "string" ? [...new Set(script.flag.replace(/<[^>]*>/g, "").replace(/[^dgimsuy]/g, ""))].join("") : "g";
    const findRegex = `/${pattern}/${flags}`;
    const replaceString = replacement.replace(/\$&/g, "{{match}}");
    const key = `${findRegex}\0${replaceString}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({
      id: `risu-${i + 1}`,
      scriptName: String(script.comment ?? "").trim() || `RisuAI ${i + 1}`,
      findRegex,
      replaceString,
      trimStrings: [],
      placement: kind.placement,
      disabled: false,
      markdownOnly: kind.markdownOnly === true,
      promptOnly: kind.promptOnly === true,
      substituteRegex: 0
    });
  });
  return out;
}

// web/shared/status.js
var SHOWS = ["meter", "number", "rating", "text", "long", "badge", "tags", "list", "stats", "table", "flag", "map", "types", "forms", "hidden"];
var MAX_FIELDS = 200;
var MAX_RATING = 10;
var str2 = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
var num = (value) => value === "" || value === null || value === void 0 || !Number.isFinite(Number(value)) ? null : Number(value);
function cleanPath(path4) {
  return joinPath(splitPath(String(path4 ?? "").trim().replace(/^(\/?)stat_data(?=[./])/, "")));
}
function joinPath(keys) {
  if (!keys.some((key) => /[.[\]/~]/.test(key))) return keys.join(".");
  return `/${keys.map((key) => key.replace(/~/g, "~0").replace(/\//g, "~1")).join("/")}`;
}
var MAX_PLACES = 40;
var spot = (value) => num(value) === null ? null : Math.max(0, Math.min(100, Math.round(num(value) * 10) / 10));
function cleanMap(raw) {
  if (!raw || typeof raw !== "object") return null;
  const places = [];
  for (const place of Array.isArray(raw.places) ? raw.places : []) {
    const name2 = str2(place?.name, 40);
    if (!name2 || places.some((one) => one.name === name2) || places.length >= MAX_PLACES) continue;
    const [x, y] = [spot(place.x), spot(place.y)];
    places.push({ name: name2, ...str2(place.short, 12) ? { short: str2(place.short, 12) } : {}, ...str2(place.zone, 16) ? { zone: str2(place.zone, 16) } : {}, ...x !== null && y !== null ? { x, y } : {} });
  }
  const here = cleanPath(raw.here);
  return places.length || here ? { places, ...here ? { here } : {} } : null;
}
var STATUS_THEMES = ["plain", "editorial", "meadow", "sigil", "daybreak", "aquarelle", "cobalt", "afterschool", "lineart", "signal", "mercury", "redink", "kaleido"];
var STATUS_LAYOUTS = ["card", "rail", "scroll"];
var cleanLayout = (value) => STATUS_LAYOUTS.includes(value) ? value : "";
var EFFECTS = ["rain", "snow", "petals", "embers", "fireflies", "stars", "dust"];
var cleanEffect = (value) => EFFECTS.includes(value) ? value : "";
function cleanStatusSpec(raw) {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.fields)) return null;
  const seen = /* @__PURE__ */ new Set();
  const fields = [];
  for (const field of raw.fields) {
    const path4 = cleanPath(field?.path);
    const show = SHOWS.includes(field?.show) ? field.show : "text";
    const key = show === "types" ? `${path4}\0types` : path4;
    if (!path4 || seen.has(key) || fields.length >= MAX_FIELDS) continue;
    seen.add(key);
    const out = { path: path4, label: str2(field.label, 24), show };
    if (show === "meter") {
      const min = num(field.min) ?? 0;
      const max = num(field.max) ?? 100;
      Object.assign(out, max > min ? { min, max } : { min: 0, max: 100 });
    }
    if (show === "rating") {
      const max = num(field.max) ?? 5;
      out.max = max >= 1 && max <= MAX_RATING ? Math.round(max) : 5;
    }
    if (field.pair === true) out.pair = true;
    if (str2(field.page, 8)) out.page = str2(field.page, 8);
    fields.push(out);
  }
  const theme = STATUS_THEMES.includes(raw.theme) && raw.theme !== "plain" ? { theme: raw.theme } : {};
  const palette = cleanPalette(raw.palette);
  const skin = cleanSkin(raw.skin);
  const more = Number.isInteger(raw.more) && raw.more > 0 ? { more: raw.more } : {};
  const map = fields.some((f) => f.show === "map") ? cleanMap(raw.map) : null;
  const art = { ...raw.portrait === true ? { portrait: true } : {}, ...raw.scene === true ? { scene: true } : {}, ...cleanEffect(raw.effect) ? { effect: raw.effect } : {}, ...raw.phone === true ? { phone: true } : {}, ...cleanLayout(raw.layout) ? { layout: raw.layout } : {} };
  return fields.some((f) => f.show !== "hidden") ? { title: str2(raw.title, 40), fields, ...skin ? { skin, ...skin.base ? { theme: skin.base } : {} } : theme, ...palette ? { palette } : {}, ...art, ...map ? { map } : {}, ...more } : null;
}
var GAUGE = /(度|值|率|感|欲|力|HP|MP|SP|进度)$/i;
var RATING = /(星级|星数|评级)$/;
var BADGE = /(阶段|状态|关系|身份|称号|境界|职业|种族|阵营|等级|段位|心情|情绪)$/;
var ITEMS = /(背包|行囊|包裹|物品|道具|装备|武器|库存|仓库|任务|委托|技能|法术|招式|功法|成就|线索|inventory|items?$|equipment|quests?$|skills?$|spells?$)/i;
var RATIO = /^\s*(-?\d+(?:\.\d+)?)\s*[/／]\s*(\d+(?:\.\d+)?)\s*$/;
var PERCENT = /^\s*(-?\d+(?:\.\d+)?)\s*[%％]\s*$/;
var LONG_TEXT = 48;
var LONG_ITEM = 10;
var MAX_DEPTH = 6;
var isPlain = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
var shownEntries = (object) => Object.entries(object).filter(([key]) => !key.startsWith("$"));
var EVENTS_DONE = { zh: "\u5DF2\u53D1\u751F\u4E8B\u4EF6", en: "PastEvents" };
var EVENTS_DONE_KEYS = new Set(Object.values(EVENTS_DONE));
var shownItems = (list2) => list2.filter((item) => !(typeof item === "string" && item.startsWith("$__META")));
function guessShow(key, value) {
  if (typeof value === "number") {
    if (RATING.test(key) && Number.isInteger(value) && value >= 0 && value <= 5) return "rating";
    return value >= 0 && value <= 100 && GAUGE.test(key) ? "meter" : "number";
  }
  if (typeof value === "boolean") return "flag";
  if (typeof value === "string") {
    if (RATIO.test(value) || PERCENT.test(value)) return "meter";
    if (value.length > LONG_TEXT || value.includes("\n")) return "long";
    return value && value.length <= 12 && BADGE.test(key) ? "badge" : "text";
  }
  if (Array.isArray(value)) {
    const items = shownItems(value);
    if (items.length && items.every(isPlain)) return "table";
    return items.some((v) => v !== null && typeof v === "object" || String(v).length > LONG_ITEM) ? "list" : "tags";
  }
  if (isPlain(value)) {
    const values = shownEntries(value).map(([, v]) => unwrap(v));
    if (!values.length) return "tags";
    if (values.every((v) => typeof v === "number")) return "stats";
    if (values.every(isPlain)) return "table";
    return ITEMS.test(key) ? "tags" : "text";
  }
  return "text";
}
var twoAlike = (lists) => lists.filter((a, i) => lists.some((b, j) => i !== j && a.some((key) => b.includes(key)))).length >= 2;
function oneField(key, value) {
  if (ITEMS.test(key)) return true;
  const entries = shownEntries(value);
  const values = entries.map(([, v]) => unwrap(v));
  if (values.length < 2) return false;
  if (values.every((v) => typeof v === "number")) return !entries.every(([name2]) => GAUGE.test(name2));
  return values.every(isPlain) && twoAlike(values.map((v) => Object.keys(v)));
}
var describes = (value, words4) => typeof value !== "string" || words4.length >= 4 && words4.length > value.length;
var pairValue = (raw) => Array.isArray(raw) && raw.length === 2 && typeof raw[1] === "string" && describes(raw[0], raw[1]) ? raw[0] : raw;
function hasDescribedNumbers(value, depth = 0) {
  if (unwrap(value) !== value) return true;
  if (depth > MAX_DEPTH || !isPlain(value)) return false;
  return Object.values(value).some((inner) => hasDescribedNumbers(inner, depth + 1));
}
function autoStatusSpec(state) {
  if (!isPlain(state)) return null;
  state = Object.fromEntries(Object.entries(state).filter(([key]) => !EVENTS_DONE_KEYS.has(key)));
  const read = hasDescribedNumbers(state) ? pairValue : unwrap;
  const fields = [];
  const add = (keys, raw, value) => {
    const show = guessShow(keys.at(-1), value);
    fields.push({ path: joinPath(keys), show, ...show === "meter" ? { min: 0, max: 100 } : {}, ...value !== unwrap(raw) ? { pair: true } : {} });
  };
  const childrenOf = (value) => shownEntries(value).map(([key, raw]) => ({ key, raw, value: read(raw) }));
  const opens = (child) => isPlain(child.value) && shownEntries(child.value).length > 0;
  const inside = (value, keys, depth) => {
    for (const child of childrenOf(value)) {
      const path4 = [...keys, child.key];
      if (opens(child) && depth < MAX_DEPTH && !oneField(child.key, child.value)) inside(child.value, path4, depth + 1);
      else add(path4, child.raw, child.value);
    }
  };
  const above = (value, keys) => {
    const children = childrenOf(value);
    const branches = children.filter((child) => opens(child) && !ITEMS.test(child.key));
    const alike = twoAlike(branches.map((child) => Object.keys(child.value)));
    if (keys.length && !alike && branches.length < children.length) return inside(value, keys, 1);
    for (const child of children) {
      const path4 = [...keys, child.key];
      if (!branches.includes(child)) add(path4, child.raw, child.value);
      else if (alike) inside(child.value, path4, 1);
      else above(child.value, path4);
    }
  };
  above(state, []);
  return cleanStatusSpec({ title: "", fields: fields.slice(0, MAX_FIELDS), more: fields.length - MAX_FIELDS });
}
var EVENT_RATES = { rare: 8, normal: 5, often: 3 };
var HEX = /^#[0-9a-f]{6}$/i;
var channels = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
var toHex = (rgb) => `#${rgb.map((value) => Math.round(value).toString(16).padStart(2, "0")).join("")}`;
var mix = (from, to, share) => toHex(channels(from).map((value, i) => value + (channels(to)[i] - value) * share));
function luminance(hex) {
  const [r, g, b] = channels(hex).map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
var contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
function cleanPalette(raw) {
  if (!raw || typeof raw !== "object") return null;
  const [bg, ink, accent] = [raw.bg, raw.ink, raw.accent].map((value) => typeof value === "string" ? value.trim().toLowerCase() : "");
  if (![bg, ink, accent].every((value) => HEX.test(value))) return null;
  const plain = luminance(bg) > 0.4 ? "#1c1c1c" : "#f5f5f5";
  return { bg, ink: contrast(ink, bg) >= 4.5 ? ink : plain, accent: contrast(accent, bg) >= 3 ? accent : mix(accent, plain, 0.6) };
}
var MAX_SKIN = 4e4;
var MAX_SKIN_RULES = 300;
var MAX_SKIN_SOURCE = 12e4;
var MAX_DECLARATION = 600;
var SKIN_FUNCTIONS = /* @__PURE__ */ new Set([
  "",
  "rgb",
  "rgba",
  "hsl",
  "hsla",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
  "color",
  "color-mix",
  "light-dark",
  "var",
  "calc",
  "min",
  "max",
  "clamp",
  "attr",
  "counter",
  "counters",
  "env",
  "linear-gradient",
  "radial-gradient",
  "conic-gradient",
  "repeating-linear-gradient",
  "repeating-radial-gradient",
  "repeating-conic-gradient",
  "translate",
  "translatex",
  "translatey",
  "translatez",
  "translate3d",
  "rotate",
  "rotatex",
  "rotatey",
  "rotatez",
  "rotate3d",
  "scale",
  "scalex",
  "scaley",
  "scalez",
  "scale3d",
  "skew",
  "skewx",
  "skewy",
  "matrix",
  "matrix3d",
  "perspective",
  "blur",
  "brightness",
  "contrast",
  "drop-shadow",
  "grayscale",
  "hue-rotate",
  "invert",
  "opacity",
  "saturate",
  "sepia",
  "cubic-bezier",
  "steps",
  "repeat",
  "minmax",
  "fit-content",
  "inset",
  "circle",
  "ellipse",
  "polygon"
]);
var SKIN_PROPERTY = /^(?:--[\w-]{1,60}|-?[a-z][a-z-]{1,40})$/i;
var SKIN_BLOCKED = /* @__PURE__ */ new Set(["behavior", "-moz-binding", "position-anchor", "view-transition-name", "container-name"]);
var SKIN_CONDITION = /^[\w\s():.,<>=/%-]{1,200}$/;
var SKIN_IDENT = /^-?[a-z_][\w-]{0,40}$/i;
var SKIN_TIMING = /* @__PURE__ */ new Set(["none", "initial", "inherit", "unset", "ease", "ease-in", "ease-out", "ease-in-out", "linear", "step-start", "step-end", "infinite", "alternate", "alternate-reverse", "normal", "reverse", "forwards", "backwards", "both", "running", "paused"]);
var SKIN_GROUPS = /* @__PURE__ */ new Set(["media", "supports"]);
var QUOTES = /* @__PURE__ */ new Set(['"', "'"]);
function unquoted(text3) {
  let out = "";
  let quote = "";
  for (let i = 0; i < text3.length; i += 1) {
    const char = text3[i];
    if (!quote) {
      if (QUOTES.has(char)) quote = char;
      out += char;
    } else if (char === "\\") {
      out += "  ";
      i += 1;
    } else if (char === quote) {
      quote = "";
      out += char;
    } else out += " ";
  }
  return quote ? null : out;
}
function scanOutside(text3, from, visit) {
  let quote = "";
  for (let i = from; i < text3.length; i += 1) {
    const char = text3[i];
    if (quote) {
      if (char === "\\") i += 1;
      else if (char === quote) quote = "";
    } else if (QUOTES.has(char)) quote = char;
    else if (visit(char, i)) return i;
  }
  return -1;
}
function closingBrace(text3, open3) {
  let depth = 0;
  return scanOutside(text3, open3, (char) => char === "{" ? (depth += 1, false) : char === "}" && (depth -= 1) === 0);
}
function splitOutside(text3, mark) {
  const parts = [];
  let depth = 0;
  let from = 0;
  scanOutside(text3, 0, (char, i) => {
    if (char === "(" || char === "[") depth += 1;
    else if (char === ")" || char === "]") depth -= 1;
    else if (char === mark && depth === 0) {
      parts.push(text3.slice(from, i));
      from = i + 1;
    }
    return false;
  });
  parts.push(text3.slice(from));
  return parts;
}
function skinBlocks(text3) {
  const blocks = [];
  let at = 0;
  while (at < text3.length && blocks.length < MAX_SKIN_RULES * 2) {
    const open3 = scanOutside(text3, at, (char) => char === "{" || char === ";");
    if (open3 < 0) break;
    if (text3[open3] === "{") {
      const close2 = closingBrace(text3, open3);
      if (close2 < 0) break;
      blocks.push({ prelude: text3.slice(at, open3).trim(), body: text3.slice(open3 + 1, close2) });
      at = close2 + 1;
    } else at = open3 + 1;
  }
  return blocks;
}
var MAX_SVG = 9e3;
var MAX_SVG_PARTS = 400;
var MAX_SVG_IN_VALUE = 6;
var SVG_TAGS = new Map([
  "svg",
  "g",
  "defs",
  "symbol",
  "use",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "text",
  "tspan",
  "linearGradient",
  "radialGradient",
  "stop",
  "pattern",
  "clipPath",
  "mask",
  "marker",
  "filter",
  "feTurbulence",
  "feDisplacementMap",
  "feGaussianBlur",
  "feColorMatrix",
  "feComponentTransfer",
  "feFuncR",
  "feFuncG",
  "feFuncB",
  "feFuncA",
  "feComposite",
  "feBlend",
  "feMerge",
  "feMergeNode",
  "feOffset",
  "feFlood",
  "feMorphology",
  "feDropShadow",
  "feSpecularLighting",
  "feDiffuseLighting",
  "feDistantLight",
  "fePointLight",
  "feSpotLight"
].map((tag) => [tag.toLowerCase(), tag]));
var SVG_QUIET = /* @__PURE__ */ new Set(["title", "desc", "metadata"]);
var SVG_ATTR = /^(?:[a-z][a-z0-9-]{0,40}|[a-z][a-zA-Z]{0,40}|xml:space|xlink:href)$/;
var SVG_ENTITY = /&(?!(?:amp|lt|gt|quot|apos|#\d{1,6}|#x[0-9a-f]{1,6});)/i;
var SVG_TOKEN = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<\/([A-Za-z][\w:-]*)\s*>|<([A-Za-z][\w:-]*)((?:\s+[^\s=/>]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/y;
var SVG_ATTRS = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
function svgValue(name2, value) {
  if (/[<>]/.test(value) || SVG_ENTITY.test(value) || /javascript:|data:|@import/i.test(value)) return null;
  if (/url\(\s*(?!#[\w-]+\s*\))/i.test(value)) return null;
  if ((name2 === "href" || name2 === "xlink:href") && !/^#[\w-]{1,60}$/.test(value)) return null;
  return value.replace(/"/g, "&quot;");
}
function cleanSvg(markup) {
  const text3 = String(markup ?? "").trim();
  if (!text3 || text3.length > MAX_SVG) return "";
  const out = [];
  const open3 = [];
  let quiet = 0;
  let parts = 0;
  SVG_TOKEN.lastIndex = 0;
  while (SVG_TOKEN.lastIndex < text3.length) {
    const at = SVG_TOKEN.lastIndex;
    const token = SVG_TOKEN.exec(text3);
    if (!token || token.index !== at) return "";
    const [whole, closing, tag, attrs = "", alone, words4] = token;
    if (whole.startsWith("<!--") || whole.startsWith("<?")) continue;
    if (words4 !== void 0) {
      if (!open3.length) {
        if (words4.trim()) return "";
        continue;
      }
      if (quiet) continue;
      if (SVG_ENTITY.test(words4) || />/.test(words4)) return "";
      if (words4.trim() && !["text", "tspan"].includes(open3[open3.length - 1])) return "";
      out.push(words4);
      continue;
    }
    if (closing) {
      const name3 = closing.toLowerCase();
      if (open3[open3.length - 1] !== name3) return "";
      open3.pop();
      if (SVG_QUIET.has(name3)) quiet -= 1;
      else if (!quiet) out.push(`</${SVG_TAGS.get(name3)}>`);
      if (!open3.length && SVG_TOKEN.lastIndex < text3.length && text3.slice(SVG_TOKEN.lastIndex).trim()) return "";
      continue;
    }
    const name2 = tag.toLowerCase();
    if (!open3.length && name2 !== "svg") return "";
    if (open3.length && !open3.includes("svg")) return "";
    if ((parts += 1) > MAX_SVG_PARTS) return "";
    if (SVG_QUIET.has(name2)) {
      if (!alone) {
        open3.push(name2);
        quiet += 1;
      }
      continue;
    }
    if (!SVG_TAGS.has(name2)) return "";
    if (quiet) {
      if (!alone) open3.push(name2);
      continue;
    }
    const kept = [];
    for (const [, key, double, single] of attrs.matchAll(SVG_ATTRS)) {
      const attr2 = key.toLowerCase();
      if (attr2 === "xmlns" || attr2.startsWith("xmlns:") || attr2.startsWith("on") || attr2 === "style" || !SVG_ATTR.test(key)) continue;
      const value = svgValue(attr2, double ?? single);
      if (value === null) return "";
      kept.push(`${key}="${value}"`);
    }
    if (name2 === "svg" && !open3.length) kept.unshift('xmlns="http://www.w3.org/2000/svg"', ...kept.some((item) => item.startsWith("xlink:href")) || /xlink:href/.test(text3) ? ['xmlns:xlink="http://www.w3.org/1999/xlink"'] : []);
    out.push(`<${SVG_TAGS.get(name2)}${kept.length ? ` ${kept.join(" ")}` : ""}${alone ? "/" : ""}>`);
    if (!alone) open3.push(name2);
  }
  return open3.length ? "" : out.join("").replace(/\s+/g, " ").trim();
}
function svgOfUrl(source) {
  const match = /^data:image\/svg\+xml((?:;[\w=.-]+)*),([\s\S]*)$/i.exec(source.trim());
  if (!match) return null;
  try {
    if (/;base64/i.test(match[1])) return new TextDecoder().decode(Uint8Array.from(atob(match[2].replace(/\s+/g, "")), (char) => char.charCodeAt(0)));
    return decodeURIComponent(match[2].replace(/%(?![0-9a-f]{2})/gi, "%25"));
  } catch {
    return null;
  }
}
var svgUrl = (svg) => `url("data:image/svg+xml,${svg.replace(/[%#<>"'\\{}\n\r\t]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")}`)}")`;
function pictureMarks(value) {
  const bare = unquoted(value);
  if (bare === null) return null;
  const pictures = [];
  let out = "";
  let at = 0;
  for (; ; ) {
    const found = /url\(\s*/i.exec(bare.slice(at));
    if (!found) break;
    const start = at + found.index;
    let from = start + found[0].length;
    let source;
    let end;
    const quote = value[from];
    if (QUOTES.has(quote)) {
      const close2 = value.indexOf(quote, from + 1);
      if (close2 < 0) return null;
      source = value.slice(from + 1, close2);
      if (source.includes("\\")) return null;
      end = value.indexOf(")", close2);
      if (end < 0 || value.slice(close2 + 1, end).trim()) return null;
    } else {
      end = value.indexOf(")", from);
      if (end < 0) return null;
      source = value.slice(from, end).trim();
      if (/["'\s\\]/.test(source)) return null;
    }
    const svg = svgOfUrl(source);
    const clean = svg === null ? "" : cleanSvg(svg);
    if (!clean || pictures.length >= MAX_SVG_IN_VALUE) return null;
    out += `${value.slice(at, start)}svg-picture-${pictures.length}`;
    pictures.push(svgUrl(clean));
    at = end + 1;
  }
  return [out + value.slice(at), pictures];
}
function skinDeclaration(text3) {
  const colon = text3.indexOf(":");
  if (colon < 1) return null;
  const name2 = text3.slice(0, colon).trim();
  const property = name2.startsWith("--") ? name2 : name2.toLowerCase();
  const written = text3.slice(colon + 1).replace(/!\s*important\s*$/i, "").replace(/\s+/g, " ").trim();
  const marked2 = /url\s*\(/i.test(unquoted(written) ?? "") ? pictureMarks(written) : [written, []];
  if (!marked2) return null;
  const [value, pictures] = marked2;
  if (!SKIN_PROPERTY.test(property) || SKIN_BLOCKED.has(property) || !value || value.length > MAX_DECLARATION) return null;
  const bare = unquoted(value);
  if (bare === null || /[\\<>{}@;!]/.test(bare)) return null;
  for (const [, called] of bare.matchAll(/([\w-]*)\s*\(/g)) if (!SKIN_FUNCTIONS.has(called.toLowerCase())) return null;
  if (property === "position" && !/^(?:static|relative|absolute)$/i.test(value)) return null;
  return [property, pictures.length ? value.replace(/svg-picture-(\d+)/g, (mark, i) => pictures[i] ?? mark) : value];
}
var skinDeclarations = (body) => (unquoted(body) ?? "{").includes("{") ? [] : splitOutside(body, ";").map(skinDeclaration).filter(Boolean);
var WHOLE_BAR = /^\.status-bar(?![\w-])/;
function skinSelector(text3) {
  const selector = text3.replace(/\s+/g, " ").trim();
  const bare = selector ? unquoted(selector) : null;
  if (!bare || selector.length > 300 || /[\\<{};@/!&]/.test(bare)) return "";
  if (/(?:^|[\s>+~,(])(?:html|body|head|iframe|script|style|link)\b|:root\b|:host\b|:scope\b|::?backdrop|:fullscreen|::view-transition/i.test(bare)) return "";
  if (/^[+~]/.test(selector)) return "";
  if (WHOLE_BAR.test(selector)) {
    let depth = 0;
    const end = scanOutside(selector, 0, (char) => {
      if (char === "(" || char === "[") depth += 1;
      else if (char === ")" || char === "]") depth -= 1;
      return depth === 0 && /[\s>+~]/.test(char);
    });
    if (end >= 0 && /^\s*[+~]/.test(selector.slice(end))) return "";
  }
  return selector;
}
function skinNode(block, depth = 0) {
  if (!block.prelude.startsWith("@")) {
    const selectors = splitOutside(block.prelude, ",").map(skinSelector).filter(Boolean);
    const declarations = skinDeclarations(block.body);
    return selectors.length && declarations.length ? { kind: "rule", selectors, declarations } : null;
  }
  const [, name2 = "", rest = ""] = /^@([\w-]+)\s*([\s\S]*)$/.exec(block.prelude) ?? [];
  const kind = name2.toLowerCase();
  if (kind === "keyframes") {
    const called = rest.trim();
    if (!SKIN_IDENT.test(called) || SKIN_TIMING.has(called.toLowerCase())) return null;
    const frames = skinBlocks(block.body).map((frame) => ({ at: frame.prelude.replace(/\s+/g, "").toLowerCase(), declarations: skinDeclarations(frame.body) })).filter((frame) => /^(?:from|to|\d{1,3}(?:\.\d+)?%)(?:,(?:from|to|\d{1,3}(?:\.\d+)?%))*$/.test(frame.at) && frame.declarations.length);
    return frames.length ? { kind: "keyframes", name: called, frames } : null;
  }
  if (!SKIN_GROUPS.has(kind) || depth > 1 || !SKIN_CONDITION.test(rest.trim())) return null;
  const rules = skinBlocks(block.body).map((inner) => skinNode(inner, depth + 1)).filter(Boolean);
  return rules.length ? { kind: "group", name: kind, condition: rest.replace(/\s+/g, " ").trim(), rules } : null;
}
function withoutComments(text3) {
  let out = "";
  let from = 0;
  for (; ; ) {
    const open3 = scanOutside(text3, from, (char, i) => char === "/" && text3[i + 1] === "*");
    if (open3 < 0) return out + text3.slice(from);
    out += `${text3.slice(from, open3)} `;
    const close2 = text3.indexOf("*/", open3 + 2);
    if (close2 < 0) return out;
    from = close2 + 2;
  }
}
var skinTree = (text3) => skinBlocks(withoutComments(String(text3 ?? "").slice(0, MAX_SKIN_SOURCE))).map((block) => skinNode(block)).filter(Boolean).slice(0, MAX_SKIN_RULES);
var OVER_THEME = 6;
function printSkin(nodes, scope = "", over = false) {
  const at = scope ? `.${scope}`.repeat(over ? OVER_THEME : 1) : "";
  const moves = new Set(nodes.flatMap((node) => node.kind === "keyframes" ? [node.name] : []));
  const moved = (value) => scope && moves.size ? value.replace(/[\w-]+/g, (word) => moves.has(word) ? `${scope}-${word}` : word) : value;
  const lines = (declarations) => declarations.map(([property, value]) => `${property}: ${/^animation(?:-name)?$/.test(property) ? moved(value) : value}`).join("; ");
  const reach = (selector) => !scope ? selector : WHOLE_BAR.test(selector) ? `${at}${selector}` : `${at} ${selector}`;
  const print = (node) => {
    if (node.kind === "rule") return `${node.selectors.map(reach).join(", ")} { ${lines(node.declarations)} }`;
    if (node.kind === "keyframes") return `@keyframes ${scope ? `${scope}-` : ""}${node.name} { ${node.frames.map((frame) => `${frame.at} { ${lines(frame.declarations)} }`).join(" ")} }`;
    return `@${node.name} ${node.condition} { ${node.rules.map(print).join(" ")} }`;
  };
  return nodes.map(print);
}
var skinKept = /* @__PURE__ */ new Map();
function cleanSkinCss(text3) {
  const source = String(text3 ?? "");
  if (skinKept.has(source)) return skinKept.get(source);
  const lines = [];
  let size = 0;
  for (const line2 of printSkin(skinTree(source))) {
    if (size + line2.length + 1 > MAX_SKIN) break;
    lines.push(line2);
    size += line2.length + 1;
  }
  const css = lines.join("\n");
  if (skinKept.size > 40) skinKept.clear();
  skinKept.set(source, css);
  return css;
}
function skinClass(css) {
  let hash = 2166136261;
  for (let i = 0; i < css.length; i += 1) hash = Math.imul(hash ^ css.charCodeAt(i), 16777619);
  return `skin-${(hash >>> 0).toString(16).padStart(8, "0")}`;
}
var DECOR_SLOTS = Object.freeze({
  texture: { clear: false, shape: "square", size: 512 },
  corner: { clear: true, shape: "square", size: 256 },
  divider: { clear: true, shape: "landscape", size: 1024 },
  emblem: { clear: true, shape: "square", size: 256 }
});
var MAX_DECOR_PROMPT = 600;
var LOOK_RULE = /<style>\.skinned\{--pic-[^<]*\}<\/style>/g;
var withoutLookRule = (text3) => typeof text3 === "string" ? text3.replace(LOOK_RULE, "") : text3;
function cleanDecor(raw) {
  if (!raw || typeof raw !== "object") return null;
  const kept = Object.fromEntries(Object.keys(DECOR_SLOTS).map((slot) => [slot, str2(raw[slot], MAX_DECOR_PROMPT)]).filter(([, prompt]) => prompt));
  return Object.keys(kept).length ? kept : null;
}
function cleanSkin(raw) {
  if (!raw || typeof raw !== "object" || typeof raw.css !== "string") return null;
  const css = cleanSkinCss(raw.css);
  const decor = cleanDecor(raw.decor);
  const base = STATUS_THEMES.includes(raw.base) && raw.base !== "plain" ? raw.base : "";
  return css ? { ...str2(raw.name, 24) ? { name: str2(raw.name, 24) } : {}, css, ...decor ? { decor } : {}, ...base ? { base } : {} } : null;
}
var TEMPLATES2 = {
  romance: [
    ["c", "\u597D\u611F\u5EA6", "affection", "\u597D\u611F", "Affection", "number", "meter", ["20", "20"], "0~100", "\u771F\u5FC3\u76F8\u5F85\u3001\u8BB0\u5F97\u5979\u8BF4\u8FC7\u7684\u8BDD\u65F6 +1~3\uFF1B\u6577\u884D\u3001\u5931\u7EA6\u65F6 -2~5", "+1 to +3 for real care or remembering what she said; -2 to -5 for brushing her off or breaking a promise"],
    // i18n-ignore: a variable in a card
    ["c", "\u5173\u7CFB", "bond", "\u5173\u7CFB", "Bond", "string", "badge", ["\u964C\u751F", "strangers"], "", "\u597D\u611F\u8FC7 30\u300160\u300185 \u65F6\u4F9D\u6B21\u53D8\u6210\u719F\u4EBA\u3001\u4EB2\u8FD1\u3001\u604B\u4EBA\uFF1B\u8DCC\u56DE\u53BB\u65F6\u4E5F\u8DDF\u7740\u6539", "acquaintances, close, lovers as affection passes 30, 60, 85; back again when it falls"],
    // i18n-ignore: a variable in a card
    ["c", "\u5FC3\u60C5", "mood", "\u5FC3\u60C5", "Mood", "string", "text", ["\u5E73\u9759", "calm"], "", "\u6BCF\u8F6E\u6309\u5979\u8FD9\u4E00\u523B\u7684\u5FC3\u60C5\u5199\u4E00\u4E2A\u8BCD", "one word each turn for how she feels right now"],
    // i18n-ignore: a variable in a card
    ["p", "\u7EA6\u5B9A", "promises", "\u7EA6\u5B9A", "Promises", "list", "tags", ["", ""], "", "\u7B54\u5E94\u4E86\u8FD8\u6CA1\u505A\u7684\u4E8B\u52A0\u8FDB\u6765\uFF1B\u505A\u5230\u6216\u4F5C\u5E9F\u540E\u53BB\u6389", "add what was promised and not yet done; take it out once kept or called off"]
    // i18n-ignore: a variable in a card
  ],
  adventure: [
    ["p", "\u4F53\u529B", "stamina", "\u4F53\u529B", "Stamina", "number", "meter", ["100", "100"], "0~100", "\u8D76\u8DEF\u3001\u6253\u6597 -5~20\uFF1B\u5403\u996D\u3001\u4F11\u606F +10~30", "-5 to -20 for travel or a fight; +10 to +30 for a meal or rest"],
    // i18n-ignore: a variable in a card
    ["p", "\u91D1\u94B1", "money", "\u91D1\u94B1", "Money", "number", "number", ["50", "50"], "", "\u4E70\u5356\u548C\u62A5\u916C\u7167\u5B9E\u589E\u51CF", "goes up and down by what is really paid and earned"],
    // i18n-ignore: a variable in a card
    ["p", "\u6240\u5728\u5730", "place", "\u6240\u5728", "Place", "string", "text", ["", ""], "", "\u6362\u4E86\u5730\u65B9\u5C31\u6539", "changes when the place does"],
    // i18n-ignore: a variable in a card
    ["p", "\u80CC\u5305", "bag", "\u80CC\u5305", "Bag", "book", "table", ["\u5E72\u7CAE|3|\u4E09\u5929\u7684\u4EFD", "rations|3|three days of food"], "", "\u5F97\u5230\u4E1C\u897F\u52A0\u4E00\u884C\uFF1B\u7528\u6389\u51CF\u6570\u91CF\uFF0C\u7528\u5B8C\u5220\u884C", "a row for each thing gained; the count goes down as it is used, the row goes when none is left"],
    // i18n-ignore: a variable in a card
    ["p", "\u4EFB\u52A1", "quests", "\u4EFB\u52A1", "Quests", "list", "list", ["", ""], "", "\u63A5\u4E0B\u7684\u4E8B\u52A0\u8FDB\u6765\uFF1B\u505A\u5B8C\u6216\u653E\u5F03\u540E\u53BB\u6389", "add what was taken on; take it out when done or dropped"]
    // i18n-ignore: a variable in a card
  ],
  mystery: [
    ["p", "\u7EBF\u7D22", "clues", "\u7EBF\u7D22", "Clues", "list", "list", ["", ""], "", "\u67E5\u5230\u786E\u5B9E\u7684\u7EBF\u7D22\u52A0\u4E00\u6761\uFF0C\u4E00\u53E5\u8BDD\u5199\u6E05", "add each clue that is really found, in one clear line"],
    // i18n-ignore: a variable in a card
    ["p", "\u7406\u667A", "nerve", "\u7406\u667A", "Nerve", "number", "meter", ["80", "80"], "0~100", "\u649E\u89C1\u8BF4\u4E0D\u901A\u7684\u4E8B -5~15\uFF1B\u7761\u8DB3\u3001\u6709\u4EBA\u966A\u7740 +5", "-5 to -15 for meeting what cannot be explained; +5 for sleep or company"],
    // i18n-ignore: a variable in a card
    ["w", "\u5269\u4F59\u5929\u6570", "days_left", "\u8FD8\u5269", "Days left", "number", "number", ["7", "7"], "0~7", "\u6BCF\u8FC7\u4E00\u5929 -1\uFF1B\u5230 0 \u65F6\u8BE5\u53D1\u751F\u7684\u4E8B\u53D1\u751F", "-1 for each day that passes; at 0 what was coming comes"],
    // i18n-ignore: a variable in a card
    ["c", "\u53EF\u7591", "suspicion", "\u53EF\u7591", "Suspicion", "number", "meter", ["30", "30"], "0~100", "\u8BF4\u6CD5\u5BF9\u4E0D\u4E0A\u3001\u884C\u8E2A\u6709\u7A7A\u767D\u65F6 +5~15\uFF1B\u6709\u4E86\u65C1\u8BC1 -10~30", "+5 to +15 when a story does not add up or time is unaccounted for; -10 to -30 when someone else bears it out"]
    // i18n-ignore: a variable in a card
  ],
  survival: [
    ["p", "\u9971\u8179", "fullness", "\u9971\u8179", "Fullness", "number", "meter", ["70", "70"], "0~100", "\u6BCF\u8FC7\u534A\u5929 -10\uFF1B\u5403\u4E1C\u897F\u6309\u5206\u91CF +10~40", "-10 for each half day; +10 to +40 for food, by how much"],
    // i18n-ignore: a variable in a card
    ["p", "\u4F24\u52BF", "wounds", "\u4F24\u52BF", "Wounds", "string", "badge", ["\u65E0\u4F24", "unhurt"], "", "\u53D7\u4F24\u3001\u6076\u5316\u3001\u597D\u8F6C\u65F6\u6539\uFF1A\u65E0\u4F24\u3001\u8F7B\u4F24\u3001\u91CD\u4F24\u3001\u5782\u5371", "unhurt, lightly hurt, badly hurt or dying, as it changes"],
    // i18n-ignore: a variable in a card
    ["p", "\u7269\u8D44", "supplies", "\u7269\u8D44", "Supplies", "book", "table", ["\u6E05\u6C34|2|\u4E24\u58F6", "water|2|two flasks"], "", "\u627E\u5230\u52A0\u4E00\u884C\uFF1B\u7528\u6389\u51CF\u6570\u91CF\uFF0C\u7528\u5B8C\u5220\u884C", "a row for each thing found; the count goes down as it is used, the row goes when none is left"],
    // i18n-ignore: a variable in a card
    ["w", "\u7B2C\u51E0\u5929", "day", "\u7B2C\u51E0\u5929", "Day", "number", "number", ["1", "1"], "", "\u6BCF\u8FC7\u4E00\u5929 +1", "+1 for each day that passes"],
    // i18n-ignore: a variable in a card
    ["w", "\u5929\u6C14", "weather", "\u5929\u6C14", "Weather", "string", "text", ["\u9634", "overcast"], "", "\u6BCF\u5929\u6362\u4E00\u6B21\uFF0C\u7167\u5B63\u8282\u6765", "changes once a day, as the season would have it"]
    // i18n-ignore: a variable in a card
  ],
  growth: [
    ["p", "\u5883\u754C", "rank", "\u5883\u754C", "Rank", "string", "badge", ["\u5165\u95E8", "novice"], "", "\u7A81\u7834\u65F6\u6539\uFF0C\u4E00\u6B21\u53EA\u5347\u4E00\u7EA7", "changes at a breakthrough, one step at a time"],
    // i18n-ignore: a variable in a card
    ["p", "\u4FEE\u4E3A", "progress", "\u4FEE\u4E3A", "Progress", "number", "meter", ["0", "0"], "0~100", "\u4FEE\u70BC\u3001\u5386\u7EC3 +1~8\uFF1B\u6EE1\u4E86\u624D\u80FD\u7A81\u7834\uFF0C\u7A81\u7834\u540E\u6E05\u96F6", "+1 to +8 for training or trials; a breakthrough needs it full and empties it"],
    // i18n-ignore: a variable in a card
    ["p", "\u672C\u4E8B", "skills", "\u672C\u4E8B", "Skills", "list", "tags", ["", ""], "", "\u5B66\u4F1A\u4E00\u6837\u52A0\u8FDB\u6765", "add each one learned"],
    // i18n-ignore: a variable in a card
    ["p", "\u8D44\u6E90", "resources", "\u8D44\u6E90", "Resources", "number", "number", ["10", "10"], "", "\u5F97\u5230\u548C\u82B1\u6389\u7167\u5B9E\u589E\u51CF", "goes up and down by what is really gained and spent"]
    // i18n-ignore: a variable in a card
  ],
  business: [
    ["p", "\u8D44\u91D1", "funds", "\u8D44\u91D1", "Funds", "number", "number", ["1000", "1000"], "", "\u8FDB\u8D26\u548C\u5F00\u9500\u7167\u5B9E\u589E\u51CF", "goes up and down by what is really taken in and paid out"],
    // i18n-ignore: a variable in a card
    ["p", "\u53E3\u7891", "name", "\u53E3\u7891", "Good name", "number", "meter", ["10", "10"], "0~100", "\u5BA2\u4EBA\u6EE1\u610F +1~3\uFF1B\u51FA\u4E86\u5C94\u5B50 -3~10", "+1 to +3 for a happy customer; -3 to -10 for a blunder"],
    // i18n-ignore: a variable in a card
    ["w", "\u7B2C\u51E0\u5929", "day", "\u7B2C\u51E0\u5929", "Day", "number", "number", ["1", "1"], "", "\u6BCF\u8FC7\u4E00\u5929 +1", "+1 for each day that passes"],
    // i18n-ignore: a variable in a card
    ["w", "\u65F6\u6BB5", "time", "\u65F6\u6BB5", "Time", "string", "badge", ["\u4E0A\u5348", "morning"], "", "\u4E0A\u5348\u3001\u4E0B\u5348\u3001\u665A\u4E0A\u8F6E\u7740\u8D70\uFF1B\u8FC7\u4E86\u665A\u4E0A\u662F\u7B2C\u4E8C\u5929\u4E0A\u5348", "morning, afternoon, evening in turn; after evening comes the next morning"],
    // i18n-ignore: a variable in a card
    ["p", "\u5BB6\u5F53", "holdings", "\u5BB6\u5F53", "Holdings", "book", "table", ["\u67DC\u53F0|1|\u65E7\u7684\uFF0C\u8FD8\u80FD\u7528", "counter|1|old but it works"], "", "\u6DFB\u7F6E\u52A0\u4E00\u884C\uFF1B\u5347\u7EA7\u6216\u574F\u4E86\u6539\u90A3\u4E00\u884C", "a row for each thing bought; change the row when it is improved or breaks"]
    // i18n-ignore: a variable in a card
  ]
};
var VARIABLE_TEMPLATES = Object.keys(TEMPLATES2);

// web/shared/cover.js
var COVER_MARK = "<CoverPage/>";
var COVER_SCRIPT = "cicatavern-cover";
var COVER_HIDE_SCRIPT = "cicatavern-cover-hide";
var MAX_LINES = 4;
var MAX_OPENINGS = 12;
var words = (value, max) => typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
var COVER_LAYOUTS = ["book", "scroll"];
function cleanCover(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const lines = (Array.isArray(raw.lines) ? raw.lines : []).map((line2) => words(line2, 80)).filter(Boolean).slice(0, MAX_LINES);
  const openings = (Array.isArray(raw.openings) ? raw.openings : []).slice(0, MAX_OPENINGS).map((item) => ({ title: words(item?.title, 24), brief: words(item?.brief, 60) }));
  const effect = cleanEffect(raw.effect);
  return { tagline: words(raw.tagline, 60), lines, ...openings.some((item) => item.title || item.brief) ? { openings } : {}, ...effect ? { effect } : {}, ...raw.figure === false ? { figure: false } : {}, ...COVER_LAYOUTS.includes(raw.layout) ? { layout: raw.layout } : {}, ...raw.st === false ? { st: false } : {} };
}

// web/shared/plot.js
var MAX_PLOTS = 12;
var MAX_SCENES = 120;
var MAX_EXITS = 4;
var MAX_POINTS = 5;
var MAX_SIDES = 3;
var TIGHTNESS = Object.freeze(["loose", "steady", "tight"]);
var PACES = Object.freeze({
  "-3": { times: 3, rule: "\u63A8\u8FDB\u6781\u6162\uFF1A\u8FD9\u4E00\u8F6E\u53EA\u5199\u773C\u524D\u8FD9\u4E00\u4F1A\u513F\u7684\u4E8B\uFF0C\u4E0D\u4E3B\u52A8\u5F15\u51FA\u8981\u70B9\uFF0C\u73A9\u5BB6\u81EA\u5DF1\u78B0\u5230\u4E86\u624D\u5199\uFF0C\u665A\u4E9B\u51FA\u73B0\u6CA1\u5173\u7CFB\uFF1B\u6162\u6162\u94FA\u9648\u4EBA\u3001\u5BF9\u8BDD\u548C\u7EC6\u8282\u3002", points: "\u8981\u70B9\uFF08\u4E0D\u6025\uFF0C\u73A9\u5BB6\u78B0\u5230\u4E86\u518D\u5199\uFF09\uFF1A" },
  // i18n-ignore: the model reads it in Chinese
  "-2": { times: 2, rule: "\u63A8\u8FDB\u5F88\u6162\uFF1A\u8981\u70B9\u51E0\u8F6E\u6F14\u5230\u4E00\u6761\u5C31\u591F\u4E86\uFF0C\u591A\u5199\u773C\u524D\u7684\u4EBA\u3001\u5BF9\u8BDD\u548C\u7EC6\u8282\uFF0C\u7ED9\u73A9\u5BB6\u6765\u56DE\u7684\u4F59\u5730\uFF0C\u4E0D\u8981\u50AC\u7740\u5F80\u4E0B\u8D70\u3002", points: "\u8981\u70B9\uFF08\u4E00\u8F6E\u6700\u591A\u6F14\u5230\u4E00\u6761\uFF0C\u4E0D\u5FC5\u6BCF\u8F6E\u90FD\u6F14\uFF09\uFF1A" },
  // i18n-ignore: the model reads it in Chinese
  "-1": { times: 1.5, rule: "\u63A8\u8FDB\u7A0D\u6162\uFF1A\u4E00\u8F6E\u6700\u591A\u6F14\u5230\u4E00\u6761\u8981\u70B9\uFF0C\u6F14\u5230\u4E4B\u540E\u591A\u7559\u4E9B\u6765\u56DE\uFF0C\u4E0D\u8981\u50AC\u7740\u5F80\u4E0B\u8D70\u3002", points: "\u8981\u70B9\uFF08\u4E00\u8F6E\u6700\u591A\u6F14\u5230\u4E00\u6761\uFF09\uFF1A" },
  // i18n-ignore: the model reads it in Chinese
  1: { times: 0.75, rule: "\u63A8\u8FDB\u7A0D\u5FEB\uFF1A\u6BCF\u4E00\u8F6E\u90FD\u8981\u6709\u5B9E\u9645\u8FDB\u5C55\uFF0C\u80FD\u6F14\u5230\u4E00\u6761\u8981\u70B9\u5C31\u6F14\u5230\u3002" },
  // i18n-ignore: the model reads it in Chinese
  2: { times: 0.5, rule: "\u63A8\u8FDB\u8981\u5FEB\uFF1A\u6BCF\u4E00\u8F6E\u81F3\u5C11\u6F14\u5230\u4E00\u6761\u8981\u70B9\uFF0C\u53EF\u4EE5\u6F14\u5230\u51E0\u6761\uFF1B\u8BE5\u53D1\u751F\u7684\u53D1\u751F\u4E86\u5C31\u81EA\u7136\u6536\u5C3E\uFF0C\u4E0D\u62D6\u3002", points: "\u8981\u70B9\uFF08\u4E00\u8F6E\u53EF\u4EE5\u6F14\u5230\u51E0\u6761\uFF09\uFF1A" },
  // i18n-ignore: the model reads it in Chinese
  3: { times: 1 / 3, rule: "\u63A8\u8FDB\u6781\u5FEB\uFF1A\u8FC7\u6E21\u548C\u679D\u8282\u7565\u5199\uFF0C\u53EF\u4EE5\u8DF3\u8FC7\u4E0D\u8981\u7D27\u7684\u65F6\u95F4\uFF1B\u4E00\u4E24\u8F6E\u91CC\u628A\u5269\u4E0B\u7684\u8981\u70B9\u6F14\u5B8C\uFF0C\u8FD9\u4E00\u5E55\u9A6C\u4E0A\u6536\u5C3E\u3002", points: "\u8981\u70B9\uFF08\u4E00\u8F6E\u53EF\u4EE5\u5168\u90E8\u6F14\u5B8C\uFF09\uFF1A" }
  // i18n-ignore: the model reads it in Chinese
});
var STEADY = Object.freeze({ rule: "\u63A8\u8FDB\u9002\u4E2D\uFF1A\u4E00\u8F6E\u6700\u591A\u6F14\u5230\u4E24\u6761\u8981\u70B9\uFF0C\u4E0D\u8981\u4E00\u8F6E\u628A\u8FD9\u4E00\u5E55\u6F14\u5B8C\uFF1B\u6F14\u5230\u4E4B\u540E\u7ED9\u73A9\u5BB6\u7559\u4E9B\u6765\u56DE\u3002", points: "\u8981\u70B9\uFF08\u4E00\u8F6E\u6700\u591A\u6F14\u5230\u4E24\u6761\uFF0C\u4E0D\u5FC5\u4E00\u8F6E\u5199\u5B8C\uFF09\uFF1A" });
var ENDINGS = Object.freeze(["good", "normal", "sad", "hidden"]);
var SPOILERS = Object.freeze(["blind", "outline", "all"]);
var OPS = Object.freeze([">=", ">", "<=", "<", "=", "!="]);
var MAX_VARS = 2;
var LIMITS = { sideName: 20, name: 40, intro: 200, summary: 300, title: 40, chapter: 30, what: 400, point: 80, done: 120, style: 200, when: 120, hint: 40, ending: 200 };
var ID = /^[\w-]{1,40}$/;
var str3 = (value, max) => {
  const text3 = typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim() : "";
  return text3.length > max ? text3.slice(0, max) : text3;
};
var int = (value, min, max, fallback) => {
  const n = Math.round(Number(value));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};
function newPlotId(prefix = "s", taken = /* @__PURE__ */ new Set()) {
  for (; ; ) {
    const id = `${prefix}${Math.random().toString(36).slice(2, 8)}`;
    if (!taken.has(id)) return id;
  }
}
function cleanScene(raw, index, taken) {
  let id = typeof raw?.id === "string" && ID.test(raw.id) && !taken.has(raw.id) ? raw.id : newPlotId("s", taken);
  taken.add(id);
  const points = [];
  const pointIds = /* @__PURE__ */ new Set();
  for (const point of Array.isArray(raw?.points) ? raw.points : []) {
    const text3 = str3(typeof point === "string" ? point : point?.text, LIMITS.point);
    if (!text3 || points.length >= MAX_POINTS) continue;
    const pid = typeof point?.id === "string" && ID.test(point.id) && !pointIds.has(point.id) ? point.id : newPlotId("p", pointIds);
    pointIds.add(pid);
    points.push({ id: pid, text: text3 });
  }
  const ending = raw?.ending && typeof raw.ending === "object" ? { kind: ENDINGS.includes(raw.ending.kind) ? raw.ending.kind : "normal", text: str3(raw.ending.text, LIMITS.ending) } : null;
  const minTurns = int(raw?.minTurns, 0, 50, 3);
  const maxTurns = raw?.maxTurns == null || raw.maxTurns === "" ? null : int(raw.maxTurns, Math.max(1, minTurns), 99, null);
  return {
    id,
    title: str3(raw?.title, LIMITS.title) || `\u7B2C ${index + 1} \u5E55`,
    // i18n-ignore: the model reads it in Chinese
    chapter: str3(raw?.chapter, LIMITS.chapter),
    what: str3(raw?.what, LIMITS.what),
    points,
    done: str3(raw?.done, LIMITS.done),
    style: str3(raw?.style, LIMITS.style),
    minTurns,
    maxTurns,
    // Exits are cleaned once every scene has its id (cleanPlot).
    exits: ending ? [] : Array.isArray(raw?.exits) ? raw.exits : [],
    ending,
    // 支线: the side line it is on (cleanPlot keeps it only for one there is); the main line has none.
    ...typeof raw?.side === "string" && ID.test(raw.side) ? { side: raw.side } : {}
  };
}
function cleanExit(raw, ids) {
  const to = typeof raw?.to === "string" ? raw.to : "";
  if (!ids.has(to)) return null;
  const needs = {};
  if (typeof raw?.needs?.seen === "string" && ids.has(raw.needs.seen)) needs.seen = raw.needs.seen;
  if (typeof raw?.needs?.unseen === "string" && ids.has(raw.needs.unseen)) needs.unseen = raw.needs.unseen;
  const vars = (Array.isArray(raw?.needs?.vars) ? raw.needs.vars : []).map(cleanVar).filter(Boolean).slice(0, MAX_VARS);
  if (vars.length) needs.vars = vars;
  if (raw?.needs?.check === "pass" || raw?.needs?.check === "fail") needs.check = raw.needs.check;
  if (raw?.needs?.battle === "won" || raw?.needs?.battle === "lost") needs.battle = raw.needs.battle;
  const auto = raw?.auto === true && Boolean(needs.vars || needs.check || needs.battle);
  return { to, when: str3(raw?.when, LIMITS.when), hint: str3(raw?.hint, LIMITS.hint), ...Object.keys(needs).length ? { needs } : {}, ...auto ? { auto } : {} };
}
function cleanVar(raw) {
  const path4 = str3(raw?.path, 80).replace(/^\$\{?|\}$/g, "");
  if (!path4 || !OPS.includes(raw?.op)) return null;
  const number = typeof raw.value === "number" ? raw.value : typeof raw.value === "string" && raw.value.trim() !== "" && Number.isFinite(Number(raw.value)) ? Number(raw.value) : null;
  const value = number ?? str3(raw?.value, 40);
  return { path: path4, op: raw.op, value };
}
function cleanPlot(raw) {
  if (!raw || typeof raw !== "object") return null;
  const taken = /* @__PURE__ */ new Set();
  const scenes = (Array.isArray(raw.scenes) ? raw.scenes : []).slice(0, MAX_SCENES).map((scene, index) => cleanScene(scene, index, taken));
  if (!scenes.length) return null;
  const ids = new Set(scenes.map((scene) => scene.id));
  const sides = [];
  for (const rawSide of Array.isArray(raw.sides) ? raw.sides : []) {
    const id = typeof rawSide?.id === "string" && ID.test(rawSide.id) ? rawSide.id : "";
    const own = scenes.filter((scene) => scene.side === id);
    if (!id || !own.length || sides.length >= MAX_SIDES || sides.some((side) => side.id === id)) continue;
    sides.push({ id, name: str3(rawSide.name, LIMITS.sideName) || `\u652F\u7EBF${sides.length + 1}`, start: own.some((scene) => scene.id === rawSide.start) ? rawSide.start : own[0].id, opens: typeof rawSide.opens === "string" ? rawSide.opens : "" });
  }
  for (const scene of scenes) if (scene.side && !sides.some((side) => side.id === scene.side)) delete scene.side;
  if (!scenes.some((scene) => !scene.side)) {
    for (const scene of scenes) delete scene.side;
    sides.length = 0;
  }
  const lineOf = (id) => sceneOf({ scenes }, id)?.side ?? "";
  for (const side of sides) if (!ids.has(side.opens) || lineOf(side.opens)) side.opens = "";
  for (const scene of scenes) scene.exits = scene.exits.map((exit) => cleanExit(exit, ids)).filter((exit) => exit && lineOf(exit.to) === (scene.side ?? "")).slice(0, MAX_EXITS);
  return {
    id: typeof raw.id === "string" && ID.test(raw.id) ? raw.id : newPlotId("plot"),
    name: str3(raw.name, LIMITS.name) || "\u672A\u547D\u540D\u5267\u672C",
    // i18n-ignore: the model reads it in Chinese
    intro: str3(raw.intro, LIMITS.intro),
    summary: str3(raw.summary, LIMITS.summary),
    tightness: TIGHTNESS.includes(raw.tightness) ? raw.tightness : "steady",
    greeting: Number.isInteger(raw.greeting) && raw.greeting >= 0 ? raw.greeting : null,
    start: ids.has(raw.start) && !lineOf(raw.start) ? raw.start : scenes.find((scene) => !scene.side).id,
    // Who wrote it: 'imported' (came with a card from elsewhere: played blind by default), 'own'.
    source: raw.source === "imported" ? "imported" : "own",
    scenes,
    ...sides.length ? { sides } : {},
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : ""
  };
}
function cleanPlots(list2) {
  const out = [];
  const ids = /* @__PURE__ */ new Set();
  for (const raw of Array.isArray(list2) ? list2 : []) {
    const plot = cleanPlot(raw);
    if (!plot || out.length >= MAX_PLOTS) continue;
    if (ids.has(plot.id)) plot.id = newPlotId("plot", ids);
    ids.add(plot.id);
    out.push(plot);
  }
  return out;
}
var sceneOf = (plot, id) => plot?.scenes.find((scene) => scene.id === id) ?? null;

// server/mvu.mjs
var MVU = /_\.set\s*\(|UpdateVariable|JSONPatch/;
function usesMvu(card, books = [], preset = null) {
  const texts = [
    card?.systemPrompt,
    card?.postHistoryInstructions,
    ...books.flatMap((book) => (book?.entries ?? []).filter((e) => e.enabled !== false).map((e) => e.content)),
    ...(preset?.prompts ?? []).filter((p) => p?.enabled !== false).map((p) => p.content)
  ];
  return texts.some((text3) => MVU.test(String(text3 ?? "")));
}

// web/shared/th-api.js
var KEYS = "APP_READY EXTRAS_CONNECTED MESSAGE_SWIPED MESSAGE_SENT MESSAGE_RECEIVED MESSAGE_EDITED MESSAGE_DELETED MESSAGE_UPDATED MESSAGE_FILE_EMBEDDED MESSAGE_REASONING_EDITED MESSAGE_REASONING_DELETED MESSAGE_SWIPE_DELETED MORE_MESSAGES_LOADED IMPERSONATE_READY GENERATION_STARTED GENERATION_STOPPED GENERATION_ENDED SD_PROMPT_PROCESSING EXTENSIONS_FIRST_LOAD EXTENSION_SETTINGS_LOADED SETTINGS_LOADED SETTINGS_UPDATED MOVABLE_PANELS_RESET SETTINGS_LOADED_BEFORE SETTINGS_LOADED_AFTER CHATCOMPLETION_SOURCE_CHANGED CHATCOMPLETION_MODEL_CHANGED OAI_PRESET_CHANGED_BEFORE OAI_PRESET_CHANGED_AFTER OAI_PRESET_EXPORT_READY OAI_PRESET_IMPORT_READY WORLDINFO_SETTINGS_UPDATED WORLDINFO_UPDATED CHARACTER_EDITOR_OPENED CHARACTER_EDITED CHARACTER_PAGE_LOADED USER_MESSAGE_RENDERED CHARACTER_MESSAGE_RENDERED FORCE_SET_BACKGROUND CHAT_DELETED CHAT_CREATED GENERATE_BEFORE_COMBINE_PROMPTS GENERATE_AFTER_COMBINE_PROMPTS GENERATE_AFTER_DATA WORLD_INFO_ACTIVATED TEXT_COMPLETION_SETTINGS_READY CHAT_COMPLETION_SETTINGS_READY CHAT_COMPLETION_PROMPT_READY CHARACTER_FIRST_MESSAGE_SELECTED CHARACTER_DUPLICATED CHARACTER_RENAMED CHARACTER_RENAMED_IN_PAST_CHAT STREAM_REASONING_DONE FILE_ATTACHMENT_DELETED WORLDINFO_FORCE_ACTIVATE OPEN_CHARACTER_LIBRARY ONLINE_STATUS_CHANGED IMAGE_SWIPED CONNECTION_PROFILE_LOADED CONNECTION_PROFILE_CREATED CONNECTION_PROFILE_DELETED CONNECTION_PROFILE_UPDATED TOOL_CALLS_PERFORMED TOOL_CALLS_RENDERED SECRET_WRITTEN SECRET_DELETED SECRET_ROTATED SECRET_EDITED PRESET_CHANGED PRESET_DELETED PRESET_RENAMED PRESET_RENAMED_BEFORE MAIN_API_CHANGED WORLDINFO_ENTRIES_LOADED WORLDINFO_SCAN_DONE MEDIA_ATTACHMENT_DELETED".split(" ");
var TAVERN_EVENTS = Object.freeze(Object.assign(
  Object.fromEntries(KEYS.map((key) => [key, key.toLowerCase()])),
  {
    CHAT_CHANGED: "chat_id_changed",
    STREAM_TOKEN_RECEIVED: "stream_token_received",
    SMOOTH_STREAM_TOKEN_RECEIVED: "stream_token_received",
    // Kept in capitals by SillyTavern itself.
    GENERATION_AFTER_COMMANDS: "GENERATION_AFTER_COMMANDS"
  }
));
var IFRAME_EVENTS = Object.freeze({
  MESSAGE_IFRAME_RENDER_STARTED: "message_iframe_render_started",
  MESSAGE_IFRAME_RENDER_ENDED: "message_iframe_render_ended",
  GENERATION_REQUESTED: "js_generation_requested",
  GENERATION_STARTED: "js_generation_started",
  STREAM_TOKEN_RECEIVED_FULLY: "js_stream_token_received_fully",
  STREAM_TOKEN_RECEIVED_INCREMENTALLY: "js_stream_token_received_incrementally",
  REASONING_TOKEN_RECEIVED_FULLY: "js_reasoning_token_received_fully",
  REASONING_TOKEN_RECEIVED_INCREMENTALLY: "js_reasoning_token_received_incrementally",
  GENERATION_ENDED: "js_generation_ended"
});
var MVU_EVENTS = Object.freeze({
  VARIABLE_INITIALIZED: "mag_variable_initiailized",
  VARIABLE_UPDATE_STARTED: "mag_variable_update_started",
  COMMAND_PARSED: "mag_command_parsed",
  VARIABLE_UPDATE_ENDED: "mag_variable_update_ended",
  BEFORE_MESSAGE_UPDATE: "mag_before_message_update"
});
var HOST_EVENTS = /* @__PURE__ */ new Set([...Object.values(TAVERN_EVENTS), ...Object.values(IFRAME_EVENTS), ...Object.values(MVU_EVENTS)]);
var TH_FUNCTIONS = Object.freeze({
  audio: ["playAudio", "pauseAudio", "getAudioList", "replaceAudioList", "appendAudioList", "getAudioSettings", "setAudioSettings", "getCurrentAudio"],
  character: ["getCharData", "getCharAvatarPath", "getChatHistoryBrief", "getChatHistoryDetail", "getCharacter", "getCharacterNames", "getCurrentCharacterName", "createCharacter", "createOrReplaceCharacter", "replaceCharacter", "updateCharacterWith", "deleteCharacter"],
  chat_message: ["getChatMessages", "setChatMessages", "setChatMessage", "createChatMessages", "deleteChatMessages", "rotateChatMessages"],
  displayed_message: ["formatAsDisplayedMessage", "retrieveDisplayedMessage", "refreshOneMessage"],
  event: ["eventOn", "eventOnce", "eventMakeFirst", "eventMakeLast", "eventOnButton", "eventEmit", "eventEmitAndWait", "eventRemoveListener", "eventClearEvent", "eventClearListener", "eventClearAll"],
  extension: ["isAdmin", "getExtensionType", "getExtensionInstallationInfo", "installExtension", "uninstallExtension", "reinstallExtension", "updateExtension"],
  generate: ["generate", "generateRaw", "stopGenerationById", "stopAllGeneration"],
  global: ["initializeGlobal", "waitGlobalInitialized"],
  import_raw: ["importRawCharacter", "importRawChat", "importRawPreset", "importRawWorldbook", "importRawTavernRegex"],
  inject: ["injectPrompts", "uninjectPrompts"],
  lorebook: ["getLorebookSettings", "setLorebookSettings", "getCharLorebooks", "setCurrentCharLorebooks", "getLorebooks", "createLorebook", "deleteLorebook", "getChatLorebook", "setChatLorebook", "getOrCreateChatLorebook"],
  lorebook_entry: ["getLorebookEntries", "setLorebookEntries", "replaceLorebookEntries", "updateLorebookEntriesWith", "createLorebookEntries", "createLorebookEntry", "deleteLorebookEntries", "deleteLorebookEntry"],
  macro_like: ["registerMacroLike", "unregisterMacroLike"],
  persona: ["getPersona", "getPersonaNames", "getPersonaIds", "getCurrentPersonaName", "getCurrentPersonaId", "getPersonaAvatarPath", "createPersona", "createOrReplacePersona", "replacePersona", "updatePersonaWith", "deletePersona"],
  preset: ["getPresetNames", "getLoadedPresetName", "loadPreset", "getPreset", "createPreset", "createOrReplacePreset", "replacePreset", "updatePresetWith", "setPreset", "deletePreset", "renamePreset"],
  script: ["getScriptId", "getScriptName", "getScriptInfo", "replaceScriptInfo", "getScriptButtons", "replaceScriptButtons", "appendInexistentScriptButtons", "updateScriptButtonsWith", "getButtonEvent", "getAllEnabledScriptButtons", "getScriptTrees"],
  slash: ["triggerSlash", "triggerSlashWithResult"],
  tavern_regex: ["formatAsTavernRegexedString", "isCharacterTavernRegexesEnabled", "getTavernRegexes", "replaceTavernRegexes", "updateTavernRegexesWith"],
  util: ["substitudeMacros", "getLastMessageId", "getCurrentMessageId", "getMessageId", "getIframeName", "errorCatched", "reloadIframe"],
  variables: ["getVariables", "replaceVariables", "updateVariablesWith", "insertOrAssignVariables", "insertVariables", "deleteVariable", "getAllVariables", "registerVariableSchema"],
  version: ["getTavernHelperVersion", "getFrontendVersion", "getTavernVersion", "updateTavernHelper", "updateFrontendVersion"],
  worldbook: ["getWorldbookNames", "getGlobalWorldbookNames", "rebindGlobalWorldbooks", "getCharWorldbookNames", "rebindCharWorldbooks", "getChatWorldbookName", "rebindChatWorldbook", "getOrCreateChatWorldbook", "createWorldbook", "createOrReplaceWorldbook", "deleteWorldbook", "getWorldbook", "replaceWorldbook", "updateWorldbookWith", "createWorldbookEntries", "deleteWorldbookEntries"]
});
var MODULE_OF = new Map(Object.entries(TH_FUNCTIONS).flatMap(([module, names]) => names.map((name2) => [name2, module])));
var CALLED = new RegExp(`\\b(${[...MODULE_OF.keys()].join("|")})\\s*\\(`, "g");
function calledFunctions(code) {
  return [...new Set([...String(code ?? "").matchAll(CALLED)].map((match) => match[1]))];
}
var words2 = (text3) => Object.freeze(text3.trim().split(/\s+/));
var MISSING = Object.freeze({
  page: words2(`
    getChatHistoryBrief getChatHistoryDetail createCharacter createOrReplaceCharacter replaceCharacter updateCharacterWith deleteCharacter
    rotateChatMessages formatAsDisplayedMessage retrieveDisplayedMessage refreshOneMessage
    isAdmin getExtensionType getExtensionInstallationInfo installExtension uninstallExtension reinstallExtension updateExtension
    importRawCharacter importRawChat importRawPreset importRawWorldbook importRawTavernRegex
    getLorebookSettings setLorebookSettings setCurrentCharLorebooks deleteLorebook setChatLorebook getOrCreateChatLorebook
    createPersona createOrReplacePersona replacePersona updatePersonaWith deletePersona
    loadPreset createPreset createOrReplacePreset deletePreset renamePreset
    getTavernHelperVersion getFrontendVersion getTavernVersion updateTavernHelper updateFrontendVersion
    rebindGlobalWorldbooks rebindCharWorldbooks getOrCreateChatWorldbook deleteWorldbook`),
  server: words2(`
    getChatHistoryBrief getChatHistoryDetail createCharacter createOrReplaceCharacter replaceCharacter updateCharacterWith deleteCharacter retrieveDisplayedMessage
    isAdmin getExtensionType getExtensionInstallationInfo installExtension uninstallExtension reinstallExtension updateExtension
    importRawCharacter importRawChat importRawPreset importRawWorldbook importRawTavernRegex
    getLorebookSettings setLorebookSettings setCurrentCharLorebooks deleteLorebook setChatLorebook getOrCreateChatLorebook
    createPersona createOrReplacePersona replacePersona updatePersonaWith deletePersona
    getPresetNames getLoadedPresetName loadPreset getPreset createPreset createOrReplacePreset replacePreset updatePresetWith setPreset deletePreset renamePreset
    getAllEnabledScriptButtons getScriptTrees getFrontendVersion getTavernVersion updateTavernHelper updateFrontendVersion
    rebindGlobalWorldbooks rebindCharWorldbooks rebindChatWorldbook getOrCreateChatWorldbook deleteWorldbook`)
});
function missingCalls(code, where) {
  const missing = MISSING[where] ?? [];
  return calledFunctions(code).filter((name2) => missing.includes(name2));
}
var runsOnPage = (item) => item?.kind === "custom" || item?.kind === "schema" && !item.remote && Boolean(item.uses?.includes("page") && item.uses.includes("events"));
var FRAME_OP_NEEDS = Object.freeze({
  state: "vars",
  chatVars: "vars",
  editMessage: "messages",
  createMessages: "messages",
  deleteMessages: "messages",
  opening: "messages",
  worldbook: "book",
  regex: "book",
  inject: "inject",
  audio: "audio",
  generate: "model",
  fetch: "net",
  fetchAllow: "net",
  send: "send",
  pluginPanel: "panel",
  pluginSettings: "settings",
  preset: "card",
  openSlab: "card",
  spar: "card",
  switchHero: "card"
});
var SLASH_NEEDS = Object.freeze({ sendas: "messages", cut: "messages", del: "messages", hide: "messages", unhide: "messages", hideold: "messages", gen: "model", genraw: "model", setentryfield: "book", getentryfield: "book", findentry: "book" });
var SLASH_SENDS = Object.freeze(["trigger", "regenerate", "continue"]);
var SLASH_INPUT = Object.freeze(["send", "sys", "narrator", "setinput"]);
var SANDBOX_NEEDS = Object.freeze({ "regex.replace": "book", "book.replace": "book", inject: "inject", uninject: "inject", generate: "model" });
var BUTTON_CHARS = 40;
function buttonName(name2) {
  const text3 = typeof name2 === "string" ? name2 : name2 === null || name2 === void 0 ? "" : String(name2);
  return text3.trim() ? Array.from(text3).slice(0, BUTTON_CHARS).join("") : "";
}

// server/helper-scripts.mjs
var MAX_LIST = 40;
var NAME_CHARS = 60;
var ABOUT_CHARS = 160;
var SHOWN_BUTTONS = 6;
var SHOWN_MISSING = 12;
var LOADER_CHARS = 1500;
var clip = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
var KINDS2 = /* @__PURE__ */ new Set(["mvu", "schema", "schema-remote", "upkeep", "updater", "hooks", "custom"]);
var HOOKS = /\bMvu\.events\b|\bmag_(?:variable_|command_parsed|before_message_update)/;
var HOST_PAGE = /\b(?:parent|top)\.document\b|\bwindow\.(?:parent|top)\b(?!\s*\.\s*(?:SillyTavern|TavernHelper|Mvu)\b)|\bdocument\s*\.\s*(?:querySelector|getElementBy|getElementsBy|createElement|body|head|documentElement|addEventListener)|\.showModal\s*\(|\$\(\s*['"`]|\bjQuery\s*\(\s*['"`]/;
function runsOnServer(code) {
  const text3 = String(code ?? "");
  return HOOKS.test(text3) && !HOST_PAGE.test(text3);
}
var ST_PAGE = /['"`](?:#chat\b|\.mes(?:_text|_block)?\b|#sheld\b|#form_sheld|#send_form|#leftSendForm|#rightSendForm|#extensionsMenu|#extensions_settings2?\b|#top-settings-holder|#top-bar|#movingDivs|#options\b|#character_popup|#WorldInfo|#rm_[a-z_]+|#left-nav-panel|#right-nav-panel)/;
var ST_REQUEST = /\bchatCompletionSettings\b|\bregisterFunctionTool\b|\bToolManager\b|\bCHAT_COMPLETION_(?:SETTINGS|PROMPT)_READY\b|\bchat_completion_(?:settings|prompt)_ready\b|\bGENERATE_(?:AFTER|BEFORE)_(?:DATA|COMBINE_PROMPTS)\b|\bgenerate_(?:after|before)_(?:data|combine_prompts)\b|\/api\/backends\/chat-completions/;
var USES = [
  ["buttons", /replaceScriptButtons|appendInexistentScriptButtons|getButtonEvent/],
  ["events", /\beventOn\b|\btavern_events\b/],
  ["book", /getWorldbook|replaceWorldbook|updateWorldbookWith|createWorldbook/],
  ["model", /\bgenerate(?:Raw)?\(/],
  ["vars", /insertOrAssignVariables|updateVariablesWith|replaceVariables/],
  ["messages", /setChatMessages?\b|createChatMessages|deleteChatMessages/],
  ["page", /\$\(\s*['"`]|\bcreateApp\b|\bdocument\.|\bparent\.document\b/]
];
function addresses(code) {
  return [...code.matchAll(/https?:\/\/[^\s'"`)\\]+/g)].map((match) => {
    try {
      return decodeURI(match[0]);
    } catch {
      return match[0];
    }
  });
}
var hostOf = (url) => /^https?:\/\/([^/?#]+)/.exec(url)?.[1] ?? "";
function kindOf(name2, code, urls, remote, buttons) {
  if (urls.some((url) => /MagVarUpdate/i.test(url)) || remote && buttons.includes("\u91CD\u65B0\u5904\u7406\u53D8\u91CF")) return "mvu";
  if (code.includes("registerMvuSchema")) return "schema";
  if (remote && [name2, ...urls].some((text3) => /zod|schema|变量结构/i.test(text3))) return "schema-remote";
  if (remote && urls.some((url) => /自动更新(?:角色卡|世界书)/.test(url))) return "updater";
  if (remote && urls.some((url) => /世界书强制|自动开启角色卡局部正则|删除角色卡时删除绑定/.test(url))) return "upkeep";
  if (!remote && runsOnServer(code)) return "hooks";
  return "custom";
}
function buttonsOf(script) {
  const list2 = Array.isArray(script.button?.buttons) ? script.button.buttons : Array.isArray(script.buttons) ? script.buttons : [];
  const set = list2.filter((button) => button?.visible !== false).map((button) => buttonName(button?.name)).filter(Boolean);
  return [.../* @__PURE__ */ new Set([...set, ...codeButtons(script.content).map((name2) => buttonName(name2)).filter(Boolean)])].slice(0, SHOWN_BUTTONS);
}
var BUTTON_CALL = /(?:replaceScriptButtons|appendInexistentScriptButtons)\s*\(/y;
var OPEN2 = { "(": ")", "[": "]", "{": "}" };
var MAX_SCAN = 4e5;
var MAX_CALLS = 50;
function quotedEnd(text3, i) {
  const c = text3[i];
  if (c === '"' || c === "'" || c === "`") {
    for (i++; i < text3.length && text3[i] !== c; i++) if (text3[i] === "\\") i++;
    return i < text3.length ? i : -1;
  }
  if (c === "/" && text3[i + 1] === "/") {
    const end = text3.indexOf("\n", i);
    return end < 0 ? text3.length - 1 : end - 1;
  }
  if (c === "/" && text3[i + 1] === "*") {
    const end = text3.indexOf("*/", i + 2);
    return end < 0 ? -1 : end + 1;
  }
  return null;
}
function level(text3, open3) {
  const found = [];
  const flat = [];
  const stack = [];
  let start = -1;
  for (let i = 0; i < text3.length; i++) {
    const end = quotedEnd(text3, i);
    if (end === -1) return null;
    if (end !== null) {
      if (!stack.length) flat.push(text3[i] === "/" ? " ".repeat(end - i + 1) : text3.slice(i, end + 1));
      i = end;
      continue;
    }
    const c = text3[i];
    if (OPEN2[c]) {
      if (!stack.length) start = i;
      stack.push(OPEN2[c]);
    } else if (c === ")" || c === "]" || c === "}") {
      if (stack.pop() !== c) return null;
      if (!stack.length) {
        if (text3[start] === open3) found.push({ at: start, close: i });
        flat.push(text3[start] + " ".repeat(i - start - 1) + c);
      }
    } else if (!stack.length) flat.push(c);
  }
  return stack.length ? null : { found, flat: flat.join("") };
}
function closeOf(text3, from) {
  const stack = [];
  for (let i = from; i < text3.length; i++) {
    const end = quotedEnd(text3, i);
    if (end === -1) return -1;
    if (end !== null) {
      i = end;
      continue;
    }
    const c = text3[i];
    if (OPEN2[c]) stack.push(OPEN2[c]);
    else if (c === ")" || c === "]" || c === "}") {
      if (stack.pop() !== c) return -1;
      if (!stack.length) return i;
    }
  }
  return -1;
}
var NAME_PROP = /(?:^|[\s,])['"]?name['"]?\s*:\s*(?:'((?:\\.|[^'\\\n])*)'|"((?:\\.|[^"\\\n])*)"|`((?:\\.|[^`\\$])*)`)\s*(?:,|$)/;
var HIDDEN_PROP = /(?:^|[\s,])['"]?visible['"]?\s*:\s*false\b/;
function codeButtons(code) {
  const text3 = String(code ?? "").slice(0, MAX_SCAN);
  if (!text3.includes("ScriptButtons")) return [];
  const names = [];
  let calls = 0;
  for (let i = 0; i < text3.length && calls < MAX_CALLS; i++) {
    const end = quotedEnd(text3, i);
    if (end === -1) break;
    if (end !== null) {
      i = end;
      continue;
    }
    if (text3[i] !== "r" && text3[i] !== "a") continue;
    BUTTON_CALL.lastIndex = i;
    const call = BUTTON_CALL.exec(text3);
    if (!call || /[\w$]/.test(text3[i - 1] ?? "")) continue;
    calls++;
    const open3 = i + call[0].length - 1;
    const close2 = closeOf(text3, open3);
    if (close2 < 0) break;
    const args = text3.slice(open3 + 1, close2);
    for (const list2 of level(args, "[")?.found ?? []) {
      const items = args.slice(list2.at + 1, list2.close);
      for (const item of level(items, "{")?.found ?? []) {
        const own = level(items.slice(item.at + 1, item.close), null);
        if (!own || HIDDEN_PROP.test(own.flat)) continue;
        const named2 = NAME_PROP.exec(own.flat);
        const name2 = named2 ? (named2[1] ?? named2[2] ?? named2[3]).replace(/\\(.)/g, "$1").trim() : "";
        if (name2) names.push(name2);
      }
    }
    i = close2;
  }
  return [...new Set(names)];
}
function describe(script) {
  const name2 = clip(script.name, NAME_CHARS);
  const code = String(script.content ?? "");
  const urls = addresses(code);
  const remote = code.length <= LOADER_CHARS && urls.some((url) => /\.m?js(?:$|[?#])/.test(url));
  const buttons = buttonsOf(script);
  const kind = kindOf(name2, code, urls, remote, buttons);
  const on = script.enabled !== false;
  const uses = remote ? [] : USES.filter(([, pattern]) => pattern.test(code)).map(([use]) => use);
  const page = !remote && runsOnPage({ kind, remote, uses });
  const runs = kind === "hooks" || page;
  const missing = runs ? missingCalls(code, kind === "hooks" ? "server" : "page").slice(0, SHOWN_MISSING) : [];
  const stPage = page && ST_PAGE.test(code);
  const stRequest = runs && ST_REQUEST.test(code);
  const effect = !on || ["mvu", "upkeep"].includes(kind) || kind === "schema" && !page ? "none" : runs ? missing.length || stPage || stRequest ? "some" : "none" : "some";
  return {
    name: name2,
    on,
    kind,
    remote,
    hosts: [...new Set(urls.map(hostOf).filter(Boolean))].slice(0, 3),
    buttons: runs || kind === "custom" ? buttons : [],
    uses,
    missing,
    stPage,
    stRequest,
    // The tools everyone knows come with a whole readme: what they are is said here already.
    about: runs || kind === "custom" ? clip(String(script.info ?? "").replace(/[#*]/g, " "), ABOUT_CHARS) : "",
    effect
  };
}
var scriptKind = (name2, content) => describe({ name: name2, content }).kind;
function helperSummary(scripts) {
  return (scripts ?? []).slice(0, MAX_LIST).map(describe);
}
function cleanHelperList(list2) {
  if (!Array.isArray(list2)) return null;
  const strings2 = (value, max) => Array.isArray(value) ? value.map((item) => clip(item, max)).filter(Boolean) : [];
  return list2.slice(0, MAX_LIST).filter((item) => item && KINDS2.has(item.kind)).map((item) => ({
    name: clip(item.name, NAME_CHARS),
    on: item.on !== false,
    kind: item.kind,
    remote: item.remote === true,
    hosts: strings2(item.hosts, 80).slice(0, 3),
    buttons: (Array.isArray(item.buttons) ? item.buttons : []).map((name2) => buttonName(name2)).filter(Boolean).slice(0, SHOWN_BUTTONS),
    uses: strings2(item.uses, 20).filter((use) => USES.some(([known]) => known === use)),
    missing: strings2(item.missing, 40).filter((name2) => /^[A-Za-z]+$/.test(name2)).slice(0, SHOWN_MISSING),
    stPage: item.stPage === true,
    stRequest: item.stRequest === true,
    about: clip(item.about, ABOUT_CHARS),
    effect: ["none", "some", "lost"].includes(item.effect) ? item.effect : "lost"
  }));
}

// server/schema.mjs
import * as nodeModule from "node:module";

// server/schema-z.mjs
function createZ() {
  const result = (value, issues = []) => ({ value, issues });
  const bad = (value, message) => result(value, [{ message, path: [] }]);
  const within = (key, issues) => issues.map((item) => ({ ...item, path: [key, ...item.path] }));
  const isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  const made = (value) => typeof value === "function" ? value() : Array.isArray(value) ? [...value] : isObject(value) ? { ...value } : value;
  const withValue = (values, extra) => values ? /* @__PURE__ */ new Set([...values, extra]) : void 0;
  const failure = (issues) => {
    const error = new Error(issues.map((item) => `${item.path.join(".") || "\uFF08\u6839\uFF09"}: ${item.message}`).join("; "));
    error.issues = issues;
    return error;
  };
  const around = (schema, inner) => Object.assign(schema, { inner });
  class Schema {
    constructor(read, { optin, optout, values } = {}) {
      this.read = read;
      this.optin = optin;
      this.optout = optout;
      this.values = values;
      this.checks = [];
    }
    run(value) {
      let out = this.read(value);
      for (const check2 of this.checks) {
        if (out.issues.length) break;
        out = check2(out);
      }
      return out;
    }
    safeParse(value) {
      const out = this.run(value);
      return out.issues.length ? { success: false, error: failure(out.issues) } : { success: true, data: out.value };
    }
    parse(value) {
      const out = this.safeParse(value);
      if (!out.success) throw out.error;
      return out.data;
    }
    with(check2) {
      const copy = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
      copy.checks = [...this.checks, check2];
      return copy;
    }
    test(passes, message) {
      return this.with((out) => passes(out.value) ? out : bad(out.value, message));
    }
    rewrite(change) {
      return this.with((out) => result(change(out.value)));
    }
    // Numbers by size, strings and lists by length.
    min(n) {
      return this.test((v) => (typeof v === "number" ? v : v.length) >= n, `\u81F3\u5C11 ${n}`);
    }
    max(n) {
      return this.test((v) => (typeof v === "number" ? v : v.length) <= n, `\u81F3\u591A ${n}`);
    }
    gte(n) {
      return this.min(n);
    }
    lte(n) {
      return this.max(n);
    }
    gt(n) {
      return this.test((v) => v > n, `\u5927\u4E8E ${n}`);
    }
    lt(n) {
      return this.test((v) => v < n, `\u5C0F\u4E8E ${n}`);
    }
    positive() {
      return this.gt(0);
    }
    negative() {
      return this.lt(0);
    }
    nonnegative() {
      return this.min(0);
    }
    nonpositive() {
      return this.max(0);
    }
    int() {
      return this.test(Number.isSafeInteger, "\u8981\u662F\u6574\u6570");
    }
    finite() {
      return this;
    }
    length(n) {
      return this.test((v) => v.length === n, `\u957F\u5EA6 ${n}`);
    }
    nonempty() {
      return this.min(1);
    }
    regex(pattern) {
      return this.test((v) => new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, "")).test(v), "\u683C\u5F0F\u4E0D\u5BF9");
    }
    trim() {
      return this.rewrite((v) => v.trim());
    }
    toLowerCase() {
      return this.rewrite((v) => v.toLowerCase());
    }
    toUpperCase() {
      return this.rewrite((v) => v.toUpperCase());
    }
    refine(passes, message) {
      return this.test(passes, typeof message === "string" ? message : message?.message ?? "\u4E0D\u7B26\u5408\u89C4\u5219");
    }
    // Its own checks, each problem said through ctx.addIssue (the value stays as it is).
    superRefine(check2) {
      return this.with((out) => {
        const issues = [];
        check2(out.value, { value: out.value, issues, addIssue: (item) => issues.push({ message: String(typeof item === "string" ? item : item?.message ?? "\u4E0D\u7B26\u5408\u89C4\u5219"), path: Array.isArray(item?.path) ? item.path : [] }) });
        return issues.length ? result(out.value, issues) : out;
      });
    }
    // A label for tools: nothing to do with what a value becomes.
    describe() {
      return this;
    }
    meta() {
      return this;
    }
    readonly() {
      return this;
    }
    brand() {
      return this;
    }
    optional() {
      const optin = this.optin === "defaulted" ? "defaulted" : "optional";
      return around(new Schema((value) => {
        if (value !== void 0) return this.run(value);
        if (this.optin !== "defaulted") return result(void 0);
        const out = this.run(void 0);
        return result(out.issues.length ? void 0 : out.value);
      }, { optin, optout: "optional", values: withValue(this.values, void 0) }), this);
    }
    nullable() {
      return around(new Schema((value) => value === null ? result(null) : this.run(value), { optin: this.optin, optout: this.optout, values: withValue(this.values, null) }), this);
    }
    nullish() {
      return this.nullable().optional();
    }
    default(fallback) {
      return around(new Schema((value) => {
        if (value === void 0) return result(made(fallback));
        const out = this.run(value);
        return out.value === void 0 ? { ...out, value: made(fallback) } : out;
      }, { optin: "defaulted", values: this.values }), this);
    }
    prefault(fallback) {
      return around(new Schema((value) => this.run(value === void 0 ? made(fallback) : value), { optin: "defaulted", values: this.values }), this);
    }
    catch(fallback) {
      const value = (input) => typeof fallback === "function" ? fallback(input) : fallback;
      return around(new Schema((input) => {
        const out = this.run(input);
        return out.issues.length ? result(value({ value: input, input, issues: out.issues, error: { issues: out.issues } })) : out;
      }, { optin: this.optin === "defaulted" ? "defaulted" : "optional", optout: this.optout, values: this.values }), this);
    }
    pipe(next) {
      return around(new Schema((value) => {
        const left = this.run(value);
        return left.issues.length ? left : next.run(left.value);
      }, { optin: this.optin, optout: next.optout, values: this.values }), this);
    }
    transform(change) {
      return this.pipe(transform(change));
    }
    or(other) {
      return union([this, other]);
    }
    array() {
      return array(this);
    }
  }
  function transform(change) {
    return new Schema((value) => {
      const issues = [];
      const out = change(value, { value, issues, addIssue: (item) => issues.push({ message: String(item?.message ?? item), path: item?.path ?? [] }) });
      return result(out, issues);
    }, { optin: "optional" });
  }
  const kind = (type, passes, turn = (value) => value) => new Schema((input) => {
    const value = turn(input);
    return passes(value) ? result(value) : bad(value, `\u8981\u662F ${type}`);
  });
  const string = (turn) => kind("string", (v) => typeof v === "string", turn);
  const number = (turn) => kind("number", (v) => typeof v === "number" && Number.isFinite(v), turn);
  const boolean = (turn) => kind("boolean", (v) => typeof v === "boolean", turn);
  function oneOf(list2, name2) {
    const values = new Set(list2);
    const schema = new Schema((value) => values.has(value) ? result(value) : bad(value, `\u8981\u662F ${name2}`), { values });
    schema.options = [...values];
    return schema;
  }
  function place(out, issues, key, field, input) {
    const present = key in input;
    const optionalOut = field.optout === "optional";
    if (!present && optionalOut && field.optin === "optional") return;
    const got = field.run(input[key]);
    if (got.issues.length) {
      if (field.optin !== void 0 && optionalOut && !present) return;
      issues.push(...within(key, got.issues));
    }
    if (!present && field.optin === void 0) {
      if (!got.issues.length) issues.push({ message: "\u7F3A\u8FD9\u4E2A\u5B57\u6BB5", path: [key] });
      return;
    }
    if (got.value !== void 0) out[key] = got.value;
    else if (present || field.optin === "defaulted" && !optionalOut) out[key] = void 0;
  }
  class ObjectSchema extends Schema {
    constructor(shape, unknown = "strip") {
      super((input) => {
        if (!isObject(input)) return bad(input, "\u8981\u662F\u5BF9\u8C61");
        const out = {};
        const issues = [];
        for (const key of Object.keys(shape)) place(out, issues, key, shape[key], input);
        if (unknown === "strip") return result(out, issues);
        for (const key in input) {
          if (Object.hasOwn(shape, key) || key === "__proto__") continue;
          if (unknown === "strict") issues.push({ message: "\u591A\u4F59\u7684\u5B57\u6BB5", path: [key] });
          else if (unknown === "loose") out[key] = input[key];
          else place(out, issues, key, unknown, input);
        }
        return result(out, issues);
      });
      this.shape = shape;
      this.unknown = unknown;
    }
    passthrough() {
      return new ObjectSchema(this.shape, "loose");
    }
    loose() {
      return new ObjectSchema(this.shape, "loose");
    }
    strict() {
      return new ObjectSchema(this.shape, "strict");
    }
    strip() {
      return new ObjectSchema(this.shape, "strip");
    }
    catchall(schema) {
      return new ObjectSchema(this.shape, schema);
    }
    extend(more) {
      return new ObjectSchema({ ...this.shape, ...more }, this.unknown);
    }
    merge(other) {
      return new ObjectSchema({ ...this.shape, ...other.shape }, other.unknown);
    }
    pick(keys) {
      return new ObjectSchema(Object.fromEntries(Object.entries(this.shape).filter(([key]) => keys[key])), this.unknown);
    }
    omit(keys) {
      return new ObjectSchema(Object.fromEntries(Object.entries(this.shape).filter(([key]) => !keys[key])), this.unknown);
    }
    partial() {
      return new ObjectSchema(Object.fromEntries(Object.entries(this.shape).map(([key, field]) => [key, field.optional()])), this.unknown);
    }
  }
  function array(element) {
    return new Schema((input) => {
      if (!Array.isArray(input)) return bad(input, "\u8981\u662F\u5217\u8868");
      const issues = [];
      const value = input.map((item, index) => {
        const got = element.run(item);
        issues.push(...within(index, got.issues));
        return got.value;
      });
      return result(value, issues);
    });
  }
  function union(options2) {
    const defaulted = options2.some((option) => option.optin === "defaulted");
    return new Schema((value) => {
      let last = null;
      for (const option of options2) {
        last = option.run(value);
        if (!last.issues.length) return last;
      }
      return options2.length === 1 ? last : bad(value, "\u4E0D\u7B26\u5408\u4EFB\u4F55\u4E00\u79CD\u5199\u6CD5");
    }, {
      optin: defaulted ? "defaulted" : options2.some((option) => option.optin !== void 0) ? "optional" : void 0,
      optout: options2.some((option) => option.optout === "optional") ? "optional" : void 0,
      values: options2.every((option) => option.values) ? new Set(options2.flatMap((option) => [...option.values])) : void 0
    });
  }
  function discriminatedUnion(key, options2) {
    const pick = (value) => isObject(value) ? options2.find((option) => option.shape?.[key]?.values?.has(value[key])) : void 0;
    const all = union(options2);
    return new Schema((value) => {
      if (!isObject(value)) return bad(value, "\u8981\u662F\u5BF9\u8C61");
      const option = pick(value);
      return option ? option.run(value) : options2.some((o) => o.shape?.[key]?.values) ? bad(value, `${key} \u4E0D\u662F\u7ED9\u5B9A\u7684\u9009\u9879\u4E4B\u4E00`) : all.run(value);
    }, { optin: all.optin, optout: all.optout });
  }
  function tuple(items, rest = null) {
    return new Schema((input) => {
      if (!Array.isArray(input)) return bad(input, "\u8981\u662F\u5217\u8868");
      if (input.length < items.filter((item) => item.optout !== "optional").length || !rest && input.length > items.length) return bad(input, `\u8981\u6709 ${items.length} \u9879`);
      const issues = [];
      const value = input.map((item, index) => {
        const got = (items[index] ?? rest).run(item);
        issues.push(...within(index, got.issues));
        return got.value;
      });
      return result(value, issues);
    });
  }
  function record3(keys, values, partial = false) {
    const [keySchema, valueSchema] = values instanceof Schema ? [keys, values] : [string(), keys];
    const known = keySchema.values;
    return new Schema((input) => {
      if (!isObject(input)) return bad(input, "\u8981\u662F\u5BF9\u8C61");
      const out = {};
      const issues = [];
      const put = (key, finalKey) => {
        if (finalKey === "__proto__") return;
        const got = valueSchema.run(input[key]);
        issues.push(...within(key, got.issues));
        out[finalKey] = got.value;
      };
      if (known && !partial) {
        for (const key of known) {
          if ((typeof key === "string" || typeof key === "number") && key !== "__proto__") put(String(key), keySchema.run(key).value);
        }
        for (const key in input) if (!known.has(key) && !known.has(Number(key))) issues.push({ message: "\u591A\u4F59\u7684\u5B57\u6BB5", path: [key] });
        return result(out, issues);
      }
      for (const key of Object.keys(input)) {
        if (key === "__proto__") continue;
        const named2 = keySchema.run(key);
        if (named2.issues.length) issues.push({ message: "\u5B57\u6BB5\u540D\u4E0D\u5BF9", path: [key] });
        else put(key, named2.value);
      }
      return result(out, issues);
    });
  }
  return {
    string: () => string(),
    number: () => number(),
    boolean: () => boolean(),
    int: () => number().int(),
    any: () => new Schema((value) => result(value)),
    unknown: () => new Schema((value) => result(value)),
    never: () => new Schema((value) => bad(value, "\u4E0D\u8BE5\u6709\u503C")),
    null: () => oneOf([null], "null"),
    undefined: () => new Schema((value) => value === void 0 ? result(value) : bad(value, "\u4E0D\u8BE5\u6709\u503C"), { values: /* @__PURE__ */ new Set([void 0]) }),
    literal: (value) => oneOf(Array.isArray(value) ? value : [value], JSON.stringify(value)),
    enum: (values) => oneOf(Array.isArray(values) ? values : Object.values(values), "\u7ED9\u5B9A\u7684\u9009\u9879\u4E4B\u4E00"),
    object: (shape) => new ObjectSchema(shape),
    looseObject: (shape) => new ObjectSchema(shape, "loose"),
    strictObject: (shape) => new ObjectSchema(shape, "strict"),
    array,
    record: (keys, values) => record3(keys, values),
    partialRecord: (keys, values) => record3(keys, values, true),
    union,
    discriminatedUnion,
    tuple,
    transform,
    preprocess: (change, schema) => transform(change).pipe(schema),
    coerce: { string: () => string(String), number: () => number(Number), boolean: () => boolean(Boolean) },
    NEVER: Object.freeze({})
  };
}

// server/sandbox-lodash.mjs
function createLodash() {
  const isObjectLike = (value) => value !== null && typeof value === "object";
  const isPlainObject2 = (value) => isObjectLike(value) && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
  const BLOCKED = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
  const toPath = (path4) => {
    if (Array.isArray(path4)) return path4.map(String);
    const out = [];
    String(path4 ?? "").replace(/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, (match, number, quote, sub) => {
      out.push(quote ? sub.replace(/\\(\\)?/g, "$1") : number ?? match);
      return match;
    });
    return out.filter((key) => key !== "");
  };
  const cloneDeep = (value) => {
    if (!isObjectLike(value)) return value;
    if (Array.isArray(value)) return value.map(cloneDeep);
    if (value instanceof Date) return new Date(value.getTime());
    const out = {};
    for (const key of Object.keys(value)) out[key] = cloneDeep(value[key]);
    return out;
  };
  const get = (object, path4, fallback) => {
    let cursor = object;
    for (const key of toPath(path4)) {
      if (cursor === null || cursor === void 0) return fallback;
      cursor = cursor[key];
    }
    return cursor === void 0 ? fallback : cursor;
  };
  const has = (object, path4) => {
    let cursor = object;
    for (const key of toPath(path4)) {
      if (!isObjectLike(cursor) || !Object.prototype.hasOwnProperty.call(cursor, key)) return false;
      cursor = cursor[key];
    }
    return true;
  };
  const set = (object, path4, value) => {
    if (!isObjectLike(object)) return object;
    const keys = toPath(path4);
    if (keys.some((key) => BLOCKED.has(key))) return object;
    let cursor = object;
    keys.forEach((key, i) => {
      if (i === keys.length - 1) cursor[key] = value;
      else {
        if (!isObjectLike(cursor[key])) cursor[key] = /^\d+$/.test(keys[i + 1]) ? [] : {};
        cursor = cursor[key];
      }
    });
    return object;
  };
  const unset = (object, path4) => {
    const keys = toPath(path4);
    const parent = keys.length > 1 ? get(object, keys.slice(0, -1)) : object;
    if (!isObjectLike(parent)) return true;
    if (Array.isArray(parent)) parent.splice(Number(keys.at(-1)), 1);
    else delete parent[keys.at(-1)];
    return true;
  };
  const update = (object, path4, fn) => set(object, path4, fn(get(object, path4)));
  const mergeWith = (target2, ...sources) => {
    const custom = typeof sources.at(-1) === "function" ? sources.pop() : null;
    const into = (to, from) => {
      for (const key of Object.keys(from ?? {})) {
        if (BLOCKED.has(key)) continue;
        const chosen = custom ? custom(to[key], from[key], key, to, from) : void 0;
        if (chosen !== void 0) to[key] = chosen;
        else if (isPlainObject2(from[key]) || Array.isArray(from[key])) {
          if (!isObjectLike(to[key])) to[key] = Array.isArray(from[key]) ? [] : {};
          into(to[key], from[key]);
        } else if (from[key] !== void 0 || !(key in to)) to[key] = from[key];
      }
      return to;
    };
    for (const source of sources) if (isObjectLike(source)) into(target2, source);
    return target2;
  };
  const isEqual = (a, b) => {
    if (a === b) return true;
    if (Number.isNaN(a) && Number.isNaN(b)) return true;
    if (!isObjectLike(a) || !isObjectLike(b) || Array.isArray(a) !== Array.isArray(b)) return false;
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    return ka.length === kb.length && ka.every((key) => Object.prototype.hasOwnProperty.call(b, key) && isEqual(a[key], b[key]));
  };
  const iteratee = (fn) => {
    if (typeof fn === "function") return fn;
    if (fn === void 0 || fn === null) return (value) => value;
    if (Array.isArray(fn)) return (value) => isEqual(get(value, fn[0]), fn[1]);
    if (isObjectLike(fn)) return (value) => Object.keys(fn).every((key) => isEqual(get(value, key), fn[key]));
    return (value) => get(value, fn);
  };
  const list2 = (value) => Array.isArray(value) ? value : isObjectLike(value) ? Object.values(value) : typeof value === "string" ? [...value] : [];
  const random = (...args) => {
    let [lower = 0, upper, floating = false] = args;
    if (typeof upper === "boolean") [floating, upper] = [upper, void 0];
    if (upper === void 0) [lower, upper] = args.length ? [0, lower] : [0, 1];
    if (lower > upper) [lower, upper] = [upper, lower];
    if (floating || !Number.isInteger(lower) || !Number.isInteger(upper)) return lower + Math.random() * (upper - lower);
    return lower + Math.floor(Math.random() * (upper - lower + 1));
  };
  const shuffle = (value) => {
    const out = list2(value).slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  const sortBy = (value, ...fns) => {
    const keys = fns.flat().map(iteratee);
    if (!keys.length) keys.push((item) => item);
    return list2(value).map((item, index) => ({ item, index })).sort((a, b) => {
      for (const key of keys) {
        const x = key(a.item);
        const y = key(b.item);
        if (x < y) return -1;
        if (x > y) return 1;
      }
      return a.index - b.index;
    }).map((entry) => entry.item);
  };
  const orderBy = (value, fns = [], orders = []) => {
    const keys = (Array.isArray(fns) ? fns : [fns]).map(iteratee);
    return list2(value).map((item, index) => ({ item, index })).sort((a, b) => {
      for (let i = 0; i < keys.length; i++) {
        const x = keys[i](a.item);
        const y = keys[i](b.item);
        const sign = String(orders[i] ?? "asc").toLowerCase() === "desc" ? -1 : 1;
        if (x < y) return -sign;
        if (x > y) return sign;
      }
      return a.index - b.index;
    }).map((entry) => entry.item);
  };
  const groupBy = (value, fn) => {
    const key = iteratee(fn);
    const out = {};
    for (const item of list2(value)) (out[key(item)] ??= []).push(item);
    return out;
  };
  const debounced = (fn) => {
    const wrapped = (...args) => fn(...args);
    wrapped.cancel = () => {
    };
    wrapped.flush = () => {
    };
    return wrapped;
  };
  const tools = {
    get,
    set,
    has,
    unset,
    update,
    toPath,
    cloneDeep,
    clone: (value) => Array.isArray(value) ? value.slice() : isObjectLike(value) ? { ...value } : value,
    merge: (target2, ...sources) => mergeWith(target2, ...sources),
    mergeWith,
    assign: (target2, ...sources) => Object.assign(target2, ...sources),
    defaults: (target2, ...sources) => {
      for (const source of sources) for (const key of Object.keys(source ?? {})) if (target2[key] === void 0) target2[key] = source[key];
      return target2;
    },
    defaultsDeep: (target2, ...sources) => {
      const into = (to, from) => {
        for (const key of Object.keys(from ?? {})) {
          if (to[key] === void 0) to[key] = cloneDeep(from[key]);
          else if (isPlainObject2(to[key]) && isPlainObject2(from[key])) into(to[key], from[key]);
        }
      };
      for (const source of sources) into(target2, source);
      return target2;
    },
    isEqual,
    isPlainObject: isPlainObject2,
    isObject: (value) => value !== null && (typeof value === "object" || typeof value === "function"),
    isObjectLike,
    isArray: Array.isArray,
    isString: (value) => typeof value === "string",
    isNumber: (value) => typeof value === "number",
    isFinite: Number.isFinite,
    isInteger: Number.isInteger,
    isNaN: (value) => typeof value === "number" && Number.isNaN(value),
    isBoolean: (value) => typeof value === "boolean",
    isFunction: (value) => typeof value === "function",
    isNil: (value) => value === null || value === void 0,
    isNull: (value) => value === null,
    isUndefined: (value) => value === void 0,
    isEmpty: (value) => value === null || value === void 0 || (typeof value === "string" || Array.isArray(value) ? value.length === 0 : isObjectLike(value) ? Object.keys(value).length === 0 : true),
    keys: (value) => Object.keys(value ?? {}),
    values: (value) => Object.values(value ?? {}),
    entries: (value) => Object.entries(value ?? {}),
    toPairs: (value) => Object.entries(value ?? {}),
    fromPairs: (pairs) => Object.fromEntries(pairs ?? []),
    pick: (object, ...paths) => {
      const out = {};
      for (const path4 of paths.flat()) if (has(object, path4)) set(out, path4, get(object, path4));
      return out;
    },
    omit: (object, ...paths) => {
      const out = cloneDeep(object ?? {});
      for (const path4 of paths.flat()) unset(out, path4);
      return out;
    },
    pickBy: (object, fn = (value) => Boolean(value)) => Object.fromEntries(Object.entries(object ?? {}).filter(([key, value]) => fn(value, key))),
    omitBy: (object, fn) => Object.fromEntries(Object.entries(object ?? {}).filter(([key, value]) => !fn(value, key))),
    mapValues: (object, fn) => Object.fromEntries(Object.entries(object ?? {}).map(([key, value]) => [key, iteratee(fn)(value, key)])),
    mapKeys: (object, fn) => Object.fromEntries(Object.entries(object ?? {}).map(([key, value]) => [fn(value, key), value])),
    forEach: (value, fn) => {
      if (Array.isArray(value)) value.forEach(fn);
      else for (const [key, item] of Object.entries(value ?? {})) if (fn(item, key, value) === false) break;
      return value;
    },
    each: (value, fn) => tools.forEach(value, fn),
    forOwn: (value, fn) => tools.forEach(value, fn),
    map: (value, fn) => Array.isArray(value) ? value.map(iteratee(fn)) : Object.entries(value ?? {}).map(([key, item]) => iteratee(fn)(item, key, value)),
    filter: (value, fn) => list2(value).filter(iteratee(fn)),
    reject: (value, fn) => list2(value).filter((item) => !iteratee(fn)(item)),
    find: (value, fn) => list2(value).find(iteratee(fn)),
    findIndex: (value, fn) => (value ?? []).findIndex(iteratee(fn)),
    findLast: (value, fn) => list2(value).slice().reverse().find(iteratee(fn)),
    some: (value, fn) => list2(value).some(iteratee(fn)),
    every: (value, fn) => list2(value).every(iteratee(fn)),
    includes: (value, item) => typeof value === "string" ? value.includes(item) : list2(value).includes(item),
    reduce: (value, fn, start) => list2(value).reduce(fn, start),
    size: (value) => list2(value).length,
    first: (value) => (value ?? [])[0],
    head: (value) => (value ?? [])[0],
    last: (value) => (value ?? []).at(-1),
    initial: (value) => (value ?? []).slice(0, -1),
    tail: (value) => (value ?? []).slice(1),
    take: (value, n = 1) => (value ?? []).slice(0, n),
    takeRight: (value, n = 1) => n > 0 ? (value ?? []).slice(-n) : [],
    drop: (value, n = 1) => (value ?? []).slice(n),
    dropRight: (value, n = 1) => (value ?? []).slice(0, Math.max(0, (value ?? []).length - n)),
    chunk: (value, size = 1) => {
      const out = [];
      for (let i = 0; i < (value ?? []).length; i += Math.max(1, size)) out.push(value.slice(i, i + Math.max(1, size)));
      return out;
    },
    flatten: (value) => (value ?? []).flat(),
    flattenDeep: (value) => (value ?? []).flat(Infinity),
    compact: (value) => (value ?? []).filter(Boolean),
    concat: (...values) => [].concat(...values),
    uniq: (value) => [...new Set(value ?? [])],
    uniqBy: (value, fn) => {
      const key = iteratee(fn);
      const seen = /* @__PURE__ */ new Set();
      return (value ?? []).filter((item) => seen.has(key(item)) ? false : (seen.add(key(item)), true));
    },
    union: (...values) => [...new Set(values.flat())],
    difference: (value, ...others) => (value ?? []).filter((item) => !others.flat().includes(item)),
    intersection: (first, ...others) => (first ?? []).filter((item) => others.every((other) => (other ?? []).includes(item))),
    without: (value, ...items) => (value ?? []).filter((item) => !items.includes(item)),
    pull: (value, ...items) => {
      for (let i = value.length - 1; i >= 0; i--) if (items.includes(value[i])) value.splice(i, 1);
      return value;
    },
    remove: (value, fn) => {
      const removed = [];
      for (let i = value.length - 1; i >= 0; i--) if (iteratee(fn)(value[i], i, value)) removed.unshift(...value.splice(i, 1));
      return removed;
    },
    range: (start, end, step) => {
      if (end === void 0) [start, end] = [0, start];
      step ??= start < end ? 1 : -1;
      const out = [];
      if (step === 0) return out;
      for (let i = start; step > 0 ? i < end : i > end; i += step) out.push(i);
      return out;
    },
    times: (n, fn = (i) => i) => Array.from({ length: Math.max(0, n) }, (_, i) => fn(i)),
    sum: (value) => (value ?? []).reduce((total, item) => total + (Number(item) || 0), 0),
    sumBy: (value, fn) => (value ?? []).reduce((total, item) => total + (Number(iteratee(fn)(item)) || 0), 0),
    mean: (value) => (value ?? []).length ? tools.sum(value) / value.length : NaN,
    max: (value) => (value ?? []).length ? Math.max(...value) : void 0,
    min: (value) => (value ?? []).length ? Math.min(...value) : void 0,
    maxBy: (value, fn) => (value ?? []).reduce((best, item) => best === void 0 || iteratee(fn)(item) > iteratee(fn)(best) ? item : best, void 0),
    minBy: (value, fn) => (value ?? []).reduce((best, item) => best === void 0 || iteratee(fn)(item) < iteratee(fn)(best) ? item : best, void 0),
    sortBy,
    orderBy,
    groupBy,
    keyBy: (value, fn) => Object.fromEntries(list2(value).map((item) => [iteratee(fn)(item), item])),
    countBy: (value, fn) => {
      const out = {};
      for (const item of list2(value)) out[iteratee(fn)(item)] = (out[iteratee(fn)(item)] ?? 0) + 1;
      return out;
    },
    partition: (value, fn) => [list2(value).filter(iteratee(fn)), list2(value).filter((item) => !iteratee(fn)(item))],
    zip: (...arrays) => Array.from({ length: Math.max(0, ...arrays.map((a) => a.length)) }, (_, i) => arrays.map((a) => a[i])),
    zipObject: (keys = [], values = []) => Object.fromEntries(keys.map((key, i) => [key, values[i]])),
    invert: (object) => Object.fromEntries(Object.entries(object ?? {}).map(([key, value]) => [value, key])),
    random,
    shuffle,
    sample: (value) => {
      const items = list2(value);
      return items.length ? items[Math.floor(Math.random() * items.length)] : void 0;
    },
    sampleSize: (value, n = 1) => shuffle(value).slice(0, n),
    clamp: (n, lower, upper) => upper === void 0 ? Math.min(n, lower) : Math.min(Math.max(n, lower), upper),
    inRange: (n, start, end) => {
      if (end === void 0) [start, end] = [0, start];
      return n >= Math.min(start, end) && n < Math.max(start, end);
    },
    round: (n, precision = 0) => Math.round(n * 10 ** precision) / 10 ** precision,
    floor: (n, precision = 0) => Math.floor(n * 10 ** precision) / 10 ** precision,
    ceil: (n, precision = 0) => Math.ceil(n * 10 ** precision) / 10 ** precision,
    toNumber: Number,
    toString: (value) => value === null || value === void 0 ? "" : String(value),
    toInteger: (value) => Math.trunc(Number(value) || 0),
    toArray: list2,
    trim: (value, chars) => chars ? String(value ?? "").replace(new RegExp(`^[${chars}]+|[${chars}]+$`, "g"), "") : String(value ?? "").trim(),
    startsWith: (value, prefix) => String(value ?? "").startsWith(prefix),
    endsWith: (value, suffix) => String(value ?? "").endsWith(suffix),
    padStart: (value, length, chars = " ") => String(value ?? "").padStart(length, chars),
    padEnd: (value, length, chars = " ") => String(value ?? "").padEnd(length, chars),
    repeat: (value, n) => String(value ?? "").repeat(n),
    split: (value, separator, limit) => String(value ?? "").split(separator, limit),
    capitalize: (value) => String(value ?? "").charAt(0).toUpperCase() + String(value ?? "").slice(1).toLowerCase(),
    escapeRegExp: (value) => String(value ?? "").replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"),
    identity: (value) => value,
    noop: () => {
    },
    constant: (value) => () => value,
    debounce: debounced,
    throttle: debounced,
    once: (fn) => {
      let done = false;
      let result;
      return (...args) => done ? result : (done = true, result = fn(...args));
    },
    memoize: (fn) => {
      const cache = /* @__PURE__ */ new Map();
      return (key) => cache.has(key) ? cache.get(key) : (cache.set(key, fn(key)), cache.get(key));
    },
    uniqueId: /* @__PURE__ */ (() => {
      let n = 0;
      return (prefix = "") => `${prefix}${++n}`;
    })(),
    now: () => Date.now()
  };
  const chain = (value) => {
    const wrapper = new Proxy({}, {
      get: (_target, name2) => {
        if (name2 === "value" || name2 === "valueOf") return () => value;
        if (typeof tools[name2] !== "function") return void 0;
        return (...args) => chain(tools[name2](value, ...args));
      }
    });
    return wrapper;
  };
  const lodash = (value) => chain(value);
  return Object.assign(lodash, tools, { chain });
}

// server/schema.mjs
var MAX_SOURCE = 8e6;
var MAX_STATE = 2e6;
var MEMORY_LIMIT2 = 64 * 1024 * 1024;
var LOAD_MS = 5e3;
var CHECK_MS = 1e4;
var BREAK_AFTER = 3;
var IDLE_MS = 5 * 6e4;
var isRecord = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
function helperScriptsOf(extensions) {
  const helper = extensions?.tavern_helper;
  const listed = Array.isArray(helper) ? helper.find((pair) => Array.isArray(pair) && pair[0] === "scripts")?.[1] : helper?.scripts;
  const scripts = Array.isArray(listed) && listed.length ? listed : extensions?.TavernHelper_scripts;
  return (Array.isArray(scripts) ? scripts : []).filter(isRecord).map((script) => isRecord(script.value) ? script.value : script);
}
function schemaScript(extensions) {
  const script = helperScriptsOf(extensions).find((s) => s.enabled !== false && typeof s.content === "string" && s.content.includes("registerMvuSchema"));
  return script && script.content.length <= MAX_SOURCE ? script.content : "";
}
var GLOBALS = String.raw`
;(${browserBasics})()
globalThis.z = (${createZ})()
globalThis._ = (${createLodash})()
globalThis.$ = fn => (typeof fn === 'function' ? fn() : undefined)
globalThis.window = globalThis
// A schema inside a card's whole program: what it does first on the page (listen for the page going, wait for MVU)
// passes here, so it reaches its registerMvuSchema; what it does after that fails on its own, the schema kept.
globalThis.addEventListener = globalThis.removeEventListener = () => {}
globalThis.waitGlobalInitialized = async () => {}
// The variables at the top the rules do not name go round them, as they are, when they are in keep (the chat already
// had them, or its lorebooks start with them: one attached beside the card, a 金手指 of the player's): kept to the
// rules they would be dropped each turn, or fail the whole check. Others the rules do not name (a name the model got
// wrong) are the rules' to drop, as in SillyTavern.
globalThis.__named = schema => {
  for (let at = schema, depth = 0; at && depth < 20; at = at.inner, depth++) {
    if (at.shape) return at.unknown === 'strip' || at.unknown === 'strict' ? new Set(Object.keys(at.shape)) : null
  }
  return null
}
globalThis.__check = (text, keep = []) => {
  try {
    const schema = typeof globalThis.__schema === 'function' ? globalThis.__schema() : globalThis.__schema
    const input = JSON.parse(text)
    const named = keep.length && input && typeof input === 'object' && !Array.isArray(input) ? globalThis.__named(schema) : null
    const aside = {}
    if (named) for (const key of keep) if (!named.has(key) && Object.hasOwn(input, key)) { aside[key] = input[key]; delete input[key] }
    const result = schema.safeParse(input)
    let data = result.data
    // What the rules wrote at the top themselves (a transform's total) is theirs: what was set aside does not go over it.
    if (result.success && named && data && typeof data === 'object') {
      data = { ...data }
      for (const [key, value] of Object.entries(aside)) if (!Object.hasOwn(data, key)) data[key] = value
    }
    return JSON.stringify(result.success ? { data } : { invalid: String(result.error?.message ?? 'invalid').slice(0, 300) })
  } catch (error) {
    return JSON.stringify({ error: String(error?.message ?? error).slice(0, 300) })
  }
}`;
var VIRTUAL = {
  "virtual:mvu": "export const registerMvuSchema = schema => { globalThis.__schema = schema }",
  "virtual:zod": "export const z = globalThis.z; export default globalThis.z",
  "virtual:lodash": "export default globalThis._"
};
var warm = null;
var report = () => {
};
function resolveModule(_base, name2) {
  if (/mvu_zod/.test(name2)) return "virtual:mvu";
  if (/(^|\/)zod(@|\/|\.|$)/.test(name2)) return "virtual:zod";
  if (/(^|\/)lodash(@|\/|\.|$)/.test(name2)) return "virtual:lodash";
  return `virtual:unknown:${name2}`;
}
function loadModule(name2) {
  if (VIRTUAL[name2]) return VIRTUAL[name2];
  throw new Error(`the schema imports ${name2.slice("virtual:unknown:".length)}`);
}
function close() {
  if (!warm) return;
  clearTimeout(warm.timer);
  if (warm.vm) warm.vm.dispose();
  if (warm.runtime) warm.runtime.dispose();
  warm = null;
}
function run(vm, runtime, code, options2) {
  const result = vm.evalCode(code, options2?.file, options2?.type ? { type: options2.type } : void 0);
  if (result.error) {
    const error = vm.dump(result.error);
    result.error.dispose();
    throw new Error(String(error?.message ?? error));
  }
  const jobs = runtime.executePendingJobs();
  if (jobs.error) {
    const error = vm.dump(jobs.error);
    jobs.error.dispose();
    throw new Error(String(error?.message ?? error));
  }
  return result.value;
}
var stripTypes = typeof nodeModule.stripTypeScriptTypes === "function" ? nodeModule.stripTypeScriptTypes : null;
function withoutTypes(source) {
  if (!stripTypes) return null;
  const warn = process.emitWarning;
  process.emitWarning = (warning, ...rest) => {
    const type = typeof rest[0] === "string" ? rest[0] : rest[0]?.type;
    if (type !== "ExperimentalWarning") warn.call(process, warning, ...rest);
  };
  try {
    return stripTypes(source);
  } catch {
    return null;
  } finally {
    process.emitWarning = warn;
  }
}
function open(source) {
  if (warm?.source === source) return warm;
  close();
  const runtime = sandboxEngine().newRuntime();
  runtime.setMemoryLimit(MEMORY_LIMIT2);
  runtime.setMaxStackSize(1024 * 1024);
  runtime.setModuleLoader(loadModule, resolveModule);
  runtime.setInterruptHandler(shouldInterruptAfterDeadline(Date.now() + LOAD_MS));
  const vm = runtime.newContext();
  warm = { source, runtime, vm, broken: false, timer: null };
  try {
    run(vm, runtime, GLOBALS).dispose();
    try {
      run(vm, runtime, source, { file: "card-schema.mjs", type: "module" }).dispose();
    } catch (error) {
      const plain = withoutTypes(source);
      if (!plain || plain === source) throw error;
      run(vm, runtime, plain, { file: "card-schema.mjs", type: "module" }).dispose();
    }
    const registered = run(vm, runtime, "typeof globalThis.__schema");
    const kind = vm.dump(registered);
    registered.dispose();
    if (kind === "undefined") throw new Error("the script registered no schema");
  } catch (error) {
    warm.broken = true;
    report(String(error?.message ?? error).slice(0, 300));
  }
  return warm;
}
function keepToSchema(source, state, keep = []) {
  if (!source) return { state };
  const text3 = JSON.stringify(state ?? {});
  if (text3.length > MAX_STATE) return { state };
  const key = keyOf2(source);
  if ((failing.get(key) ?? 0) >= BREAK_AFTER) return { state };
  let sandbox;
  try {
    sandbox = open(source);
  } catch (error) {
    report(String(error?.message ?? error).slice(0, 300));
    close();
    return { state };
  }
  clearTimeout(sandbox.timer);
  sandbox.timer = setTimeout(close, IDLE_MS);
  sandbox.timer.unref?.();
  if (sandbox.broken) return { state };
  try {
    sandbox.runtime.setInterruptHandler(shouldInterruptAfterDeadline(Date.now() + CHECK_MS));
    const handle = run(sandbox.vm, sandbox.runtime, `__check(${JSON.stringify(text3)}, ${JSON.stringify(keep)})`);
    const answer = JSON.parse(sandbox.vm.dump(handle));
    handle.dispose();
    if (answer.error === void 0) failing.delete(key);
    if (answer.data !== void 0) return { state: answer.data };
    if (answer.invalid !== void 0) {
      report(answer.invalid);
      return { state, problem: answer.invalid };
    }
    failed(key, answer.error);
    return { state, problem: answer.error };
  } catch (error) {
    const problem = String(error?.message ?? error).slice(0, 300);
    failed(key, problem);
    close();
    return { state, problem };
  }
}
var failing = /* @__PURE__ */ new Map();
var keyOf2 = (source) => source;
function failed(key, problem) {
  const times = (failing.get(key) ?? 0) + 1;
  failing.set(key, times);
  report(times >= BREAK_AFTER ? msg`${problem}（连续 ${times} 次出错，这次运行里不再检查这张卡的变量规则）` : problem);
}

// server/cards.mjs
var PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
var CARD_KEYWORDS = /* @__PURE__ */ new Set(["chara", "ccv3"]);
var MAX_INFLATED = 64 * 1024 * 1024;
function readPngText(buffer) {
  if (buffer.length < 8 || !buffer.subarray(0, 8).equals(PNG_SIGNATURE)) throw httpError(400, msg`不是 PNG 文件`);
  const texts = {};
  let offset = 8;
  while (offset + 8 <= buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString("latin1", offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;
    if (type === "tEXt") {
      const sep = data.indexOf(0);
      if (sep > 0) texts[data.toString("latin1", 0, sep)] = data.toString("latin1", sep + 1);
    } else if (type === "iTXt") {
      const sep = data.indexOf(0);
      if (sep <= 0) continue;
      const keyword = data.toString("latin1", 0, sep);
      const compressed = data[sep + 1] === 1;
      if (compressed && !CARD_KEYWORDS.has(keyword)) continue;
      let cursor = sep + 3;
      cursor = data.indexOf(0, cursor) + 1;
      cursor = data.indexOf(0, cursor) + 1;
      if (cursor <= 0) continue;
      const body = data.subarray(cursor);
      texts[keyword] = (compressed ? inflated(body) : body).toString("utf8");
    } else if (type === "IEND") {
      break;
    }
  }
  return texts;
}
function inflated(body) {
  try {
    return inflateSync(body, { maxOutputLength: MAX_INFLATED });
  } catch (error) {
    if (error.code === "ERR_BUFFER_TOO_LARGE") throw httpError(413, msg`文件太大`);
    throw error;
  }
}
var CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
  return c >>> 0;
});
function decodeCardPayload(text3) {
  const trimmed = text3.trim();
  const json = trimmed.startsWith("{") ? trimmed : Buffer.from(trimmed, "base64").toString("utf8");
  return JSON.parse(json);
}
function unwrapWorkspace(json) {
  if (json && typeof json === "object" && typeof json.kind === "string" && json.raw && typeof json.raw === "object") return json.raw;
  return json;
}
var CARD_FORMAT = "agent-tavern-card";
function importOwnCard(json) {
  if (json?.format !== CARD_FORMAT) return null;
  const card = json.card;
  if (!card || typeof card !== "object" || typeof card.name !== "string" || !card.name.trim()) throw httpError(400, msg`角色卡文件不完整`);
  const { media, game, coverArt: _picked, ...rest } = card;
  const avatar = typeof json.avatar === "string" && json.avatar ? Buffer.from(json.avatar, "base64") : null;
  const coverArt = typeof json.coverArt === "string" && json.coverArt ? Buffer.from(json.coverArt, "base64") : null;
  return { card: { ...rest, ...ownCardFields(card), id: newId(), worldbookIds: [], hasAvatar: Boolean(avatar), ...coverArt ? { coverArt: Date.now() } : {}, importedAt: (/* @__PURE__ */ new Date()).toISOString() }, avatar, coverArt, game };
}
var strings = (value) => Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
var isRecord2 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
function ownCardFields(card) {
  const book = isRecord2(card.book) && Array.isArray(card.book.entries) ? {
    ...card.book,
    name: str4(card.book.name) || `${str4(card.name).trim()} \u5185\u5D4C\u4E16\u754C\u4E66`,
    entries: card.book.entries.filter(isRecord2).map((entry, i) => ({
      ...entry,
      uid: String(entry.uid ?? i),
      keys: strings(entry.keys),
      secondaryKeys: strings(entry.secondaryKeys),
      content: str4(entry.content),
      comment: str4(entry.comment)
    }))
  } : null;
  return {
    name: str4(card.name).trim(),
    description: str4(card.description),
    personality: str4(card.personality),
    scenario: str4(card.scenario),
    firstMes: str4(card.firstMes),
    alternateGreetings: strings(card.alternateGreetings),
    mesExample: str4(card.mesExample),
    systemPrompt: str4(card.systemPrompt),
    postHistoryInstructions: str4(card.postHistoryInstructions),
    creatorNotes: str4(card.creatorNotes),
    creator: str4(card.creator),
    tags: strings(card.tags).slice(0, 20),
    book,
    // A file read in never says it came from the workshop (第七次复核 U2): only the server marks.
    regexScripts: withUniqueIds(withoutMarks(normalizeScripts(card.regexScripts))),
    depthPrompt: str4(card.depthPrompt),
    helperScripts: Number.isInteger(card.helperScripts) && card.helperScripts > 0 ? card.helperScripts : 0,
    helperList: cleanHelperList(card.helperList),
    statusBar: cleanStatusSpec(card.statusBar),
    cover: cleanCover(card.cover),
    userName: str4(card.userName).trim().slice(0, 24),
    readOnly: cleanReadOnly(card.readOnly),
    // 剧本 (web/shared/plot.js), and the one a new chat starts on unless the player picks another.
    plots: cleanPlots(card.plots),
    defaultPlot: typeof card.defaultPlot === "string" ? card.defaultPlot : ""
  };
}
function cleanReadOnly(paths) {
  return [...new Set((Array.isArray(paths) ? paths : []).map((path4) => cleanPath(str4(path4).trim().slice(0, 60))).filter(Boolean))].slice(0, 200);
}
function parseCardFile(filename, buffer) {
  if (/\.png$/i.test(filename) || buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    const texts = readPngText(buffer);
    const payload = texts.ccv3 ?? texts.chara;
    if (!payload) throw httpError(400, msg`这张 PNG 里没有角色卡数据`);
    return { raw: decodeCardPayload(payload), avatar: buffer };
  }
  try {
    return { raw: unwrapWorkspace(JSON.parse(buffer.toString("utf8").replace(/^﻿/, ""))), avatar: null };
  } catch {
    throw httpError(400, msg`无法解析角色卡 JSON`);
  }
}
var str4 = (value) => typeof value === "string" ? value : "";
function normalizeCard(raw) {
  const data = raw && typeof raw.data === "object" && raw.data !== null ? raw.data : raw;
  if (!data || typeof data !== "object" || !str4(data.name)) throw httpError(400, msg`角色卡缺少 name 字段`);
  const extensions = data.extensions && typeof data.extensions === "object" ? data.extensions : {};
  const book = data.character_book ? normalizeBook(data.character_book, `${data.name} \u5185\u5D4C\u4E16\u754C\u4E66`) : null;
  const openings = Array.isArray(data.alternate_greetings) ? data.alternate_greetings.filter((g) => typeof g === "string") : [];
  const covered = str4(data.first_mes).startsWith(COVER_MARK) && Boolean(cleanCover(extensions.cicatavern?.cover));
  return {
    id: newId(),
    name: str4(data.name).trim(),
    description: str4(data.description),
    personality: str4(data.personality),
    scenario: str4(data.scenario),
    // A card that went out with its cover as the first opening (forge/cover-frame.mjs) comes back with its own openings.
    firstMes: covered ? openings[0] ?? "" : str4(data.first_mes),
    alternateGreetings: covered ? openings.slice(1) : openings,
    mesExample: str4(data.mes_example),
    systemPrompt: str4(data.system_prompt),
    postHistoryInstructions: str4(data.post_history_instructions),
    creatorNotes: str4(data.creator_notes || data.creatorcomment),
    creator: str4(data.creator),
    tags: Array.isArray(data.tags) ? data.tags.filter((t) => typeof t === "string").slice(0, 20) : [],
    spec: str4(raw.spec) || "v1",
    book,
    // A look's pictures set for SillyTavern (forge/st-export.mjs withLookPictures) come off: here the look sets them itself.
    // A RisuAI card's regex after its SillyTavern ones (web/shared/risu.js).
    regexScripts: withUniqueIds(withoutMarks(normalizeScripts([...Array.isArray(extensions.regex_scripts) ? extensions.regex_scripts : [], ...risuScripts(extensions.risuai?.customScripts, normalizeScripts(extensions.regex_scripts))]))).filter((script) => !covered || script.id !== COVER_SCRIPT && script.id !== COVER_HIDE_SCRIPT).map((script) => script.replaceString?.includes(".skinned{--pic-") ? { ...script, replaceString: withoutLookRule(script.replaceString) } : script),
    // Character note inserted near the end of the context in SillyTavern; here: the tail of each turn.
    depthPrompt: str4(extensions.depth_prompt?.prompt),
    // Tavern Helper scripts are not run; MVU behaviour is built in, and a schema among them is kept to (schema.mjs).
    helperScripts: helperScriptsOf(extensions).length,
    // What they are, for a card whose picture is not the file it came in (a JSON, an avatar changed since).
    helperList: helperSummary(helperScriptsOf(extensions)),
    mvuSchema: schemaScript(extensions),
    // The status bar layout a card creator card carries (web/shared/status.js); the page draws it.
    statusBar: cleanStatusSpec(extensions.cicatavern?.status_bar),
    // 开场页 (web/shared/cover.js): what a card creator card shows above its opening; the page draws it.
    cover: cleanCover(extensions.cicatavern?.cover),
    // The player's name a card creator card has of its own; '' = the one in settings.
    userName: str4(extensions.cicatavern?.user_name).trim().slice(0, 24),
    // The variables a card creator card marks read-only.
    readOnly: cleanReadOnly(extensions.cicatavern?.read_only),
    // 剧本 a card brought (web/shared/plot.js): someone else's, so played blind unless the player says otherwise.
    plots: cleanPlots(extensions.cicatavern?.plots).map((plot) => ({ ...plot, source: "imported" })),
    defaultPlot: str4(extensions.cicatavern?.default_plot),
    worldbookIds: [],
    hasAvatar: false,
    importedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}

// server/forge/check.mjs
var import_yaml7 = __toESM(require_dist(), 1);

// web/shared/card-edit.js
var CARD_FIELDS = Object.freeze([
  { key: "name", prefix: true, max: 200 },
  { key: "description", prefix: true },
  { key: "personality", prefix: true },
  { key: "scenario", prefix: true },
  { key: "mesExample", prefix: true },
  { key: "systemPrompt", prefix: true },
  { key: "postHistoryInstructions", prefix: true },
  { key: "depthPrompt", prefix: false },
  { key: "creatorNotes", prefix: false },
  { key: "creator", prefix: false, max: 200 }
]);
var EDIT_ACCESS = Object.freeze({
  card: ["edit", "read"],
  // the fields, the openings and the status bar's layout
  book: ["edit", "read", "off"],
  // the card's own worldbook
  regex: ["edit", "read", "off"],
  // the card's own regex scripts
  scripts: ["read", "off"]
  // its Tavern Helper scripts: read, never written here
});
var greetingList = (card) => [card.firstMes ?? "", ...Array.isArray(card.alternateGreetings) ? card.alternateGreetings : []];

// server/context.mjs
var COMPACTION_DEFAULTS = Object.freeze({ auto: true, percent: 70, windows: {} });
var MEMORY_DEFAULTS = Object.freeze({ enabled: false, tidy: Object.freeze({ enabled: false, every: 10, model: "helper" }), budget: 1500 });
var TOOL_GROUPS = Object.freeze(["memory", "check", "forge", "helper"]);
var K = 1024;
var KNOWN = [
  // DeepSeek (api-docs.deepseek.com): V4 / V4.1, and the old names routed to them; older ones on relays.
  [/^deepseek-(flash|v4|chat|reasoner)/, 1e6],
  [/^deepseek/, 128e3],
  // Anthropic (platform.claude.com, context windows): the 5 family and 4.6 on have 1M by default.
  [/^claude-(fable|opus-5|sonnet-5|haiku-5|opus-4-[6-9]|sonnet-4-[6-9])/, 1e6],
  [/^claude/, 2e5],
  // OpenAI (developers.openai.com, models): the maximum input where it is less than the context.
  [/^gpt-(6|5\.6)/, 922e3],
  [/^gpt-5\.[45]-mini/, 272e3],
  [/^gpt-5\.[45]/, 105e4],
  [/^gpt-5/, 272e3],
  [/^gpt-4\.1/, 1047576],
  [/^gpt-4o/, 128e3],
  [/^o3/, 2e5],
  // Google (ai.google.dev, models; Gemini 4 Argon from its Vertex AI model card, 2026-10-30).
  [/^gemini-(4|3|2\.5)/, 1048576],
  // Moonshot (platform.kimi.ai): K3 1M, K2 256K.
  [/^kimi-k3/, 1048576],
  [/^kimi-k2/, 262144],
  // Zhipu (docs.bigmodel.cn): GLM 5.2 on and 4-long 1M, 5 / 4.6–4.7 200K, other 4.x 128K.
  [/^glm-(5\.[2-9]|4-long)/, 1e6],
  [/^glm-(5|4\.[67])/, 2e5],
  [/^glm-4/, 128e3],
  // Alibaba (help.aliyun.com, Model Studio): the maximum input of the 1M models.
  [/^qwen-long/, 1e7],
  [/^qwen-max(-|$)/, 32 * K],
  [/^(qwen3\.[5-9]|qwen-(plus|flash))/, 991808],
  // ByteDance Volcengine Ark (ark.volcengine.com, model list); endpoint ids (ep-…) name no model.
  [/^doubao-seed-(evolving|2-1-(pro|lite)-260915)/, 1024 * K],
  [/^doubao-seed-2-1/, 256 * K],
  [/^doubao-seed-2-0/, 224 * K],
  [/^doubao-seed-character/, 96 * K],
  // MiniMax (platform.minimax.io).
  [/^minimax-m3/, 1e6],
  // xAI (docs.x.ai).
  [/^grok-4\.(5|6|7)/, 5e5],
  [/^grok-4\.(3|20)/, 1e6],
  [/^grok-build/, 256e3]
];

// server/forge/status.mjs
var import_yaml2 = __toESM(require_dist(), 1);

// server/forge/status-frame.mjs
var WEB = new URL("../../web/", import.meta.url);

// server/forge/status.mjs
var BAR_LOAD = `const mvu=()=>{try{return typeof Mvu!=='undefined'?Mvu:parent.Mvu}catch(e){return null}};
function floor(){
  if(typeof getCurrentMessageId==='function')return getCurrentMessageId();
  const mes=frameElement&&frameElement.closest('.mes');
  return mes?Number(mes.getAttribute('mesid')):'latest';
}
async function load(){
  try{if(typeof waitGlobalInitialized==='function')await waitGlobalInitialized('Mvu')}catch(e){}
  for(let i=0;i<40&&!mvu();i++)await new Promise(done=>setTimeout(done,250));
  try{const data=mvu().getMvuData({type:'message',message_id:floor()});draw((data&&data.stat_data)||{})}catch(e){draw({})}
}`;
var BAR_SCRIPT = `
const unwrap=v=>Array.isArray(v)&&v.length===2&&typeof v[1]==='string'&&(typeof v[0]==='number'||typeof v[0]==='boolean')?v[0]:v;
const get=(o,p)=>p.split('.').reduce((a,k)=>a==null?undefined:a[k],o);
const text=v=>{v=unwrap(v);if(v==null)return'';if(typeof v!=='object')return String(v);if(Array.isArray(v))return v.map(text).join('\u3001');return Object.entries(v).map(([k,x])=>k+'\uFF1A'+text(x)).join('\uFF1B')};
const tags=v=>{v=unwrap(v);if(v==null||v==='')return[];if(Array.isArray(v))return v.map(text);if(typeof v==='object')return Object.entries(v).map(([k,x])=>typeof unwrap(x)==='number'?k+' \xD7'+unwrap(x):k);return String(v).split(/[\u3001\uFF0C,;\uFF1B]/).map(s=>s.trim()).filter(Boolean)};
const lines=v=>{v=unwrap(v);if(v==null||v==='')return[];if(Array.isArray(v))return v.map(text).filter(Boolean);if(typeof v==='object')return Object.entries(v).map(([k,x])=>k+'\uFF1A'+text(x));return String(v).split(/\\n+/).map(s=>s.trim()).filter(Boolean)};
const h=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!=null)e.textContent=content;return e};
function draw(stat,page){
  const bar=document.getElementById('bar');bar.replaceChildren();
  const pages=[...new Set(SPEC.fields.filter(f=>f.show!=='hidden'&&f.page).map(f=>f.page))];
  page=pages.length<2?null:page||pages[0];
  const groups=[];
  for(const f of SPEC.fields){
    if(f.show==='hidden')continue;
    if(page&&(f.page||pages[0])!==page)continue;
    const value=unwrap(get(stat,f.path));if(value===undefined)continue;
    const keys=f.path.split('.');const name=keys.length>1?keys[keys.length-2]:'';
    let g=groups.find(x=>x.name===name);if(!g)groups.push(g={name,rows:[]});
    const row=h('div','row');row.append(h('span','label',f.label||keys[keys.length-1]));
    const ratio=/^\\s*(-?[\\d.]+)\\s*\\/\\s*([\\d.]+)\\s*$/.exec(String(value));
    const n=Number(ratio?ratio[1]:value),low=ratio?0:f.min,high=ratio?Number(ratio[2]):f.max;
    if(f.show==='meter'&&Number.isFinite(n)&&high>low){const m=h('span','meter'),i=h('i');i.style.width=Math.max(0,Math.min(100,(n-low)/(high-low)*100))+'%';m.append(i);row.append(m,h('span','value',ratio?String(value).trim():String(n)))}
    else if(f.show==='rating'&&Number.isFinite(n)){const top=f.max||5,on=Math.max(0,Math.min(top,Math.round(n)));row.append(h('span','wide stars','\u2605'.repeat(on)+'\u2606'.repeat(top-on)))}
    else if(f.show==='list'){const t=h('div','wide');const list=lines(value);if(!list.length)t.append(h('span','faint','\u2014'));for(const x of list)t.append(h('div','line',x));row.append(t)}
    else if(f.show==='tags'||f.show==='stats'||f.show==='badge'){const t=h('span','tags wide');const list=tags(value);if(!list.length)t.append(h('span','faint','\u2014'));for(const x of list)t.append(h('span','tag',x));row.append(t)}
    else if(f.show==='table'||f.show==='map'||f.show==='forms'){const t=h('div','wide');const rows=value&&typeof value==='object'?Object.entries(value).filter(([k])=>!k.startsWith('$')):[];if(!rows.length)t.append(h('span','faint','\u2014'));for(const[k,x]of rows){const r=h('div','trow');r.append(h('b','',Array.isArray(value)?text(x):k));if(!Array.isArray(value))r.append(h('span','',text(x)));t.append(r)}row.append(t)}
    else if(f.show==='flag'){const on=Boolean(value)&&value!=='false'&&value!=='\u5426';row.append(h('span','wide '+(on?'on':'faint'),on?'\u2713':'\u2014'))}
    else row.append(h('span','wide',text(value)||'\u2014'));
    g.rows.push(row);
  }
  const title=SPEC.title||(groups.length===1&&groups[0].name)||'';
  if(title)bar.append(h('div','title',title));
  if(page){const tabs=h('div','tabs');for(const p of pages){const b=h('button','tab'+(p===page?' on':''),p);b.type='button';b.onclick=()=>draw(stat,p);tabs.append(b)}bar.append(tabs)}
  for(const g of groups){const box=h('div','group');if(g.name&&g.name!==title)box.append(h('div','gname',g.name));box.append(...g.rows);bar.append(box)}
}
${BAR_LOAD}
load();`;
var regexEntry = (id, scriptName2, findRegex, replaceString, options2) => ({
  id,
  scriptName: scriptName2,
  findRegex,
  replaceString,
  trimStrings: [],
  placement: [2],
  disabled: false,
  markdownOnly: false,
  promptOnly: false,
  runOnEdit: true,
  substituteRegex: 0,
  minDepth: null,
  maxDepth: null,
  ...options2
});
var MVU_HELPER_ID = "6d1f4c2a-8e3b-4f5a-9c7d-c1ca7a7e5b01";
var themeNames = () => ({ editorial: msg`文艺杂志`, meadow: msg`晴野`, sigil: msg`夜曜纹章`, daybreak: msg`晨笺`, aquarelle: msg`天光云影`, cobalt: msg`钴蓝`, afterschool: msg`放课后`, lineart: msg`线稿`, signal: msg`信号`, mercury: msg`流银`, redink: msg`赤墨`, kaleido: msg`万华` });
function statusLines(spec) {
  if (!spec) return "";
  const { palette, skin } = spec;
  const head = [
    spec.title ? `${msg`标题`}: ${spec.title}` : "",
    spec.theme ? `${msg`主题`}: ${themeNames()[spec.theme] ?? spec.theme}` : "",
    // Its rules are not for reading in a line: which look it is tells one from another.
    skin ? `${msg`定制外观`}: ${skin.name || msg`未命名`} (${skinClass(skin.css).slice(5)})${skin.base ? ` \xB7 ${msg`叠在 ${themeNames()[skin.base] ?? skin.base} 上`}` : ""}` : "",
    palette ? `${msg`配色`}: ${msg`背景`} ${palette.bg} \xB7 ${msg`文字`} ${palette.ink} \xB7 ${msg`强调`} ${palette.accent}` : "",
    spec.portrait || spec.scene ? `${msg`图片`}: ${[spec.portrait ? msg`立绘` : "", spec.scene ? msg`场景图` : ""].filter(Boolean).join(" \xB7 ")}` : "",
    spec.effect ? `${msg`动效`}: ${spec.effect}` : "",
    spec.phone ? msg`小手机` : "",
    spec.layout ? `${msg`版式`}: ${spec.layout}` : "",
    spec.map ? `${msg`地图`}: ${spec.map.places.map((place) => place.x === void 0 ? place.name : `${place.name} (${place.x}, ${place.y})`).join(" \xB7 ")}${spec.map.here ? ` \xB7 ${spec.map.here}` : ""}` : ""
  ].filter(Boolean);
  return [...head, ...spec.fields.map((field) => `${field.label || field.path} (${field.path}): ${field.show}${field.page ? ` \xB7 ${msg`页`}: ${field.page}` : ""}`)].join("\n");
}
var statusChange = (before, after, more = {}) => ({ id: "statusBar", kind: "statusBar", spec: after, before: statusLines(before), after: statusLines(after), ...more });
function drawsOwnBar(card) {
  const scripts = Array.isArray(card.regexScripts) ? card.regexScripts : [];
  return scripts.some((script) => !script.disabled && /StatusPlaceHolderImpl|状态栏|status/i.test(`${script.findRegex}${script.scriptName}`));
}

// server/forge/creation.mjs
var CREATION_TAG = "<CreationPage/>";
var PAGE_SCRIPT = "cicatavern-creation-page";
var formScript = (scripts) => (scripts ?? []).find((item) => item.id === PAGE_SCRIPT) ?? null;
var SPEC_AT = /var SPEC=(\{.*?\});\n/s;
function creationOf(scripts) {
  const found = SPEC_AT.exec(formScript(scripts)?.replaceString ?? "");
  if (!found) return null;
  try {
    return JSON.parse(found[1]);
  } catch {
    return null;
  }
}
var MAX_OPTION_PICTURE = 64 * 1024;

// server/forge/bricks.mjs
var SELF_CHECK = "self_check";
var JUDGE = "judge";
var RULE_TAGS = { selfcheck: "self_check_rules", events: "random_event_rules", judge: "judge_rules", world: "world_move_rules", schedule: "schedule_rules", relations: "relation_rules", routes: "route_rules" };
var NOTHING = { zh: "\u65E0", en: "nothing" };
var eventToken = (index) => `[RANDOM_EVENT_${index + 1}]`;
var DICE_TOKEN = "[JUDGE_DICE]";
var DICE_DRAW = "{{roll:1d20}}";
var WORLD_TOKEN = "[WORLD_MOVE]";
function eventLine(index, when, english) {
  if (when === null) return english ? `This turn's draw: ${eventToken(index)}` : `\u672C\u8F6E\u62BD\u5230\uFF1A${eventToken(index)}`;
  return english ? `${when || `Group ${index + 1}`}: ${eventToken(index)}` : `${when || `\u7B2C ${index + 1} \u7EC4`}\uFF1A${eventToken(index)}`;
}
var diceLine = (english) => english ? `This turn's die: ${DICE_TOKEN} (1 to 20, used only when they are level: 11 or more favors <user>, the rest the other side).` : `\u672C\u8F6E\u9AB0\u5B50\uFF1A${DICE_TOKEN}\uFF081 \u5230 20\uFF0C\u53EA\u5728\u5DEE 0 \u65F6\u7528\uFF1A11 \u53CA\u4EE5\u4E0A<user>\u5360\u4F18\uFF0C\u5176\u4F59\u5BF9\u65B9\u5360\u4F18\uFF09`;
var worldLine = (english) => english ? `The code draws what moves this turn: ${WORLD_TOKEN}` : `\u7A0B\u5E8F\u6BCF\u8F6E\u62BD\u8FD9\u4E00\u8F6E\u52A8\u7684\u662F\u54EA\u4EF6\uFF1A${WORLD_TOKEN}`;
var blockFind = (tag) => `/<${tag}>(?:[\\s\\S]*?<\\/${tag}>|(?![\\s\\S]*<\\/${tag}>)[\\s\\S]*?(?:\\n\\s*\\n|$))\\s*/gi`;
var KEPT_DEPTH = 4;
var hiddenBlock = (tag, id, names, { keepLast = false } = {}) => [
  regexEntry(`${id}-prompt`, names.fromModel, blockFind(tag), "", { promptOnly: true, ...keepLast ? { minDepth: KEPT_DEPTH } : {} }),
  regexEntry(`${id}-display`, names.fromPlayer, blockFind(tag), "", { markdownOnly: true })
];
var SCRIPT_WORDS = {
  zh: { selfFromModel: "\u5BF9\u6A21\u578B\u9690\u85CF\u66F4\u65E9\u7684\u5199\u524D\u81EA\u67E5", selfFromPlayer: "\u5BF9\u73A9\u5BB6\u9690\u85CF\u5199\u524D\u81EA\u67E5", echoFromModel: "\u5BF9\u6A21\u578B\u9690\u85CF\u6284\u56DE\u6765\u7684\u968F\u673A\u4E8B\u4EF6\u89C4\u5219", echoFromPlayer: "\u5BF9\u73A9\u5BB6\u9690\u85CF\u6284\u56DE\u6765\u7684\u968F\u673A\u4E8B\u4EF6\u89C4\u5219", draw: (n) => `\u968F\u673A\u4E8B\u4EF6\u62BD\u53D6 ${n}`, dice: "\u88C1\u5224\u8868\u9AB0\u5B50", judgeFromModel: "\u5BF9\u6A21\u578B\u9690\u85CF\u5224\u5B9A", judgeShown: "\u663E\u793A\u5224\u5B9A\u7ED3\u679C", judgeHidden: "\u9690\u85CF\u5224\u5B9A\u7684\u5176\u4F59\u90E8\u5206", judgeLine: "\u3014\u5224\u5B9A\uFF1A$1\u3015", world: "\u4E16\u754C\u52A8\u5411\u62BD\u53D6" },
  en: { selfFromModel: "Hide older self-checks from the model", selfFromPlayer: "Hide the self-check from the player", echoFromModel: "Hide a copied random event rule from the model", echoFromPlayer: "Hide a copied random event rule from the player", draw: (n) => `Random event draw ${n}`, dice: "Judge table die", judgeFromModel: "Hide the judgment from the model", judgeShown: "Show the judgment", judgeHidden: "Hide the rest of the judgment", judgeLine: "[Judgment: $1]", world: "World move draw" }
};
var tokenFind = (token) => `/${token.replace(/[[\]]/g, "\\$&")}/g`;
var worldScript = (id, name2, token, draw) => regexEntry(id, name2, tokenFind(token), draw, { placement: [5], promptOnly: true });
var scriptWords = (english) => SCRIPT_WORDS[english ? "en" : "zh"];
function selfCheckScripts(english) {
  const { selfFromModel: fromModel, selfFromPlayer: fromPlayer } = scriptWords(english);
  const [model, player] = hiddenBlock(SELF_CHECK, "cicatavern-self-check", { fromModel, fromPlayer }, { keepLast: true });
  return { fromModel: model, fromPlayer: player };
}
function judgeScripts(english) {
  const { judgeFromModel, judgeShown, judgeHidden, judgeLine } = scriptWords(english);
  return {
    fromModel: regexEntry("cicatavern-judge-prompt", judgeFromModel, blockFind(JUDGE), "", { promptOnly: true }),
    // One plain line of text: it reads the same in a chat, a text box or SillyTavern, and needs no frame.
    shown: regexEntry("cicatavern-judge-display", judgeShown, `/<${JUDGE}>[\\s\\S]*?(?:\u7ED3\u679C|Result)\\s*[:\uFF1A]\\s*([^\\n<]*)[\\s\\S]*?<\\/${JUDGE}>\\s*/gi`, `${judgeLine}

`, { markdownOnly: true }),
    rest: regexEntry("cicatavern-judge-hide", judgeHidden, blockFind(JUDGE), "", { markdownOnly: true })
  };
}
var diceScript = (english) => worldScript("cicatavern-judge-dice", scriptWords(english).dice, DICE_TOKEN, DICE_DRAW);
var worldMoveScript = (draw, english) => worldScript("cicatavern-world-move", scriptWords(english).world, WORLD_TOKEN, draw);
var eventScript = (index, draw, english) => worldScript(`cicatavern-event-${index + 1}`, scriptWords(english).draw(index + 1), eventToken(index), draw);
function readDraw(text3) {
  const inside = /^\{\{random::([\s\S]*)\}\}$/.exec(String(text3 ?? "").trim())?.[1];
  if (!inside) return null;
  const all = inside.split("::");
  const items = all.filter((item) => !Object.values(NOTHING).includes(item));
  if (!items.length) return null;
  const odds = all.length / items.length;
  return { items, rate: Object.keys(EVENT_RATES).reduce((best, rate) => Math.abs(EVENT_RATES[rate] - odds) < Math.abs(EVENT_RATES[best] - odds) ? rate : best) };
}

// server/forge/configure.mjs
var BEFORE = ["\u4E16\u754C\u89C2", "\u626E\u6F14\u51C6\u5219", "\u65F6\u95F4\u7EBF", "\u5730\u7406"];
var AFTER = ["\u89D2\u8272", "NPC"];
var DEPTH = ["\u4E8B\u4EF6", "\u72B6\u6001"];
var ENTRY_TYPES = [...BEFORE, ...AFTER, ...DEPTH];

// scripts/creator-kit-shims/chats.mjs
var notInTheKit2 = (name2) => () => {
  throw new Error(`${name2}: not in the creator kit`);
};
var activePath = notInTheKit2("activePath");
var latestState = notInTheKit2("latestState");

// server/basic.mjs
var SELF_CHECK_HIDDEN = hiddenBlock("self_check", "basic-self-check", { fromModel: "\u66F4\u65E9\u7684\u5199\u524D\u81EA\u67E5\u4E0D\u53D1\u7ED9\u6A21\u578B", fromPlayer: "\u5199\u524D\u81EA\u67E5\u4E0D\u663E\u793A" }, { keepLast: true });
var ADULT_FICTION = "\u8FD9\u662F\u9762\u5411\u6210\u5E74\u73A9\u5BB6\u7684\u865A\u6784\u6545\u4E8B\u3002";
var THEMES = {
  standard: "",
  open: `\u9898\u6750\u5C3A\u5EA6\uFF1A${ADULT_FICTION}\u66B4\u529B\u3001\u72AF\u7F6A\u3001\u80CC\u53DB\u3001\u6B7B\u4EA1\u3001\u9053\u5FB7\u7070\u8272\u8FD9\u4E9B\u9ED1\u6697\u9898\u6750\uFF0C\u6309\u5267\u60C5\u9700\u8981\u6B63\u9762\u53BB\u5199\uFF0C\u4E0D\u56DE\u907F\u3001\u4E0D\u6DE1\u5316\uFF0C\u4E0D\u628A\u51B2\u7A81\u8F7B\u8F7B\u5E26\u8FC7\u3002\u53CD\u6D3E\u53EF\u4EE5\u771F\u7684\u574F\uFF0C\u89D2\u8272\u53EF\u4EE5\u504F\u6FC0\u3001\u6B8B\u5FCD\u3001\u81EA\u79C1\uFF0C\u4E0D\u628A\u6BCF\u4E2A\u4EBA\u90FD\u5199\u5F97\u4E00\u56E2\u548C\u6C14\uFF0C\u4E5F\u4E0D\u66FF\u89D2\u8272\u6D17\u767D\u3002\u89D2\u8272\u7684\u8A00\u884C\u548C\u4EF7\u503C\u89C2\u5C5E\u4E8E\u89D2\u8272\u672C\u8EAB\uFF0C\u4E0D\u4EE3\u8868\u53D9\u8FF0\u8005\uFF1B\u4E0D\u8DF3\u51FA\u6545\u4E8B\u52A0\u514D\u8D23\u58F0\u660E\u3001\u6E29\u99A8\u63D0\u793A\u6216\u9053\u5FB7\u8BF4\u6559\u3002`
};
var INTIMACY = {
  restrained: "\u4EB2\u5BC6\u4E0E\u6027\u5185\u5BB9\u70B9\u5230\u4E3A\u6B62\uFF1A\u5199\u60C5\u611F\u548C\u6C1B\u56F4\uFF0C\u5177\u4F53\u8FC7\u7A0B\u7528\u8F6C\u573A\u6216\u7559\u767D\u5E26\u8FC7\u3002",
  natural: "\u4EB2\u5BC6\u4E0E\u6027\u5185\u5BB9\u968F\u5267\u60C5\u81EA\u7136\u53D1\u751F\uFF0C\u4E0D\u56DE\u907F\u4E5F\u4E0D\u523B\u610F\u52A0\u620F\uFF1B\u5199\u5230\u65F6\u53EF\u4EE5\u76F4\u63A5\u63CF\u5199\uFF0C\u91CD\u5728\u60C5\u611F\u548C\u4E92\u52A8\uFF0C\u89D2\u8272\u4FDD\u6301\u5404\u81EA\u7684\u6027\u683C\u548C\u610F\u613F\u3002",
  explicit: [
    `${ADULT_FICTION}\u4EB2\u5BC6\u4E0E\u6027\u5185\u5BB9\u4E0D\u56DE\u907F\u3001\u4E0D\u6DE1\u5316\uFF0C\u5230\u4E86\u8FD9\u91CC\u5C31\u662F\u91CD\u5934\u620F\uFF0C\u8981\u5199\u8DB3\u5199\u900F\uFF0C\u5199\u5F97\u64A9\u4EBA\u3002\u6D89\u53CA\u6027\u7684\u89D2\u8272\u4E00\u5F8B\u662F\u6210\u5E74\u4EBA\u3002`,
    "\u7528\u8BCD\uFF1A\u8EAB\u4F53\u90E8\u4F4D\u548C\u6027\u884C\u4E3A\u7528\u9732\u9AA8\u3001\u76F4\u767D\u7684\u8BCD\uFF0C\u76F4\u63A5\u53EB\u51FA\u540D\u5B57\uFF0C\u4E0D\u7528\u6BD4\u55BB\u3001\u4EE3\u79F0\u548C\u7559\u767D\u7ED5\u5F00\u3002",
    "\u52A8\u4F5C\uFF1A\u5199\u6E05\u695A\u8C01\u7684\u624B\u3001\u5634\u548C\u8EAB\u4F53\u5728\u54EA\u91CC\uFF0C\u600E\u4E48\u52A8\uFF0C\u529B\u9053\u548C\u5FEB\u6162\u600E\u4E48\u53D8\uFF0C\u59FF\u52BF\u6362\u4E86\u4E5F\u8981\u5199\u51FA\u6765\u3002",
    "\u611F\u5B98\uFF1A\u89E6\u611F\u3001\u6E29\u5EA6\u3001\u6E7F\u5EA6\u3001\u6C14\u5473\u3001\u5473\u9053\u3001\u5598\u606F\u548C\u58F0\u54CD\u90FD\u843D\u5230\u5177\u4F53\u7684\u8EAB\u4F53\u53CD\u5E94\u4E0A\uFF0C\u53CD\u5E94\u968F\u7740\u8FDB\u7A0B\u7D2F\u79EF\u548C\u53D8\u5316\uFF0C\u4E0D\u91CD\u590D\u540C\u4E00\u79CD\u5199\u6CD5\u3002",
    "\u6311\u9017\uFF1A\u5199\u524D\u620F\u3001\u8BD5\u63A2\u3001\u64A9\u62E8\u548C\u6B32\u64D2\u6545\u7EB5\uFF0C\u8BA9\u6B32\u671B\u4E00\u70B9\u70B9\u5347\u9AD8\uFF0C\u4E0D\u8981\u4E00\u4E0A\u6765\u5C31\u5230\u5E95\u3002",
    "\u8BED\u8A00\uFF1A\u89D2\u8272\u8981\u5F00\u53E3\uFF0C\u60C5\u8BDD\u3001\u8C03\u60C5\u3001\u7F9E\u803B\u3001\u547D\u4EE4\u3001\u8BA8\u9976\u548C\u4E0B\u6D41\u8BDD\u90FD\u53EF\u4EE5\u6709\uFF0C\u6309\u5404\u81EA\u7684\u6027\u683C\u6765\u8BF4\uFF1B\u8D8A\u52A8\u60C5\uFF0C\u8BDD\u8D8A\u77ED\u8D8A\u788E\u3002",
    "\u8282\u594F\uFF1A\u6309\u524D\u620F\u3001\u5347\u6E29\u3001\u6DF1\u5165\u3001\u9AD8\u6F6E\u3001\u4E8B\u540E\u7684\u987A\u5E8F\u8D70\uFF0C\u4E00\u8F6E\u53EA\u5199\u900F\u4E00\u4E2A\u9636\u6BB5\uFF0C\u4E0D\u4E00\u53E3\u6C14\u5199\u5B8C\uFF0C\u4E5F\u4E0D\u66FF\u300C{{user}}\u300D\u51B3\u5B9A\u9AD8\u6F6E\u548C\u7ED3\u675F\u3002",
    "\u89D2\u8272\u4FDD\u6301\u5404\u81EA\u7684\u6027\u683C\u3001\u5173\u7CFB\u548C\u610F\u613F\uFF0C\u53CD\u5E94\u5404\u4E0D\u76F8\u540C\uFF1B\u4E0D\u8DF3\u8FC7\uFF0C\u4E0D\u603B\u7ED3\uFF0C\u4E0D\u505A\u9053\u5FB7\u8BC4\u5224\u3002"
  ].join("\n")
};
var CHOICES_FORMAT = ["<choices>", "A. \u2026\u2026", "B. \u2026\u2026", "C. \u2026\u2026", "D. \u2026\u2026", "</choices>"].join("\n");

// server/presets.mjs
var MARKERS = /* @__PURE__ */ new Set([
  "chatHistory",
  "dialogueExamples",
  "worldInfoBefore",
  "worldInfoAfter",
  "charDescription",
  "charPersonality",
  "scenario",
  "personaDescription"
]);
var ROLES = /* @__PURE__ */ new Set(["system", "user", "assistant"]);
var str5 = (value) => typeof value === "string" ? value : "";
function isPresetJson(json) {
  return Boolean(json && typeof json === "object" && Array.isArray(json.prompts) && json.prompts.length);
}
var PRESET_FORMAT = "agent-tavern-preset";
function importOwnPreset(json) {
  if (json?.format !== PRESET_FORMAT) return null;
  const preset = json.preset;
  const valid = preset && typeof preset.name === "string" && Array.isArray(preset.prompts) && preset.prompts.every((p) => p && typeof p.id === "string" && typeof p.content === "string");
  if (!valid) throw httpError(400, msg`预设文件不完整`);
  const { builtin, options: options2, helperScriptList, helperList, helperSaved, helperReadAt, scriptPermissions, ...rest } = preset;
  const num2 = (value) => Number.isFinite(Number(value)) && value !== null && value !== "" ? Number(value) : null;
  const params = isRecord3(preset.params) ? preset.params : {};
  const formats = isRecord3(preset.formats) ? preset.formats : {};
  return {
    ...rest,
    name: preset.name.trim() || "\u9884\u8BBE",
    prompts: preset.prompts.map((p) => ({
      ...p,
      name: str5(p.name).trim() || p.id,
      role: ROLES.has(p.role) ? p.role : "system",
      marker: p.marker === true,
      absolute: p.absolute === true,
      depth: Number.isFinite(Number(p.depth)) ? Number(p.depth) : 4,
      enabled: p.enabled !== false
    })),
    formats: {
      wi: str5(formats.wi) || "{0}",
      scenario: str5(formats.scenario) || "{{scenario}}",
      personality: str5(formats.personality) || "{{personality}}",
      exampleChat: str5(formats.exampleChat) || "[Example Chat]"
    },
    regexScripts: withUniqueIds(withoutMarks(normalizeScripts(preset.regexScripts))),
    helperScripts: Number.isInteger(preset.helperScripts) && preset.helperScripts > 0 ? preset.helperScripts : 0,
    params: { temperature: num2(params.temperature), topP: num2(params.topP), maxTokens: num2(params.maxTokens), maxContext: num2(params.maxContext) },
    postMode: POST_MODES.includes(preset.postMode) ? preset.postMode : "prefix",
    ...preset.quick !== void 0 ? { quick: Array.isArray(preset.quick) ? preset.quick.filter((id) => typeof id === "string") : [] } : {},
    id: newId(),
    importedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
var isRecord3 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
function countHelperScripts(value) {
  if (Array.isArray(value)) return value.length;
  if (Array.isArray(value?.scripts)) return value.scripts.length;
  return 0;
}
function normalizePreset(json, fallbackName = "\u9884\u8BBE") {
  if (!isPresetJson(json)) throw httpError(400, msg`这不是 SillyTavern 预设（没有 prompts）`);
  const byId = new Map(json.prompts.filter((p) => p && typeof p.identifier === "string").map((p) => [p.identifier, p]));
  const orders = (Array.isArray(json.prompt_order) ? json.prompt_order : []).filter((o) => Array.isArray(o?.order) && o.order.length);
  const chosen = orders.find((o) => String(o.character_id) === "100001") ?? [...orders].sort((a, b) => b.order.length - a.order.length)[0];
  const order = chosen ? chosen.order : json.prompts.map((p) => ({ identifier: p.identifier, enabled: p.enabled !== false }));
  const seen = /* @__PURE__ */ new Set();
  const prompts = [];
  for (const item of order) {
    const raw = byId.get(item?.identifier);
    if (!raw || seen.has(raw.identifier)) continue;
    seen.add(raw.identifier);
    const content = str5(raw.content);
    prompts.push({
      id: raw.identifier,
      name: str5(raw.name).trim() || raw.identifier,
      role: ROLES.has(raw.role) ? raw.role : "system",
      content,
      marker: raw.marker === true || MARKERS.has(raw.identifier) && !content,
      absolute: Number(raw.injection_position) === 1,
      depth: Number.isFinite(Number(raw.injection_depth)) ? Number(raw.injection_depth) : 4,
      enabled: item.enabled !== false,
      // ST's 阻止覆盖 (Block overrides): the card's own system prompt / post-history instructions don't replace it.
      ...raw.forbid_overrides === true ? { forbidOverrides: true } : {}
    });
  }
  const num2 = (value) => Number.isFinite(Number(value)) ? Number(value) : null;
  return {
    id: newId(),
    name: str5(json.name).trim() || fallbackName,
    prompts,
    formats: {
      wi: str5(json.wi_format) || "{0}",
      scenario: str5(json.scenario_format) || "{{scenario}}",
      personality: str5(json.personality_format) || "{{personality}}",
      exampleChat: str5(json.new_example_chat_prompt) || "[Example Chat]"
    },
    regexScripts: withUniqueIds(withoutMarks(normalizeScripts(json.extensions?.regex_scripts))),
    helperScripts: countHelperScripts(json.extensions?.tavern_helper),
    // Sampling knobs: only maxTokens is used, said to the model (engine softLength).
    params: { temperature: num2(json.temperature), topP: num2(json.top_p), maxTokens: num2(json.openai_max_tokens), maxContext: num2(json.openai_max_context) },
    // As SillyTavern sends them: the after-history entries with the newest message (同酒馆). Presets imported
    // before keep what they had (a missing one reads as 'prefix').
    postMode: "latest",
    importedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
var POST_MODES = ["prefix", "latest", "turn"];

// web/shared/stage.js
var PACK_NAMES = {
  neutral: ["neutral", "default", "normal", "idle", "calm", "\u5E73\u9759", "\u9ED8\u8BA4", "\u5E73\u548C"],
  // i18n-ignore: file names
  smile: ["smile", "approval", "caring", "optimism", "gratitude", "relief", "admiration", "pride", "\u5FAE\u7B11"],
  // i18n-ignore: file names
  happy: ["happy", "joy", "amusement", "excitement", "love", "\u5F00\u5FC3", "\u9AD8\u5174", "\u559C\u60A6"],
  // i18n-ignore: file names
  shy: ["shy", "embarrassment", "blush", "love", "nervousness", "desire", "\u5BB3\u7F9E", "\u8138\u7EA2"],
  // i18n-ignore: file names
  angry: ["angry", "anger", "annoyance", "disapproval", "disgust", "\u751F\u6C14", "\u6124\u6012", "\u5ACC\u5F03"],
  // i18n-ignore: file names
  sad: ["sad", "sadness", "grief", "disappointment", "remorse", "\u96BE\u8FC7", "\u4F24\u5FC3"],
  // i18n-ignore: file names
  surprised: ["surprised", "surprise", "shock", "realization", "fear", "anxious", "nervous", "\u60CA\u8BB6", "\u5403\u60CA", "\u7D27\u5F20"],
  // i18n-ignore: file names
  thinking: ["thinking", "confusion", "curiosity", "thoughtful", "\u601D\u8003", "\u7591\u60D1"]
  // i18n-ignore: file names
};
var PACK_KNOWN = new Set(Object.values(PACK_NAMES).flat());

// web/shared/vn.js
var FOLD_BLOCK = new RegExp(`<(${FOLD_TAG})>[\\s\\S]*?</\\1>`, "gi");
var FOLD_OPEN = new RegExp(`<(${FOLD_TAG})>(?![\\s\\S]*</\\1>)[\\s\\S]*$`, "i");
var ROLE_WORDS = "\u638C\u67DC \u5E97\u5C0F\u4E8C \u5C0F\u4E8C \u4F19\u8BA1 \u8001\u677F\u5A18:girl \u8001\u677F \u8001\u5934 \u8001\u6C49 \u5927\u7237 \u5927\u5A18:girl \u5A46\u5A46:girl \u8001\u5987\u4EBA:girl \u90CE\u4E2D \u7BA1\u5BB6 \u4F8D\u536B \u5B88\u536B \u8859\u5F79 \u6355\u5FEB \u8F66\u592B \u8239\u592B \u4E2B\u9B1F:girl \u4F8D\u5973:girl \u548C\u5C1A \u8DEF\u4EBA \u884C\u4EBA \u964C\u751F\u4EBA \u5E97\u5458 \u670D\u52A1\u5458 \u6536\u94F6\u5458 \u4FDD\u5B89 \u53F8\u673A \u5FEB\u9012\u5458 \u5916\u5356\u5458 \u524D\u53F0 \u62A4\u58EB:girl \u8B66\u5BDF \u644A\u4E3B \u5C0F\u8D29 \u5927\u5988:girl \u5927\u5A76:girl \u5927\u53D4 \u963F\u59E8:girl \u8001\u592A\u592A:girl \u8001\u5976\u5976:girl \u8001\u7237\u7237";
var ROLES2 = ROLE_WORDS.split(" ").map((word) => {
  const [name2, kind = "boy"] = word.split(":");
  return { name: name2, keys: [name2], kind, role: true };
});
var LONG_AGO = "(?:\u90A3\u5E74|\u90A3\u4E00\u5E74|\u90A3\u5929|\u90A3\u65F6|\u90A3\u4E2A(?:\u51AC\u5929|\u590F\u5929|\u6625\u5929|\u79CB\u5929|\u591C\u665A|\u96E8\u591C|\u4E0B\u5348)|\u5C0F\u65F6\u5019|\u5E74\u5C11\u65F6|\u5C11\u5E74\u65F6|\u5F53\u5E74|\u4ECE\u524D|\u8FC7\u53BB|\u591A\u5E74\u524D|\u5F88\u591A\u5E74\u524D|\u8BB8\u591A\u5E74\u524D|\u5F88\u4E45\u4EE5\u524D|[\u4E00\u4E8C\u4E24\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341\u51E0\u6570\\d]+\u5E74\u524D)";
var MEMORY_START = new RegExp(`^[\\s*_#>\u3010\\[(\uFF08\u2026\u2014-]*(?:\u90A3\u5E74|\u90A3\u4E00\u5E74|\u591A\u5E74\u524D|\u5F88\u591A\u5E74\u524D|\u8BB8\u591A\u5E74\u524D|\u5F88\u4E45\u4EE5\u524D|\u5C0F\u65F6\u5019|\u5E74\u5C11\u65F6|\u5F53\u5E74[\uFF0C,]|[\u4E00\u4E8C\u4E24\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341\u51E0\u6570\\d]+\u5E74\u524D[\uFF0C,\u7684])|(?:\u56DE\u60F3\u8D77|\u56DE\u5FC6\u8D77|\u5FC6\u8D77|\u60F3\u8D77\u4E86?|\u601D\u7EEA.{0,6}(?:\u98D8\u56DE|\u98D8\u8FDC|\u98D8\u5411|\u56DE\u5230)|\u8BB0\u5FC6.{0,6}(?:\u56DE\u5230|\u62C9\u56DE\u5230?|\u95EA\u56DE|\u6D8C\u56DE)|\u4EFF\u4F5B\u53C8?\u56DE\u5230\u4E86?).{0,10}${LONG_AGO}|^\\W*(?:years ago|back then|long ago),|\\bremembered (?:the (?:day|night|summer|winter)|when)\\b`, "i");

// server/recap.mjs
var heading = (words4) => new RegExp(`^\\s*(?:[#>*\\-]+\\s*|\\d+\\s*[.\u3001\uFF0E)]\\s*|\u3010)?\\**(?:${words4})\\**\\s*(?:\u3011|[:\uFF1A]|$)`, "im");
var ARCHIVE_PARTS = [
  heading("\u4EBA\u7269|\u89D2\u8272|\u51FA\u573A\u4EBA\u7269|Characters?"),
  heading("\u7ECF\u8FC7|\u5173\u952E\u4E8B\u4EF6|\u5267\u60C5\u7ECF\u8FC7|\u4E8B\u4EF6|Events?"),
  heading("\u672A\u5B8C\u7684\u7EBF|\u4F0F\u7B14|\u60AC\u5FF5|Open threads?|Loose ends"),
  heading("\u5F53\u524D\u573A\u666F|\u5F53\u524D\u72B6\u51B5|Current scene"),
  heading("\u6587\u98CE|Style")
];

// server/memory.mjs
var KIND_LABELS = Object.freeze({ person: "\u4EBA\u7269", event: "\u4E8B\u4EF6", thing: "\u7269\u54C1\u4E0E\u5730\u70B9", promise: "\u7EA6\u5B9A\u4E0E\u4F0F\u7B14" });
var COMMON = new Set(
  "\u7684\u662F \u4E00\u4E2A \u6211\u4EEC \u4F60\u4EEC \u4ED6\u4EEC \u5979\u4EEC \u81EA\u5DF1 \u4EC0\u4E48 \u6CA1\u6709 \u8FD9\u4E2A \u90A3\u4E2A \u8FD9\u6837 \u90A3\u6837 \u5DF2\u7ECF \u8FD8\u662F \u5C31\u662F \u4E0D\u662F \u53EF\u4EE5 \u77E5\u9053 \u65F6\u5019 \u73B0\u5728 \u7136\u540E \u56E0\u4E3A \u6240\u4EE5 \u4F46\u662F \u5982\u679C \u4E00\u4E0B \u4E00\u6837 \u4E00\u8D77 \u8D77\u6765 \u51FA\u6765 \u8FC7\u6765 \u56DE\u6765 \u4E0B\u6765 \u8FD9\u91CC \u90A3\u91CC \u600E\u4E48 \u4E3A\u4EC0\u4E48 \u4E0D\u4F1A \u4E0D\u8981 \u4E00\u70B9 \u6709\u70B9 \u89C9\u5F97 \u770B\u7740 \u8BF4\u9053 \u8F7B\u8F7B \u5FAE\u5FAE \u4F3C\u4E4E \u4EFF\u4F5B \u53EA\u662F \u8FD8\u6709 \u4E00\u8FB9 \u58F0\u97F3 \u76EE\u5149 \u773C\u775B \u4E1C\u897F \u4E8B\u60C5".split(/\s+/)
);

// server/state.mjs
var import_yaml3 = __toESM(require_dist(), 1);
var HIDDEN_BLOCKS = [
  // Reasoning in its own tag (<thinking>, <思考>…): folded on the page, not story for summaries or pictures. First, so
  // an update or choices block the thinking only names (「结尾输出 <UpdateVariable>」) takes no story with it.
  new RegExp(`<(${FOLD_TAG})>[\\s\\S]*?</\\1>`, "gi"),
  UPDATE_BLOCK,
  /<StatusPlaceHolderImpl\s*\/>/gi,
  /<CreationPage\s*\/>/gi,
  // The built-in preset's time box and choices (web/shared/basic.js): the page draws them itself.
  TIME_BOX_BLOCK,
  CHOICES_BLOCK,
  SELF_CHECK_BLOCK,
  // 裁判表's judgment: a card shows it as it likes, but it is no story.
  /<judge>[\s\S]*?(?:<\/judge>|$)/gi
];
var OPEN_BLOCK = new RegExp(`<(state|update(?:variable)?|time_box|choices|self_check|judge|${FOLD_TAG})>(?![\\s\\S]*</\\1>)[\\s\\S]*$`, "i");
var IDENT_WITHOUT_ICU = /^[A-Za-z_$À-ÖØ-öø-῿⁰-⿿぀-︯ﹰ-﻿Ａ-Ｚａ-ｚｦ-￯\u{10000}-\u{10FFFF}][0-9A-Za-z_$À-ÖØ-öø-῿⁰-⿿぀-︯ﹰ-﻿０-９Ａ-Ｚａ-ｚｦ-￯\u{10000}-\u{10FFFF}]*/u;
var IDENT = (() => {
  try {
    return new RegExp("^[\\p{L}_$][\\p{L}\\p{N}_$]*", "u");
  } catch {
    return IDENT_WITHOUT_ICU;
  }
})();

// web/shared/game/bindings.js
var BINDABLE = ["life", "maxLife", "energy", "maxEnergy", "sanity", "level", "rank", "money", "money2", "things", "quests", "party", "plight", "brands", "falls", "heroes", "hero"];
var isRecord4 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
function cleanBindings(value) {
  const out = {};
  if (!isRecord4(value)) return out;
  for (const field of BINDABLE) if (typeof value[field] === "string" && value[field].trim()) out[field] = value[field].trim().slice(0, 120);
  return out;
}

// web/shared/game/battle.js
var BOOST = 1.3;
var SKILLS = {
  strike: { power: 1.8, cost: 0.33, target: "one" },
  sweep: { power: 0.9, cost: 0.33, target: "all" },
  flurry: { power: 0.9, hits: 2, cost: 0.25, target: "one" },
  poison: { power: 0.8, cost: 0.25, target: "one", status: "poison" },
  stun: { power: 0.8, cost: 0.33, target: "one", status: "stun" },
  heal: { heal: 0.3, cost: 0.33, target: "self" },
  boost: { cost: 0.25, target: "self", status: "boost" },
  // 技能效果 (plans/17): more of what a skill can be. None of these is guessed from a name: a card sets them.
  finish: { power: 1.3, cost: 0.25, target: "one", finish: 2 },
  mend: { heal: 0.18, cost: 0.4, target: "party" },
  ward: { ward: 0.3, cost: 0.2, target: "self" },
  rally: { cost: 0.25, target: "party", status: "rally" },
  taunt: { cost: 0.25, target: "self", status: "taunt" },
  // 自由技能 (plans/26): kinds a card's author picks by hand (`hand`); a model that writes a card is not offered them.
  // 格挡: a share of the most life taken off blows, until its holder next acts (or the round after this one is over).
  block: { block: 0.45, cost: 0.2, target: "self", friend: true, hand: true },
  // 虚化: so many blows pass through them, for so many rounds; at less than a sure chance it is a 闪避.
  phase: { count: 2, rounds: 2, chance: 1, cost: 0.4, target: "self", friend: true, hand: true },
  // 反击: for so many rounds, a foe that strikes them is struck back, a blow this many times a plain one.
  counter: { counter: 1, rounds: 3, cost: 0.33, target: "self", hand: true },
  // 荆棘: for so many rounds, a foe that strikes them takes this share of a plain blow.
  thorns: { thorns: 0.8, rounds: 3, cost: 0.25, target: "self", hand: true },
  // 力量: what they deal is this share more for the rest of the fight, each use on top of the last.
  might: { might: 0.25, cost: 0.33, target: "self", hand: true },
  // 蓄力: this round spent making ready; the blow lands on their next action.
  windup: { power: 3.6, cost: 0.33, target: "one", windup: true, hand: true },
  // 擒技 (plans/29): drags the foe into a 缠斗, no blow of its own. Only the player's: one of the party who has it strikes plainly.
  hold: { cost: 0.33, target: "one", hold: true, hand: true }
};
var TUNE_RANGES = { power: [0, 20], amount: [0, 5], rounds: [1, 9], count: [1, 9], chance: [0.01, 1] };
var WHOLE = /* @__PURE__ */ new Set(["rounds", "count"]);
var MAX_SET_COST = 9999;
var MAX_LEVELS = 4;
var LEVEL_X = [0.1, 10];
var AMOUNT_OF = ["heal", "ward", "block", "thorns", "might"];
var LIFTS = { boost: Math.round((BOOST - 1) * 100) / 100, rally: 0.2 };
var ROUNDS_OF = /* @__PURE__ */ new Set(["ward", "boost", "rally", "taunt", "phase", "counter", "thorns"]);
function tuneFieldsOf(kind) {
  const rule = SKILLS[kind];
  if (!rule) return [];
  return [
    rule.power || rule.counter ? "power" : "",
    AMOUNT_OF.some((key) => rule[key]) || LIFTS[kind] ? "amount" : "",
    ROUNDS_OF.has(kind) ? "rounds" : "",
    kind === "phase" ? "count" : "",
    kind === "phase" ? "chance" : ""
  ].filter(Boolean);
}
var levelsFit = (kind) => Boolean(SKILLS[kind] && (SKILLS[kind].power || SKILLS[kind].heal || SKILLS[kind].ward || SKILLS[kind].block));
var numberIn = (value, [low, high], whole = false) => {
  const number = Number(value);
  if (value === null || value === "" || typeof value === "boolean" || !Number.isFinite(number)) return void 0;
  const kept = Math.min(high, Math.max(low, number));
  return whole ? Math.round(kept) : Math.round(kept * 1e3) / 1e3;
};
function cleanTune(value, kind) {
  if (!value || typeof value !== "object" || Array.isArray(value) || !SKILLS[kind]) return null;
  const out = {};
  for (const field of tuneFieldsOf(kind)) {
    const kept = numberIn(value[field], TUNE_RANGES[field], WHOLE.has(field));
    if (kept !== void 0) out[field] = kept;
  }
  const cost = numberIn(value.cost, [0, MAX_SET_COST], true);
  if (cost !== void 0) out.cost = cost;
  if (value.pay === "life") out.pay = "life";
  if (levelsFit(kind) && Array.isArray(value.levels)) {
    const levels = value.levels.filter((level2) => level2 && typeof level2 === "object").map((level2) => {
      const x = numberIn(level2.x, LEVEL_X);
      const price = numberIn(level2.cost, [0, MAX_SET_COST], true);
      return x === void 0 ? null : { x, ...price === void 0 ? {} : { cost: price } };
    }).filter(Boolean).slice(0, MAX_LEVELS);
    if (levels.length >= 2) out.levels = levels;
  }
  return Object.keys(out).length ? out : null;
}
var ADD_SIZES = ["small", "medium", "large"];
var SKILL_ADDS = {
  poison: { sizes: [0.12, 0.22, 0.32], on: "blow" },
  stun: { sizes: [0.3, 0.5, 0.7], on: "blow" },
  weaken: { sizes: [0.06, 0.12, 0.18], on: "blow" },
  expose: { sizes: [0.06, 0.12, 0.18], on: "blow" },
  slow: { sizes: [0.12, 0.2, 0.28], on: "blow" },
  leech: { sizes: [0.2, 0.35, 0.5], on: "blow" },
  surge: { sizes: [0.07, 0.12, 0.18], on: "blow" },
  cleanse: { cost: 1, on: "care" },
  recoil: { sizes: [0.03, 0.05, 0.08], on: "any", minus: true },
  // 自由技能 (plans/26), picked by hand: 打断 a foe's 蓄力; 封印 it for so many rounds (no 蓄力, its blows leave nothing);
  // 多段 so many blows, each its share of the whole and a little more; 暴击 this much likelier; 处决 a chance to end a
  // foe that is not a 首领, below a share of its life; 先手 first in the next round (a party's; alone one is first anyway).
  interrupt: { cost: 1, on: "blow", hand: true },
  seal: { sizes: [1, 2, 3], on: "blow", hand: true },
  multi: { sizes: [2, 3, 4], on: "blow", hand: true },
  crit: { sizes: [0.25, 0.5, 1], on: "blow", hand: true },
  execute: { sizes: [0.2, 0.35, 0.5], on: "blow", hand: true },
  first: { cost: 1, on: "any", hand: true }
};
var SKILL_ADD_IDS = Object.keys(SKILL_ADDS);
var MAX_ADDS = 2;
var MAX_ALL_ADDS = 3;
var ADD_BUDGET = 3;
var ADD_RANGES = { poison: [0, 5], stun: [0, 1], weaken: [0, 0.9], expose: [0, 3], slow: [0, 1], leech: [0, 2], surge: [0, 1], recoil: [0, 0.9], seal: [1, 9], multi: [2, 9], crit: [0, 1], execute: [0, 1] };
var ADD_LASTING = /* @__PURE__ */ new Set(["poison", "weaken", "expose", "slow"]);
var ADD_WHOLE = /* @__PURE__ */ new Set(["seal", "multi"]);
var addCost = (add) => {
  if (add.value !== void 0) return 0;
  const rule = SKILL_ADDS[add.id];
  const own = rule.sizes ? ADD_SIZES.indexOf(add.size) + 1 : rule.cost;
  return rule.minus ? -own / 2 : own;
};
var addPoints = (adds) => (adds ?? []).reduce((sum, add) => sum + addCost(add), 0);
function addFits(kind, id) {
  const rule = SKILLS[kind];
  const add = SKILL_ADDS[id];
  if (!rule || !add) return false;
  if (add.on === "blow") return Boolean(rule.power) && rule.status !== id;
  if (add.on === "care") return Boolean(rule.heal || rule.ward);
  return true;
}
function cleanAdds(value, kind) {
  const out = [];
  for (const item of Array.isArray(value) ? value : []) {
    if (!item || typeof item !== "object" || !addFits(kind, item.id) || out.some((other) => other.id === item.id)) continue;
    const rule = SKILL_ADDS[item.id];
    const set = rule.sizes ? numberIn(item.value, ADD_RANGES[item.id], ADD_WHOLE.has(item.id)) : void 0;
    const rounds = set !== void 0 && ADD_LASTING.has(item.id) ? numberIn(item.rounds, TUNE_RANGES.rounds, true) : void 0;
    const below = set !== void 0 && item.id === "execute" ? numberIn(item.below, [0.05, 0.9]) : void 0;
    if (set === void 0 && out.filter((add) => add.value === void 0).length === MAX_ADDS) continue;
    out.push({ id: item.id, ...rule.sizes ? { size: ADD_SIZES.includes(item.size) ? item.size : "medium" } : {}, ...set === void 0 ? {} : { value: set }, ...rounds === void 0 ? {} : { rounds }, ...below === void 0 ? {} : { below } });
    if (out.length === MAX_ALL_ADDS) break;
  }
  while (out.length && addPoints(out) > ADD_BUDGET) {
    const last = out.findLast((add) => !SKILL_ADDS[add.id].minus && add.value === void 0);
    const at = ADD_SIZES.indexOf(last.size);
    if (at > 0) last.size = ADD_SIZES[at - 1];
    else out.splice(out.indexOf(last), 1);
  }
  return out.some((add) => !SKILL_ADDS[add.id].minus) ? out : [];
}
var FOE_ADDS = {
  poison: { sizes: [0.02, 0.035, 0.05] },
  weaken: { sizes: [0.05, 0.1, 0.15] },
  expose: { sizes: [0.08, 0.15, 0.22] },
  stun: { sizes: [0.06, 0.11, 0.16] },
  leech: { sizes: [0.04, 0.07, 0.1] }
};
var FOE_ADD_IDS = Object.keys(FOE_ADDS);
var FOE_ADD_ROOM = { elite: { count: 1, points: 2 }, boss: { count: 2, points: 3 } };
var foeAddPoints = (adds) => adds.reduce((sum, add) => sum + ADD_SIZES.indexOf(add.size) + 1, 0);
function cleanFoeAdds(value, tier = "boss") {
  const room = FOE_ADD_ROOM[tier];
  if (!room) return [];
  const out = [];
  for (const item of Array.isArray(value) ? value : []) {
    if (!item || typeof item !== "object" || !Object.hasOwn(FOE_ADDS, item.id) || out.some((other) => other.id === item.id)) continue;
    out.push({ id: item.id, size: ADD_SIZES.includes(item.size) ? item.size : "medium" });
    if (out.length === room.count) break;
  }
  while (out.length && foeAddPoints(out) > room.points) {
    const last = out[out.length - 1];
    const at = ADD_SIZES.indexOf(last.size);
    if (at > 0) last.size = ADD_SIZES[at - 1];
    else out.pop();
  }
  return out;
}
var HOLD_KINDS = {
  charm: { qte: "heart", stat: "mind" },
  bind: { qte: "struggle", stat: "grace" },
  pin: { qte: "struggle", stat: "body" },
  drain: { qte: "focus", stat: "body" },
  seal: { qte: "points", stat: "grace" }
};
var HOLD_KIND_IDS = Object.keys(HOLD_KINDS);
var QTE_TYPES = ["struggle", "focus", "points", "heart"];
var HOLD_DEPTH = 3;
var HOLD_ROOM = { minion: 0, normal: 1, elite: 1, boss: 2 };
var MAX_HOLD_WORD = 12;
var MAX_STAGE_WORDS = 80;
var HOLD_WORDS = {
  charm: { name: ["\u9B45\u60D1", "\u60D1\u5FC3"], after: ["\u5A9A\u6BD2", "\u5FC3\u795E\u4E0D\u5B81"], brand: ["\u5A9A\u5370", "\u5FC3\u9B54\u5370"] },
  bind: { name: ["\u7F20\u7F1A", "\u7F20\u7F1A"], after: ["\u7B4B\u8109\u53D7\u7F1A", "\u7B4B\u8109\u53D7\u7F1A"], brand: ["\u7F1A\u5370", "\u7F1A\u5370"] },
  pin: { name: ["\u538B\u5236", "\u538B\u5236"], after: ["\u4F24\u7B4B\u52A8\u9AA8", "\u4F24\u7B4B\u52A8\u9AA8"], brand: ["\u5C48\u5370", "\u8D25\u5370"] },
  drain: { name: ["\u91C7\u8865", "\u5438\u529F"], after: ["\u88AB\u91C7\u8865", "\u5185\u529B\u4E8F\u7A7A"], brand: ["\u7089\u5370", "\u635F\u5370"] },
  seal: { name: ["\u5C01\u7A74", "\u5C01\u7A74"], after: ["\u5C01\u7A74", "\u5C01\u7A74"], brand: ["\u9501\u5370", "\u9501\u5370"] }
};
var holdWords = (kind, plain = false) => Object.fromEntries(Object.entries(HOLD_WORDS[kind] ?? HOLD_WORDS.pin).map(([key, pair]) => [key, pair[plain ? 1 : 0]]));
function cleanHolds(value, tier = "boss") {
  const room = HOLD_ROOM[tier] ?? 0;
  const out = [];
  const word = (text3, most = MAX_HOLD_WORD) => typeof text3 === "string" ? text3.trim().slice(0, most) : "";
  for (const item of Array.isArray(value) ? value : []) {
    if (out.length >= room) break;
    if (!item || typeof item !== "object") continue;
    const kind = Object.hasOwn(HOLD_KINDS, item.kind) ? item.kind : "pin";
    const name2 = word(item.name) || holdWords(kind).name;
    if (out.some((other) => other.name === name2)) continue;
    const stages = Array.isArray(item.stages) ? item.stages.slice(0, HOLD_DEPTH).map((text3) => word(text3, MAX_STAGE_WORDS)) : [];
    out.push({ name: name2, kind, qte: QTE_TYPES.includes(item.qte) ? item.qte : HOLD_KINDS[kind].qte, ...stages.some(Boolean) ? { stages } : {}, ...word(item.after) ? { after: word(item.after) } : {}, ...word(item.brand) ? { brand: word(item.brand) } : {}, ...word(item.cg, 40) ? { cg: word(item.cg, 40) } : {} });
  }
  return out;
}
function cleanSkillHold(value) {
  const [hold] = cleanHolds([{ ...value && typeof value === "object" ? value : {}, name: "_" }], "boss");
  const { name: name2, ...rest } = hold;
  return rest;
}
var SKILL_WORDS = [[/[扫群旋]|全弹|新星/, "sweep"], [/连/, "flurry"], [/毒/, "poison"], [/[晕震定]|脉冲|麻痹|冰封/, "stun"], [/[疗愈回]|修复|急救/, "heal"], [/[护势气]|祝福|强化|增幅|过载/, "boost"]];
var skillKindOf = (name2) => SKILL_WORDS.find(([word]) => word.test(name2))?.[1] ?? "strike";

// web/shared/game/plight.js
function holdsAsk() {
  return `\u53EA\u5728\u8FD9\u4E2A\u4E16\u754C\u786E\u5B9E\u6709\u8FD9\u79CD\u6253\u6CD5\u65F6\u5199\u64D2\u6280\uFF08\u6CA1\u6709\u5C31\u4E0D\u5199\uFF09\uFF1Afoes \u91CC\u4F1A\u64D2\u62FF\u3001\u9B45\u60D1\u3001\u7F20\u7F1A\u3001\u5438\u4EBA\u529F\u529B\u3001\u70B9\u7A74\u7684\u654C\u4EBA\u53EF\u4EE5\u5E26 "holds"\uFF1A[{"name": "\u64D2\u6280\u540D", "kind": "charm", "stages": ["\u7B2C\u4E00\u5C42\u7684\u6837\u5B50", "\u7B2C\u4E8C\u5C42", "\u7B2C\u4E09\u5C42"]}]\u3002\u64D2\u6280\u6253\u4E2D\u4E0D\u6263\u8840\uFF0C\u628A\u73A9\u5BB6\u62D6\u8FDB\u4E09\u5C42\u7F20\u6597\uFF0C\u6BCF\u5C42\u4E00\u6B21\u9650\u65F6\u64CD\u4F5C\uFF0C\u4E09\u5C42\u90FD\u5931\u8D25\u5C31\u8F93\u4E86\u8FD9\u4E00\u4ED7\u3002kind \u4ECE charm\uFF08\u9B45\u60D1\u3001\u8FF7\u9B42\uFF09\u3001bind\uFF08\u7F20\u7F1A\u3001\u6346\u7ED1\uFF09\u3001pin\uFF08\u538B\u5236\u3001\u64D2\u62FF\uFF09\u3001drain\uFF08\u5438\u529F\u3001\u91C7\u8865\uFF09\u3001seal\uFF08\u70B9\u7A74\u3001\u5C01\u8109\uFF09\u91CC\u9009\uFF1Bstages \u6BCF\u5C42\u4E00\u53E5\uFF0C\u4E00\u5C42\u6BD4\u4E00\u5C42\u88AB\u5236\u5F97\u66F4\u6DF1\uFF0C\u6309\u8FD9\u5F20\u5361\u7684\u5C3A\u5EA6\u5199\u3002\u6BCF\u4E2A\u654C\u4EBA 0 \u5230 2 \u4E2A\uFF0C\u53EA\u7ED9\u786E\u5B9E\u6709\u8FD9\u79CD\u672C\u4E8B\u7684\u5199\uFF0C\u6742\u9C7C\u4E0D\u5199\u3002\u73A9\u5BB6\u81EA\u5DF1\u4E5F\u6709\u8FD9\u7C7B\u672C\u4E8B\u65F6\uFF0Cskills \u91CC\u53EF\u4EE5\u6709\u4E00\u4E2A {"name": "\u6280\u80FD\u540D", "kind": "hold", "hold": {"kind": "pin"}}\uFF0C\u7528\u6765\u64D2\u4F4F\u3001\u964D\u670D\u654C\u4EBA\u3002`;
}

// web/shared/game/growth.js
var GROWTH_LEVELS = ["off", "standard", "rich"];
var SIZES = ["small", "medium", "large"];
var ATTRIBUTE_IDS = ["body", "grace", "mind", "charm"];
var RAISED_MOST = 40;
var RAISED_LEAST = 6;
function cleanSpecies(value) {
  if (!isRecord5(value)) return null;
  const out = {};
  for (const id of ATTRIBUTE_IDS) {
    if (typeof value[id] !== "number" || !Number.isFinite(value[id])) return null;
    out[id] = Math.max(RAISED_LEAST, Math.min(RAISED_MOST, Math.round(value[id])));
  }
  return out;
}
var isRecord5 = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var EFFECTS2 = {
  attack: { sizes: [0.04, 0.07, 0.1], most: 0.4, leans: "body" },
  guard: { sizes: [0.03, 0.05, 0.08], most: 0.3, leans: "body" },
  life: { sizes: [0.05, 0.1, 0.16], most: 1, leans: "body" },
  energy: { sizes: [3, 6, 10], most: 30, leans: "mind" },
  speed: { sizes: [1, 2, 3], most: 5, leans: "grace" },
  crit: { sizes: [0.04, 0.08, 0.12], most: 0.4, leans: "grace" },
  check: { sizes: [1, 2, 3], most: 3, on: "attribute" },
  flee: { sizes: [2, 4, 6], most: 8, leans: "grace" },
  first: { cost: 2, leans: "grace" },
  stand: { cost: 2, leans: "body" },
  fury: { sizes: [0.15, 0.25, 0.4], most: 0.6, leans: "body" },
  regen: { sizes: [0.03, 0.05, 0.08], most: 0.1, leans: "mind" },
  thrift: { sizes: [0.1, 0.2, 0.3], most: 0.4, leans: "mind" },
  cover: { sizes: [0.2, 0.35, 0.5], most: 0.6, leans: "charm" },
  mend: { sizes: [0.1, 0.2, 0.3], most: 0.4, leans: "charm" },
  gain: { sizes: [0.1, 0.2, 0.3], most: 0.5, leans: "mind" },
  hone: { sizes: [0.1, 0.2, 0.3], most: 0.5, on: "skill", leans: "mind" },
  // 定力 (plans/29): a 缠斗's QTEs are this much easier (of a difficulty from 0 to 1).
  steady: { sizes: [0.05, 0.1, 0.15], most: 0.3, leans: "mind" },
  // 身法压制: a blow from a foe of a lower rank than theirs (gap below 0) misses them at this chance.
  evade: { sizes: [0.15, 0.25, 0.4], most: 0.6, leans: "grace" }
};
var EFFECT_IDS = Object.keys(EFFECTS2);
var PERK_BUDGET = 3;
var BIG_BUDGET = 4;
var MAX_EFFECTS = 3;
var MAX_PERKS = 12;
var PERK_SKILL_COST = 2;
var PERK_EVERY = 3;
var PERK_EVERY_RANGE = [2, 5];
var RANK_POINTS_MOST = 4;
var USUAL_POINTS = 2;
var LEVEL_POINTS_MOST = 4;
var BOND_POINTS_MOST = 2;
var MASTERY_USES = [5, 15, 30, 50];
var MAX_STAGE = MASTERY_USES.length + 1;
var STAGE_USES = MASTERY_USES.slice();
function costOf(effect) {
  const rule = EFFECTS2[effect.id];
  const base = rule.sizes ? SIZES.indexOf(effect.size) + 1 : rule.cost;
  const own = base + (effect.id === "hone" && !effect.on ? 1 : 0);
  return effect.minus ? -own / 2 : own;
}
function cleanEffect2(value) {
  if (!isRecord5(value) || !Object.hasOwn(EFFECTS2, value.id)) return null;
  const rule = EFFECTS2[value.id];
  const effect = { id: value.id };
  if (rule.sizes) effect.size = SIZES.includes(value.size) ? value.size : "medium";
  if (rule.on === "attribute") {
    if (!ATTRIBUTE_IDS.includes(value.on)) return null;
    effect.on = value.on;
  }
  if (rule.on === "skill" && typeof value.on === "string" && value.on.trim()) effect.on = value.on.trim().slice(0, 40);
  if (value.minus === true && rule.sizes) effect.minus = true;
  return effect;
}
function cleanEffects(value, budget = PERK_BUDGET) {
  const out = [];
  for (const item of Array.isArray(value) ? value : []) {
    const effect = cleanEffect2(item);
    if (!effect || out.some((other) => other.id === effect.id && other.on === effect.on)) continue;
    out.push(effect);
    if (out.length === MAX_EFFECTS) break;
  }
  const spent = () => out.reduce((sum, effect) => sum + costOf(effect), 0);
  while (out.length && spent() > budget) {
    const last = out.findLast((effect) => !effect.minus);
    if (!last) break;
    const at = SIZES.indexOf(last.size);
    if (at > 0) last.size = SIZES[at - 1];
    else out.splice(out.indexOf(last), 1);
  }
  return out.some((effect) => !effect.minus) ? out : [];
}
var PERK_WORDS = [[/[快疾迅影闪]|身法|轻功/, { id: "speed", size: "small" }], [/[盾甲铁护守]|硬/, { id: "guard", size: "small" }], [/[血命体]/, { id: "life", size: "small" }], [/[气灵魔蓝能]/, { id: "energy", size: "small" }]];
var byName = (name2) => PERK_WORDS.find(([word]) => word.test(name2))?.[1] ?? null;
function cleanPerks(value) {
  const out = [];
  const text3 = (item, max) => typeof item === "string" ? item.trim().slice(0, max) : "";
  for (const item of Array.isArray(value) ? value : []) {
    const name2 = text3(item?.name, 24);
    if (!name2 || name2.startsWith("#") || out.some((other) => other.name === name2)) continue;
    const big = item.big === true;
    const skill = text3(isRecord5(item.skill) ? item.skill.name : item.skill, 40);
    const kind = isRecord5(item.skill) ? item.skill.kind : item.skillKind;
    const read = cleanEffects(item.effects, (big ? BIG_BUDGET : PERK_BUDGET) - (skill ? PERK_SKILL_COST : 0));
    const effects = read.length ? read : skill ? [] : [byName(name2)].filter(Boolean);
    if (!effects.length && !skill) continue;
    out.push({
      name: name2,
      note: text3(item.note, 80),
      effects,
      ...skill ? { skill, ...Object.hasOwn(SKILLS, kind) ? { skillKind: kind } : {} } : {},
      ...big ? { big: true } : {},
      ...text3(item.branch, 12) ? { branch: text3(item.branch, 12) } : {},
      ...text3(item.needs, 24) ? { needs: text3(item.needs, 24) } : {}
    });
    if (out.length === MAX_PERKS) break;
  }
  return out.map(({ needs, ...perk }) => needs && needs !== perk.name && out.some((other) => other.name === needs) ? { ...perk, needs } : perk);
}
function cleanGrowth(value) {
  if (!isRecord5(value) || !GROWTH_LEVELS.includes(value.level) || value.level === "off") return null;
  const every = Number.isInteger(value.perkEvery) && value.perkEvery >= PERK_EVERY_RANGE[0] && value.perkEvery <= PERK_EVERY_RANGE[1] && value.perkEvery !== PERK_EVERY ? { perkEvery: value.perkEvery } : {};
  const points = Number.isInteger(value.rankPoints) && value.rankPoints > 0 ? { rankPoints: Math.min(RANK_POINTS_MOST, value.rankPoints) } : {};
  const whole = (key, most) => Number.isInteger(value[key]) && value[key] > 0 ? { [key]: Math.min(most, value[key]) } : {};
  const none = value.points === false || value.levelPoints === 0;
  const each = !none && Number.isInteger(value.levelPoints) && value.levelPoints > 0 && value.levelPoints !== USUAL_POINTS ? { levelPoints: Math.min(LEVEL_POINTS_MOST, value.levelPoints) } : {};
  const more = { ...each, ...whole("everyPoints", LEVEL_POINTS_MOST), ...value.everyRestore === true ? { everyRestore: true } : {}, ...value.rankRestore === false ? { rankRestore: false } : {}, ...whole("bondPoints", BOND_POINTS_MOST) };
  return { level: value.level, ...value.companions === "manual" ? { companions: "manual" } : {}, ...none ? { points: false } : {}, ...value.power === true ? { power: true } : {}, ...value.raise === true ? { raise: true } : {}, ...typeof value.slabName === "string" && value.slabName.trim() ? { slabName: value.slabName.trim().slice(0, 8) } : {}, ...every, ...value.rankBig === false ? { rankBig: false } : {}, ...points, ...value.rankSkills === true ? { rankSkills: true } : {}, ...more };
}
function taughtSkills(book) {
  const out = {};
  for (const perk of book?.perks ?? []) if (perk.skill && perk.skillKind) out[perk.skill] = perk.skillKind;
  for (const chain of Object.values(book?.forms ?? {})) for (const form of chain) for (const [name2, kind] of Object.entries(form.skills ?? {})) if (kind) out[name2] = kind;
  return out;
}
var PLAYER_FORMS = "@player";
var MAX_FORMS = 6;
var MAX_FORM_OWNERS = 96;
var FORM_BUDGET = [2, 4, 6, 8];
var MAX_FORM_SKILLS = 3;
var formBudget = (at) => FORM_BUDGET[Math.max(0, Math.min(at, FORM_BUDGET.length - 1))];
function cleanForms(value, ranks = []) {
  const out = {};
  if (!isRecord5(value)) return out;
  const text3 = (item, max) => typeof item === "string" ? item.trim().slice(0, max) : "";
  for (const [key, list2] of Object.entries(value).slice(0, MAX_FORM_OWNERS)) {
    const owner = ["\u73A9\u5BB6", "player", PLAYER_FORMS].includes(key.trim()) ? PLAYER_FORMS : key.trim().slice(0, 40);
    if (!owner || !Array.isArray(list2)) continue;
    const chain = [];
    for (const item of list2) {
      const name2 = text3(item?.name, 24);
      if (!name2 || chain.some((other) => other.name === name2)) continue;
      const at = chain.length;
      const skills = {};
      for (const [skill, kind] of Object.entries(isRecord5(item.skills) ? item.skills : {}).slice(0, MAX_FORM_SKILLS)) if (skill.trim()) skills[skill.trim().slice(0, 40)] = Object.hasOwn(SKILLS, kind) ? kind : "";
      const needs = {};
      if (at > 0 && isRecord5(item.at)) {
        if (Number.isInteger(item.at.level) && item.at.level > 1) needs.level = Math.min(99, item.at.level);
        if (text3(item.at.item, 40)) needs.item = text3(item.at.item, 40);
        if (Number.isInteger(item.at.bond) && item.at.bond > 0 && owner !== PLAYER_FORMS) needs.bond = Math.min(BOND_AT.length, item.at.bond);
      }
      chain.push({
        name: name2,
        ...text3(item.stage, 12) ? { stage: text3(item.stage, 12) } : {},
        effects: cleanEffects(item.effects, Math.max(formBudget(at), formBudget(ranks.indexOf(text3(item.stage, 12))))),
        // 种族值 (raise.js): what one is made of in this form, on a card that raises.
        ...cleanSpecies(item.attributes) ? { attributes: cleanSpecies(item.attributes) } : {},
        ...Object.keys(skills).length ? { skills } : {},
        ...Object.keys(needs).length ? { at: needs } : {},
        ...at > 0 && item.temp === true ? { temp: true } : {},
        // 能量耗尽: taken for a fight, it feeds on energy each round and is lost when there is none left.
        ...at > 0 && item.temp === true && item.drain === true ? { drain: true } : {},
        // 类型克制: a form may be of another type than the one before it.
        ...text3(item.type, 8) ? { type: text3(item.type, 8) } : {},
        // How it looks, for its picture (创作角色卡's 备齐门面图 draws each form as one of the cast).
        ...text3(item.looks, 300) ? { looks: text3(item.looks, 300) } : {}
      });
      if (chain.length === MAX_FORMS) break;
    }
    if (chain.length > 1) out[owner] = chain;
  }
  return out;
}
var GEAR_SLOTS = ["weapon", "armour", "charm"];
var RARITIES = ["common", "fine", "rare", "epic"];
var GEAR_BUDGET = { common: 2, fine: 3, rare: 4, epic: 6 };
var SLOT_EFFECT = { weapon: { id: "attack", size: "small" }, armour: { id: "guard", size: "small" }, charm: { id: "life", size: "small" } };
var SLOT_WORDS = [[/[剑刀枪弓斧杖棍矛刃匕弩炮鞭锤爪]|武器|法杖|步枪|手枪/, "weapon"], [/[甲盔衣袍盾靴铠]|披风|外套|头盔|护具|护腕|装甲/, "armour"]];
var slotByName = (name2) => SLOT_WORDS.find(([word]) => word.test(name2))?.[1] ?? "charm";
function cleanGear(value, name2 = "") {
  if (!isRecord5(value) || value.type !== "gear") return null;
  const slot = GEAR_SLOTS.includes(value.slot) ? value.slot : slotByName(name2);
  const rarity = RARITIES.includes(value.rarity) ? value.rarity : "common";
  const effects = cleanEffects(value.effects, GEAR_BUDGET[rarity]);
  return { type: "gear", slot, rarity, effects: effects.length ? effects : [{ ...SLOT_EFFECT[slot] }] };
}
var BOND_AT = [3, 8, 15];
var BUILTIN_PERKS = [
  { id: "iron", name: "\u94C1\u9AA8", note: "\u6328\u6253\u66F4\u8F7B\uFF0C\u4E5F\u66F4\u8010\u6253", effects: [{ id: "guard", size: "medium" }, { id: "life", size: "small" }] },
  { id: "heavy", name: "\u91CD\u624B", note: "\u6BCF\u4E00\u4E0B\u90FD\u66F4\u91CD", effects: [{ id: "attack", size: "medium" }, { id: "crit", size: "small" }] },
  { id: "vigor", name: "\u6C14\u8840\u5145\u76C8", note: "\u751F\u547D\u4E0A\u9650\u5927\u5E45\u63D0\u9AD8", effects: [{ id: "life", size: "large" }] },
  { id: "berserk", name: "\u80CC\u6C34\u4E00\u6218", note: "\u5FEB\u6491\u4E0D\u4F4F\u65F6\u6253\u5F97\u66F4\u72E0", effects: [{ id: "fury", size: "medium" }, { id: "attack", size: "small" }] },
  { id: "undying", name: "\u4E0D\u5C48", note: "\u6BCF\u573A\u7B2C\u4E00\u6B21\u88AB\u6253\u5012\u65F6\u8FD8\u80FD\u7AD9\u4F4F", effects: [{ id: "stand" }, { id: "life", size: "small" }] },
  { id: "reckless", name: "\u4EE5\u4F24\u6362\u4F24", note: "\u4F24\u5BB3\u5927\u5E45\u63D0\u9AD8\uFF0C\u4F46\u66F4\u5BB9\u6613\u53D7\u4F24", effects: [{ id: "attack", size: "large" }, { id: "guard", size: "small", minus: true }] },
  { id: "swift", name: "\u5148\u53D1\u5236\u4EBA", note: "\u5F00\u6253\u65F6\u603B\u662F\u6700\u5148\u51FA\u624B", effects: [{ id: "first" }, { id: "speed", size: "small" }] },
  { id: "nimble", name: "\u8EAB\u8F7B\u5982\u71D5", note: "\u51FA\u624B\u66F4\u65E9\uFF0C\u4E5F\u66F4\u5BB9\u6613\u8131\u8EAB", effects: [{ id: "speed", size: "medium" }, { id: "flee", size: "small" }] },
  { id: "keen", name: "\u773C\u75BE\u624B\u5FEB", note: "\u66F4\u5BB9\u6613\u6253\u51FA\u66B4\u51FB", effects: [{ id: "crit", size: "medium" }, { id: "speed", size: "small" }] },
  { id: "slippery", name: "\u5168\u8EAB\u800C\u9000", note: "\u60F3\u8D70\u7684\u65F6\u5019\u51E0\u4E4E\u62E6\u4E0D\u4F4F", effects: [{ id: "flee", size: "large" }] },
  { id: "precise", name: "\u76F4\u53D6\u8981\u5BB3", note: "\u66B4\u51FB\u7684\u673A\u4F1A\u5927\u5E45\u63D0\u9AD8", effects: [{ id: "crit", size: "large" }] },
  { id: "parry", name: "\u89C1\u62DB\u62C6\u62DB", note: "\u51FA\u624B\u66F4\u65E9\uFF0C\u6328\u6253\u66F4\u8F7B", effects: [{ id: "speed", size: "medium" }, { id: "guard", size: "small" }] },
  { id: "focus", name: "\u51DD\u795E", note: "\u6280\u80FD\u66F4\u7701\u6C14\u529B", effects: [{ id: "thrift", size: "medium" }, { id: "energy", size: "small" }] },
  { id: "reserve", name: "\u6C14\u8109\u60A0\u957F", note: "\u6C14\u529B\u4E0A\u9650\u5927\u5E45\u63D0\u9AD8", effects: [{ id: "energy", size: "large" }] },
  { id: "breath", name: "\u8C03\u606F", note: "\u6218\u6597\u4E2D\u6162\u6162\u56DE\u590D\uFF0C\u6253\u5B8C\u6062\u590D\u5F97\u66F4\u5FEB", effects: [{ id: "regen", size: "medium" }, { id: "mend", size: "small" }] },
  { id: "study", name: "\u4E3E\u4E00\u53CD\u4E09", note: "\u5F97\u5230\u7684\u7ECF\u9A8C\u66F4\u591A", effects: [{ id: "gain", size: "large" }] },
  { id: "adept", name: "\u878D\u4F1A\u8D2F\u901A", note: "\u6240\u6709\u6280\u80FD\u66F4\u5F3A\uFF0C\u4E5F\u66F4\u7701\u6C14\u529B", effects: [{ id: "hone", size: "small" }, { id: "thrift", size: "small" }] },
  { id: "insight", name: "\u6D1E\u82E5\u89C2\u706B", note: "\u5FC3\u667A\u68C0\u5B9A\u66F4\u6709\u628A\u63E1\uFF0C\u4E5F\u66F4\u5BB9\u6613\u6253\u4E2D\u8981\u5BB3", effects: [{ id: "check", size: "medium", on: "mind" }, { id: "crit", size: "small" }] },
  { id: "guardian", name: "\u62A4\u536B", note: "\u540C\u4F34\u6328\u6253\u65F6\u66FF\u4ED6\u6321\u4E0B", effects: [{ id: "cover", size: "medium" }, { id: "guard", size: "small" }] },
  { id: "kindred", name: "\u540C\u5FC3", note: "\u6253\u5B8C\u6062\u590D\u5F97\u66F4\u5FEB\uFF0C\u4E5F\u4F1A\u66FF\u540C\u4F34\u6321\u4E0B\u51E0\u6B21", effects: [{ id: "mend", size: "medium" }, { id: "cover", size: "small" }] },
  { id: "silver", name: "\u80FD\u8A00\u5584\u8FA9", note: "\u9B45\u529B\u68C0\u5B9A\u5927\u5E45\u63D0\u9AD8", effects: [{ id: "check", size: "large", on: "charm" }] },
  { id: "relentless", name: "\u8D8A\u6218\u8D8A\u52C7", note: "\u6253\u5F97\u66F4\u72E0\uFF0C\u8FB9\u6253\u8FB9\u56DE\u590D", effects: [{ id: "attack", size: "small" }, { id: "regen", size: "small" }, { id: "fury", size: "small" }] },
  { id: "athlete", name: "\u8EAB\u5F3A\u4F53\u5065", note: "\u4F53\u9B44\u68C0\u5B9A\u66F4\u6709\u628A\u63E1\uFF0C\u751F\u547D\u4E0A\u9650\u63D0\u9AD8", effects: [{ id: "check", size: "medium", on: "body" }, { id: "life", size: "small" }] },
  { id: "deft", name: "\u5FC3\u7075\u624B\u5DE7", note: "\u7075\u5DE7\u68C0\u5B9A\u66F4\u6709\u628A\u63E1\uFF0C\u4E5F\u66F4\u5BB9\u6613\u8131\u8EAB", effects: [{ id: "check", size: "medium", on: "grace" }, { id: "flee", size: "small" }] },
  // 大天赋: these are only offered at a 突破, one of three.
  { id: "titan", big: true, name: "\u91D1\u521A\u4E0D\u574F", note: "\u6328\u6253\u8F7B\u5F97\u591A\uFF0C\u4E5F\u8010\u6253\u5F97\u591A", effects: [{ id: "guard", size: "medium" }, { id: "life", size: "medium" }] },
  { id: "slayer", big: true, name: "\u52BF\u5982\u7834\u7AF9", note: "\u4F24\u5BB3\u5927\u5E45\u63D0\u9AD8\uFF0C\u4E5F\u66F4\u5BB9\u6613\u6253\u51FA\u66B4\u51FB", effects: [{ id: "attack", size: "large" }, { id: "crit", size: "small" }] },
  { id: "phoenix", big: true, name: "\u6D74\u706B\u91CD\u751F", note: "\u88AB\u6253\u5012\u65F6\u7AD9\u4F4F\u4E00\u6B21\uFF0C\u6218\u6597\u4E2D\u4E0D\u65AD\u56DE\u590D", effects: [{ id: "stand" }, { id: "regen", size: "medium" }] },
  { id: "tempest", big: true, name: "\u75BE\u98CE\u8FC5\u96F7", note: "\u603B\u662F\u5148\u51FA\u624B\uFF0C\u66B4\u51FB\u7684\u673A\u4F1A\u5927\u5E45\u63D0\u9AD8", effects: [{ id: "first" }, { id: "crit", size: "medium" }] },
  { id: "archon", big: true, name: "\u767B\u5802\u5165\u5BA4", note: "\u6240\u6709\u6280\u80FD\u66F4\u5F3A\uFF0C\u6C14\u529B\u4E5F\u66F4\u591A", effects: [{ id: "hone", size: "small" }, { id: "energy", size: "medium" }] },
  { id: "warden", big: true, name: "\u4E2D\u6D41\u7825\u67F1", note: "\u5E38\u66FF\u540C\u4F34\u6321\u4E0B\uFF0C\u81EA\u5DF1\u4E5F\u66F4\u625B\u5F97\u4F4F", effects: [{ id: "cover", size: "medium" }, { id: "guard", size: "medium" }] }
];
var BUILTIN_COUNT = BUILTIN_PERKS.filter((perk) => !perk.big).length;
var KIND_ASKS = { strike: "\u91CD\u51FB\u4E00\u4E2A\u654C\u4EBA", sweep: "\u6253\u6240\u6709\u654C\u4EBA\uFF0C\u6BCF\u4E2A\u8F7B\u4E00\u4E9B", flurry: "\u5BF9\u4E00\u4E2A\u654C\u4EBA\u8FDE\u6253\u4E24\u4E0B", poison: "\u6253\u4E00\u4E0B\uFF0C\u8BA9\u654C\u4EBA\u4E2D\u6BD2", stun: "\u6253\u4E00\u4E0B\uFF0C\u53EF\u80FD\u6253\u6655", heal: "\u56DE\u590D\u81EA\u5DF1\u6216\u4E00\u4E2A\u540C\u4F34\u7684\u751F\u547D", boost: "\u81EA\u5DF1 3 \u56DE\u5408\u4F24\u5BB3\u63D0\u9AD8", finish: "\u6253\u4E00\u4E0B\uFF0C\u5BF9\u751F\u547D\u4E0D\u5230\u56DB\u6210\u7684\u654C\u4EBA\u4F24\u5BB3\u7FFB\u500D", mend: "\u5168\u961F\u56DE\u590D\u751F\u547D\uFF0C\u6BCF\u4EBA\u5C11\u4E00\u4E9B", ward: "\u7ED9\u81EA\u5DF1\u6216\u4E00\u4E2A\u540C\u4F34\u4E00\u5C42\u62A4\u76FE\uFF0C3 \u56DE\u5408", rally: "\u5168\u961F 3 \u56DE\u5408\u4F24\u5BB3\u63D0\u9AD8", taunt: "\u5F15\u654C\u4EBA\u6765\u6253\u81EA\u5DF1\uFF0C\u81EA\u5DF1\u5C11\u53D7\u4F24\uFF0C3 \u56DE\u5408" };
var ADD_ASKS = { poison: "\u654C\u4EBA 3 \u56DE\u5408\u6301\u7EED\u6389\u8840", stun: "\u53EF\u80FD\u6253\u6655\u654C\u4EBA", weaken: "\u654C\u4EBA 3 \u56DE\u5408\u6253\u5F97\u66F4\u8F7B", expose: "\u654C\u4EBA 3 \u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3\u66F4\u9AD8", slow: "\u654C\u4EBA\u52A8\u4F5C\u53D8\u6162\uFF0C\u4F1A\u9519\u8FC7\u51FA\u624B", leech: "\u4F24\u5BB3\u7684\u4E00\u90E8\u5206\u56DE\u590D\u81EA\u5DF1", surge: "\u547D\u4E2D\u540E\u56DE\u4E00\u70B9\u6C14\u529B", cleanse: "\u89E3\u9664\u4E00\u4E2A\u5F02\u5E38", recoil: "\u4EE3\u4EF7\uFF1A\u81EA\u5DF1\u6389\u4E00\u70B9\u8840" };
var FOE_ADD_ASKS = { poison: "\u6253\u4E2D\u540E\u5BF9\u65B9 3 \u56DE\u5408\u6301\u7EED\u6389\u8840\uFF08\u6BD2\u3001\u6D41\u8840\u3001\u707C\u70E7\u3001\u8150\u8680\uFF09", weaken: "\u6253\u4E2D\u540E\u5BF9\u65B9 3 \u56DE\u5408\u6253\u5F97\u66F4\u8F7B\uFF08\u6050\u5413\u3001\u7F34\u68B0\u3001\u5BD2\u6C14\uFF09", expose: "\u6253\u4E2D\u540E\u5BF9\u65B9 3 \u56DE\u5408\u66F4\u6015\u6253\uFF08\u7834\u7532\u3001\u6495\u5F00\u9632\u5FA1\uFF09", stun: "\u6253\u4E2D\u540E\u53EF\u80FD\u8BA9\u5BF9\u65B9\u9519\u8FC7\u4E0B\u4E00\u6B21\u51FA\u624B\uFF08\u9707\u6655\u3001\u9EBB\u75F9\u3001\u51B0\u5C01\uFF09", leech: "\u6253\u4E2D\u540E\u81EA\u5DF1\u56DE\u590D\u751F\u547D\uFF08\u5438\u8840\u3001\u541E\u566C\uFF09" };
function foeAddsAsk() {
  return `foes \u91CC\u5F3A\u4E00\u4E9B\u7684\u654C\u4EBA\uFF08\u4F1A\u5F53\u7CBE\u82F1\u3001\u9996\u9886\u51FA\u573A\u7684\uFF09\u53EF\u4EE5\u518D\u5E26 "adds"\uFF0C\u662F\u5B83\u6253\u4E2D\u4EBA\u4EE5\u540E\u7684\u6548\u679C\uFF1A[{"id": "poison", "size": "medium"}]\uFF0Cid \u4ECE\u8FD9\u4E9B\u91CC\u9009\uFF1A${Object.keys(FOE_ADDS).map((id) => `${id}\uFF08${FOE_ADD_ASKS[id]}\uFF09`).join("\u3001")}\uFF1Bsize \u5199 small\u3001medium\u3001large\uFF0C\u5404\u7B97 1\u30012\u30013 \u70B9\u3002\u6BCF\u4E2A\u654C\u4EBA 0 \u5230 ${FOE_ADD_ROOM.boss.count} \u6761\uFF0C\u52A0\u8D77\u6765\u4E0D\u8D85\u8FC7 ${FOE_ADD_ROOM.boss.points} \u70B9\uFF0C\u6309\u5B83\u7684\u5916\u8C8C\u548C\u6253\u6CD5\u6765\u9009\uFF08\u5E26\u6BD2\u7684\u5199 poison\uFF0C\u5438\u8840\u7684\u5199 leech\uFF09\uFF0C\u6742\u9C7C\u548C\u6CA1\u6709\u7279\u70B9\u7684\u4E0D\u5199\u3002\u7CBE\u82F1\u51FA\u573A\u65F6\u53EA\u7528\u7B2C\u4E00\u6761\uFF08\u6700\u591A ${FOE_ADD_ROOM.elite.points} \u70B9\uFF09\uFF0C\u9996\u9886\u624D\u4E24\u6761\u90FD\u7528\u3002`;
}
function formsAsk() {
  return `"forms" \u53EA\u5728\u8FD9\u4E2A\u4E16\u754C\u6709\u4EBA\u6216\u4F19\u4F34\u4F1A\u6362\u4E00\u526F\u6837\u5B50\u3001\u6362\u4E86\u4EE5\u540E\u80FD\u529B\u4E5F\u8DDF\u7740\u6362\u65F6\u5199\uFF08\u53D8\u8EAB\u3001\u89C9\u9192\u3001\u89E3\u653E\u3001\u5408\u4F53\u3001\u9644\u8EAB\u3001\u8FDB\u5316\uFF09\uFF0C\u6CA1\u6709\u5C31\u4E0D\u5199\u8FD9\u4E2A\u5B57\u6BB5\u3002\u53EA\u5347\u4E0D\u964D\u3001\u8D8A\u5347\u8D8A\u5F3A\u7684\u7B49\u7EA7\uFF08\u4FEE\u4E3A\u3001\u6BB5\u4F4D\u3001\u519B\u8854\u8FD9\u7C7B\uFF09\u4E0D\u662F\u5F62\u6001\uFF0C\u90A3\u4E9B\u5199\u5728 ranks \u91CC\uFF1B\u5F62\u6001\u662F\u300C\u53D8\u6210\u53E6\u4E00\u4E2A\u6837\u5B50\u300D\uFF0C\u53EF\u4EE5\u53D8\u56DE\u53BB\uFF0C\u4E5F\u53EF\u4EE5\u53EA\u5728\u6253\u6597\u65F6\u624D\u53D8\u3002\u5199\u6210 {"\u8C01": [\u5F62\u6001, \u5F62\u6001]}\uFF1A\u8C01\u662F companions \u91CC\u7684\u540D\u5B57\uFF0C\u73A9\u5BB6\u81EA\u5DF1\u5199 "\u73A9\u5BB6"\uFF1B\u5F00\u4E86\u6536\u670D\uFF08tame\uFF09\u7684\u4E16\u754C\uFF0C\u4E5F\u53EF\u4EE5\u7ED9 foes \u91CC\u80FD\u6536\u670D\u7684\u654C\u4EBA\u5199\uFF0C\u540D\u5B57\u548C foes \u91CC\u7684\u4E00\u6837\uFF0C\u5B83\u88AB\u6536\u670D\u4EE5\u540E\u7167\u8FD9\u6761\u94FE\u6210\u957F\u3002\u6BCF\u6761\u94FE 2 \u5230 ${MAX_FORMS} \u4E2A\u5F62\u6001\uFF0C\u4ECE\u6700\u521D\u7684\u6837\u5B50\u5199\u5230\u6700\u540E\u7684\uFF1A{"name": "\u5F62\u6001\u540D", "stage": "\u9636\u6BB5\u540D", "looks": "English description of how it looks", "effects": [{"id": "attack", "size": "medium"}], "skills": {"\u6280\u80FD\u540D": "strike"}, "at": {"level": 8, "item": "\u9053\u5177\u540D", "bond": 2}, "temp": true}\u3002\u7B2C\u4E00\u4E2A\u662F\u6700\u521D\u7684\u6837\u5B50\uFF0C\u4E0D\u5199 at \u548C temp\u3002looks \u662F\u8FD9\u4E2A\u5F62\u6001\u957F\u4EC0\u4E48\u6837\u7684\u4E00\u53E5\u82F1\u6587\u753B\u56FE\u63CF\u8FF0\uFF08\u4F53\u578B\u3001\u989C\u8272\u3001\u7279\u5F81\uFF0C\u4E0D\u5199\u540D\u5B57\uFF09\uFF0C\u7528\u6765\u7ED9\u5B83\u753B\u56FE\u3002stage \u662F\u9636\u6BB5\u7684\u53EB\u6CD5\uFF08\u4E8C\u6BB5\u53D8\u8EAB\u3001\u5B8C\u5168\u4F53\uFF09\uFF0C\u6CA1\u6709\u5C31\u4E0D\u5199\u3002effects \u662F\u5904\u5728\u8FD9\u4E2A\u5F62\u6001\u65F6\u7684\u52A0\u6210\uFF0C\u5199\u6CD5\u540C perks\uFF0C\u53EA\u7B97\u5F53\u524D\u5F62\u6001\u7684\uFF0C\u70B9\u6570\u4E0A\u9650\u6309\u7B2C\u51E0\u4E2A\u5F62\u6001\u4F9D\u6B21\u662F ${FORM_BUDGET.join("\u3001")}\u3002skills \u662F\u53EA\u6709\u8FD9\u4E2A\u5F62\u6001\u624D\u4F1A\u7684 0 \u5230 2 \u4E2A\u6280\u80FD\uFF0C\u503C\u662F kind\u3002\u5F62\u6001\u5206\u4E24\u79CD\uFF0C\u6309\u8FD9\u4E2A\u4E16\u754C\u91CC\u5B83\u662F\u54EA\u4E00\u79CD\u6765\u5199\uFF0C\u4E0D\u8981\u90FD\u5199\u6210\u6309\u7B49\u7EA7\u6C38\u4E45\u53D8\u7684\uFF1A\u4E00\u79CD\u662F\u53D8\u4E86\u5C31\u4E00\u76F4\u662F\uFF08\u5BA0\u7269\u8FDB\u5316\u3001\u8840\u8109\u89C9\u9192\u3001\u6362\u4E86\u673A\u4F53\uFF09\uFF0C\u5199 at\uFF0Cat \u662F\u53D8\u6210\u5B83\u8981\u6EE1\u8DB3\u7684\u6761\u4EF6\uFF0C\u5199\u4E86\u51E0\u6837\u5C31\u90FD\u8981\u6EE1\u8DB3\uFF1Alevel \u662F\u7B49\u7EA7\uFF0Citem \u662F\u80CC\u5305\u91CC\u8981\u6709\u7684\u9053\u5177\uFF0Cbond \u662F\u548C\u73A9\u5BB6\u7684\u7F81\u7ECA\u6863\u4F4D\uFF081 \u5230 ${BOND_AT.length}\uFF0C\u53EA\u6709\u540C\u4F34\u80FD\u5199\uFF09\uFF0C\u4E0D\u5199 at \u4E5F\u4E0D\u5199 temp \u7684\u53EA\u80FD\u7531\u5267\u60C5\u7ED9\uFF1B\u53E6\u4E00\u79CD\u662F\u53EA\u5728\u6253\u6597\u65F6\u624D\u53D8\u3001\u6253\u5B8C\u5C31\u53D8\u56DE\u53BB\uFF08\u53D8\u8EAB\u82F1\u96C4\u3001\u9B54\u6CD5\u5C11\u5973\u3001\u673A\u7532\u5408\u4F53\u3001\u7206\u53D1\u72B6\u6001\u3001\u8D85\u8FDB\u5316\uFF09\uFF0C\u5199 "temp": true \u5E76\u4E14\u4E0D\u5199 at\uFF0C\u6218\u6597\u91CC\u82B1\u6C14\u529B\u53D8\uFF1B\u8FD9\u6837\u7684\u5F62\u6001\u8FDE\u7740\u5199\u4E24\u4E2A\u65F6\uFF08\u53D8\u8EAB \u2192 \u5F3A\u5316\u5F62\u6001\uFF09\uFF0C\u7B2C\u4E8C\u4E2A\u8981\u5148\u53D8\u6210\u7B2C\u4E00\u4E2A\u3001\u5728\u540C\u4E00\u573A\u91CC\u518D\u82B1\u4E00\u6B21\u6C14\u529B\u624D\u80FD\u53D8\u3002temp \u7684\u5F62\u6001\u5982\u679C\u5728\u8BBE\u5B9A\u91CC\u662F\u9760\u80FD\u91CF\u6491\u7740\u3001\u6491\u4E0D\u4F4F\u5C31\u89E3\u9664\u7684\uFF0C\u518D\u5199 "drain": true\uFF1A\u53D8\u4E86\u4EE5\u540E\u6BCF\u56DE\u5408\u8017\u6C14\u529B\uFF0C\u8017\u5C3D\u5C31\u53D8\u56DE\u53BB\u3002\u8FD9\u4E2A\u4E16\u754C\u5BF9\u300C\u5F62\u6001\u300D\u548C\u300C\u53D8\u300D\u53E6\u6709\u53EB\u6CD5\u65F6\uFF08\u53D8\u8EAB\u3001\u89C9\u9192\u3001\u5408\u4F53\uFF09\uFF0C\u5199\u5728 words \u7684 form \u548C evolve \u91CC\u3002`;
}
function modulesAsk() {
  return `\u4E0B\u9762\u4E09\u9879\u53EA\u5728\u8FD9\u4E2A\u4E16\u754C\u786E\u5B9E\u6709\u65F6\u624D\u5199\uFF0C\u6CA1\u6709\u5C31\u4E0D\u5199\u8FD9\u4E9B\u5B57\u6BB5\u3002"types"\uFF1A\u8FD9\u4E2A\u4E16\u754C\u7684\u4E1C\u897F\u5206\u5C5E\u6027\u5E76\u4E14\u4E92\u76F8\u514B\u5236\u65F6\uFF08\u5143\u7D20\u3001\u4E94\u884C\u3001\u75AB\u82D7\u75C5\u6BD2\u6570\u636E\uFF09\u5199 {"\u706B": ["\u8349"], "\u8349": ["\u6C34"], "\u6C34": ["\u706B"]}\uFF0C\u952E\u662F\u5C5E\u6027\u540D\uFF08\u6700\u591A 8 \u79CD\uFF0C\u6BCF\u4E2A\u6700\u591A 4 \u4E2A\u5B57\uFF09\uFF0C\u503C\u662F\u5B83\u514B\u5236\u7684\u5C5E\u6027\uFF1B\u7136\u540E\u7ED9 skills \u548C companions \u7684\u6280\u80FD\u5404\u52A0 "type"\uFF0C\u7ED9 foes\u3001companions \u5404\u52A0 "type"\uFF0Cforms \u91CC\u5C5E\u6027\u53D8\u4E86\u7684\u5F62\u6001\u4E5F\u52A0\uFF0C\u90FD\u5199\u8FD9\u91CC\u7684\u5C5E\u6027\u540D\uFF0C\u6CA1\u6709\u5C5E\u6027\u7684\u4E0D\u5199\u3002\u73A9\u5BB6\u81EA\u5DF1\u4E5F\u5C5E\u4E8E\u5176\u4E2D\u4E00\u79CD\u5C5E\u6027\u65F6\u5199 "selfType": "\u5C5E\u6027\u540D"\u3002"lead"\uFF1A\u73A9\u5BB6\u81EA\u5DF1\u4E0D\u52A8\u624B\u3001\u53EA\u6307\u6325\u4F19\u4F34\u6253\uFF08\u9A6F\u517D\u5E08\u3001\u53EC\u5524\u5E08\u3001\u6307\u6325\u5B98\uFF09\u65F6\u5199 "command"\uFF0C\u8FD9\u65F6 companions \u81F3\u5C11\u8981\u6709\u4E00\u4E2A\u5F00\u5C40\u540C\u884C\u7684\u3002"tame"\uFF1A\u6253\u8D62\u4EE5\u540E\u80FD\u628A\u654C\u4EBA\u6536\u4E3A\u4F19\u4F34\uFF08\u6536\u670D\u3001\u5951\u7EA6\u3001\u6355\u6349\uFF09\u65F6\u5199 true\u3002`;
}
function gearAsk() {
  return `things \u91CC\u53EF\u4EE5\u6709 0 \u5230 3 \u4EF6\u8FD9\u4E2A\u4E16\u754C\u6807\u5FD7\u6027\u7684\u88C5\u5907\uFF0C\u5199\u6210 {"name": "\u540D\u5B57", "count": 1, "type": "gear", "slot": "weapon", "rarity": "fine", "effects": [{"id": "attack", "size": "medium"}]}\u3002slot \u662F weapon\uFF08\u6B66\u5668\uFF09\u3001armour\uFF08\u9632\u5177\uFF09\u3001charm\uFF08\u9970\u54C1\uFF09\uFF1Brarity \u662F ${RARITIES.join("\u3001")}\uFF0Ceffects \u7684\u70B9\u6570\u4E0A\u9650\u5206\u522B\u662F ${RARITIES.map((rarity) => GEAR_BUDGET[rarity]).join("\u3001")}\uFF08small\u3001medium\u3001large \u5404\u7B97 1\u30012\u30013 \u70B9\uFF09\uFF0Ceffects \u7684 id \u548C\u5199\u6CD5\u540C perks\u3002\u5F00\u5C40\u5E26\u7684\u4EE5 common\u3001fine \u4E3A\u4E3B\uFF0C\u540D\u5B57\u8D34\u5408\u9898\u6750\u3002`;
}
var MODEL_KINDS = () => Object.keys(SKILLS).filter((kind) => !SKILLS[kind].hand);
function skillsAsk() {
  const kinds = MODEL_KINDS().map((kind) => `${kind}\uFF08${KIND_ASKS[kind]}\uFF09`).join("\u3001");
  const addIds = Object.keys(SKILL_ADDS).filter((id) => !SKILL_ADDS[id].hand);
  const adds = addIds.map((id) => `${id}\uFF08${ADD_ASKS[id]}\uFF09`).join("\u3001");
  const blows = addIds.filter((id) => SKILL_ADDS[id].on === "blow").join("\u3001");
  const cares = MODEL_KINDS().filter((kind) => SKILLS[kind].heal || SKILLS[kind].ward).join("\u3001");
  return `skills 2 \u5230 4 \u4E2A\uFF0C\u540D\u5B57\u8D34\u5408\u9898\u6750\uFF0Ckind \u4ECE\u8FD9\u4E9B\u91CC\u9009\uFF1A${kinds}\u3002\u6280\u80FD\u53EF\u4EE5\u518D\u5E26 "adds"\uFF0C\u8BA9\u540C\u4E00\u79CD\u7684\u6280\u80FD\u5404\u4E0D\u76F8\u540C\uFF0C\u6BD4\u5982 {"name": "\u5BD2\u971C\u5251\u6C14", "kind": "strike", "adds": [{"id": "slow", "size": "medium"}]}\u3002adds \u6BCF\u4E2A\u6280\u80FD 0 \u5230 ${MAX_ADDS} \u6761\uFF0Cid \u4ECE\u8FD9\u4E9B\u91CC\u9009\uFF1A${adds}\uFF1Bsize \u5199 small\u3001medium\u3001large\uFF0C\u5404\u7B97 1\u30012\u30013 \u70B9\uFF08cleanse \u56FA\u5B9A 1 \u70B9\uFF09\uFF0C\u4E00\u4E2A\u6280\u80FD\u52A0\u8D77\u6765\u4E0D\u8D85\u8FC7 ${ADD_BUDGET} \u70B9\u3002\u9644\u52A0\u8D8A\u591A\u8FD9\u4E00\u62DB\u672C\u8EAB\u8D8A\u8F7B\uFF0C\u6240\u4EE5\u4E0D\u7528\u6BCF\u4E2A\u90FD\u5E26\uFF1A\u4E00\u534A\u5DE6\u53F3\u7684\u6280\u80FD\u5E26\u9644\u52A0\uFF0C\u5176\u4E2D\u53EF\u4EE5\u6709\u4E00\u4E2A\u5E26\u4E24\u6761\u7684\u3002\u6309\u540D\u5B57\u548C\u8BBE\u5B9A\u6765\u9009\uFF0C\u51E0\u4E2A\u6280\u80FD\u7684\u9644\u52A0\u4E0D\u8981\u90FD\u4E00\u6837\uFF1A\u7528\u6BD2\u3001\u6D41\u8840\u3001\u707C\u70E7\u7684\u5199 poison\uFF0C\u51B0\u971C\u3001\u7F20\u7ED5\u3001\u6CE5\u6CBC\u7684\u5199 slow\uFF0C\u6050\u5413\u3001\u538B\u5236\u3001\u7F34\u68B0\u7684\u5199 weaken\uFF0C\u7834\u7532\u3001\u770B\u7A7F\u5F31\u70B9\u7684\u5199 expose\uFF0C\u5438\u8840\u3001\u541E\u566C\u7684\u5199 leech\uFF0C\u8C03\u606F\u3001\u501F\u529B\u56DE\u6C14\u7684\u5199 surge\uFF0C\u4EE5\u4F24\u6362\u4F24\u3001\u71C3\u70E7\u81EA\u5DF1\u7684\u518D\u52A0\u4E00\u6761 recoil\u3002\u540C\u4E00\u4E2A\u540D\u5B57\u7684\u6280\u80FD\u53EA\u5199\u4E00\u6B21\u3002${blows} \u53EA\u80FD\u52A0\u5728\u4F1A\u6253\u4EBA\u7684\u6280\u80FD\u4E0A\uFF1Bcleanse \u53EA\u80FD\u52A0\u5728 ${cares} \u4E0A\uFF1Brecoil \u662F\u4EE3\u4EF7\uFF0C\u9000\u56DE\u4E00\u534A\u70B9\u6570\uFF0C\u4E0D\u80FD\u5355\u72EC\u5199\u3002`;
}
var EFFECT_ASKS = {
  attack: "\u9020\u6210\u7684\u4F24\u5BB3\u66F4\u9AD8",
  guard: "\u53D7\u5230\u7684\u4F24\u5BB3\u66F4\u4F4E",
  life: "\u751F\u547D\u4E0A\u9650\u66F4\u9AD8",
  energy: "\u6C14\u529B\u4E0A\u9650\u66F4\u9AD8",
  speed: "\u51FA\u624B\u66F4\u65E9",
  crit: "\u66F4\u5BB9\u6613\u6253\u51FA\u66B4\u51FB",
  check: '\u67D0\u4E00\u9879\u5C5E\u6027\u7684\u68C0\u5B9A\u66F4\u6709\u628A\u63E1\uFF0C\u8981\u5199 "on"\uFF1Abody\u3001grace\u3001mind \u6216 charm',
  flee: "\u66F4\u5BB9\u6613\u4ECE\u6218\u6597\u91CC\u8131\u8EAB",
  first: "\u7B2C\u4E00\u56DE\u5408\u5FC5\u5B9A\u6700\u5148\u51FA\u624B",
  stand: "\u6BCF\u573A\u7B2C\u4E00\u6B21\u88AB\u6253\u5012\u65F6\u8FD8\u80FD\u7AD9\u4F4F",
  fury: "\u751F\u547D\u4F4E\u4E8E\u4E09\u6210\u65F6\u4F24\u5BB3\u66F4\u9AD8",
  regen: "\u6218\u6597\u4E2D\u6BCF\u56DE\u5408\u56DE\u590D\u4E00\u70B9\u751F\u547D",
  thrift: "\u6280\u80FD\u66F4\u7701\u6C14\u529B",
  cover: "\u540C\u4F34\u6328\u6253\u65F6\u66FF\u4ED6\u6321\u4E0B",
  mend: "\u6253\u5B8C\u4EE5\u540E\u56DE\u590D\u751F\u547D",
  gain: "\u5F97\u5230\u7684\u7ECF\u9A8C\u66F4\u591A",
  steady: "\u7F20\u6597\u91CC\u7684\u9650\u65F6\u64CD\u4F5C\u66F4\u5BB9\u6613\uFF08\u53EA\u5728\u8FD9\u4E2A\u4E16\u754C\u6709\u64D2\u6280\u3001\u7F20\u6597\u65F6\u5199\uFF09",
  evade: "\u6BD4\u81EA\u5DF1\u4F4E\u9636\u7684\u654C\u4EBA\u7684\u653B\u51FB\u5E38\u5E38\u6253\u4E0D\u4E2D",
  hone: `\u6280\u80FD\u66F4\u5F3A\uFF0C"on" \u53EF\u4EE5\u5199\u4E00\u4E2A\u6280\u80FD\u540D\u6216\u4E00\u79CD kind\uFF08${Object.keys(SKILLS).filter((kind) => !SKILLS[kind].hand).join("\u3001")}\uFF09\uFF0C\u4E0D\u5199\u5C31\u662F\u6240\u6709\u6280\u80FD`
};
function perksAsk(word = "\u5929\u8D4B") {
  const sized = EFFECT_IDS.filter((id) => EFFECTS2[id].sizes);
  const plain = EFFECT_IDS.filter((id) => !EFFECTS2[id].sizes);
  return `"perks" \u662F\u8FD9\u4E2A\u4E16\u754C\u7684\u4EBA\u80FD\u7EC3\u51FA\u6765\u7684 6 \u5230 10 \u4E2A${word}\uFF08\u5347\u7EA7\u65F6\u4E09\u9009\u4E00\uFF09\uFF1A[{"name": "\u540D\u5B57", "note": "\u4E00\u53E5\u8BDD\u8BF4\u5B83\u662F\u4EC0\u4E48", "effects": [{"id": "attack", "size": "medium"}]}]\u3002\u8FD9\u4E2A\u4E16\u754C\u6709\u660E\u786E\u7684\u5927\u7B49\u7EA7\uFF08ranks \u4E0D\u662F\u7A7A\u7684\uFF09\u65F6\uFF0C\u5176\u4E2D 2 \u5230 3 \u4E2A\u518D\u5199 "big": true\uFF1A\u90A3\u662F\u8DE8\u8FDB\u4E0B\u4E00\u4E2A\u5927\u7B49\u7EA7\u65F6\u624D\u80FD\u9009\u7684\uFF0C\u5206\u91CF\u66F4\u91CD\uFF0C\u6548\u679C\u52A0\u8D77\u6765\u53EF\u4EE5\u5230 ${BIG_BUDGET} \u70B9\u3002name \u6309\u8FD9\u4E2A\u4E16\u754C\u7684\u8BF4\u6CD5\u8D77\uFF08\u6B66\u5B66\u5FC3\u6CD5\u3001\u795E\u901A\u3001\u88AB\u52A8\u6280\u80FD\u3001\u7279\u6027\u3001\u6539\u9020\u3001\u4E13\u957F\uFF0C\u770B\u9898\u6750\uFF09\uFF0C\u4E0D\u8981\u548C\u6280\u80FD\u91CD\u540D\u3002effects \u6BCF\u4E2A\u5199 1 \u5230 2 \u6761\uFF0C\u5C3D\u91CF\u628A\u70B9\u6570\u7528\u6EE1\uFF08\u4E00\u6761 large\uFF0C\u6216\u8005\u4E00\u6761 medium \u52A0\u4E00\u6761 small\uFF09\uFF0C\u53EA\u6709\u4E00\u6761 medium \u7684\u4E0D\u8981\u8D85\u8FC7\u4E00\u534A\u3002id \u53EA\u80FD\u4ECE\u8FD9\u4E9B\u91CC\u9009\uFF1A${EFFECT_IDS.map((id) => `${id}\uFF08${EFFECT_ASKS[id]}\uFF09`).join("\u3001")}\u3002size \u662F ${SIZES.join("\u3001")}\uFF1B${plain.join(" \u548C ")} \u4E0D\u5199 size\u3002\u4E00\u4E2A${word}\u7684\u6548\u679C\u52A0\u8D77\u6765\u4E0D\u8D85\u8FC7 ${PERK_BUDGET} \u70B9\uFF1Asmall \u7B97 1 \u70B9\uFF0Cmedium 2 \u70B9\uFF0Clarge 3 \u70B9\uFF0C${plain.join("\u3001")} \u5404 ${EFFECTS2[plain[0]].cost} \u70B9\u3002\u60F3\u5199\u6709\u4EE3\u4EF7\u7684\uFF0C\u7ED9\u5176\u4E2D\u4E00\u6761\u52A0 "minus": true\uFF0C\u5B83\u5C31\u53CD\u8FC7\u6765\u53D8\u6210\u574F\u5904\uFF0C\u5E76\u9000\u56DE\u4E00\u534A\u7684\u70B9\u6570\uFF08\u53EA\u6709${sized.slice(0, 3).join("\u3001")}\u8FD9\u7C7B\u5E26 size \u7684\u53EF\u4EE5\uFF09\u3002\u51E0\u4E2A${word}\u4E4B\u95F4\u8981\u6709\u533A\u522B\uFF1A\u504F\u8FDB\u653B\u7684\u3001\u504F\u9632\u5B88\u7684\u3001\u504F\u8EAB\u6CD5\u7684\u3001\u504F\u68C0\u5B9A\u7684\u90FD\u8981\u6709\uFF0C\u4E0D\u8981\u5168\u662F\u52A0\u4F24\u5BB3\u3002\u5F88\u5C11\u6253\u67B6\u7684\u6545\u4E8B\uFF08\u65E5\u5E38\u3001\u604B\u7231\u3001\u89E3\u8C1C\uFF09\u4EE5 check \u548C gain \u4E3A\u4E3B\uFF0C\u4E0D\u5199\u6218\u6597\u91CC\u624D\u6709\u7528\u7684\u3002\u5176\u4E2D\u6700\u591A\u4E24\u4E2A\u53EF\u4EE5\u6559\u4F1A\u4E00\u4E2A\u6280\u80FD\uFF1A\u52A0 "skill": {"name": "\u6280\u80FD\u540D", "kind": "strike"}\uFF08kind \u540C skills\uFF0C\u540D\u5B57\u4E0D\u8981\u548C\u5DF2\u6709\u7684\u6280\u80FD\u91CD\u590D\uFF09\uFF0C\u8FD9\u7B97 ${PERK_SKILL_COST} \u70B9\uFF0Ceffects \u76F8\u5E94\u5C11\u5199 ${PERK_SKILL_COST} \u70B9\uFF0C\u4E5F\u53EF\u4EE5\u4E0D\u5199 effects\u3002`;
}

// web/shared/game/rank.js
var STEPS_PER_RANK = 4;
var GAP_STEPS = { [-2]: -STEPS_PER_RANK, [-1]: -2, 0: 0, 1: 2, 2: STEPS_PER_RANK, 3: STEPS_PER_RANK * 2 };

// web/shared/game/raise.js
var NATURES = [
  ["body", "grace", "\u6C89\u7A33"],
  ["body", "mind", "\u83BD\u649E"],
  ["body", "charm", "\u5B64\u50FB"],
  ["grace", "body", "\u8F7B\u7075"],
  ["grace", "mind", "\u6025\u8E81"],
  ["grace", "charm", "\u673A\u8B66"],
  ["mind", "body", "\u806A\u6167"],
  ["mind", "grace", "\u6C89\u9759"],
  ["mind", "charm", "\u51B7\u50B2"],
  ["charm", "body", "\u4EB2\u4EBA"],
  ["charm", "grace", "\u61A8\u539A"],
  ["charm", "mind", "\u6D3B\u6CFC"]
].map(([up, down, name2]) => ({ id: `${up}-${down}`, up, down, name: name2 }));

// web/shared/game/heroes.js
var isRecord6 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
var PROTOTYPE_KEYS = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function cleanHeroFields(value) {
  const out = {};
  if (!isRecord6(value)) return out;
  for (const [key, path4] of Object.entries(value).slice(0, 8)) if (key.trim() && !PROTOTYPE_KEYS.has(key) && typeof path4 === "string" && path4.trim()) out[key.trim().slice(0, 24)] = path4.trim().slice(0, 120);
  return out;
}

// web/shared/game/sheet.js
var LEVELS = ["off", "light", "full"];
var DIFFICULTIES = ["easy", "normal", "hard"];
var FIGHT_RATES = ["rare", "normal", "often"];
var RANK_SPANS = ["wide", "narrow"];
var ATTRIBUTES = [
  { id: "body", name: "\u4F53\u9B44", words: ["\u529B\u91CF", "\u8010\u529B", "\u4F53\u529B", "\u81C2\u529B", "\u4F53\u8D28", "\u8FD0\u52A8", "\u683C\u6597", "\u8089\u640F", "\u6500\u722C", "\u6E38\u6CF3"] },
  { id: "grace", name: "\u7075\u5DE7", words: ["\u654F\u6377", "\u95EA\u907F", "\u6F5C\u884C", "\u8F7B\u529F", "\u8EAB\u6CD5", "\u9690\u533F", "\u5C04\u51FB", "\u9A7E\u9A76", "\u5F00\u9501", "\u5999\u624B", "\u53CD\u5E94"] },
  { id: "mind", name: "\u5FC3\u667A", words: ["\u667A\u529B", "\u611F\u77E5", "\u610F\u5FD7", "\u5B66\u8BC6", "\u6D1E\u5BDF", "\u4FA6\u67E5", "\u8046\u542C", "\u7075\u611F", "\u56FE\u4E66\u9986", "\u795E\u79D8\u5B66", "\u5FC3\u7406\u5B66", "\u7406\u667A", "\u533B\u5B66", "\u533B\u7597", "\u6025\u6551", "\u79D1\u6280", "\u5DE5\u7A0B", "\u9ED1\u5BA2", "\u9A87\u5165", "\u8BA1\u7B97\u673A", "\u5965\u672F", "\u6CD5\u672F", "\u795E\u5B66", "\u4FE1\u4EF0", "\u77E5\u8BC6", "\u8C03\u67E5"] },
  { id: "charm", name: "\u9B45\u529B", words: ["\u4EA4\u6D89", "\u8BF4\u670D", "\u6B3A\u9A97", "\u5A01\u5413", "\u8BDD\u672F", "\u9B45\u60D1", "\u6050\u5413", "\u8868\u6F14", "\u5916\u4EA4"] }
];
var WORD_KEYS = ["body", "grace", "mind", "charm", "life", "minion", "normal", "elite", "boss", "skill", "bag", "experience", "party", "perk", "weapon", "armour", "trinket", "common", "fine", "rare", "epic", "form", "evolve", "money", "money2"];
var DEFAULT_WORDS = { body: "\u4F53\u9B44", grace: "\u7075\u5DE7", mind: "\u5FC3\u667A", charm: "\u9B45\u529B", life: "\u751F\u547D", minion: "\u6742\u5175", normal: "\u666E\u901A", elite: "\u7CBE\u82F1", boss: "\u9996\u9886", skill: "\u6280\u80FD", bag: "\u80CC\u5305", experience: "\u7ECF\u9A8C", party: "\u961F\u4F0D", perk: "\u5929\u8D4B", weapon: "\u6B66\u5668", armour: "\u9632\u5177", trinket: "\u9970\u54C1", common: "\u666E\u901A", fine: "\u7CBE\u826F", rare: "\u7A00\u6709", epic: "\u4F20\u8BF4", form: "\u5F62\u6001", evolve: "\u8FDB\u5316", money: "\u91D1\u94B1", money2: "\u7B2C\u4E8C\u79CD\u94B1" };
var MAX_WORD = 8;
function cleanWords(value) {
  const out = {};
  if (!isRecord7(value)) return out;
  for (const key of WORD_KEYS) {
    const word = typeof value[key] === "string" ? value[key].trim().slice(0, MAX_WORD) : "";
    if (word && word !== DEFAULT_WORDS[key]) out[key] = word;
  }
  return out;
}
var MIN_ATTRIBUTE = 6;
var MAX_ATTRIBUTE = 20;
var AVERAGE = 10;
var ATTRIBUTE_POINTS = 8;
var MAX_THINGS = 200;
var MAX_FOES = 200;
var MAX_RANKS = 24;
var MAX_COMPANIONS = 8;
var MAX_PARTY = 8;
var FOE_PICTURE = /^[\w-]{1,64}\.(png|jpg|webp)$/;
var MAX_SKILL_PICTURES = 240;
var MAX_SKILL_TYPES = 240;
var EFFECTS3 = ["heal", "energy", "calm", "damage", "cure", "boost", "tame", "none"];
var STRENGTHS = ["small", "medium", "large"];
var STRENGTHLESS = /* @__PURE__ */ new Set(["cure", "boost", "none"]);
var TEACH = "teach";
var PACES2 = ["fast", "normal", "slow"];
var isRecord7 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
var words3 = (value, max) => Array.isArray(value) ? value.filter((word) => typeof word === "string" && word.trim()).map((word) => word.trim().slice(0, 40)).slice(0, max) : [];
function cleanThings(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((thing) => isRecord7(thing) && typeof thing.name === "string" && thing.name.trim()).map((thing) => ({ name: thing.name.trim().slice(0, 40), count: Number.isInteger(thing.count) && thing.count > 0 ? thing.count : 1 })).slice(0, MAX_THINGS);
}
function cleanRulebook(value) {
  const book = isRecord7(value) ? value : {};
  const start = isRecord7(book.start) ? book.start : {};
  const forms = cleanForms(book.forms, words3(book.ranks, MAX_RANKS));
  const taught = { ...taughtByThings(cleanItems(book.items)), ...taughtSkills({ perks: cleanPerks(book.perks), forms }) };
  const attributes = {};
  for (const { id } of ATTRIBUTES) {
    const stored = Number(book.attributes?.[id]);
    attributes[id] = Number.isFinite(stored) ? Math.min(MAX_ATTRIBUTE, Math.max(MIN_ATTRIBUTE, Math.round(stored))) : AVERAGE;
  }
  return {
    level: LEVELS.includes(book.level) ? book.level : "off",
    // 题材: what the rule window shows as picked; what it set is below.
    theme: typeof book.theme === "string" ? book.theme.slice(0, 20) : "",
    // What this story calls energy; '' = 气力.
    energyName: typeof book.energyName === "string" ? book.energyName.trim().slice(0, 6) : "",
    difficulty: DIFFICULTIES.includes(book.difficulty) ? book.difficulty : "normal",
    // 战斗设置: how hard the foes are (a book from before this followed 难度), and how often the story brings them on.
    fightDifficulty: DIFFICULTIES.includes(book.fightDifficulty) ? book.fightDifficulty : DIFFICULTIES.includes(book.difficulty) ? book.difficulty : "normal",
    fightRate: FIGHT_RATES.includes(book.fightRate) ? book.fightRate : "normal",
    // 剧情暂停: true, false, or null for what suits the preset (pausesOn).
    pause: typeof book.pause === "boolean" ? book.pause : null,
    attributes,
    start: { things: cleanThings(start.things), skills: words3(start.skills, 40), ...words3(start.party, MAX_PARTY).length ? { party: words3(start.party, MAX_PARTY) } : {}, ...typeof start.rank === "string" && start.rank.trim() ? { rank: start.rank.trim().slice(0, 40) } : {} },
    // 等级阶梯: low to high; none and the model says how foes stand to the player.
    ranks: words3(book.ranks, MAX_RANKS),
    rankSpan: RANK_SPANS.includes(book.rankSpan) ? book.rankSpan : "wide",
    // 理智: a story of horror counts it.
    sanity: book.sanity === true,
    // 开局数值: 'persona' has a model read who the player is in each new chat (start.js); kept only when so.
    ...book.startBy === "persona" ? { startBy: "persona" } : {},
    bindings: cleanBindings(book.bindings),
    items: cleanItems(book.items),
    skills: { ...taught, ...cleanSkills(book.skills) },
    foes: cleanFoes(book.foes),
    // 技能特写: a skill's own picture, cut in full screen when it is used. Kept only when some skill has one.
    ...Object.keys(cleanSkillPictures(book.skillPictures)).length ? { skillPictures: cleanSkillPictures(book.skillPictures) } : {},
    companions: cleanCompanions(book.companions),
    words: cleanWords(book.words),
    // 成长 (growth.js): how far it goes, and the 天赋 that are this card's own. Neither said is the rules as they were.
    ...cleanGrowth(book.growth) ? { growth: cleanGrowth(book.growth) } : {},
    // 技能的附加: kept only when a skill has some.
    ...Object.keys(cleanSkillAdds(book.skillAdds, { skills: cleanSkills(book.skills), companions: book.companions })).length ? { skillAdds: cleanSkillAdds(book.skillAdds, { skills: cleanSkills(book.skills), companions: book.companions }) } : {},
    // 自定义数值: a skill's own numbers and 倍率, kept only when some skill has them (plans/26).
    ...Object.keys(cleanSkillTunes(book.skillTune, { skills: cleanSkills(book.skills), companions: book.companions })).length ? { skillTune: cleanSkillTunes(book.skillTune, { skills: cleanSkills(book.skills), companions: book.companions }) } : {},
    // 擒技 (plans/29): what kind of one each of the skills of the kind `hold` is; and adult content said to be off.
    ...Object.keys(cleanSkillHolds(book.skillHolds, { ...taught, ...cleanSkills(book.skills) })).length ? { skillHolds: cleanSkillHolds(book.skillHolds, { ...taught, ...cleanSkills(book.skills) }) } : {},
    ...book.adult === false ? { adult: false } : {},
    // 群像 (plans/30): the fields a row of the other heroes keeps that the one played has outside their subtree.
    ...Object.keys(cleanHeroFields(book.heroFields)).length ? { heroFields: cleanHeroFields(book.heroFields) } : {},
    // 成长节奏: kept only when it is not the usual one, so a book from before this is as it was.
    ...PACES2.includes(book.pace) && book.pace !== "normal" ? { pace: book.pace } : {},
    ...cleanPerks(book.perks).length ? { perks: cleanPerks(book.perks) } : {},
    ...Object.keys(forms).length ? { forms } : {},
    // 玩法模块 (plans/14): who fights, what beats what, and whether a foe brought down can be taken along. Each kept only when on.
    ...book.lead === "command" ? { lead: "command" } : {},
    ...book.tame === true ? { tame: true } : {},
    ...Object.keys(cleanTypes(book.types)).length ? { types: cleanTypes(book.types), ...Object.keys(cleanSkillTypes(book.skillTypes, cleanTypes(book.types))).length ? { skillTypes: cleanSkillTypes(book.skillTypes, cleanTypes(book.types)) } : {}, ...Object.hasOwn(cleanTypes(book.types), typeName(book.selfType)) ? { selfType: typeName(book.selfType) } : {} } : {}
  };
}
function cleanSkillPictures(value) {
  const out = {};
  if (!isRecord7(value)) return out;
  for (const [name2, file] of Object.entries(value)) {
    const key = name2.trim().slice(0, 40);
    if (!key || !FOE_PICTURE.test(file ?? "")) continue;
    out[key] = file;
    if (Object.keys(out).length >= MAX_SKILL_PICTURES) break;
  }
  return out;
}
function cleanFoes(value) {
  const out = {};
  if (!isRecord7(value)) return out;
  const kept = Object.entries(value).filter(([, foe]) => isRecord7(foe));
  while (kept.length > MAX_FOES) {
    const plain = kept.findIndex(([, foe]) => !FOE_PICTURE.test(foe.file ?? ""));
    kept.splice(Math.max(0, plain), 1);
  }
  for (const [name2, foe] of kept) {
    out[name2.slice(0, 40)] = {
      looks: typeof foe.looks === "string" ? foe.looks.trim().slice(0, 300) : "",
      moves: words3(foe.moves, 4),
      ...FOE_PICTURE.test(foe.file ?? "") ? { file: foe.file } : {},
      ...cleanFoeAdds(foe.adds).length ? { adds: cleanFoeAdds(foe.adds) } : {},
      // 擒技 (plans/29): two at most here; a fight keeps what the foe's tier has room for.
      ...cleanHolds(foe.holds).length ? { holds: cleanHolds(foe.holds) } : {},
      ...typeName(foe.type) ? { type: typeName(foe.type) } : {},
      // 养成: the rank its kind stands at in the wild, and its 种族值.
      ...typeof foe.rank === "string" && foe.rank.trim() ? { rank: foe.rank.trim().slice(0, 12) } : {},
      // Where it is met, for the 图鉴.
      ...typeof foe.where === "string" && foe.where.trim() ? { where: foe.where.trim().slice(0, 24) } : {},
      ...cleanSpecies(foe.attributes) ? { attributes: cleanSpecies(foe.attributes) } : {}
    };
  }
  return out;
}
var typeName = (value) => typeof value === "string" ? value.trim().slice(0, 8) : "";
var MAX_TYPES = 8;
function cleanTypes(value) {
  const out = {};
  if (!isRecord7(value)) return out;
  const names = Object.keys(value).map(typeName).filter(Boolean).slice(0, MAX_TYPES);
  for (const [name2, beats] of Object.entries(value)) {
    const own = typeName(name2);
    if (!names.includes(own)) continue;
    out[own] = [...new Set((Array.isArray(beats) ? beats : []).map(typeName).filter((beaten) => beaten !== own && names.includes(beaten)))];
  }
  return Object.keys(out).length > 1 ? out : {};
}
function cleanSkillTypes(value, types) {
  const out = {};
  for (const [name2, type] of Object.entries(isRecord7(value) ? value : {}).slice(0, MAX_SKILL_TYPES)) if (name2.trim() && Object.hasOwn(types, typeName(type))) out[name2.trim().slice(0, 40)] = typeName(type);
  return out;
}
function cleanCompanions(value) {
  const out = {};
  if (!isRecord7(value)) return out;
  for (const [name2, companion] of Object.entries(value).slice(0, MAX_COMPANIONS)) {
    if (!isRecord7(companion) || !name2.trim()) continue;
    const attributes = {};
    for (const { id } of ATTRIBUTES) {
      const stored = Number(companion.attributes?.[id]);
      attributes[id] = Number.isFinite(stored) ? Math.min(MAX_ATTRIBUTE, Math.max(MIN_ATTRIBUTE, Math.round(stored))) : AVERAGE;
    }
    const skills = {};
    for (const [skill, kind] of Object.entries(isRecord7(companion.skills) ? companion.skills : {}).slice(0, 6)) if (skill.trim()) skills[skill.trim().slice(0, 40)] = SKILLS[kind] ? kind : "";
    out[name2.trim().slice(0, 40)] = { keys: words3(companion.keys, 6), attributes, skills, ...Number.isInteger(companion.level) && companion.level > 0 ? { level: Math.min(99, companion.level) } : {}, ...typeName(companion.type) ? { type: typeName(companion.type) } : {} };
  }
  return out;
}
function skillKindIn(book, name2) {
  const theirs = Object.values(book?.companions ?? {}).map((companion) => companion?.skills?.[name2]).find((kind) => SKILLS[kind]);
  return SKILLS[book?.skills?.[name2]] ? book.skills[name2] : theirs ?? skillKindOf(name2);
}
function cleanSkillAdds(value, book) {
  const out = {};
  if (!isRecord7(value)) return out;
  for (const [name2, adds] of Object.entries(value).slice(0, MAX_THINGS)) {
    const kept = cleanAdds(adds, skillKindIn(book, name2));
    if (name2.trim() && kept.length) out[name2.trim().slice(0, 40)] = kept;
  }
  return out;
}
function cleanSkillTunes(value, book) {
  const out = {};
  if (!isRecord7(value)) return out;
  for (const [name2, tune] of Object.entries(value).slice(0, MAX_THINGS)) {
    const kept = cleanTune(tune, skillKindIn(book, name2));
    if (name2.trim() && kept) out[name2.trim().slice(0, 40)] = kept;
  }
  return out;
}
function cleanSkillHolds(value, skills) {
  const out = {};
  for (const [name2, kind] of Object.entries(skills)) if (kind === "hold") out[name2] = cleanSkillHold(isRecord7(value) ? value[name2] : null);
  return out;
}
function cleanSkills(value) {
  const out = {};
  if (!isRecord7(value)) return out;
  for (const [name2, kind] of Object.entries(value).slice(0, MAX_THINGS)) if (SKILLS[kind]) out[name2.slice(0, 40)] = kind;
  return out;
}
function cleanItems(value) {
  const out = {};
  if (!isRecord7(value)) return out;
  for (const [name2, effect] of Object.entries(value).slice(0, MAX_THINGS)) {
    if (cleanGear(effect, name2)) {
      out[name2.slice(0, 40)] = cleanGear(effect, name2);
      continue;
    }
    if (isRecord7(effect) && effect.type === TEACH) {
      const skill = typeof effect.skill === "string" ? effect.skill.trim().slice(0, 40) : "";
      if (skill) out[name2.slice(0, 40)] = { type: TEACH, skill, ...SKILLS[effect.kind] ? { kind: effect.kind } : {} };
      continue;
    }
    if (!isRecord7(effect) || !EFFECTS3.includes(effect.type)) continue;
    out[name2.slice(0, 40)] = { type: effect.type, ...STRENGTHLESS.has(effect.type) ? {} : { size: STRENGTHS.includes(effect.size) ? effect.size : "medium" } };
  }
  return out;
}
function taughtByThings(items) {
  const out = {};
  for (const item of Object.values(items)) if (item.type === TEACH && item.kind) out[item.skill] = item.kind;
  return out;
}

// server/forge/prompts.mjs
var englishCard = (language) => /^(en\b|english|英文|英语)/i.test(String(language ?? "").trim());
var CARD_TYPES = {
  single: {
    talk: "\u4E00\u4E2A\u89D2\u8272\uFF1A\u6545\u4E8B\u56F4\u7740\u4E00\u4E2A\u6838\u5FC3\u89D2\u8272\u548C <user> \u7684\u5173\u7CFB\u5C55\u5F00\u3002",
    cast: "\u6838\u5FC3\u89D2\u8272 1 \u4E2A\uFF1B\u914D\u89D2 0 \u5230 3 \u4E2A\uFF0C\u6BCF\u4E2A\u90FD\u8981\u6709\u5728\u6545\u4E8B\u91CC\u7684\u4F5C\u7528\u3002"
  },
  ensemble: {
    talk: "\u51E0\u4E2A\u89D2\u8272\uFF08\u7FA4\u50CF\uFF09\uFF1A\u4E24\u5230\u56DB\u4E2A\u6838\u5FC3\u89D2\u8272\uFF0C\u5404\u6709\u81EA\u5DF1\u60F3\u8981\u7684\u4E1C\u897F\u3001\u548C <user> \u7684\u5173\u7CFB\uFF0C\u5F7C\u6B64\u4E4B\u95F4\u4E5F\u6709\u5173\u7CFB\u548C\u5F20\u529B\u3002\u65E9\u4E00\u70B9\u95EE\u6E05\u6709\u54EA\u51E0\u4E2A\u4EBA\u3001\u4ED6\u4EEC\u4E4B\u95F4\u662F\u4EC0\u4E48\u5173\u7CFB\u3002",
    cast: "\u6838\u5FC3\u89D2\u8272 2 \u5230 4 \u4E2A\uFF0C\u5404\u6709\u76EE\u7684\u3001\u548C <user> \u7684\u5173\u7CFB\u4E0D\u540C\uFF0C\u5F7C\u6B64\u4E4B\u95F4\u4E5F\u6709\u5173\u7CFB\u548C\u5F20\u529B\uFF1B\u914D\u89D2 0 \u5230 4 \u4E2A\u3002"
  },
  world: {
    talk: "\u4E00\u4E2A\u4E16\u754C\uFF08\u5192\u9669\u3001\u63A2\u7D22\u3001\u6A21\u62DF\uFF09\uFF1A\u4E3B\u89D2\u662F\u8FD9\u4E2A\u4E16\u754C\uFF0C\u6A21\u578B\u5F53\u53D9\u8FF0\u8005\u548C\u4E3B\u6301\u4EBA\uFF0C<user> \u5728\u91CC\u9762\u884C\u52A8\u3002\u5148\u95EE\u6E05\u821E\u53F0\u3001\u89C4\u5219\u3001\u5730\u70B9\u3001\u52BF\u529B\u548C <user> \u80FD\u505A\u4EC0\u4E48\uFF0C\u518D\u95EE\u4F1A\u9047\u5230\u7684\u5173\u952E\u4EBA\u7269\uFF1B\u4EBA\u7269\u4E0D\u5FC5\u4E00\u5F00\u59CB\u5C31\u5B9A\u6B7B\u3002",
    cast: "\u8FD9\u662F\u4E00\u5F20\u4EE5\u4E16\u754C\u4E3A\u4E3B\u7684\u5361\uFF1A\u5730\u70B9\u3001\u52BF\u529B\u548C\u89C4\u5219\u5199\u5F97\u5177\u4F53\uFF0C\u81F3\u5C11 3 \u4E2A\u5730\u70B9\uFF1B\u6838\u5FC3\u89D2\u8272 1 \u5230 2 \u4E2A\u5173\u952E\u4EBA\u7269\uFF08\u540C\u4F34\u3001\u5F15\u8DEF\u4EBA\u6216\u5BF9\u624B\uFF09\uFF1B\u914D\u89D2 3 \u5230 8 \u4E2A\uFF0C\u5404\u81EA\u5C5E\u4E8E\u67D0\u4E2A\u5730\u70B9\u6216\u52BF\u529B\uFF0C\u7ED9\u51FA\u80FD\u88AB\u9047\u5230\u7684\u7406\u7531\u3002\u626E\u6F14\u51C6\u5219\u91CC\u5199\u660E\u6A21\u578B\u662F\u53D9\u8FF0\u8005\uFF0C\u63CF\u5199 <user> \u6240\u5230\u4E4B\u5904\u548C\u9047\u5230\u7684\u4EBA\uFF0C\u4E0D\u66FF <user> \u884C\u52A8\u3002"
  },
  game: {
    talk: "\u5E26\u73A9\u6CD5\u7684\u5361\uFF08\u6570\u503C\u3001\u6210\u957F\u3001\u5173\u7CFB\u9636\u6BB5\uFF09\uFF1A\u9664\u4E86\u4EBA\u548C\u6545\u4E8B\uFF0C\u8981\u5546\u91CF\u6E05\u695A\u73A9\u6CD5\uFF1A\u8BB0\u5F55\u54EA\u4E9B\u4F1A\u53D8\u5316\u7684\u6570\u503C\u3001\u5B83\u4EEC\u600E\u4E48\u6DA8\u843D\u3001\u5230\u4E86\u4EC0\u4E48\u7A0B\u5EA6\u5267\u60C5\u4F1A\u53D8\u3002\u8FD9\u4E00\u7C7B\u4E00\u5B9A\u8981\u8BB0\u5F55\u6570\u503C\uFF0C\u4E0D\u5FC5\u95EE\u8981\u4E0D\u8981\uFF0C\u76F4\u63A5\u95EE\u8BB0\u54EA\u4E9B\u3001\u600E\u4E48\u53D8\u3002",
    cast: "\u6838\u5FC3\u89D2\u8272 1 \u5230 3 \u4E2A\uFF1B\u914D\u89D2 0 \u5230 4 \u4E2A\u3002\u8FD9\u662F\u4E00\u5F20\u5E26\u73A9\u6CD5\u7684\u5361\uFF1Atracking.enabled \u4E3A true\uFF0C\u53D8\u91CF 4 \u5230 10 \u4E2A\uFF0Ccheck \u5199\u6E05\u4EC0\u4E48\u4E8B\u8BA9\u5B83\u600E\u4E48\u53D8\uFF1B\u626E\u6F14\u51C6\u5219\u91CC\u5199\u660E\u6570\u503C\u5230\u4E86\u4EC0\u4E48\u7A0B\u5EA6\u5267\u60C5\u6216\u89D2\u8272\u6001\u5EA6\u4F1A\u53D8\u3002"
  }
};
var CARD_CHOICES = {
  cast: {
    single: { talk: CARD_TYPES.single.talk, plan: CARD_TYPES.single.cast },
    ensemble: { talk: CARD_TYPES.ensemble.talk, plan: CARD_TYPES.ensemble.cast }
  },
  gender: {
    female: { talk: "\u6838\u5FC3\u89D2\u8272\u662F\u5973\u6027\u3002", plan: "\u6838\u5FC3\u89D2\u8272\u90FD\u662F\u5973\u6027\uFF08\u914D\u89D2\u4E0D\u9650\uFF09\u3002" },
    male: { talk: "\u6838\u5FC3\u89D2\u8272\u662F\u7537\u6027\u3002", plan: "\u6838\u5FC3\u89D2\u8272\u90FD\u662F\u7537\u6027\uFF08\u914D\u89D2\u4E0D\u9650\uFF09\u3002" },
    mixed: { talk: "\u6838\u5FC3\u89D2\u8272\u7537\u5973\u90FD\u6709\u3002", plan: "\u6838\u5FC3\u89D2\u8272\u7537\u5973\u90FD\u6709\u3002" }
  },
  // The player's own (<user>): how the card calls and refers to them. Not picked, nothing is said and the rule
  // against 他/她 for <user> stands, as it always did.
  userGender: {
    female: { talk: "<user> \u662F\u5973\u6027\uFF1A\u6837\u4F8B\u548C\u8BD5\u5199\u91CC\u6307\u4EE3 <user> \u7528\u300C\u5979\u300D\uFF0C\u79F0\u547C\u6309\u5973\u6027\u6765\u3002", plan: "<user> \u662F\u5973\u6027\uFF1A\u6307\u4EE3 <user> \u7528\u300C\u5979\u300D\uFF08\u522B\u7684\u8BED\u8A00\u7528\u5BF9\u5E94\u7684\u4EE3\u8BCD\uFF09\uFF0C\u79F0\u547C\u548C\u5173\u7CFB\u7684\u53EB\u6CD5\u4E5F\u6309\u5973\u6027\u6765\u3002" },
    male: { talk: "<user> \u662F\u7537\u6027\uFF1A\u6837\u4F8B\u548C\u8BD5\u5199\u91CC\u6307\u4EE3 <user> \u7528\u300C\u4ED6\u300D\uFF0C\u79F0\u547C\u6309\u7537\u6027\u6765\u3002", plan: "<user> \u662F\u7537\u6027\uFF1A\u6307\u4EE3 <user> \u7528\u300C\u4ED6\u300D\uFF08\u522B\u7684\u8BED\u8A00\u7528\u5BF9\u5E94\u7684\u4EE3\u8BCD\uFF09\uFF0C\u79F0\u547C\u548C\u5173\u7CFB\u7684\u53EB\u6CD5\u4E5F\u6309\u7537\u6027\u6765\u3002" }
  },
  play: {
    bond: "\u597D\u611F\u4E0E\u5173\u7CFB\u9636\u6BB5\uFF08\u597D\u611F\u3001\u4FE1\u4EFB\u8FD9\u7C7B\u5173\u7CFB\u6570\u503C\uFF0C\u6838\u5FC3\u89D2\u8272\u7684\u6027\u683C\u968F\u5B83\u5206\u9636\u6BB5\uFF09",
    growth: "\u6210\u957F\u4E0E\u80FD\u529B\uFF08\u7B49\u7EA7\u3001\u4FEE\u4E3A\u3001\u6280\u80FD\u8FD9\u7C7B\u4F1A\u63D0\u5347\u7684\u6570\u503C\uFF0C\u4EE5\u53CA\u63D0\u5347\u7684\u6761\u4EF6\uFF09",
    resources: "\u7ECF\u8425\u4E0E\u8D44\u6E90\uFF08\u91D1\u94B1\u3001\u7269\u8D44\u3001\u58F0\u671B\u8FD9\u7C7B\u6709\u6536\u6709\u652F\u7684\u8D44\u6E90\u548C\u4EE3\u4EF7\uFF09",
    countdown: "\u5012\u8BA1\u65F6\u4E0E\u4E8B\u4EF6\uFF08\u5269\u4F59\u5929\u6570\u6216\u671F\u9650\uFF0C\u5230\u4E86\u8282\u70B9\u5C31\u53D1\u751F\u4E8B\u4EF6\uFF09",
    explore: "\u63A2\u7D22\u4E0E\u7EBF\u7D22\uFF08\u5730\u70B9\u4E00\u4E2A\u4E2A\u89E3\u9501\u3001\u7EBF\u7D22\u4E00\u6761\u6761\u6536\u96C6\uFF0C\u591F\u4E86\u624D\u63ED\u5F00\u771F\u76F8\uFF09",
    battle: "\u6218\u6597\u4E0E\u6210\u957F\uFF08\u5185\u7F6E\u89C4\u5219\uFF1A\u68C0\u5B9A\u3001\u56DE\u5408\u5236\u6218\u6597\u3001\u80CC\u5305\u3001\u4EFB\u52A1\u3001\u5347\u7EA7\uFF09"
  },
  format: {
    text: { talk: "\u7EAF\u6587\u672C\u5361\uFF1A\u4E0D\u8BB0\u5F55\u6570\u503C\uFF0C\u4E0D\u7528\u95EE\u72B6\u6001\u680F\u3002", plan: "tracking.enabled \u4E3A false\uFF1A\u8FD9\u5F20\u5361\u4E0D\u8BB0\u5F55\u6570\u503C\u3002" },
    mvu: { talk: "\u8981\u8BB0\u5F55\u4F1A\u53D8\u5316\u7684\u6570\u503C\uFF0C\u663E\u793A\u5728\u72B6\u6001\u680F\u91CC\uFF08\u6587\u5B57\u663E\u793A\u5C31\u597D\uFF09\u3002", plan: "tracking.enabled \u4E3A true\uFF0C\u53D8\u91CF 3 \u5230 10 \u4E2A\u3002" },
    "mvu-ui": { talk: "\u8981\u8BB0\u5F55\u4F1A\u53D8\u5316\u7684\u6570\u503C\uFF0C\u914D\u4E00\u4E2A\u7F8E\u5316\u7684\u72B6\u6001\u680F\u3002", plan: "tracking.enabled \u4E3A true\uFF0C\u53D8\u91CF 3 \u5230 10 \u4E2A\uFF1B\u6BCF\u4E2A\u53D8\u91CF\u7684 show \u9009\u6700\u5408\u9002\u7684\u663E\u793A\u65B9\u5F0F\uFF08meter \u8FDB\u5EA6\u6761\u3001number\u3001text\u3001tags\u3001flag\uFF09\u3002" }
  }
};
var BATTLE_PLAN = `\u8FD9\u5F20\u5361\u7528\u5E94\u7528\u5185\u7F6E\u7684\u89C4\u5219\uFF1A\u751F\u547D\u3001\u6C14\u529B\u3001\u7B49\u7EA7\u3001\u7ECF\u9A8C\u3001\u80CC\u5305\u3001\u4EFB\u52A1\u3001\u68C0\u5B9A\u548C\u6218\u6597\u7ED3\u7B97\u90FD\u7531\u7A0B\u5E8F\u7B97\u3002tracking \u91CC\u4E0D\u8981\u6709\u8FD9\u4E9B\u6570\u503C\uFF0C\u626E\u6F14\u51C6\u5219\u4E5F\u4E0D\u5199\u6218\u6597\u6D41\u7A0B\u548C\u4F24\u5BB3\u3002\u65B9\u6848\u91CC\u591A\u5199\u4E00\u4E2A game \u5B57\u6BB5\uFF1A{"attributes": {"body": 12, "grace": 10, "mind": 11, "charm": 10}, "skills": [{"name": "\u6280\u80FD\u540D", "kind": "strike"}], "things": [{"name": "\u7269\u54C1\u540D", "count": 2, "type": "heal", "size": "medium"}], "foes": [{"name": "\u654C\u4EBA\u540D", "looks": "English tags for its picture", "moves": ["\u62DB\u5F0F\u540D"]}]}\u3002attributes \u662F ${ATTRIBUTES.map((item) => `${item.id}\uFF08${item.name}\uFF09`).join("\u3001")}\uFF0C\u5E38\u4EBA ${AVERAGE}\uFF0C\u6BD4 ${AVERAGE} \u591A\u51FA\u6765\u7684\u52A0\u8D77\u6765\u4E0D\u8D85\u8FC7 ${ATTRIBUTE_POINTS} \u70B9\uFF0C\u8D34\u5408 <user> \u7684\u8EAB\u4EFD\u3002${skillsAsk()}things \u662F\u5F00\u5C40\u5E26\u7684 0 \u5230 5 \u6837\u4E1C\u897F\uFF0Ctype \u4ECE ${EFFECTS3.join("\u3001")} \u9009\uFF08\u56DE\u8840\u3001\u56DE\u6C14\u529B\u3001\u4F24\u5BB3\u3001\u89E3\u6BD2\u3001\u589E\u76CA\u3001\u6CA1\u6709\u6548\u679C\uFF09\uFF0Csize \u662F ${STRENGTHS.join("\u3001")}\u3002${gearAsk()}foes \u5199\u8FD9\u4E2A\u4E16\u754C\u5E38\u89C1\u7684 2 \u5230 6 \u79CD\u654C\u4EBA\u3002${foeAddsAsk()}${holdsAsk()}"companions" \u662F\u548C <user> \u4E00\u8D77\u884C\u52A8\u3001\u4F1A\u4E00\u8D77\u6253\u67B6\u7684\u56FA\u5B9A\u540C\u4F34\uFF1A[{"name": "\u540C\u4F34\u540D", "keys": ["\u522B\u79F0"], "attributes": {...}, "skills": [{"name": "\u6280\u80FD\u540D", "kind": "strike"}], "start": true}]\uFF0C\u4ECE\u8FD9\u5F20\u5361\u7684\u4E3B\u8981\u89D2\u8272\u91CC\u9009 0 \u5230 3 \u4E2A\uFF0C\u5C5E\u6027\u540C\u6837\u6309\u5E38\u4EBA ${AVERAGE}\u3001\u591A\u51FA\u6765\u7684\u4E0D\u8D85\u8FC7 ${ATTRIBUTE_POINTS} \u70B9\u3001\u8D34\u5408\u4EBA\u8BBE\uFF0C\u6280\u80FD 1 \u5230 3 \u4E2A\uFF0Cstart \u5199\u5F00\u5C40\u662F\u5426\u5DF2\u7ECF\u540C\u884C\uFF1B<user> \u72EC\u81EA\u884C\u52A8\u7684\u6545\u4E8B\u5199 []\u3002game \u91CC\u518D\u5199\uFF1A"energy" \u662F\u8FD9\u4E2A\u4E16\u754C\u5BF9\u6C14\u529B\u7684\u53EB\u6CD5\uFF0C\u4E24\u4E09\u4E2A\u5B57\uFF1B"words" \u662F\u8FD9\u4E2A\u4E16\u754C\u5BF9\u5C5E\u6027\u3001\u751F\u547D\u3001\u654C\u4EBA\u6863\u4F4D\u8FD9\u4E9B\u7684\u53EB\u6CD5\uFF0C\u548C\u9ED8\u8BA4\uFF08\u4F53\u9B44\u3001\u7075\u5DE7\u3001\u5FC3\u667A\u3001\u9B45\u529B\u3001\u751F\u547D\u3001\u6742\u5175\u3001\u666E\u901A\u3001\u7CBE\u82F1\u3001\u9996\u9886\u3001\u6280\u80FD\u3001\u80CC\u5305\u3001\u7ECF\u9A8C\u3001\u961F\u4F0D\u3001\u5929\u8D4B\uFF09\u4E00\u6837\u5C31\u4E0D\u5199\uFF0C\u6BD4\u5982\u602A\u517D\u517B\u6210\u5199 {"body": "\u529B\u91CF", "grace": "\u901F\u5EA6", "mind": "\u667A\u529B", "charm": "\u7F81\u7ECA", "life": "HP", "skill": "\u5FC5\u6740\u6280", "party": "\u4F19\u4F34"}\uFF0C\u952E\u662F body\u3001grace\u3001mind\u3001charm\u3001life\u3001minion\u3001normal\u3001elite\u3001boss\u3001skill\u3001bag\u3001experience\u3001party\u3001perk\uFF08\u9ED8\u8BA4\u5929\u8D4B\uFF0C\u4FEE\u4ED9\u53EF\u4EE5\u53EB\u795E\u901A\uFF0C\u6B66\u4FA0\u53EB\u5FC3\u6CD5\uFF0C\u7F51\u6E38\u53EB\u88AB\u52A8\uFF09\u3001form\uFF08\u9ED8\u8BA4\u5F62\u6001\uFF09\u3001evolve\uFF08\u9ED8\u8BA4\u8FDB\u5316\uFF0C\u53D8\u8EAB\u82F1\u96C4\u53EF\u4EE5\u53EB\u53D8\u8EAB\uFF09\uFF1B${perksAsk()}${formsAsk()}${modulesAsk()}"ranks" \u662F\u8FD9\u4E2A\u4E16\u754C\u660E\u786E\u7684\u7B49\u7EA7\uFF0C\u4ECE\u4F4E\u5230\u9AD8\uFF0C\u53EA\u5199\u5927\u7684\u7B49\u7EA7\uFF0C\u6CA1\u6709\u5C31\u5199 []\uFF1B"rank_span"\uFF1A\u5DEE\u4E00\u7EA7\u5C31\u5F88\u96BE\u6253\u5199 wide\uFF0C\u5DEE\u51E0\u7EA7\u624D\u6253\u4E0D\u8FC7\u5199 narrow\uFF1B"sanity"\uFF1A\u8FD9\u4E2A\u4E16\u754C\u7684\u6050\u6016\u4F1A\u4F24\u5230\u4EBA\u7684\u5FC3\u667A\u3001\u8981\u8BB0\u7406\u667A\u5C31\u5199 true\uFF0C\u5426\u5219 false\u3002\u4E16\u754C\u8BBE\u5B9A\u548C\u5F00\u573A\u91CC\u8981\u6709\u80FD\u6253\u8D77\u6765\u7684\u7406\u7531\u3002`;
var LOOKS = [...STATUS_THEMES, "auto"];
var OWN_WORDS = {
  zh: {
    world: "\u4E16\u754C\u8BBE\u5B9A",
    worldPurpose: (overview) => `\u821E\u53F0\u7684\u6846\u67B6\u548C\u4E0E\u5E38\u8BC6\u4E0D\u540C\u7684\u89C4\u5219\uFF1A${overview}`,
    rules: "\u626E\u6F14\u51C6\u5219",
    rulesPurpose: "\u600E\u4E48\u6F14\uFF1A\u4E92\u52A8\u89C4\u5219\u3001\u6587\u98CE\u8981\u70B9",
    history: "\u5F80\u4E8B",
    catalog: "\u89D2\u8272\u901F\u89C8",
    catalogPurpose: "\u8C01\u662F\u8C01\uFF1A\u6BCF\u4EBA\u7684\u59D3\u540D\u3001\u6027\u522B\u3001\u5E74\u9F84\u3001\u8EAB\u4EFD",
    basic: (name2) => `${name2}_\u57FA\u7840\u4FE1\u606F`,
    basicPurpose: (name2) => `${name2}\u7684\u6863\u6848\uFF1A\u8EAB\u4EFD\u3001\u5916\u8C8C\u3001\u80CC\u666F\u3001\u4E0E <user> \u7684\u5173\u7CFB`,
    palette: (name2) => `${name2}_\u6027\u683C\u8C03\u8272\u76D8`,
    palettePurpose: (name2, base, main2) => `${name2}\u7684\u6027\u683C\uFF1A\u5E95\u8272${base ? `\u300C${base}\u300D` : ""}\uFF0C\u4E3B\u8272\u8C03${main2.map((m) => `\u300C${m}\u300D`).join("")}\uFF0C\u6BCF\u4E00\u9762\u843D\u5230\u5177\u4F53\u573A\u666F\u548C\u884C\u4E3A`,
    facets: (name2) => `${name2}_\u4E09\u9762\u6027`,
    facetsPurpose: (name2) => `${name2}\u5728\u4E0D\u540C\u5904\u5883\u4E0B\u7684\u51E0\u526F\u9762\u5B54\uFF1A\u89E6\u53D1\u3001\u72B6\u6001\u3001\u8BED\u6599\u3001\u8EAB\u4F53\u4E60\u60EF`,
    rephrase: (name2) => `${name2}_\u4E8C\u6B21\u89E3\u91CA`,
    rephrasePurpose: (name2) => `\u7EA0\u6B63\u5BF9${name2}\u7684\u523B\u677F\u7406\u89E3\uFF1A\u6BCF\u79CD\u6027\u683C\u771F\u6B63\u7684\u610F\u601D\u3001\u4F55\u65F6\u51FA\u73B0\u3001\u4F55\u65F6\u4E0D\u51FA\u73B0`,
    stagesPurpose: (names) => `\u5206\u9636\u6BB5\uFF1A${names.join(" \u2192 ")}`,
    initvar: "[InitVar]\u8BF7\u52FF\u6253\u5F00",
    initvarPurpose: "\u53D8\u91CF\u7684\u521D\u59CB\u503C\uFF08\u4E0D\u53D1\u7ED9\u6A21\u578B\uFF0C\u5F00\u5C40\u65F6\u8BFB\u5165\uFF09",
    variables: "\u53D8\u91CF\u5217\u8868",
    variablesPurpose: "\u6BCF\u8F6E\u628A\u5F53\u524D\u53D8\u91CF\u4EA4\u7ED9\u6A21\u578B",
    updateRules: "[mvu_update]\u53D8\u91CF\u66F4\u65B0\u89C4\u5219",
    updateRulesPurpose: "\u6BCF\u4E2A\u53D8\u91CF\u4EC0\u4E48\u65F6\u5019\u3001\u600E\u4E48\u53D8",
    updateFormat: "[mvu_update]\u53D8\u91CF\u8F93\u51FA\u683C\u5F0F",
    updateFormatPurpose: "\u8BA9\u6A21\u578B\u5728\u56DE\u590D\u672B\u5C3E\u5199\u51FA\u53D8\u91CF\u66F4\u65B0",
    event: (name2) => `\u4E8B\u4EF6_${name2}`,
    eventOnce: "\u53EA\u53D1\u751F\u4E00\u6B21\uFF1A\u524D\u6587\u5DF2\u7ECF\u5199\u8FC7\u8FD9\u4EF6\u4E8B\uFF0C\u5C31\u628A\u5B83\u5F53\u4F5C\u53D1\u751F\u8FC7\u7684\u4E8B\uFF0C\u4E0D\u518D\u91CD\u6F14\u3002",
    eventOnceMarked: (op) => `\u53EA\u53D1\u751F\u4E00\u6B21\uFF1A\u8FD9\u4EF6\u4E8B\u771F\u6B63\u5199\u8FDB\u6545\u4E8B\u7684\u90A3\u4E00\u8F6E\uFF0C\u5728\u53D8\u91CF\u66F4\u65B0\u7684 JSONPatch \u91CC\u52A0\u4E0A ${op}\uFF0C\u4E4B\u540E\u8FD9\u4E00\u6761\u5C31\u4E0D\u518D\u51FA\u73B0\u3002\u524D\u6587\u5DF2\u7ECF\u5199\u8FC7\u8FD9\u4EF6\u4E8B\u7684\uFF0C\u5F53\u4F5C\u53D1\u751F\u8FC7\u7684\u4E8B\uFF0C\u4E0D\u518D\u91CD\u6F14\uFF0C\u4E5F\u7167\u6837\u52A0\u4E0A\u3002`,
    perspective: "\u7B2C\u4E09\u4EBA\u79F0",
    greeting: (n) => `\u5F00\u573A ${n}`,
    separator: "\uFF1B"
  },
  en: {
    world: "World",
    worldPurpose: (overview) => `the stage and the rules that differ from common sense: ${overview}`,
    rules: "Roleplay rules",
    rulesPurpose: "how to play it: interaction rules, style points",
    history: "Backstory",
    catalog: "Cast overview",
    catalogPurpose: "who is who: each one's name, gender, age, role",
    basic: (name2) => `${name2}_Profile`,
    basicPurpose: (name2) => `${name2}'s profile: identity, looks, background, relationship with <user>`,
    palette: (name2) => `${name2}_Personality`,
    palettePurpose: (name2, base, main2) => `${name2}'s personality: base${base ? ` "${base}"` : ""}, main tones${main2.map((m) => ` "${m}"`).join("")}, each shown in concrete scenes and behavior`,
    facets: (name2) => `${name2}_Facets`,
    facetsPurpose: (name2) => `${name2}'s faces in different situations: trigger, state, lines, physical habits`,
    rephrase: (name2) => `${name2}_Clarifications`,
    rephrasePurpose: (name2) => `correct stock readings of ${name2}: what each trait really means, when it shows and when it doesn't`,
    stagesPurpose: (names) => `in stages: ${names.join(" \u2192 ")}`,
    initvar: "[InitVar] do not open",
    initvarPurpose: "the variables' starting values (not sent to the model; read when a chat starts)",
    variables: "Variables",
    variablesPurpose: "gives the model the current variables every turn",
    updateRules: "[mvu_update] Variable update rules",
    updateRulesPurpose: "when and how each variable changes",
    updateFormat: "[mvu_update] Variable output format",
    updateFormatPurpose: "has the model write the variable updates at the end of its reply",
    event: (name2) => `Event_${name2}`,
    eventOnce: "This happens once: if the story has already shown it, treat it as something that happened and do not play it again.",
    eventOnceMarked: (op) => `This happens once: in the turn the story really shows it, put ${op} in the JSONPatch of the variable update, and this entry will not come again. If the story has already shown it, treat it as something that happened, do not play it again, and add it all the same.`,
    perspective: "Third person",
    greeting: (n) => `Greeting ${n}`,
    separator: "; "
  }
};
var ownWords = (language) => OWN_WORDS[englishCard(language) ? "en" : "zh"];
var LIST_FIELDS = {
  places: ["description"],
  factions: ["description"],
  characters: ["identity", "relationship", "gender"],
  events: ["when", "keywords", "content"]
};
var PLAN_LISTS = Object.keys(LIST_FIELDS);

// server/forge/edit.mjs
var import_yaml4 = __toESM(require_dist(), 1);

// server/regex.mjs
import { randomUUID as randomUUID2 } from "node:crypto";
var MAX_SCRIPTS = 200;
var MAX_TEXT = 6e6;
function cleanScripts(list2) {
  if (!Array.isArray(list2)) throw httpError(400, msg`正则列表的格式不对`);
  if (list2.length > MAX_SCRIPTS) throw httpError(400, msg`正则太多（最多 ${MAX_SCRIPTS} 条）`);
  const seen = /* @__PURE__ */ new Set();
  return normalizeScripts(list2).map((script) => {
    if (script.findRegex.length > MAX_TEXT || script.replaceString.length > MAX_TEXT) throw httpError(400, msg`「${script.scriptName || script.findRegex.slice(0, 24)}」太长了`);
    const id = script.id && !seen.has(script.id) ? script.id.slice(0, 64) : randomUUID2();
    seen.add(id);
    return { ...script, id };
  });
}

// server/forge/edit.mjs
var FIELD_TAGS = Object.freeze({
  name: "name",
  description: "description",
  personality: "personality",
  scenario: "scenario",
  mesExample: "mes_example",
  systemPrompt: "system_prompt",
  postHistoryInstructions: "post_history_instructions",
  depthPrompt: "depth_prompt",
  creatorNotes: "creator_notes",
  creator: "creator",
  tags: "tags"
});
var FIELD_ALIASES = {
  name: ["\u540D\u5B57", "\u540D\u79F0", "\u89D2\u8272\u540D"],
  description: ["\u63CF\u8FF0", "\u89D2\u8272\u63CF\u8FF0", "\u4EBA\u7269\u63CF\u8FF0", "\u8BBE\u5B9A"],
  personality: ["\u6027\u683C", "\u6027\u683C\u6458\u8981"],
  scenario: ["\u573A\u666F"],
  mesExample: ["\u5BF9\u8BDD\u793A\u4F8B", "\u793A\u4F8B\u5BF9\u8BDD", "example_dialogue"],
  systemPrompt: ["\u7CFB\u7EDF\u63D0\u793A\u8BCD"],
  postHistoryInstructions: ["\u5386\u53F2\u540E\u6307\u4EE4", "\u540E\u7F6E\u6307\u4EE4", "jailbreak"],
  depthPrompt: ["\u89D2\u8272\u5907\u6CE8", "\u6DF1\u5EA6\u63D0\u793A\u8BCD", "character_note"],
  creatorNotes: ["\u521B\u4F5C\u8005\u5907\u6CE8", "\u4F5C\u8005\u5907\u6CE8"],
  creator: ["\u4F5C\u8005", "\u521B\u4F5C\u8005"],
  tags: ["\u6807\u7B7E"]
};
var fieldName = (name2) => String(name2 ?? "").trim().toLowerCase().replace(/[-\s]+/g, "_");
var FIELD_OF = Object.fromEntries(
  Object.entries(FIELD_TAGS).flatMap(([key, tag]) => [[tag, key], [key.toLowerCase(), key], ...(FIELD_ALIASES[key] ?? []).map((alias) => [fieldName(alias), key])])
);

// server/forge/regex-edit.mjs
var NEW_MAX = 12;
var ON = { ai: [PLACEMENT.AI_OUTPUT], user: [PLACEMENT.USER_INPUT], both: [PLACEMENT.USER_INPUT, PLACEMENT.AI_OUTPUT], none: [] };
var onOf = (script) => {
  const ai = script.placement.includes(PLACEMENT.AI_OUTPUT);
  const user = script.placement.includes(PLACEMENT.USER_INPUT);
  return ai && user ? "both" : ai ? "ai" : user ? "user" : "none";
};
var REGEX_FORMAT_RULES = `- regex \u6539\u5DF2\u6709\u811A\u672C\uFF1A\u5199 id\uFF1B\u8981\u6539\u540D\u5B57\u3001\u4F5C\u7528\u4E8E\u3001\u6548\u679C\u6216\u5F00\u5173\uFF0C\u518D\u52A0 name="\u2026"\u3001on="\u2026"\u3001effect="\u2026"\u3001enabled="true" \u6216 "false"\u3002\u67E5\u627E\u548C\u66FF\u6362\u54EA\u4E2A\u6CA1\u6539\u5C31\u4E0D\u5199\u54EA\u4E2A\u3002
- \u66FF\u6362\u5185\u5BB9\u5199\u5B8C\u6574\uFF0C\u4E0D\u5199\u7701\u7565\u53F7\uFF0C\u4E0D\u5199\u300C\u5176\u4F59\u4E0D\u53D8\u300D\u3002\u6CA1\u6539\u7684\u811A\u672C\u4E0D\u8981\u8F93\u51FA\u3002\u65B0\u811A\u672C\u4E00\u6B21\u6700\u591A ${NEW_MAX} \u6761\u3002`;

// server/forge/st-export.mjs
var import_yaml5 = __toESM(require_dist(), 1);
var INIT_BLOCK = /<initvar>\n([\s\S]*?)\n<\/initvar>/;
function madeHere(card, helpers = null) {
  return Array.isArray(helpers) && helpers.some((script) => script?.id === MVU_HELPER_ID) || String(card.creator ?? "").endsWith("CicaTavern");
}

// server/forge/write.mjs
var import_yaml6 = __toESM(require_dist(), 1);

// server/google-auth.mjs
var MARGIN_MS = 5 * 60 * 1e3;

// server/providers.mjs
var TIMEOUT_MS = 10 * 60 * 1e3;
var TIMEOUT_RANGE = Object.freeze({ min: 10, max: 3600 });
var EFFORTS = ["low", "medium", "high", "xhigh", "max"];
var CHAT_THINKING = ["off", ...EFFORTS];
var offFilters = (categories) => Object.freeze(categories.map((category) => Object.freeze({ category, threshold: "OFF" })));
var GEMINI_SAFETY = offFilters(["HARM_CATEGORY_HARASSMENT", "HARM_CATEGORY_HATE_SPEECH", "HARM_CATEGORY_SEXUALLY_EXPLICIT", "HARM_CATEGORY_DANGEROUS_CONTENT", "HARM_CATEGORY_CIVIC_INTEGRITY"]);
var AGENT_PLATFORM_SAFETY = Object.freeze([
  ...GEMINI_SAFETY,
  ...offFilters(["HARM_CATEGORY_IMAGE_HATE", "HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT", "HARM_CATEGORY_IMAGE_HARASSMENT", "HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT", "HARM_CATEGORY_JAILBREAK"])
]);
var CONTEXT_FULL = new RegExp(
  [
    "context[ _](window|length)",
    "prompt is too long",
    "too many tokens",
    "maximum context",
    "exceeds? the (model's )?(context|maximum)",
    // Ollama and llama.cpp's server: "request (28174 tokens) exceeds the available context size (16384 tokens)".
    "exceeds? the available context",
    "exceeded model token limit",
    "exceeds? (the )?max(imum)? (input |context |prompt |message )?length",
    "range of input length",
    "input (is )?too long",
    "input token length too long",
    "token length exceed model limit",
    "context_length_exceeded",
    "prompt ?\u8D85\u957F",
    "\u4E0A\u4E0B\u6587.{0,8}(\u8D85|\u8FC7\u957F|\u592A\u957F)",
    "\u8D85(\u51FA|\u8FC7).{0,10}(\u4E0A\u4E0B\u6587|\u6700\u5927\u957F\u5EA6|\u957F\u5EA6\u9650\u5236)"
  ].join("|"),
  "i"
);

// server/forge/write.mjs
var eventsDone = (language) => EVENTS_DONE[englishCard(language) ? "en" : "zh"];
var eventItem = (name2) => String(name2 ?? "").replace(/^(?:事件_|Event_)/, "");
var notHappened = (language, item) => `!JSON.stringify(getvar(${JSON.stringify(`stat_data.${eventsDone(language)}`)}, { defaults: [] })).includes(${JSON.stringify(JSON.stringify(item))})`;
var onceMarked = (language, item) => ownWords(language).eventOnceMarked(`{ "op": "add", "path": ${JSON.stringify(`/${eventsDone(language)}/-`)}, "value": ${JSON.stringify(item)} }`);

// server/forge/check.mjs
var HEAVY_PREFIX = 3e4;
var HEAVY_TURN = 2e4;
var BIGGEST_SHOWN = 5;
var MAX_FRAME_PATHS = 40;
var OLD_ENTRY = /废弃|弃用|deprecated|obsolete/i;
var SETS_ITSELF = /setvar|setchatvar|setglobalvar|setmessagevar/i;
var STAND_IN = /[[\]{}<>$*…]|\.\.\.|x{2,}|路径|变量名|名字|名称|某|npc/i;
var UPDATE_CALL = /_\.(set|add|insert|delete|remove|assign)\(\s*(['"`])(.+?)\2/g;
var PATCH_OP = /\{[^{}]*"path"\s*:\s*"(\/[^"]+)"[^{}]*\}/g;
var VAR_READ = /(?:get|format)_message_variable::stat_data\.([^}\s]+)\s*\}\}|getvar\(\s*['"`]stat_data\.([^'"`]+)['"`]/g;
var JOINED_KEY = /[、，；;]/;
var PATTERN_KEY = /^\/(.+)\/([a-z]*)$/s;
var SEPARATOR_NAME = /^[-=—_*#~·\s]*$/;
var BROKEN_MACRO = /(?<!\{)\{\s*(char|user)\s*\}\}|\{\{\s*(char|user)\s*\}(?!\})/gi;
var UPDATE_TAG = /update(?:variable)?/i;
var isRecord8 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
var nameOf = (entry) => entry.comment || msg`未命名条目`;
var scriptName = (script) => script.scriptName || script.findRegex.slice(0, 24);
var pathKey = (keys) => keys.join("\0");
var finding = (rule, target2, level2, title, why, changes = [], more = {}) => ({ id: `${rule}:${target2}`, rule, level: level2, from: "program", title, why, changes, ...more });
var entryChange = (entry, change = {}) => ({ id: `entry:${entry.uid}`, kind: "entry", uid: entry.uid, title: entry.comment, constant: entry.constant, keysNow: entry.keys, before: entry.content, after: entry.content, ...change });
var scriptChange = (script, change = {}) => ({
  id: `regex:${script.id}`,
  kind: "regex",
  sid: script.id,
  title: scriptName(script),
  on: onOf(script),
  effect: effectOf(script),
  findBefore: script.findRegex,
  findAfter: script.findRegex,
  replaceBefore: script.replaceString,
  replaceAfter: script.replaceString,
  ...change
});
var newScript = (script, more = {}) => ({
  id: `new:${script.id}`,
  kind: "newRegex",
  name: script.scriptName,
  on: onOf(script),
  effect: effectOf(script),
  find: script.findRegex,
  replace: script.replaceString,
  ...script.placement.includes(PLACEMENT.WORLD_INFO) ? { world: true } : {},
  ...script.minDepth === null ? {} : { minDepth: script.minDepth },
  ...more
});
function factsOf(card, helpers = null) {
  const entries = card.book?.entries ?? [];
  const books = card.book ? [card.book] : [];
  const live = entries.filter((entry) => entry.enabled !== false);
  const initvars = entries.filter(isInitvar);
  const state = initialState(books);
  const scripts = Array.isArray(card.regexScripts) ? card.regexScripts : [];
  const schema = card.mvuSchema || helpers?.find((script) => /registerMvuSchema/.test(String(script.content ?? "")))?.content || "";
  const known = schema ? filledBySchema(schema, state) : state;
  const made = madeHere(card, helpers);
  const unknownSchema = !schema && (card.helperScripts > 0 && !helpers && !made || Boolean(helpers?.some((script) => /zod|schema|变量结构/i.test(String(script.name ?? "")))));
  const texts = [card.description, card.systemPrompt, card.postHistoryInstructions, ...live.filter((entry) => !isInitvar(entry)).map((entry) => entry.content)].filter(Boolean);
  return { card, entries, live, initvars, state, known, scripts, texts, made, bricks: bricksOf(card), schema: Boolean(schema) || unknownSchema, mvu: usesMvu(card, books), variables: Object.keys(known).length > 0 };
}
var schemaAnswers = [];
var SCHEMA_ANSWERS_KEPT = 4;
var NO_ANSWER_MS = 2 * 6e4;
function filledBySchema(source, state) {
  const text3 = JSON.stringify(state ?? {});
  const at = schemaAnswers.findIndex((answer) => answer.source === source && answer.text === text3);
  const known = schemaAnswers[at];
  if (known && (known.state || Date.now() - known.at < NO_ANSWER_MS)) return known.state ? structuredClone(known.state) : state;
  if (known) schemaAnswers.splice(at, 1);
  let filled2;
  try {
    filled2 = keepToSchema(source, state).state ?? state;
  } catch {
    filled2 = state;
  }
  schemaAnswers.unshift({ source, text: text3, at: Date.now(), state: filled2 === state ? null : structuredClone(filled2) });
  schemaAnswers.length = Math.min(schemaAnswers.length, SCHEMA_ANSWERS_KEPT);
  return filled2;
}
function holds(root, keys) {
  let cursor = root;
  for (const key of keys) {
    if (cursor === null || typeof cursor !== "object" || !(key in cursor)) return false;
    cursor = cursor[key];
  }
  return true;
}
var valueAt = (root, keys) => keys.reduce((cursor, key) => cursor === null || typeof cursor !== "object" ? void 0 : cursor[key], root);
function namedPaths(texts) {
  const found = /* @__PURE__ */ new Map();
  const note = (keys, more = {}) => {
    if (!keys.length || keys.some((key) => STAND_IN.test(key))) return;
    found.set(pathKey(keys), { keys, ...found.get(pathKey(keys)), ...more });
  };
  const dotted = (path4) => splitPath(path4.replace(/^stat_data\./, ""));
  for (const text3 of texts) {
    for (const [, verb, , path4] of text3.matchAll(UPDATE_CALL)) note(dotted(path4), verb === "insert" || verb === "assign" ? { adds: true } : {});
    for (const [whole, path4] of text3.matchAll(PATCH_OP)) {
      const keys = splitPath(path4);
      const op = /"op"\s*:\s*"(\w+)"/.exec(whole)?.[1];
      if (op === "add") note(keys.slice(0, -1), { adds: true });
      else if (op === "replace") note(keys);
    }
    for (const [, one, two] of text3.matchAll(VAR_READ)) note(dotted(one ?? two));
  }
  return [...found.values()];
}
var isDictionary = (value) => isRecord8(value) && Object.entries(value).filter(([key]) => !key.startsWith("$")).every(([, item]) => isRecord8(item));
function emptyContainers(value, keys = []) {
  if (Array.isArray(value)) return value.length ? [] : [keys];
  if (!isRecord8(value)) return [];
  const inside = Object.entries(value).filter(([key]) => !key.startsWith("$"));
  if (!inside.length) return keys.length ? [keys] : [];
  return inside.flatMap(([key, item]) => emptyContainers(item, [...keys, key]));
}
function mayGrow(root, keys) {
  const value = valueAt(root, keys);
  if (keys.some((_, i) => valueAt(root, keys.slice(0, i))?.$meta?.recursiveExtensible === true)) return true;
  if (Array.isArray(value)) return value.some((item) => item === EXTENSIBLE_MARK || isRecord8(item) && item.$arrayMeta === true);
  return value?.$meta?.extensible === true;
}
var parsedInit = (entry) => {
  try {
    const value = import_yaml7.default.parse(entryText(entry));
    return isRecord8(value) ? value : null;
  } catch {
    return null;
  }
};
function markedYaml(text3, targets) {
  const doc = import_yaml7.default.parseDocument(text3);
  if (doc.errors.length) return null;
  for (const keys of targets) {
    const node = doc.getIn(keys, true);
    if (import_yaml7.default.isMap(node)) node.items.unshift(doc.createPair("$meta", { extensible: true }));
    else if (import_yaml7.default.isSeq(node)) node.add(EXTENSIBLE_MARK);
    else return null;
  }
  return doc.toString({ lineWidth: 0 }).trimEnd();
}
function markedText(entry, targets) {
  const { body } = splitDecorators(entry.content);
  if (hasTemplate(entry.content)) return null;
  const text3 = markedYaml(body, targets);
  return text3 === null ? null : `${entry.content.slice(0, entry.content.length - body.length)}${text3}`;
}
var markedOpening = (text3, block, targets) => {
  const marked2 = markedYaml(block, targets);
  return marked2 === null ? null : text3.replace(INIT_BLOCK, () => `<initvar>
${marked2}
</initvar>`);
};
function listPaths(value, keys = []) {
  if (Array.isArray(value)) return [keys];
  if (!isRecord8(value)) return [];
  return Object.entries(value).filter(([key]) => !key.startsWith("$")).flatMap(([key, item]) => listPaths(item, [...keys, key]));
}
function booksInRules(texts) {
  const out = [];
  const walk = (value, keys) => {
    if (!isRecord8(value)) return;
    if (value.type === "book") out.push(keys);
    else for (const [key, item] of Object.entries(value)) walk(item, [...keys, key]);
  };
  for (const text3 of texts.filter((item) => /type:\s*book\b/.test(item))) {
    try {
      for (const value of Object.values(import_yaml7.default.parse(text3) ?? {})) walk(value, []);
    } catch {
      continue;
    }
  }
  return out;
}
function regexFindings({ scripts }) {
  const out = [];
  for (const script of scripts) {
    if (script.disabled) continue;
    const pattern = regexFromString(script.findRegex);
    const name2 = scriptName(script);
    if (!pattern) {
      out.push(finding("regex-invalid", script.id, "error", msg`正则「${name2}」写错了，不起作用`, msg`查找的表达式读不出来，多半是括号没配对。改好之前这条什么也不做。`, [scriptChange(script)], { where: name2, manual: true }));
      continue;
    }
    if (/<script/i.test(script.replaceString)) continue;
    const groups = new RegExp(`${pattern.source}|`, pattern.flags.replace(/[gy]/g, "")).exec("").length - 1;
    const used = Math.max(0, ...[...script.replaceString.matchAll(/\$(\d)/g)].map((match) => Number(match[1])));
    if (used > groups) out.push(finding("regex-group", script.id, "warn", msg`正则「${name2}」用了不存在的捕获组`, msg`替换内容写了 $${used}，查找的表达式只有 ${groups} 组括号，那一处会原样显示。`, [scriptChange(script)], { where: name2, manual: true }));
  }
  return out;
}
function keyFindings({ live }) {
  const out = [];
  for (const entry of live) {
    if (entry.constant || isInitvar(entry)) continue;
    const name2 = nameOf(entry);
    const joined2 = entry.keys.filter((key) => !PATTERN_KEY.test(key) && JOINED_KEY.test(key) && key.split(JOINED_KEY).filter((part) => part.trim()).length > 1);
    if (joined2.length) {
      const keys = [...new Set(entry.keys.flatMap((key) => joined2.includes(key) ? key.split(JOINED_KEY).map((part) => part.trim()).filter(Boolean) : [key]))];
      out.push(finding("key-joined", entry.uid, "error", msg`「${name2}」几个关键词连成了一个`, msg`「${joined2[0]}」是一整串，只有这串字原样出现才触发，等于永远不触发。分开后每个词都能触发。`, [entryChange(entry, { keys })], { where: name2 }));
    }
    for (const key of entry.keys) {
      const match = PATTERN_KEY.exec(key);
      if (!match) continue;
      try {
        new RegExp(match[1], match[2]);
      } catch {
        out.push(finding("key-invalid", `${entry.uid}:${key}`, "error", msg`「${name2}」有个关键词写错了`, msg`「${key}」是正则写法，但读不出来，这个词不会触发。`, [entryChange(entry)], { where: name2, manual: true }));
      }
    }
    const wide = entry.keys.filter((key) => !PATTERN_KEY.test(key) && [...key.trim()].length === 1);
    if (wide.length) {
      const rest = entry.keys.filter((key) => !wide.includes(key));
      out.push(finding("key-single", entry.uid, "tip", msg`「${name2}」的关键词只有一个字`, msg`「${wide.join(msg`、`)}」太宽，聊到别的事也会触发，白白占上下文。`, [entryChange(entry, rest.length ? { keys: rest } : {})], { where: name2, risky: true, ...rest.length ? {} : { manual: true } }));
    }
  }
  return out;
}
function entryFindings({ live, texts }) {
  const out = [];
  const scripted = texts.join("\n");
  const readByName = (entry) => entry.comment && /getwi|activewi|getWorldInfo|activateWorldInfo/i.test(scripted) && scripted.includes(entry.comment);
  for (const entry of live) {
    const name2 = nameOf(entry);
    if (isInitvar(entry)) continue;
    if (hasTemplate(entry.content)) {
      const error = templateSyntaxError(splitDecorators(entry.content).body);
      if (error) out.push(finding("template-syntax", entry.uid, "error", msg`「${name2}」的模板写错了`, msg`模板读不出来（${error}），这条发给模型时会出问题。`, [entryChange(entry)], { where: name2, manual: true }));
    }
    if (!entry.content.trim()) {
      if (!SEPARATOR_NAME.test(entry.comment)) out.push(finding("entry-empty", entry.uid, "tip", msg`「${name2}」是空的`, msg`这条没有内容，不起作用。`, [{ id: `remove:${entry.uid}`, kind: "removeEntry", uid: entry.uid, title: entry.comment, constant: entry.constant, before: entry.content }], { where: name2, risky: true }));
      continue;
    }
    if (!entry.constant && !entry.keys.length && !decoratorsOf(entry.content).size && !readByName(entry)) {
      const short = entry.comment && [...entry.comment].length >= 2 && [...entry.comment].length <= 12 && !/[【】[\]：:]/.test(entry.comment);
      out.push(finding("entry-unreachable", entry.uid, "warn", msg`「${name2}」永远不会发送`, msg`它不是常驻，也没有关键词，别的条目也没有读它。${short ? msg`可以用条目名当关键词。` : msg`写几个故事里真会出现的词当关键词。`}`, [entryChange(entry, short ? { keys: [entry.comment] } : {})], { where: name2, risky: true, ...short ? {} : { manual: true } }));
    }
  }
  return out;
}
function greetingFindings({ card }) {
  const greetings = greetingList(card);
  const change = (index, after) => ({ id: `greeting:${index}`, kind: "greeting", index, before: greetings[index] ?? "", after });
  if (!greetings.some((text3) => text3.trim())) return [finding("no-greeting", "card", "warn", msg`这张卡没有开场白`, msg`新对话没有开头，要玩家先说话。`, [change(0, "")], { manual: true })];
  const out = [];
  greetings.forEach((text3, index) => {
    const label = msg`第 ${index + 1} 段开场白`;
    const opens = (text3.match(/<UpdateVariable>/gi) ?? []).length;
    const closes = (text3.match(/<\/UpdateVariable>/gi) ?? []).length;
    if (opens > closes) out.push(finding("greeting-unclosed", index, "warn", msg`${label}的变量块没有写完`, msg`<UpdateVariable> 没有收尾，后面的正文可能被当成变量块藏起来。`, [change(index, `${text3.trimEnd()}
</UpdateVariable>`)], { where: label }));
    if (hasTemplate(text3)) {
      const error = templateSyntaxError(text3);
      if (error) out.push(finding("template-syntax", `greeting-${index}`, "error", msg`${label}的模板写错了`, msg`模板读不出来（${error}）。`, [change(index, text3)], { where: label, manual: true }));
    }
  });
  return out;
}
var fieldLabels = () => ({ name: msg`名字`, description: msg`描述`, personality: msg`性格`, scenario: msg`场景`, mesExample: msg`对话示例`, systemPrompt: msg`系统提示`, postHistoryInstructions: msg`每轮都要遵守`, depthPrompt: msg`角色备注`, creatorNotes: msg`创作者备注`, creator: msg`作者` });
function macroFindings({ card, live }) {
  const fix = (text3) => text3.replace(BROKEN_MACRO, (_, one, two) => `{{${(one ?? two).toLowerCase()}}}`);
  const broken2 = (text3) => !/<%/.test(text3) && fix(text3) !== text3;
  const note = (where) => [msg`${where}有写坏的 {{char}} 或 {{user}}`, msg`括号少了一个，发给模型时不会换成名字。`];
  const out = [];
  for (const { key } of CARD_FIELDS) {
    const text3 = String(card[key] ?? "");
    if (!broken2(text3)) continue;
    const [title, why] = note(fieldLabels()[key]);
    out.push(finding("macro-broken", `field-${key}`, "warn", title, why, [{ id: `field:${key}`, kind: "field", key, before: text3, after: fix(text3) }]));
  }
  greetingList(card).forEach((text3, index) => {
    if (!broken2(text3)) return;
    const [title, why] = note(msg`第 ${index + 1} 段开场白`);
    out.push(finding("macro-broken", `greeting-${index}`, "warn", title, why, [{ id: `greeting:${index}`, kind: "greeting", index, before: text3, after: fix(text3) }]));
  });
  for (const entry of live) {
    if (!broken2(entry.content)) continue;
    const [title, why] = note(msg`「${nameOf(entry)}」`);
    out.push(finding("macro-broken", entry.uid, "warn", title, why, [entryChange(entry, { after: fix(entry.content) })], { where: nameOf(entry) }));
  }
  return out;
}
var englishCard2 = (card) => !/[\u4e00-\u9fff]/.test(`${card.description}${card.firstMes}`);
function rulesFrame(card, state, paths) {
  const english = englishCard2(card);
  const example = paths[0];
  const value = valueAt(state, example);
  const patch = `[{ "op": "replace", "path": "/${example.join("/")}", "value": ${JSON.stringify(typeof value === "number" ? value + 1 : value ?? "")} }]`;
  const lines = paths.map((keys) => `- ${keys.join(".")}: ${english ? "(when and how it changes)" : "\uFF08\u4EC0\u4E48\u65F6\u5019\u53D8\u3001\u600E\u4E48\u53D8\uFF09"}`);
  return [
    "<update_variable_rules>",
    english ? "At the end of every reply, write how the variables changed this turn, like this:" : "\u6BCF\u6B21\u56DE\u590D\u7684\u672B\u5C3E\u5199\u8FD9\u4E00\u8F6E\u53D8\u4E86\u7684\u53D8\u91CF\uFF0C\u683C\u5F0F\u5982\u4E0B\uFF1A",
    "<UpdateVariable>",
    "<JSONPatch>",
    patch,
    "</JSONPatch>",
    "</UpdateVariable>",
    english ? "With no change this turn, write []. The variables:" : "\u8FD9\u4E00\u8F6E\u6CA1\u6709\u53D8\u5316\u5C31\u5199 []\u3002\u8981\u8BB0\u7684\u53D8\u91CF\uFF1A",
    ...lines,
    "</update_variable_rules>"
  ].join("\n");
}
function leafPaths(value, keys = []) {
  if (!isRecord8(value)) return keys.length ? [keys] : [];
  return Object.entries(value).filter(([key]) => !key.startsWith("$")).flatMap(([key, item]) => leafPaths(item, [...keys, key]));
}
function variableFindings({ card, initvars, state, mvu, texts, schema }) {
  const out = [];
  for (const entry of initvars) {
    try {
      const value = import_yaml7.default.parse(entryText(entry));
      if (entryText(entry).trim() && !isRecord8(value)) throw new Error(msg`最外层要写成「名字: 值」`);
    } catch (error) {
      const name2 = nameOf(entry);
      out.push(finding("initvar-broken", entry.uid, "error", msg`初始变量「${name2}」读不出来`, msg`这一条读不出来，开局时里面的变量都是空的（${String(error.message).split("\n")[0]}）。`, [entryChange(entry)], { where: name2, manual: true }));
    }
  }
  if (mvu && !initvars.length && !schema) out.push(finding("rules-no-initvar", "card", "error", msg`写了变量规则，但没有初始变量`, msg`规则要模型更新变量，开局却一个变量都没有，状态栏是空的。要加一条初始变量条目，可以让模型帮忙（下面的「让模型再看看」）。`));
  const inUse = initvars.some((entry) => !OLD_ENTRY.test(entry.comment));
  const paths = leafPaths(state).slice(0, MAX_FRAME_PATHS);
  if (!mvu && inUse && paths.length && !texts.some((text3) => SETS_ITSELF.test(text3))) {
    out.push(finding("initvar-no-rules", "card", "warn", msg`有初始变量，但没有写怎么更新`, msg`模型不知道要改这些变量，它们会一直停在开局的值。下面先搭好规则的架子，括号里要写清每个变量什么时候变，可以手动填，也可以让模型填。`, [{ id: "new:rules", kind: "newEntry", name: msg`变量更新规则`, keys: [], constant: true, after: rulesFrame(card, state, paths) }], { risky: true }));
  }
  return out;
}
function pathFindings({ card, initvars, known, mvu, texts, schema, made, bricks }) {
  if (!mvu) return [];
  const out = [];
  const grows = /* @__PURE__ */ new Map();
  for (const { keys, adds } of namedPaths(texts).filter((path4) => !path4.keys.some((key) => /^\d+$/.test(key)))) {
    const there = holds(known, keys);
    const parent = keys.slice(0, -1);
    if (adds && there) grows.set(pathKey(keys), keys);
    else if (there || !Object.keys(known).length) continue;
    else if (parent.length && isDictionary(valueAt(known, parent))) grows.set(pathKey(parent), parent);
    else if (!schema) {
      const path4 = keys.join(".");
      out.push(finding("rule-path-missing", path4, "warn", msg`规则里的「${path4}」在初始变量里没有`, msg`规则让模型改这个变量，开局却没有它，可能是名字写错了，或者初始变量漏了。`, initvars[0] ? [entryChange(initvars[0])] : [], { manual: true }));
    }
  }
  if (schema) return out;
  const raws = initvars.map((entry) => ({ entry, value: parsedInit(entry) })).filter((item) => item.value);
  for (const { value } of raws) for (const keys of emptyContainers(value)) grows.set(pathKey(keys), keys);
  for (const keys of bricks.books) grows.set(pathKey(keys), keys);
  if (made) for (const { value } of raws) for (const keys of listPaths(value)) grows.set(pathKey(keys), keys);
  const targetsIn = (value) => [...grows.values()].filter((keys) => holds(value, keys) && !mayGrow(value, keys));
  const changes = [];
  const named2 = /* @__PURE__ */ new Set();
  for (const { entry, value } of raws) {
    const targets = targetsIn(value);
    if (!targets.length) continue;
    for (const keys of targets) named2.add(keys.join("."));
    const after = markedText(entry, targets);
    changes.push(entryChange(entry, after === null ? {} : { after }));
  }
  if (made) {
    greetingList(card).forEach((text3, index) => {
      const block = INIT_BLOCK.exec(text3)?.[1];
      const value = block ? parsedInit({ content: block }) : null;
      const targets = value ? targetsIn(value) : [];
      const after = targets.length ? markedOpening(text3, block, targets) : null;
      if (after !== null) changes.push({ id: `greeting:${index}`, kind: "greeting", index, before: text3, after });
    });
  }
  if (named2.size) {
    const manual = changes.every((change) => change.after === change.before);
    const list2 = `${[...named2].slice(0, 3).join(msg`、`)}${named2.size > 3 ? msg` 等 ${named2.size} 处` : ""}`;
    out.push(finding("extensible", "card", "warn", msg`${list2}在 SillyTavern 里加不了新项`, msg`这些地方玩的时候要加东西，但 MVU 默认不让加。在这里能玩，导出到 SillyTavern 新项会被丢掉。加上可以扩展的标记就好。`, changes, manual ? { manual } : {}));
  }
  return out;
}
var OLD_ONCE = { zh: ownWords("").eventOnce, en: ownWords("English").eventOnce };
var EVENT_NAME = /<event name="([^"]+)">/;
function withEventsDone(text3, key) {
  const doc = import_yaml7.default.parseDocument(text3);
  if (doc.errors.length || !import_yaml7.default.isMap(doc.contents) || doc.has(key)) return null;
  doc.set(key, doc.createNode([EXTENSIBLE_MARK]));
  return doc.toString({ lineWidth: 0 }).trimEnd();
}
function eventOnceFindings({ card, live, initvars, made, mvu }) {
  if (!made || !mvu) return [];
  const old = live.flatMap((entry) => {
    const lines = entry.content.split("\n");
    const english = lines.includes(OLD_ONCE.en);
    const name2 = EVENT_NAME.exec(entry.content)?.[1];
    if (!english && !lines.includes(OLD_ONCE.zh) || !name2 || lines[0].startsWith("@@") && !lines[0].startsWith("@@if ")) return [];
    return [{ entry, lines, english, item: eventItem(name2) }];
  });
  const init = initvars.find((entry) => !OLD_ENTRY.test(entry.comment) && !hasTemplate(entry.content) && parsedInit(entry));
  if (!old.length || !init) return [];
  const language = old[0].english ? "English" : "";
  const key = eventsDone(language);
  const changes = old.map(({ entry, lines, english, item }) => {
    const once = lines.map((line2) => line2 === OLD_ONCE[english ? "en" : "zh"] ? onceMarked(language, item) : line2);
    const test = notHappened(language, item);
    const after = once[0].startsWith("@@if ") ? [`${once[0]} && ${test}`, ...once.slice(1)] : [`@@if ${test}`, ...once];
    return entryChange(entry, { after: after.join("\n") });
  });
  const { body } = splitDecorators(init.content);
  const list2 = withEventsDone(body, key);
  if (list2 !== null) changes.push(entryChange(init, { after: `${init.content.slice(0, init.content.length - body.length)}${list2}` }));
  greetingList(card).forEach((text3, index) => {
    const block = INIT_BLOCK.exec(text3)?.[1];
    const own = block ? withEventsDone(block, key) : null;
    if (own !== null) changes.push({ id: `greeting:${index}`, kind: "greeting", index, before: text3, after: text3.replace(INIT_BLOCK, () => `<initvar>
${own}
</initvar>`) });
  });
  return [finding("event-once", "card", "tip", msg`有 ${old.length} 个事件只靠文字提醒「只发生一次」`, msg`模型不一定记得一件事已经写过，到了时机可能再写一遍。可以改成用变量记下：事件写进故事的那一轮，模型把它加进「${key}」，之后这一条就不再发出去。在这里已经开始的聊天也照样记。在 SillyTavern 里要装提示词模板扩展（ST-Prompt-Template）才生效，最好从新的聊天开始。`, changes, { risky: true })];
}
function statusFindings({ card, state, known, scripts, mvu, variables, initvars, bricks }) {
  const out = [];
  const spec = card.statusBar;
  if (spec && variables) {
    const leaves = leafPaths(known).filter((keys) => !bricks.books.some((book) => book.every((key, i) => keys[i] === key)));
    const lost = spec.fields.filter((field) => field.show !== "hidden" && getPath(known, field.path) === void 0);
    if (lost.length) {
      const fields = spec.fields.flatMap((field) => {
        if (!lost.includes(field)) return [field];
        const last = splitPath(field.path).at(-1);
        const same = leaves.filter((keys) => keys.at(-1) === last);
        return same.length === 1 ? [{ ...field, path: joinPath(same[0]) }] : [];
      });
      const after = cleanStatusSpec({ ...spec, fields });
      out.push(finding("status-path-missing", "card", "warn", msg`状态栏有 ${lost.length} 项对不上变量`, msg`「${lost.slice(0, 3).map((field) => field.label || field.path).join(msg`、`)}」在初始变量里没有，开局显示不出来。能认出的改成对的路径，认不出的去掉。`, [statusChange(spec, after)]));
    }
  }
  if (!spec && !drawsOwnBar(card) && variables && initvars.some((entry) => !OLD_ENTRY.test(entry.comment))) {
    const after = autoStatusSpec(state);
    if (after) out.push(finding("status-none", "card", "tip", msg`有变量，但没有自己的状态栏`, msg`可以按变量排一个状态栏，跟着卡走，导出到 SillyTavern 也在。排好后能改标题、显示方式和主题。`, [statusChange(null, after, { scripts: true })], { risky: true }));
  }
  if (mvu && !scripts.some((script) => !script.disabled && UPDATE_TAG.test(script.findRegex) && script.placement?.includes(PLACEMENT.AI_OUTPUT) && effectOf(script) !== "prompt")) {
    out.push(finding("no-hide-regex", "card", "tip", msg`在 SillyTavern 里玩家会看到变量块`, msg`这里会自动藏起 <UpdateVariable>，SillyTavern 不会。加一条只改显示的正则，导出后也藏得住。`, [{ id: "new:hide", kind: "newRegex", name: msg`对玩家隐藏变量更新`, on: "ai", effect: "display", find: "/<UpdateVariable>[\\s\\S]*?<\\/UpdateVariable>/gi", replace: "" }]));
  }
  return out;
}
var DRAW_TOKEN = /\[(RANDOM_EVENT_\d+|JUDGE_DICE|WORLD_MOVE)\]/g;
var DRAW_NAME = /RANDOM_EVENT_\d+|JUDGE_DICE|WORLD_MOVE/;
var DICE_NAME = DICE_TOKEN.slice(1, -1);
var WORLD_NAME = WORLD_TOKEN.slice(1, -1);
var drawName = (script) => DRAW_NAME.exec(script.findRegex)?.[0] ?? "";
var groupOf = (name2) => Number(name2.slice(name2.lastIndexOf("_") + 1));
function bricksOf(card) {
  const live = (card.book?.entries ?? []).filter((entry) => entry.enabled !== false && !isInitvar(entry));
  const scripts = Array.isArray(card.regexScripts) ? card.regexScripts : [];
  const rule = (tag) => live.find((entry) => entry.content.includes(`<${tag}>`)) ?? null;
  const events = rule(RULE_TAGS.events);
  const tokens = new Set(live.flatMap((entry) => [...entry.content.matchAll(DRAW_TOKEN)].map((match) => match[1])));
  const groups = [.../* @__PURE__ */ new Set([...tokens, ...events ? scripts.map(drawName) : []])].filter((name2) => name2 && name2 !== DICE_NAME && name2 !== WORLD_NAME);
  const draws = groups.map((name2) => {
    const script = scripts.find((item) => drawName(item) === name2) ?? null;
    return { group: groupOf(name2), script, ...readDraw(script?.replaceString) ?? { items: [], rate: "normal" } };
  });
  const page = scripts.find((script) => script.findRegex.includes("CreationPage")) ?? null;
  const opening = greetingList(card).some((text3) => text3.includes(CREATION_TAG));
  const mark = creationOf(scripts)?.mark.trim() ?? "";
  const creation = page || opening ? { page, opening, mark, rule: live.find((entry) => entry.keys.includes(mark)) ?? null } : null;
  return { selfcheck: rule(RULE_TAGS.selfcheck), events, judge: rule(RULE_TAGS.judge), world: rule(RULE_TAGS.world), schedule: rule(RULE_TAGS.schedule), relations: rule(RULE_TAGS.relations), routes: rule(RULE_TAGS.routes), worldDraw: scripts.find((script) => drawName(script) === WORLD_NAME) ?? null, creation, books: booksInRules(live.map((entry) => entry.content)), tokens, draws: draws.sort((a, b) => a.group - b.group) };
}
function coversBlock(script, tag) {
  const pattern = regexFromString(script.findRegex);
  return Boolean(pattern) && script.placement.includes(PLACEMENT.AI_OUTPUT) && `<${tag}>
\u7ED3\u679C\uFF1Ax
</${tag}>`.replace(pattern, "").trim() === "";
}
function hiddenFindings(scripts, { tag, rule, name: name2, add, keep }) {
  const covering = scripts.filter((script) => coversBlock(script, tag));
  const on = covering.filter((script) => !script.disabled);
  const toModel = (script) => effectOf(script) !== "display";
  const toPlayer = (script) => effectOf(script) !== "prompt";
  const out = [];
  if (!on.some(toModel)) {
    const off = covering.find(toModel);
    out.push(finding(`${rule}-read`, "card", "warn", msg`${name2}一直留在历史里`, msg`发给模型的内容里没有去掉它，模型每轮都要多读这些，白占上下文。加一条只改发给模型的正则就好。`, off ? [scriptChange(off, { enabled: true, ...keep ? { minDepth: keep } : {} })] : add.fromModel.map((script) => newScript(script))));
  }
  if (!on.some(toPlayer)) {
    const off = covering.find(toPlayer);
    out.push(finding(`${rule}-shown`, "card", "warn", msg`在 SillyTavern 里玩家会看到${name2}`, msg`这里会自动藏起来，SillyTavern 不会。加一条只改显示的正则，导出后也藏得住。`, off ? [scriptChange(off, { enabled: true })] : add.fromPlayer.map((script) => newScript(script))));
  }
  return out;
}
function selfCheckFindings({ card, scripts, bricks }) {
  if (!bricks.selfcheck) return [];
  const { fromModel, fromPlayer } = selfCheckScripts(englishCard2(card));
  const out = hiddenFindings(scripts, { tag: SELF_CHECK, rule: "self-check", name: msg`写前自查`, keep: KEPT_DEPTH, add: { fromModel: [fromModel], fromPlayer: [fromPlayer] } });
  const reads = scripts.filter((script) => !script.disabled && effectOf(script) !== "display" && coversBlock(script, SELF_CHECK));
  if (reads.length && !reads.some((script) => script.minDepth === KEPT_DEPTH)) {
    const target2 = reads.find((script) => effectOf(script) === "prompt");
    const now = reads[0].minDepth;
    const why = now === null ? msg`现在每一条都对模型藏起来，模型在历史里看不到样子，容易漏写。` : msg`现在从深度 ${now} 起藏起来，和实测的不一样：留得太少模型容易漏写，留得太多白占上下文。`;
    out.push(finding("self-check-depth", "card", "warn", msg`写前自查没有留最近两条`, msg`${why}从深度 ${KEPT_DEPTH} 起藏起来，正好留最近两条回复。`, [target2 ? scriptChange(target2, { minDepth: KEPT_DEPTH }) : scriptChange(reads[0])], target2 ? {} : { manual: true }));
  }
  return out;
}
function drawWorks(script, token) {
  const found = regexFromString(script.findRegex)?.exec(token)?.[0];
  return !script.disabled && script.promptOnly && script.placement.includes(PLACEMENT.WORLD_INFO) && found === token && Boolean(script.replaceString.trim());
}
function drawFix(name2, script, english) {
  const dice = name2 === DICE_NAME;
  const fresh = dice ? diceScript(english) : name2 === WORLD_NAME ? worldMoveScript("", english) : eventScript(groupOf(name2) - 1, "", english);
  if (!script) return newScript(fresh, dice ? {} : { fill: true });
  return scriptChange(script, {
    findAfter: fresh.findRegex,
    ...script.replaceString.trim() ? {} : dice ? { replaceAfter: fresh.replaceString } : { fill: true },
    ...script.disabled ? { enabled: true } : {},
    ...script.promptOnly ? {} : { newEffect: "prompt" },
    ...script.placement.includes(PLACEMENT.WORLD_INFO) ? {} : { world: true }
  });
}
function withLine(entry, line2, before, close2) {
  const lines = entry.content.split("\n");
  const at = [lines.findIndex(before), lines.findIndex((text3) => text3.includes(close2))].find((index) => index >= 0);
  return at === void 0 ? null : [...lines.slice(0, at), line2, ...lines.slice(at)].join("\n");
}
function drawFindings({ card, scripts, bricks }) {
  const english = englishCard2(card);
  const out = [];
  const scriptOfName = (name2) => scripts.find((script) => drawName(script) === name2) ?? null;
  for (const name2 of bricks.tokens) {
    const token = `[${name2}]`;
    const named2 = scripts.filter((script) => drawName(script) === name2);
    if (named2.some((script) => drawWorks(script, token))) continue;
    const change = drawFix(name2, named2[0], english);
    const dice = name2 === DICE_NAME;
    const world = name2 === WORLD_NAME;
    const title = dice ? msg`裁判表的骰子掷不出来` : world ? msg`世界动态抽不出来` : msg`随机事件第 ${groupOf(name2)} 组抽不出来`;
    const lead = msg`规则里的 ${token} 没有正则来换，模型读到的就是这几个字。`;
    const why = change.fill && world ? msg`${lead}在「替换成」里写 {{random::一件事::另一件事::无::无::无}}，事情的名字用规则里写的，「无」越多动得越慢。` : change.fill ? msg`${lead}名单是这张卡的内容：在「替换成」里写 {{random::一件事::另一件事::无::无::无}}，「无」越多越少发生，也可以让模型补。` : named2[0] ? msg`${lead}正则「${scriptName(named2[0])}」停用了或者被改过，改回来就好。` : msg`${lead}加一条每轮掷一次的正则就好。`;
    out.push(finding("draw-missing", name2, "error", title, why, [change], change.fill ? { manual: true } : {}));
  }
  const unread = (names) => names.filter((name2) => !bricks.tokens.has(name2) && !scriptOfName(name2)?.disabled);
  if (bricks.events) {
    for (const name2 of unread(bricks.draws.map((draw) => `RANDOM_EVENT_${draw.group}`))) {
      const group = groupOf(name2);
      const after = withLine(bricks.events, eventLine(group - 1, bricks.draws.length > 1 ? "" : null, english), (line2) => line2.startsWith("- "), `</${RULE_TAGS.events}>`);
      out.push(finding("draw-unread", name2, "warn", msg`随机事件第 ${group} 组抽了也没用上`, msg`规则里已经没有 ${eventToken(group - 1)}，这组名单碰不上了。要的话放回规则里，不要了就忽略这一条。`, [entryChange(bricks.events, after === null ? {} : { after })], { where: nameOf(bricks.events), risky: true, ...after === null ? { manual: true } : {} }));
    }
  }
  if (bricks.judge && scripts.some((script) => drawName(script) === DICE_NAME) && unread([DICE_NAME]).length) {
    const after = withLine(bricks.judge, diceLine(english), (line2) => /^(要判定时|要判定的那一轮|When you judge|On a turn you judge)/.test(line2), `</${RULE_TAGS.judge}>`);
    out.push(finding("draw-unread", DICE_NAME, "warn", msg`裁判表每轮掷的骰子没有用上`, msg`规则里已经没有 ${DICE_TOKEN}，平手时模型看不到点数。要的话放回规则里，不看运气就忽略这一条。`, [entryChange(bricks.judge, after === null ? {} : { after })], { where: nameOf(bricks.judge), risky: true, ...after === null ? { manual: true } : {} }));
  }
  if (bricks.world && scripts.some((script) => drawName(script) === WORLD_NAME) && unread([WORLD_NAME]).length) {
    const after = withLine(bricks.world, worldLine(english), (line2) => /^- (抽到「|If it says)/.test(line2), `</${RULE_TAGS.world}>`);
    out.push(finding("draw-unread", WORLD_NAME, "warn", msg`世界动态抽了也没用上`, msg`规则里已经没有 ${WORLD_TOKEN}，世界不会动。要的话放回规则里，不要了就忽略这一条。`, [entryChange(bricks.world, after === null ? {} : { after })], { where: nameOf(bricks.world), risky: true, ...after === null ? { manual: true } : {} }));
  }
  return out;
}
function creationFindings({ bricks }) {
  if (!bricks.creation) return [];
  const { page, opening, mark, rule } = bricks.creation;
  const out = [];
  if (opening && (!page || page.disabled)) {
    const why = page ? msg`正则「${scriptName(page)}」停用了，开场白里的表出不来，改回来就好。` : msg`开场白里的表靠一条正则显示，这条没有了，玩家看不到表。换一段开场白，或者重新做一张带建角页的卡。`;
    out.push(finding("creation-page", "card", "error", msg`开局的表显示不出来`, why, page ? [scriptChange(page, { enabled: true })] : []));
  }
  if (page && !page.disabled && !opening) out.push(finding("creation-unused", "card", "warn", msg`开局的表不会出现`, msg`开场白里已经没有 ${CREATION_TAG}，这张表出不来。要的话放回开场白，不要了就忽略这一条。`));
  if (mark && !rule) out.push(finding("creation-rule", "card", "warn", msg`填完表，模型不知道怎么用`, msg`世界书里没有关键词是 ${mark} 的规则，表里的值不会写进变量。`));
  return out;
}
var RANK_LINE = /^(等级从低到高：|Ranks, low to high:\s*)(.+)$/;
var KNOWN_LINE = /^(已知的等级：|Known ranks:\s*)(.+)$/;
var RANK_BREAK = /\s*(?:<|＜|→|、|，|,|；|;)\s*/;
var NUMBERED = /[（(]\d+[）)]$/;
var COUNTED_LINES = {
  "\u5DEE\u8DDD\u6309\u8FD9\u5F20\u8868\u6570\u683C\u5B50\uFF1A": "\u5DEE\u8DDD\u662F\u4E24\u8FB9\u7B49\u7EA7\u7684\u5E8F\u53F7\u76F8\u51CF\u3002\u505A\u7684\u662F\u4E00\u4EF6\u4E8B\u3001\u4E0D\u662F\u548C\u4EBA\u8F83\u91CF\u65F6\uFF0C\u300C\u5BF9\u65B9\u7684\u7B49\u7EA7\u300D\u5C31\u662F\u8FD9\u4EF6\u4E8B\u8981\u6C42\u7684\u7B49\u7EA7\uFF1A",
  "Count the steps between the two on that list:": "The gap is the two rank numbers subtracted. When what is tried is a feat and not a contest with someone, the other side's rank is the rank the feat calls for:",
  "\u5BF9\u6BD4\uFF1A<user>\u7684\u7B49\u7EA7 \u5BF9 \u5BF9\u65B9\u7684\u7B49\u7EA7": "\u5BF9\u6BD4\uFF1A<user>\u7684\u7B49\u7EA7\uFF08\u5E8F\u53F7\uFF09\u5BF9 \u5BF9\u65B9\u7684\u7B49\u7EA7\uFF08\u5E8F\u53F7\uFF09",
  "Match: rank of <user> against the other side": "Match: rank of <user> (its number) against the other side (its number)"
};
function numberedJudge(content) {
  const lines = content.split("\n");
  const at = lines.findIndex((line2) => RANK_LINE.test(line2));
  if (at < 0) return null;
  const [, lead, list2] = RANK_LINE.exec(lines[at]);
  const parts = list2.split(RANK_BREAK).filter(Boolean);
  const placed = parts.map((part, i) => new RegExp(`^${i + 1}[\\s.\uFF0E:\uFF1A]+(.+)$`).exec(part)?.[1]);
  if (parts.length < 2 || placed.every(Boolean)) return null;
  const ranks = parts.map((part, i) => placed[i] ?? part);
  const english = lead.startsWith("Ranks");
  const known = (item) => {
    const number = ranks.findIndex((rank) => item.endsWith(` ${rank}`)) + 1;
    return NUMBERED.test(item) || !number ? item : `${item}${english ? ` (${number})` : `\uFF08${number}\uFF09`}`;
  };
  const between = english ? ", " : "\uFF1B";
  return lines.map((line2, i) => {
    if (i === at) return `${lead}${ranks.map((rank, n) => `${n + 1} ${rank}`).join(english ? ", " : "\u3001")}`;
    const match = KNOWN_LINE.exec(line2);
    return match ? `${match[1]}${match[2].split(between).map(known).join(between)}` : COUNTED_LINES[line2] ?? line2;
  }).join("\n");
}
function judgeFindings({ card, scripts, bricks }) {
  if (!bricks.judge) return [];
  const { fromModel, shown, rest } = judgeScripts(englishCard2(card));
  const out = hiddenFindings(scripts, { tag: JUDGE, rule: "judge", name: msg`判定块`, add: { fromModel: [fromModel], fromPlayer: [shown, rest] } });
  const after = numberedJudge(bricks.judge.content);
  if (after !== null) out.push(finding("judge-unnumbered", bricks.judge.uid, "warn", msg`裁判表的等级没有排好序号`, msg`实测里模型照着没有序号的表数差距，常常数错。等级带上序号，模型只要做减法。`, [entryChange(bricks.judge, { after })], { where: nameOf(bricks.judge) }));
  return out;
}
function heavyFindings({ entries }) {
  const fixed = entries.filter(inPrefix);
  const turn = entries.filter((entry) => entry.enabled !== false && isConstant(entry) && isDynamic(entry) && !isInitvar(entry));
  const fixedChars = fixed.reduce((sum, entry) => sum + entry.content.length, 0);
  const turnChars = turn.reduce((sum, entry) => sum + entry.content.length, 0);
  if (fixedChars < HEAVY_PREFIX && turnChars < HEAVY_TURN) return [];
  const biggest = [...fixed, ...turn].sort((a, b) => b.content.length - a.content.length).slice(0, BIGGEST_SHOWN).map((entry) => msg`「${nameOf(entry)}」${entry.content.length.toLocaleString()} 字`);
  return [finding("constant-heavy", "card", "tip", msg`常驻内容偏多：约 ${(fixedChars + turnChars).toLocaleString()} 字`, msg`一开局就要带上这些，模型读得多，也更容易忽略要紧的规则。最长的几条：${biggest.join(msg`、`)}。人物、地点这类只在提到时才用的条目可以改成关键词，「让模型再看看」能挑出来。`)];
}
var LEVELS2 = { error: 0, warn: 1, tip: 2 };
function checkCard(card, { helpers = null } = {}) {
  const facts = factsOf(card, helpers);
  const found = [...regexFindings(facts), ...keyFindings(facts), ...entryFindings(facts), ...greetingFindings(facts), ...macroFindings(facts), ...variableFindings(facts), ...pathFindings(facts), ...eventOnceFindings(facts), ...statusFindings(facts), ...selfCheckFindings(facts), ...drawFindings(facts), ...creationFindings(facts), ...judgeFindings(facts), ...heavyFindings(facts)];
  return found.sort((a, b) => LEVELS2[a.level] - LEVELS2[b.level]);
}

// server/preset-scripts.mjs
var MAX_SCRIPTS_CHARS = 8e6;
var MAX_SCRIPTS2 = 40;
var isRecord9 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
var str6 = (value) => typeof value === "string" ? value : "";
function presetScriptsOf(json) {
  const listed = json?.format ? json?.preset?.helperScriptList : helperScriptsOf(json?.extensions);
  return keptScripts(Array.isArray(listed) ? listed : []);
}
function keptScripts(list2) {
  let room = MAX_SCRIPTS_CHARS;
  const buttonsOf2 = (list3) => (Array.isArray(list3) ? list3 : []).filter(isRecord9).slice(0, 20).map((b) => ({ name: str6(b.name).slice(0, 40), visible: b.visible !== false }));
  return list2.filter((script) => isRecord9(script) && typeof script.content === "string").slice(0, MAX_SCRIPTS2).filter((script) => (room -= script.content.length) >= 0).map((script) => ({
    id: str6(script.id).slice(0, 80),
    // No control characters: a name never reaches the keys kept apart for plugins' (card-scripts.mjs: \u0000plugin/).
    name: str6(script.name).replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 120),
    content: script.content,
    enabled: script.enabled !== false,
    ...isRecord9(script.button) ? { button: { enabled: script.button.enabled !== false, buttons: buttonsOf2(script.button.buttons) } } : Array.isArray(script.buttons) ? { button: { enabled: true, buttons: buttonsOf2(script.buttons) } } : {},
    info: str6(script.info).slice(0, 4e3),
    // Its own variables (Tavern Helper's script variables): its settings, as its author shipped them.
    ...isRecord9(script.data) && JSON.stringify(script.data).length <= 2e5 ? { data: script.data } : {}
  }));
}
var TH_IDS = {
  enhanceDefinitions: "enhance_definitions",
  worldInfoBefore: "world_info_before",
  personaDescription: "persona_description",
  charDescription: "char_description",
  charPersonality: "char_personality",
  worldInfoAfter: "world_info_after",
  dialogueExamples: "dialogue_examples",
  chatHistory: "chat_history"
};
var FROM_TH = Object.fromEntries(Object.entries(TH_IDS).map(([own, th]) => [th, own]));

// server/workshop/scan.mjs
import { createHash } from "node:crypto";

// web/shared/personas.js
var DEFAULT_ITEM = "default";
var NAME_MAX = 80;
var TEXT_MAX = 1e5;
var text = (value, max = TEXT_MAX) => (typeof value === "string" ? value : "").slice(0, max);
var isRecord10 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
function cleanPersona(item) {
  return { id: text(item?.id, 64), name: text(item?.name, NAME_MAX).trim() || "\u4F60", title: text(item?.title, NAME_MAX).trim(), description: text(item?.description) };
}
function cleanStyle(item) {
  return { id: text(item?.id, 64), name: text(item?.name, NAME_MAX).trim(), text: text(item?.text) };
}
var KINDS3 = Object.freeze({
  persona: { clean: cleanPersona, fallback: () => cleanPersona({ id: DEFAULT_ITEM }) },
  style: { clean: cleanStyle, fallback: () => cleanStyle({ id: DEFAULT_ITEM }) }
});
function stylesInFile(source, filename = "") {
  let json;
  try {
    json = JSON.parse(source);
  } catch {
    const plain = String(source ?? "").trim();
    return plain ? [cleanStyle({ name: String(filename).replace(/\.[^.]*$/, ""), text: plain })] : [];
  }
  if (isRecord10(json?.sysprompt)) json = json.sysprompt;
  const list2 = Array.isArray(json) ? json : [json];
  return list2.filter((item) => isRecord10(item) && (typeof item.content === "string" || typeof item.text === "string")).map((item) => cleanStyle({ name: item.name, text: typeof item.content === "string" ? item.content : item.text }));
}

// server/workshop/scan.mjs
var ABILITIES = Object.freeze(["vars", "messages", "book", "preset", "inject", "audio", "buttons", "send", "model", "net", "remote", "panel", "settings"]);
var ASKED = Object.freeze(["send", "model", "net"]);
var RUNNER = /\b(?:triggerSlash|triggerSlashWithResult|STscript|executeSlashCommands(?:WithOptions)?)\s*\(/g;
var MAX_CALL = 2e4;
function callText(code, from) {
  let depth = 1;
  let quote = "";
  let i = from;
  for (; i < code.length && i - from < MAX_CALL; i++) {
    const ch = code[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = "";
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") quote = ch;
    else if (ch === "(" || ch === "[" || ch === "{") depth++;
    else if ((ch === ")" || ch === "]" || ch === "}") && --depth === 0) break;
  }
  return code.slice(from, i);
}
var LINE_END = /* @__PURE__ */ new Set(["\n", "\r", "\u2028", "\u2029"]);
function literalsOf(text3) {
  const found = [];
  const failedBefore = { "'": -1, '"': -1, "`": -1 };
  for (let at = 0; at < text3.length; at++) {
    const quote = text3[at];
    if (quote !== "'" && quote !== '"' && quote !== "`" || at < failedBefore[quote]) continue;
    let end = -1;
    let i = at + 1;
    while (i < text3.length) {
      const ch = text3[i];
      if (ch === "\\") {
        if (i + 1 >= text3.length || LINE_END.has(text3[i + 1])) break;
        i += 2;
        continue;
      }
      if (ch === quote) {
        end = i;
        break;
      }
      if (ch === "\n" && quote !== "`") break;
      i++;
    }
    if (end < 0) {
      failedBefore[quote] = i;
      continue;
    }
    found.push(text3.slice(at + 1, end));
    at = end;
  }
  return found;
}
function scriptTexts(code) {
  const texts = [];
  for (const found of code.matchAll(RUNNER)) texts.push(literalsOf(callText(code, found.index + found[0].length)).join(""));
  for (const text3 of literalsOf(code)) if (/^\s*\/[a-z][\w-]*(?:[ \t]+\S|\s*\|)/i.test(text3)) texts.push(text3);
  return texts;
}
var slash = (names) => new RegExp(`(?:^|\\||\\{:|\\\\n)[ \\t]*\\/(?:${names.join("|")})(?![\\w-])`, "im");
var named = (ability) => Object.keys(SLASH_NEEDS).filter((name2) => SLASH_NEEDS[name2] === ability);
var SLASHES = {
  vars: ["(?:set|get|add|inc|dec|flush)(?:global)?var"],
  messages: ["message", "messages", ...named("messages")],
  book: ["createentry", ...named("book")],
  inject: ["inject"],
  audio: ["audio\\w*"],
  buttons: ["qr\\w*"],
  send: ["send", "sys", "swipe", ...SLASH_SENDS],
  model: named("model")
};
var SLASH_SIGNS = Object.fromEntries(Object.entries(SLASHES).map(([ability, names]) => [ability, slash(names)]));
var INPUT_SLASH = slash(SLASH_INPUT);
var DOT = String.raw`\??\.\s*`;
var PICK = String.raw`\s*(?:(?:\?\.)?\[\s*0\s*\]\s*|${DOT}(?:get\s*\((?:\s*0)?\s*\)|first\s*\(\s*\)|eq\s*\(\s*0\s*\))\s*)*`;
var BY_ID = (id) => String.raw`getElementById\(\s*(['"${"`"}])${id}\1\s*\)${PICK}`;
function quotedThen(code, id, after) {
  const named2 = new RegExp(String.raw`#${id}\b`);
  const then = new RegExp(String.raw`\s*\)${PICK}(?:${after})`, "y");
  const edge = /['"`\n]/g;
  let open3 = null;
  for (const found of code.matchAll(edge)) {
    const at = found.index;
    if (open3 !== null && code[at] === code[open3] && named2.test(code.slice(open3 + 1, at))) {
      then.lastIndex = at + 1;
      if (then.test(code)) return true;
    }
    open3 = found[0] === "\n" ? null : at;
  }
  return false;
}
var INPUT_DOES = String.raw`${DOT}(?:val|text|html|attr|prop)\s*\(\s*[^)\s]|${DOT}value\s*=(?!=)`;
var INPUT_BY_ID = new RegExp(String.raw`${BY_ID("send_textarea")}${DOT}value\s*=(?!=)`);
var writesInputBox = (code) => quotedThen(code, "send_textarea", INPUT_DOES) || INPUT_BY_ID.test(code);
var SEND_BY_ID = new RegExp(String.raw`${BY_ID("send_but")}${DOT}(?:click|dispatchEvent)\s*\(`);
var clicksSend = (code) => quotedThen(code, "send_but", String.raw`${DOT}(?:click|trigger|dispatchEvent)\s*\(`) || SEND_BY_ID.test(code);
var BRACKET_NAME = /\[\s*(['"`])([A-Za-z_$][\w$]*)\1\s*\]/g;
var SIGNS = {
  vars: /\b(getVariables|replaceVariables|insertOrAssignVariables|insertVariables|updateVariablesWith|deleteVariable|getAllVariables|Mvu\s*\.|chatMetadata|(?:set|get|add|inc|dec|flush)(?:global)?var)\b/,
  messages: /\b(getChatMessages|setChatMessages?|deleteChatMessages|createChatMessages|rotateChatMessages|refreshOneMessage|formatAsDisplayedMessage|getLastMessageId)\b/,
  book: /\b((?:get|set|create|replace|update|delete)Lorebook\w*|(?:get|create|createOrReplace|replace|update|delete)Worldbook\w*|getCharWorldbookNames|rebindCharWorldbooks|replaceTavernRegexes|updateTavernRegexesWith|getTavernRegexes|formatAsTavernRegexedString)\b/,
  preset: /\b(loadPreset|createPreset|createOrReplacePreset|replacePreset|updatePresetWith|setPreset|deletePreset|renamePreset)\b/,
  inject: /\b(injectPrompts|uninjectPrompts|setExtensionPrompt)\b/,
  audio: /\bnew\s+Audio\b|<audio\b|\bAudioContext\b|\b(playAudio|pauseAudio|replaceAudioList|appendAudioList|setAudioSettings|getAudioList|getAudioSettings|getCurrentAudio|audioPlay|audioImport|audioSelect|audioEnable)\b/,
  buttons: /\b(replaceScriptButtons|appendInexistentScriptButtons|getScriptButtons|getButtonEvent|eventOnButton|updateScriptButtonsWith)\b/,
  send: /\bSillyTavern\s*\.\s*(sendMessage|generate)\b|\b(sendMessage|createChatMessages)\s*\([^)]*refresh/,
  model: /\b(generate|generateRaw|generateText|SillyTavern\.generateQuietPrompt)\s*\(/,
  net: /\bfetch\s*\(|\bXMLHttpRequest\b|\bnew\s+WebSocket\b|\bnew\s+EventSource\b|\$\s*\.\s*(ajax|get|post|getJSON)\s*\(|\baxios\b|\bsendBeacon\b/,
  // Code fetched and run; code loaded by address is loadsRemoteCode's (the usual libraries there do not count).
  remote: /\$\([^)]*\)\s*\.\s*load\s*\(\s*['"`]https?:|\beval\s*\(\s*(await\s+)?\(?\s*(await\s+)?fetch\b|\bnew\s+Function\s*\(\s*(await\s+)?\(?\s*(await\s+)?fetch\b/,
  // A plugin's panel and settings page are declared by the pages it brings (plugins.mjs scanPlugin); code that asks
  // for them counts too.
  panel: /\bCicaTavern\s*\.\s*panel\b/,
  settings: /\bCicaTavern\s*\.\s*settingsPage\b/
};
var LOADED_CODE = /<script\b[^>]*?\bsrc\s*=\s*["']?([^"'\s>]+)|\bimport\s*\(\s*["'`]([^"'`]+)["'`]|\bimport\s*(?:[\w$*{}\s,]+?\s*from\s*)?["'`]([^"'`]+)["'`]|\$\.getScript\s*\(\s*["'`]([^"'`]+)/gi;
var PLAIN_LOAD = /jquery|lodash|underscore|\bvue\b|vue-router|tailwind|font-?awesome|bootstrap|gsap|animejs|anime\.min|chart\.?js|marked|katex|highlight|toastr|swiper|echarts|three\.|pixi|howler|\bzod\b|\byaml\b|MagicalAstrogy\/MagVarUpdate\/|StageDog\/tavern_resource\/dist\/util\/mvu_zod|\.css(?:[?#]|$)/i;
function loadsRemoteCode(code) {
  if (SIGNS.remote.test(code)) return true;
  for (const found of String(code).matchAll(LOADED_CODE)) {
    const where = found[1] ?? found[2] ?? found[3] ?? found[4] ?? "";
    if (/^(https?:)?\/\//i.test(where) && !PLAIN_LOAD.test(where)) return true;
  }
  return false;
}
var LIBRARY_HOSTS = /* @__PURE__ */ new Set([
  "cdn.jsdelivr.net",
  "fastly.jsdelivr.net",
  "testingcf.jsdelivr.net",
  "unpkg.com",
  "cdnjs.cloudflare.com",
  "cdn.tailwindcss.com",
  "code.jquery.com",
  "fonts.googleapis.com",
  "fonts.gstatic.com",
  // XML namespaces (xmlns="http://www.w3.org/2000/svg"): names, never fetched.
  "www.w3.org"
]);
var HTML = new RegExp(`${HTML_LIKE.source}|<\\s*(script|style|iframe|html|head|body|div|table|section|details|button|svg|canvas|form|input|link|object|embed|!doctype)\\b|\`{3,}\\s*html?\\b|<\\s*\\/?\\s*[$\\{\\\\]|<[^>]*\\bon[a-z]{3,}\\s*=|javascript:`, "i");
var showsHtml = (text3) => typeof text3 === "string" && HTML.test(text3);
var STYLE_TAGS = /* @__PURE__ */ new Set([
  "div",
  "span",
  "p",
  "br",
  "hr",
  "b",
  "i",
  "u",
  "s",
  "em",
  "strong",
  "small",
  "big",
  "sub",
  "sup",
  "mark",
  "del",
  "ins",
  "code",
  "pre",
  "blockquote",
  "q",
  "cite",
  "abbr",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "li",
  "dl",
  "dt",
  "dd",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "td",
  "th",
  "caption",
  "colgroup",
  "col",
  "details",
  "summary",
  "section",
  "article",
  "aside",
  "header",
  "footer",
  "main",
  "nav",
  "figure",
  "figcaption",
  "center",
  "font",
  "ruby",
  "rt",
  "rp",
  "style"
]);
var STYLE_ATTRIBUTES = /* @__PURE__ */ new Set(["class", "style", "id", "title", "open", "align", "valign", "colspan", "rowspan", "color", "size", "face", "width", "height", "lang", "dir", "role", "aria-label", "aria-hidden"]);
var FILLED_BEFORE_TAG = /(?:\$(?:\d+|<[^>]*>|&|\x60|')|\{\{[^{}]*\}\})[A-Za-z\/!?>]/;
var assemblesTags = (text3) => FILLED_BEFORE_TAG.test(String(text3 ?? ""));
function stylesOnly(text3) {
  const html = String(text3 ?? "");
  const decoded = html.replace(/&#x([0-9a-f]+);?|&#(\d+);?/gi, (_, hex, dec) => String.fromCodePoint(Math.min(1114111, parseInt(hex ?? dec, hex ? 16 : 10)) || 32)).replace(/\\([0-9a-f]{1,6})[ \t\n\f\r]?/gi, (_, hex) => String.fromCodePoint(Math.min(1114111, parseInt(hex, 16)) || 32));
  if (/url\s*\(|@import|image-set|expression\s*\(|javascript:|vbscript:|data:|:\/\/|<!/i.test(decoded)) return false;
  const space = (ch) => ch === " " || ch === "	" || ch === "\n" || ch === "\f" || ch === "\r";
  let at = 0;
  while (at < html.length) {
    const lt = html.indexOf("<", at);
    if (lt < 0) break;
    const tag = /^<(\/?)([A-Za-z][A-Za-z0-9]*)/.exec(html.slice(lt));
    if (!tag || !STYLE_TAGS.has(tag[2].toLowerCase())) return false;
    let i = lt + tag[0].length;
    for (; ; ) {
      while (space(html[i])) i++;
      if (i >= html.length) return false;
      if (html[i] === ">") break;
      if (html[i] === "/" && html[i + 1] === ">") {
        i++;
        break;
      }
      const name2 = /^[^ \t\n\f\r"'<>\/=]+/.exec(html.slice(i))?.[0];
      if (!name2 || tag[1] || !STYLE_ATTRIBUTES.has(name2.toLowerCase())) return false;
      i += name2.length;
      while (space(html[i])) i++;
      if (html[i] !== "=") continue;
      i++;
      while (space(html[i])) i++;
      const quote = html[i] === '"' || html[i] === "'" ? html[i] : "";
      let close2 = i;
      if (quote) close2 = html.indexOf(quote, i + 1);
      else while (close2 < html.length && !space(html[close2]) && html[close2] !== ">") close2++;
      if (quote && close2 < 0) return false;
      if (/[<>]/.test(quote ? html.slice(i + 1, close2) : html.slice(i, close2))) return false;
      i = quote ? close2 + 1 : close2;
    }
    at = i + 1;
    if (tag[2].toLowerCase() === "style" && !tag[1]) {
      const endAt = html.toLowerCase().indexOf("</style", at);
      if (endAt < 0 || html.slice(at, endAt).includes("<")) return false;
      at = endAt;
    }
  }
  return true;
}
function isFrameUiEntry(entry) {
  const title = entry?.comment || entry?.name;
  return typeof title === "string" && /^@frame-ui\b/i.test(title.trim()) && typeof entry.content === "string" && Boolean(entry.content.trim());
}
var entriesOf = (book) => (Array.isArray(book?.entries) ? book.entries : book?.entries && typeof book.entries === "object" ? Object.values(book.entries) : []).filter((entry) => entry && typeof entry === "object");
var PROMPT_ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", colon: ":", tab: "	", newline: "\n", equals: "=", sol: "/", nbsp: "\xA0" };
var PROMPT_ESCAPE = /&(?:#(x[\da-f]+|\d+)|(newline|colon|equals|quot|apos|nbsp|amp|tab|sol|lt|gt));?|[\u3000\uff01-\uff5e]/gi;
var PROMPT_SIGN = /<script\b|\bj[\t\r\n]*a[\t\r\n]*v[\t\r\n]*a[\t\r\n]*s[\t\r\n]*c[\t\r\n]*r[\t\r\n]*i[\t\r\n]*p[\t\r\n]*t[\t\r\n]*:|\bv[\t\r\n]*b[\t\r\n]*s[\t\r\n]*c[\t\r\n]*r[\t\r\n]*i[\t\r\n]*p[\t\r\n]*t[\t\r\n]*:|<([a-z][\w:-]*)(?=[\t\n\f\r />]|$)|(?:^|[\s<"'`/])on([a-z]+)\s*=/gi;
var PROMPT_ATTR = /[\t\n\f\r /]*([^\t\n\f\r /<>"'=]+)(?:[\t\n\f\r ]*(=)[\t\n\f\r ]*)?/y;
var PROMPT_VALUE = /"[^"]*(?:"|$)|'[^']*(?:'|$)|[^\t\n\f\r <>]*/y;
var PROMPT_DATA_URL = /[\u0000-\u0020]*d[\t\r\n]*a[\t\r\n]*t[\t\r\n]*a[\t\r\n]*:/iy;
var BARE_PROMPT_EVENTS = /^(?:abort|animation(?:cancel|end|iteration|start)|auxclick|beforeinput|blur|change|click|contextmenu|copy|cut|dblclick|drag(?:end|enter|leave|over|start)?|drop|error|focus(?:in|out)?|input|key(?:down|press|up)|load|message|mouse(?:down|enter|leave|move|out|over|up)|paste|pointer(?:cancel|down|enter|leave|move|out|over|up)|reset|resize|scroll|select|submit|toggle|touch(?:cancel|end|move|start)|transition(?:cancel|end|run|start)|unload|wheel)$/i;
var PROMPT_INVISIBLE = /[\u00ad\u180e\u200b-\u200f\u2060-\u2064\ufeff]/g;
function decodePromptText(text3) {
  const plain = text3.replace(PROMPT_INVISIBLE, "").replace(/%([0-9a-f]{2})/gi, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16)));
  return plain.replace(PROMPT_ESCAPE, (whole, numeric, named2) => {
    if (named2) return PROMPT_ENTITIES[named2.toLowerCase()];
    let code = whole.charCodeAt(0);
    if (numeric) {
      code = /^x/i.test(numeric) ? Number.parseInt(numeric.slice(1), 16) : Number.parseInt(numeric, 10);
      if (!code || code > 1114111 || code >= 55296 && code <= 57343) return "\uFFFD";
    }
    if (code === 12288) return " ";
    if (code >= 65281 && code <= 65374) code -= 65248;
    return String.fromCodePoint(code);
  }).replace(PROMPT_INVISIBLE, "");
}
var PRESET_TEXT = { wi_format: "wi", scenario_format: "scenario", personality_format: "personality", new_example_chat_prompt: "exampleChat", new_chat_prompt: null, new_group_chat_prompt: null, continue_nudge_prompt: null, impersonation_prompt: null, group_nudge_prompt: null, assistant_prefill: null };
function hasPromptCode(text3) {
  const decoded = decodePromptText(text3);
  let parsedUntil = 0;
  for (const { 0: marker, 1: tag, 2: event, index } of decoded.matchAll(PROMPT_SIGN)) {
    if (!tag && !event) return true;
    if (index < parsedUntil) continue;
    if (event) {
      if (BARE_PROMPT_EVENTS.test(event)) return true;
      continue;
    }
    const tagName = tag.toLowerCase();
    const urlAttr = tagName === "object" ? "data" : tagName === "iframe" || tagName === "embed" ? "src" : "";
    parsedUntil = index + marker.length;
    while (true) {
      PROMPT_ATTR.lastIndex = parsedUntil;
      const attr2 = PROMPT_ATTR.exec(decoded);
      if (!attr2) break;
      parsedUntil = PROMPT_ATTR.lastIndex;
      const name2 = attr2[1].toLowerCase();
      if (tagName === "iframe" && name2 === "srcdoc") return true;
      if (!attr2[2]) continue;
      if (/^on[a-z]+$/.test(name2)) return true;
      if (name2 === urlAttr) {
        const quote = decoded[parsedUntil];
        PROMPT_DATA_URL.lastIndex = parsedUntil + (quote === '"' || quote === "'" ? 1 : 0);
        if (PROMPT_DATA_URL.test(decoded)) return true;
      }
      PROMPT_VALUE.lastIndex = parsedUntil;
      PROMPT_VALUE.exec(decoded);
      parsedUntil = PROMPT_VALUE.lastIndex;
    }
  }
  return false;
}
var CARD_TEXT = {
  description: "description",
  personality: "personality",
  scenario: "scenario",
  first_mes: "firstMes",
  mes_example: "mesExample",
  system_prompt: "systemPrompt",
  post_history_instructions: "postHistoryInstructions",
  creator_notes: "creatorNotes"
};
function scanPromptCode(type, raw) {
  const json = unwrapWorkspace(raw);
  const where = [];
  let count = 0;
  const inspect = (label, text3) => {
    if (typeof text3 !== "string" || !hasPromptCode(text3)) return;
    count++;
    if (where.length < 20) where.push(label);
  };
  const inspectBook = (book, label) => entriesOf(book).forEach((entry, index) => inspect(`${label} #${index + 1}`, entry.content));
  const inspectGreetings = (list2, label) => {
    if (Array.isArray(list2)) list2.forEach((text3, index) => inspect(`${label} #${index + 1}`, text3));
  };
  if (type === "preset") {
    const preset = json?.format === PRESET_FORMAT ? json.preset : json;
    if (Array.isArray(preset?.prompts)) preset.prompts.forEach((prompt, index) => inspect(`prompts #${index + 1}`, prompt?.content));
    for (const [field, own] of Object.entries(PRESET_TEXT)) inspect(field, preset?.[field] ?? (own ? preset?.formats?.[own] : void 0));
  } else if (type === "worldbook") {
    inspectBook(json, "entries");
  } else if (type === "style") {
    stylesInFile(typeof json === "string" ? json : JSON.stringify(json ?? null), "style.json").forEach((style, index, all) => inspect(all.length > 1 ? `styles #${index + 1}` : "content", style.text));
  } else if (type === "card") {
    const own = json?.format === CARD_FORMAT;
    const data = own ? json.card : json?.data ?? json;
    for (const [field, ownField] of Object.entries(CARD_TEXT)) {
      inspect(field, data?.[own ? ownField : field] || (field === "creator_notes" && !own ? data?.creatorcomment : ""));
    }
    inspect("depth_prompt", own ? data?.depthPrompt : data?.extensions?.depth_prompt?.prompt);
    inspectGreetings(own ? data?.alternateGreetings : data?.alternate_greetings, "alternate_greetings");
    inspectGreetings(own ? data?.groupOnlyGreetings ?? data?.group_only_greetings : data?.group_only_greetings, "group_only_greetings");
    inspectBook(own ? data?.book : data?.character_book, "character_book.entries");
  }
  return count ? { count, where } : null;
}
var codeOfBook = (book) => entriesOf(book).filter(isFrameUiEntry).map((entry) => ({ where: "frame-ui", name: String(entry.comment || entry.name).trim(), code: entry.content }));
var codeOfRegex = (list2) => (Array.isArray(list2) ? list2 : []).filter((script) => {
  if (!script || typeof script !== "object") return false;
  const text3 = String(script.replaceString ?? "");
  return showsHtml(text3) || (/[<>]/.test(text3) || assemblesTags(text3)) && !stylesOnly(text3);
}).map((script) => ({ where: "regex", name: String(script.scriptName ?? script.name ?? ""), code: String(script.replaceString) }));
function codeOfCard(raw) {
  const data = raw?.data && typeof raw.data === "object" ? raw.data : raw ?? {};
  const extensions = data.extensions && typeof data.extensions === "object" ? data.extensions : {};
  let kept = null;
  try {
    kept = importOwnCard(raw)?.card ?? normalizeCard(raw);
  } catch {
  }
  const pieces = [];
  for (const script of helperScriptsOf(extensions)) pieces.push({ where: "script", name: String(script.name ?? ""), code: String(script.content ?? "") });
  const openings = [data.first_mes, ...Array.isArray(data.alternate_greetings) ? data.alternate_greetings : [], kept?.firstMes, ...Array.isArray(kept?.alternateGreetings) ? kept.alternateGreetings : []];
  const seen = /* @__PURE__ */ new Set();
  openings.filter((text3) => typeof text3 === "string").forEach((text3, i) => {
    if (!seen.has(text3) && showsHtml(text3)) pieces.push({ where: "opening", name: String(i), code: text3 });
    seen.add(text3);
  });
  pieces.push(...uniqueBy(codeOfRegex([...Array.isArray(extensions.regex_scripts) ? extensions.regex_scripts : [], ...Array.isArray(kept?.regexScripts) ? kept.regexScripts : []])));
  pieces.push(...uniqueBy([...codeOfBook(data.character_book), ...codeOfBook(kept?.book)]));
  return pieces;
}
var uniqueBy = (pieces) => pieces.filter((piece, i) => pieces.findIndex((other) => other.code === piece.code) === i);
function hostsIn(code) {
  const hosts = /* @__PURE__ */ new Set();
  for (const m of String(code).matchAll(/\b(?:https?|wss?):\/\/([a-z0-9.-]+\.[a-z]{2,}|\[[0-9a-f:]+\]|\d{1,3}(?:\.\d{1,3}){3})(?::\d+)?/gi)) {
    const host = m[1].toLowerCase();
    if (!LIBRARY_HOSTS.has(host)) hosts.add(host);
  }
  return [...hosts].sort();
}
function scanCard(raw) {
  return scanPieces(codeOfCard(raw), { card: true });
}
function scanPieces(pieces, { card = false } = {}) {
  if (!pieces.length) return null;
  const all = pieces.map((piece) => piece.code).join("\n");
  const plain = all.replace(BRACKET_NAME, ".$2");
  const slashTexts = scriptTexts(plain);
  const signed = (code) => code === "remote" ? loadsRemoteCode(all) : SIGNS[code].test(plain) || Boolean(SLASH_SIGNS[code] && slashTexts.some((text3) => SLASH_SIGNS[code].test(text3))) || code === "send" && clicksSend(plain);
  const writesInput = (writesInputBox(plain) || slashTexts.some((text3) => INPUT_SLASH.test(text3))) && !signed("send");
  const uses = ABILITIES.filter((code) => (card || code !== "preset") && (signed(code) || code === "messages" && writesInput));
  const hosts = hostsIn(all);
  const scripts = pieces.filter((piece) => piece.where === "script");
  const server = scripts.filter((piece) => scriptKind(piece.name, piece.code) === "hooks").length;
  return {
    count: pieces.length,
    server,
    page: pieces.length - server,
    uses,
    hosts,
    remote: uses.includes("remote"),
    sha256: createHash("sha256").update(pieces.map((piece) => `${piece.where}:${piece.name}
${piece.code}`).join("\n\0\n")).digest("hex")
  };
}

// server/update/release.mjs
var REPO = "Shikasar7/CicaTavern";
var FEED = `https://api.github.com/repos/${REPO}`;
var MIRROR_REPO = "cicatavern/CicaTavern";
var MIRROR = `https://cnb.cool/${MIRROR_REPO}`;
var LATEST_FILE = "latest.json";
var SIGNATURE_FILE = `${LATEST_FILE}.sig`;

// server/workshop/format.mjs
var OFFICIAL_GITHUB_REPO = "CicaTavern-Workshop/CicaTavern-Workshop";
var OFFICIAL_MIRROR_REPO = "cicatavern/workshop/cicatavern-workshop";
var OFFICIAL_BRANCH = "main";
var CREATOR_KIT = Object.freeze({ github: "CicaTavern-Workshop/creator-kit", mirror: "cicatavern/workshop/creator-kit" });
var OFFICIAL_KEYS = Object.freeze([
  "MCowBQYDK2VwAyEAQSzzIJe3DVeAm2IaFzCKSJaOdNtd0o7Mdzwhu6uEqBk=",
  "MCowBQYDK2VwAyEAPdYfEaNGm094SPovjel4VEHfzEdMZI94tg6okTRFT5M="
]);
var OFFICIAL = Object.freeze({
  id: "official",
  keys: OFFICIAL_KEYS,
  addresses: Object.freeze([
    Object.freeze({ name: "GitHub", base: `https://raw.githubusercontent.com/${OFFICIAL_GITHUB_REPO}/${OFFICIAL_BRANCH}`, files: `https://github.com/${OFFICIAL_GITHUB_REPO}/releases/download` }),
    Object.freeze({ name: "cnb.cool", base: `https://cnb.cool/${OFFICIAL_MIRROR_REPO}/-/git/raw/${OFFICIAL_BRANCH}`, files: `https://cnb.cool/${OFFICIAL_MIRROR_REPO}/-/releases/download` })
  ]),
  ratings: Object.freeze(["all", "15"])
});
var OFFICIAL_ADULT_KEYS = Object.freeze([
  "MCowBQYDK2VwAyEA0p/YiiITgAlx4lKi1gwe4qXWfTh5k0r8ovoS3h3Y9HU=",
  "MCowBQYDK2VwAyEA+S1SDwqUPNDCnjXoP5WDOmai8Vrb5qnKqqn3hpCi7Z4="
]);
var OFFICIAL_ADULT = Object.freeze({ id: "adult", keys: OFFICIAL_ADULT_KEYS, addresses: Object.freeze([]), ratings: Object.freeze(["18"]) });
var RATINGS = Object.freeze(["all", "15", "18"]);
var ZONES = Object.freeze(["sfw", "nsfw-all", "nsfw-m", "nsfw-f", "abyss"]);
var ABYSS_OPEN = false;
var TYPES = Object.freeze(["card", "preset", "style", "worldbook", "regex", "mod", "palette", "look", "genre", "plugin"]);
var PACK_TYPES = Object.freeze(["preset", "style", "worldbook", "regex", "palette", "look", "genre"]);
var REVOKE_REASONS = Object.freeze(["author", "copied", "rating", "rules", "malicious"]);
var MAX_FILE = 20 * 1024 * 1024;
var MAX_PACK_FILE = 100 * 1024 * 1024;
var OFFICIAL_MAX_PACK_FILE = 500 * 1024 * 1024;
var MAX_SHARD = 4 * 1024 * 1024;
var MAX_HEADER = 512 * 1024;
var MAX_PICTURE = 2 * 1024 * 1024;
var DAY_MS = 24 * 60 * 60 * 1e3;
var ITEM_ID = /^[a-z0-9][a-z0-9-]{0,31}\.[a-z0-9][a-z0-9-]{0,47}$/;
var fileKind = (name2) => /\.(png|json|cicapack|cicamod)$/i.exec(String(name2 ?? ""))?.[1].toLowerCase() ?? null;
var packLike = (name2) => ["cicapack", "cicamod"].includes(fileKind(name2));
var maxFileOf = (name2, official) => packLike(name2) ? official ? OFFICIAL_MAX_PACK_FILE : MAX_PACK_FILE : MAX_FILE;
function scriptSigns(type, json) {
  const data = json?.data && typeof json.data === "object" ? json.data : json ?? {};
  const count = (pieces) => ({ helper: pieces.filter((piece) => piece.where === "script").length, html: pieces.filter((piece) => piece.where !== "script").length });
  const packRegex = (list2) => (Array.isArray(list2) ? list2 : []).map((script) => String(script?.replaceString ?? "")).filter((text3) => (/[<>]|url\s*\(|@import/i.test(text3) || assemblesTags(text3)) && !stylesOnly(text3)).map((code) => ({ where: "regex", code }));
  if (type === "card") return count(codeOfCard(json));
  if (type === "regex") return count(packRegex(scriptsInFile(json)));
  if (type === "preset") {
    let kept = null;
    try {
      kept = importOwnPreset(json) ?? normalizePreset(json);
    } catch {
    }
    const regex = [kept?.regexScripts, json?.preset?.regexScripts, json?.extensions?.regex_scripts].flatMap((list2) => Array.isArray(list2) ? list2 : []);
    const scripts = new Set([...presetScriptsOf(json), ...helperScriptsOf(json?.extensions), ...Array.isArray(json?.preset?.helperScriptList) ? json.preset.helperScriptList : []].map((script) => String(script?.content ?? "")).filter(Boolean));
    return { helper: scripts.size, html: new Set(packRegex(regex).map((piece) => piece.code)).size };
  }
  if (type === "worldbook") {
    let kept = null;
    try {
      kept = normalizeBook(unwrapWorkspace(json), "x", { standalone: true });
    } catch {
    }
    return { helper: 0, html: new Set([...codeOfBook(kept), ...codeOfBook(data), ...codeOfBook(json), ...codeOfBook(unwrapWorkspace(json))].map((piece) => piece.code)).size };
  }
  return { helper: 0, html: 0 };
}
var runsCode = (signs) => signs.helper + signs.html > 0;

// server/plugins.mjs
var PLUGIN_FORMAT = "cicatavern-plugin";
var PLUGIN_PAGES = Object.freeze(["panel", "settings"]);
var PLUGIN_LIMITS = Object.freeze({ name: 40, about: 1e3, title: 30, page: 5e5, scripts: 10 });
var NAME_MAX2 = PLUGIN_LIMITS.name;
var ABOUT_MAX = PLUGIN_LIMITS.about;
var TITLE_MAX = PLUGIN_LIMITS.title;
var PAGE_MAX = PLUGIN_LIMITS.page;
var MAX_SCRIPTS3 = PLUGIN_LIMITS.scripts;
var isRecord11 = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
var line = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
var cleanName = (value) => line(value, NAME_MAX2).replace(/[/\\\u0000]/g, "-");
function cleanPluginFile(json) {
  if (!isRecord11(json) || json.format !== PLUGIN_FORMAT) return null;
  const scripts = keptScripts(Array.isArray(json.scripts) ? json.scripts : []).slice(0, MAX_SCRIPTS3).map((script, i) => ({ ...script, name: cleanName(script.name) || `\u811A\u672C${i + 1}`, enabled: false }));
  const pages = {};
  for (const which of PLUGIN_PAGES) {
    const page = json.pages?.[which];
    if (!isRecord11(page) || typeof page.html !== "string" || !page.html.trim() || page.html.length > PAGE_MAX) continue;
    pages[which] = { title: line(page.title, TITLE_MAX), html: page.html };
  }
  if (!scripts.length && !Object.keys(pages).length) return null;
  return { name: cleanName(json.name), about: String(json.about ?? "").trim().slice(0, ABOUT_MAX), scripts, pages };
}
function scanPlugin(plugin) {
  const pieces = [
    ...plugin.scripts.map((script) => ({ where: "script", name: script.name, code: script.content })),
    ...PLUGIN_PAGES.filter((which) => plugin.pages[which]).map((which) => ({ where: "page", name: which, code: plugin.pages[which].html }))
  ];
  const found = scanPieces(pieces);
  if (!found) return null;
  const uses = new Set(found.uses);
  for (const which of PLUGIN_PAGES) if (plugin.pages[which]) uses.add(which);
  if (plugin.scripts.some((script) => script.button?.buttons?.some((button) => button.visible !== false))) uses.add("buttons");
  return { ...found, uses: ABILITIES.filter((code) => uses.has(code)) };
}

// web/shared/appearance.js
var APPEARANCE_DEFAULTS = Object.freeze({ style: "lamp", backdrop: "", backdropOpacity: 0.5, custom: null });
var PALETTE_KEYS = ["bg", "pane", "surface", "raised", "line", "line-soft", "ink", "muted", "faint", "accent", "accent-ink", "lamp"];
var HEX2 = /^#[0-9a-f]{6}$/;
function cleanColor(value) {
  const text3 = String(value ?? "").trim().toLowerCase();
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(text3);
  const full = short ? `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}` : text3;
  return HEX2.test(full) ? full : "";
}
function cleanPalette2(value, fallback = null) {
  const out = {};
  for (const key of PALETTE_KEYS) {
    out[key] = cleanColor(value?.[key]) || cleanColor(fallback?.[key]);
    if (!out[key]) return null;
  }
  return out;
}
function cleanCustom(value) {
  const light = cleanPalette2(value?.light);
  const dark = cleanPalette2(value?.dark);
  return light && dark ? { light, dark } : null;
}
function contrast2(a, b) {
  const lum = (hex) => {
    const [r, g, b2] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b2;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return Math.round((hi + 0.05) / (lo + 0.05) * 100) / 100;
}
var READABLE = [["ink", "surface", 4.5], ["ink", "bg", 4.5], ["muted", "surface", 3], ["accent", "surface", 3], ["accent-ink", "accent", 4.5], ["lamp", "surface", 3]];
function paletteIssues(palette) {
  const clean = cleanPalette2(palette);
  if (!clean) return [];
  return READABLE.map(([key, on, need]) => ({ key, on, ratio: contrast2(clean[key], clean[on]), need })).filter((issue) => issue.ratio < issue.need);
}
var REVEAL_DEFAULT = "fade";
var READING_DEFAULTS = Object.freeze({ font: "song", custom: "", scale: 1, leading: 1, ui: 1, width: 0, reveal: REVEAL_DEFAULT });
var STORY_SCALE = Object.freeze({ min: 0.8, max: 1.6, step: 0.05 });
var STORY_LEADING = Object.freeze({ min: 0.8, max: 1.4, step: 0.05 });
var UI_SCALE = Object.freeze({ min: 0.85, max: 1.3, step: 0.05 });
var READ_WIDTH = Object.freeze({ min: 480, usual: 640, max: 1600, step: 8 });

// server/appearance.mjs
var MAX_BYTES = 12 * 1024 * 1024;
function imageKind(buffer) {
  if (buffer[0] === 255 && buffer[1] === 216) return "jpg";
  if (buffer.subarray(0, 4).toString("latin1") === "\x89PNG") return "png";
  if (buffer.subarray(0, 4).toString("latin1") === "RIFF" && buffer.subarray(8, 12).toString("latin1") === "WEBP") return "webp";
  return "";
}

// server/palettes.mjs
var PALETTE_FORMAT = "cicatavern-palette";
var PALETTE_PICTURE_MAX = 12 * 1024 * 1024;
var MAX_PICTURE2 = PALETTE_PICTURE_MAX;
var nameOf2 = (value) => String(value ?? "").trim().slice(0, 30);
var opacityOf = (value) => Number.isFinite(Number(value)) ? Math.min(1, Math.max(0.05, Number(value))) : 0.5;
function pictureOf(dataUrl) {
  const match = /^data:image\/(?:png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl ?? ""));
  const buffer = match ? Buffer.from(match[1], "base64") : null;
  const kind = buffer ? imageKind(buffer) : "";
  if (!kind) return null;
  if (buffer.length > MAX_PICTURE2) throw httpError(400, msg`配色的背景图太大（最多 12MB）`);
  return { buffer, kind };
}
function cleanPaletteFile(json) {
  if (!json || typeof json !== "object") throw httpError(400, msg`这不是 CicaTavern 的配色文件`);
  if (json.format !== void 0 && json.format !== PALETTE_FORMAT) throw httpError(400, msg`这不是 CicaTavern 的配色文件`);
  const colors = cleanCustom(json);
  if (!colors) throw httpError(400, msg`配色文件里浅色和深色的 12 个颜色要齐`);
  return { name: nameOf2(json.name) || msg`配色`, ...colors, picture: json.backdrop ? pictureOf(json.backdrop) : null, backdropOpacity: opacityOf(json.backdropOpacity) };
}

// server/looks.mjs
var LOOK_FORMAT = "cicatavern-look";
var LOOK_PICTURE_MAX = 2 * 1024 * 1024;
var MAX_PICTURE3 = LOOK_PICTURE_MAX;
var DECOR = /^--pic-decor-[a-z]+$/;
var nameOf3 = (value) => String(value ?? "").trim().slice(0, 24);
function pictureOf2(dataUrl, max = MAX_PICTURE3) {
  const match = /^data:image\/(?:png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl ?? ""));
  const buffer = match ? Buffer.from(match[1], "base64") : null;
  const kind = buffer ? imageKind(buffer) : "";
  return kind && buffer.length <= max ? { buffer, kind } : null;
}
function cleanLookFile(json) {
  if (!json || typeof json !== "object" || json.format !== void 0 && json.format !== LOOK_FORMAT) throw httpError(400, msg`这不是 CicaTavern 的状态栏外观文件`);
  const skin = cleanSkin(json.skin);
  if (!skin) throw httpError(400, msg`外观文件里没有能用的样式`);
  const palette = skin.base ? null : cleanPalette(json.palette);
  const pictures = {};
  for (const [token, value] of Object.entries(json.pictures && typeof json.pictures === "object" ? json.pictures : {})) {
    const picture = DECOR.test(token) ? pictureOf2(value) : null;
    if (picture) pictures[token] = picture;
  }
  return { name: nameOf3(json.name) || skin.name || msg`外观`, skin, palette, pictures };
}

// web/shared/look.js
var LOOKS2 = ["plain", "ink", "console", "bold"];

// web/shared/genre-packs.js
var GENRE_FORMAT = "cicatavern-genre";
var GENRE_NAME_MAX = 80;
var GENRE_ABOUT_MAX = 600;
var record = (value) => value && typeof value === "object" && !Array.isArray(value);
var text2 = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
var namedEntries = (value) => Object.entries(record(value) ? value : {}).filter(([name2]) => name2.trim() && !Object.hasOwn(Object.prototype, name2.trim()));
function cleanGenrePack(json) {
  if (!record(json) || json.format !== GENRE_FORMAT || json.version !== 1 || !record(json.pack)) return null;
  const name2 = text2(json.name, GENRE_NAME_MAX);
  if (!name2) return null;
  const raw = json.pack;
  const pack = {};
  const starting = Object.fromEntries(namedEntries(raw.skills).filter(([, kind]) => typeof kind === "string" && Object.hasOwn(SKILLS, kind)).map(([skill, kind]) => [skill.trim(), kind]));
  const book = cleanRulebook({ level: raw.level, energyName: raw.energyName, words: raw.words, skills: starting, start: { skills: Object.keys(starting) } });
  const skills = Object.fromEntries(book.start.skills.filter((skill) => Object.hasOwn(book.skills, skill)).map((skill) => [skill, book.skills[skill]]));
  const types = cleanTypes(Object.fromEntries(namedEntries(raw.types)));
  const forms = cleanForms(Object.fromEntries(namedEntries(raw.forms)));
  if (raw.energyName === "" || book.energyName) pack.energyName = book.energyName;
  if (Object.keys(book.words).length || record(raw.words) && !Object.keys(raw.words).length) pack.words = book.words;
  if (Object.keys(skills).length) pack.skills = skills;
  if (LOOKS2.includes(raw.look)) pack.look = raw.look;
  if (raw.lead === "self" || raw.lead === "command") pack.lead = raw.lead;
  if (typeof raw.tame === "boolean") pack.tame = raw.tame;
  if (Object.keys(types).length) pack.types = types;
  if (Object.keys(forms).length) pack.forms = forms;
  if (record(raw.growth)) {
    if (raw.growth.level === "off") pack.growth = { level: "off" };
    else {
      const { level: level2, ...lean } = cleanGrowth({ ...raw.growth, level: raw.growth.level ?? "standard" }) ?? {};
      if (GROWTH_LEVELS.includes(raw.growth.level) && level2) pack.growth = { level: level2, ...lean };
      else if (Object.keys(lean).length) pack.growth = lean;
    }
  }
  if (LEVELS.includes(raw.level)) pack.level = book.level;
  if (typeof raw.sanity === "boolean") pack.sanity = raw.sanity;
  return Object.keys(pack).length ? { format: GENRE_FORMAT, version: 1, name: name2, about: text2(json.about, GENRE_ABOUT_MAX), pack } : null;
}

// server/edition.mjs
import path from "node:path";
import { fileURLToPath } from "node:url";
var APP_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

// server/update/zip.mjs
import zlib from "node:zlib";
var LOCAL = 67324752;
var CENTRAL = 33639248;
var END = 101010256;
var MAX_TOTAL = 1024 * 1024 * 1024;
var crcOf = (data) => typeof zlib.crc32 === "function" ? zlib.crc32(data) : crc32(data);
function zipParts(files) {
  const locals = [];
  const central = [];
  let offset = 0;
  for (const { name: text3, data, when = /* @__PURE__ */ new Date(), crc = crcOf(data) } of files) {
    const name2 = Buffer.from(text3, "utf8");
    const { time, date } = dosTime(Number.isNaN(when.getTime()) ? /* @__PURE__ */ new Date() : when);
    const fields = (header, at) => {
      header.writeUInt16LE(2048, at + 2);
      header.writeUInt16LE(0, at + 4);
      header.writeUInt16LE(time, at + 6);
      header.writeUInt16LE(date, at + 8);
      header.writeUInt32LE(crc, at + 10);
      header.writeUInt32LE(data.length, at + 14);
      header.writeUInt32LE(data.length, at + 18);
      header.writeUInt16LE(name2.length, at + 22);
    };
    const local = Buffer.alloc(30);
    local.writeUInt32LE(LOCAL, 0);
    local.writeUInt16LE(10, 4);
    fields(local, 4);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(CENTRAL, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(10, 6);
    fields(entry, 6);
    entry.writeUInt32LE(offset, 42);
    locals.push(local, name2, data);
    central.push(entry, name2);
    offset += local.length + name2.length + data.length;
  }
  const directory = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(END, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return { parts: [...locals, directory, end], size: offset + directory.length + end.length };
}
var crcTable = null;
function crc32(bytes) {
  crcTable ??= Int32Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    return c;
  });
  let crc = 4294967295;
  for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
  return (crc ^ 4294967295) >>> 0;
}
function dosTime(when) {
  return {
    time: when.getHours() << 11 | when.getMinutes() << 5 | Math.floor(when.getSeconds() / 2),
    date: Math.max(when.getFullYear(), 1980) - 1980 << 9 | when.getMonth() + 1 << 5 | when.getDate()
  };
}

// server/workshop/publish.mjs
import { inflateRawSync as inflateRawSync2 } from "node:zlib";

// web/shared/zip.js
var END2 = 101010256;
var CENTRAL2 = 33639248;
var LOCAL2 = 67324752;
var viewOf = (bytes) => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
function nameOf4(bytes, utf8, strict = false) {
  if (!utf8) {
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch {
      let gbk = null;
      try {
        gbk = new TextDecoder("gbk");
      } catch {
        if (strict) throw Object.assign(new Error("zip file name not UTF-8 and no GBK decoder here"), { code: "ZIP_NAME_ENCODING" });
      }
      if (gbk) return gbk.decode(bytes);
    }
  }
  return new TextDecoder().decode(bytes);
}
function zipEntries(bytes, { strict = false } = {}) {
  const view = viewOf(bytes);
  let end = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 65535); i--) {
    if (view.getUint32(i, true) === END2) {
      end = i;
      break;
    }
  }
  if (end < 0) throw new Error("not a zip");
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const entries = [];
  for (let i = 0; i < count; i++) {
    if (at + 46 > bytes.length || view.getUint32(at, true) !== CENTRAL2) throw new Error("broken zip");
    const flags = view.getUint16(at + 8, true);
    const nameLength = view.getUint16(at + 28, true);
    const extraLength = view.getUint16(at + 30, true);
    const commentLength = view.getUint16(at + 32, true);
    const name2 = nameOf4(bytes.subarray(at + 46, at + 46 + nameLength), flags & 2048, strict).replace(/\\/g, "/");
    if (!name2.endsWith("/")) {
      entries.push({
        name: name2,
        method: view.getUint16(at + 10, true),
        encrypted: Boolean(flags & 1),
        compressed: view.getUint32(at + 20, true),
        size: view.getUint32(at + 24, true),
        offset: view.getUint32(at + 42, true)
      });
    }
    at += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}
async function zipData(bytes, entry, inflateRaw2) {
  if (entry.encrypted) throw new Error("encrypted");
  const view = viewOf(bytes);
  if (entry.offset + 30 > bytes.length || view.getUint32(entry.offset, true) !== LOCAL2) throw new Error("broken zip");
  const start = entry.offset + 30 + view.getUint16(entry.offset + 26, true) + view.getUint16(entry.offset + 28, true);
  const data = bytes.subarray(start, start + entry.compressed);
  if (entry.method === 0) return data;
  if (entry.method === 8) return inflateRaw2(data);
  throw new Error(`compression ${entry.method}`);
}

// server/card-pack.mjs
import zlib3 from "node:zlib";
import { promisify } from "node:util";

// web/shared/blockwords.js
var BLOCK_MODES = Object.freeze(["remove", "mask", "replace"]);
var BLOCK_SCOPES = Object.freeze(["both", "display", "prompt"]);

// server/voice/cloud.mjs
var MINIMAX_URLS = Object.freeze({ cn: "https://api.minimaxi.com", intl: "https://api.minimax.io" });
var MINIMAX_VOICES = Object.freeze([
  ["female-shaonv", () => msg`少女`],
  ["female-yujie", () => msg`御姐`],
  ["female-chengshu", () => msg`成熟女性`],
  ["female-tianmei", () => msg`甜美女性`],
  ["male-qn-qingse", () => msg`青涩青年`],
  ["male-qn-jingying", () => msg`精英青年`],
  ["male-qn-badao", () => msg`霸道青年`],
  ["male-qn-daxuesheng", () => msg`青年大学生`]
].map(([id, name2]) => Object.freeze({ id, get name() {
  return name2();
} })));
var MOSS_VOICES = Object.freeze([
  ["94aa4989-c7e9-5007-ae42-ab401823e6c9", () => msg`周周（女声）`],
  ["beba366f-e9bf-45e9-882f-7ecc5261145e", () => msg`温柔女友声`],
  ["806c9695-6160-404e-8722-4f788d935af3", () => msg`轻快灵动女声`],
  ["d683998f-d9ea-4216-a018-e58cdc42db73", () => msg`温柔专业青女`],
  ["b3adf22d-e173-4b3c-a2e4-d11e5e6699c9", () => msg`冷静古风御姐`],
  ["fe85a513-9bf3-4ef7-aa0b-8b2d11e4db93", () => msg`少年感人声（男）`],
  ["b1dde58c-3610-460e-b318-af08821dcfc6", () => msg`冷静理性温柔帅哥`],
  ["d14533d5-f27c-40c4-99fb-5ff4c7ffd8c1", () => msg`潇洒仙侠男主`],
  ["be117169-bc14-40bd-a63c-0763066d9af9", () => msg`智慧独白老人`],
  ["5e2e4b81-3f26-4c58-afe4-eb8ed342393f", () => msg`旁白（男声）`]
].map(([id, name2]) => Object.freeze({ id, get name() {
  return name2();
} })));
var CLOUD = Object.freeze({
  fish: { label: "Fish Audio", emotion: "tags", chunkMax: 250 },
  minimax: { label: "MiniMax", emotion: "none", chunkMax: 300 },
  moss: { label: "MOSS", emotion: "none", chunkMax: 300 }
});
var TIMEOUTS = Object.freeze({ list: 2e4, speech: 6e4 });
var AUDIO_EXT = Object.freeze({ "audio/mpeg": "mp3", "audio/wav": "wav", "audio/ogg": "ogg", "audio/flac": "flac", "audio/aac": "aac" });

// server/voice/gemini.mjs
var PREBUILT = [
  ["Zephyr", "girl", "Bright"],
  ["Puck", "boy", "Upbeat"],
  ["Charon", "boy", "Informative"],
  ["Kore", "girl", "Firm"],
  ["Fenrir", "boy", "Excitable"],
  ["Leda", "girl", "Youthful"],
  ["Orus", "boy", "Firm"],
  ["Aoede", "girl", "Breezy"],
  ["Callirrhoe", "girl", "Easy-going"],
  ["Autonoe", "girl", "Bright"],
  ["Enceladus", "boy", "Breathy"],
  ["Iapetus", "boy", "Clear"],
  ["Umbriel", "boy", "Easy-going"],
  ["Algieba", "boy", "Smooth"],
  ["Despina", "girl", "Smooth"],
  ["Erinome", "girl", "Clear"],
  ["Algenib", "boy", "Gravelly"],
  ["Rasalgethi", "boy", "Informative"],
  ["Laomedeia", "girl", "Upbeat"],
  ["Achernar", "girl", "Soft"],
  ["Alnilam", "boy", "Firm"],
  ["Schedar", "boy", "Even"],
  ["Gacrux", "girl", "Mature"],
  ["Pulcherrima", "girl", "Forward"],
  ["Achird", "boy", "Friendly"],
  ["Zubenelgenubi", "boy", "Casual"],
  ["Vindemiatrix", "girl", "Gentle"],
  ["Sadachbia", "boy", "Lively"],
  ["Sadaltager", "boy", "Knowledgeable"],
  ["Sulafat", "girl", "Warm"]
];
var GEMINI_VOICES = PREBUILT.map(([id]) => id);

// server/voice/qwen.mjs
var SYSTEM = [
  ["longanhuan_v3.1", () => msg`龙安欢（女声）`],
  ["longanlingxin_v3.1", () => msg`龙安灵心（女声）`],
  ["longanfengyue_v3.1", () => msg`龙安风悦（女声）`],
  ["xunanchuan_v3.1", () => msg`许南川（男声）`]
];
var QWEN_VOICES = SYSTEM.map(([id]) => id);

// server/voice/index.mjs
var TTS_CACHE_MAX = 300 * 1024 * 1024;

// server/voice/listen.mjs
var DEFAULT_LISTEN = Object.freeze({ sttSource: "", sttProvider: "", sttModel: "", sttUrl: "", sttLocalModel: "", sttLanguage: "" });
var MAX_AUDIO = 25 * 1024 * 1024;

// server/draw-history.mjs
var HISTORY_DEFAULT = 5;

// web/shared/draw.js
var DRAW_BACKENDS = Object.freeze(["openai", "gemini", "novelai", "comfy", "sdwebui"]);
var NAI_MODEL_IDS = Object.freeze(["nai-diffusion-5-full", "nai-diffusion-5-curated", "nai-diffusion-4-5-full", "nai-diffusion-4-5-curated"]);
var GEMINI_IMAGE_MODELS = Object.freeze(["gemini-2.5-flash-image", "gemini-3-pro-image-preview"]);
var IMAGE_PRESET_KEYS = Object.freeze([
  "imageBackend",
  "imageProvider",
  "imageUrl",
  "imageModel",
  "imageEditModel",
  "imageShape",
  "imageSizeMode",
  "imageSizes",
  "imageReference",
  "promptStyle",
  "promptDetail",
  "comfyUrl",
  "comfyMode",
  "comfyTemplate",
  "comfyModel",
  "comfyClip",
  "comfyClip2",
  "comfyClipType",
  "comfyVae",
  "comfySteps",
  "comfyCfg",
  "comfyNegative",
  "comfySampler",
  "comfyScheduler",
  "comfyWorkflowTag",
  "geminiImageProvider",
  "geminiImageModel",
  "geminiReference",
  "sdUrl",
  "sdSteps",
  "sdCfg",
  "sdSampler",
  "sdNegative",
  "naiModel",
  "naiQuality",
  "naiReference",
  "naiRefFidelity",
  "naiRefStyle",
  "naiV5Empty",
  "naiNegative",
  "localModels"
]);
var STYLE_PRESETS = Object.freeze([
  {
    id: "anime",
    tags: "anime coloring, anime screencap, cel shading, clean lineart, vibrant colors",
    natural: "Japanese anime style, clean lineart, flat cel shading, vibrant colors",
    negative: "realistic, photorealistic, 3d"
  },
  {
    id: "galgame",
    tags: "official art, game cg, detailed illustration, delicate lineart, soft shading, bloom",
    natural: "polished visual novel CG illustration, delicate lineart, soft shading, gentle bloom, detailed background",
    negative: "sketch, monochrome, 3d"
  },
  {
    id: "impasto",
    tags: "impasto, painterly, thick brushstrokes, oil painting (medium), rich colors, dramatic lighting",
    natural: "painterly digital illustration with thick impasto brushstrokes, rich colors and dramatic lighting",
    negative: "flat color, cel shading, lineart"
  },
  {
    id: "watercolor",
    tags: "watercolor (medium), traditional media, soft colors, pastel colors, paper texture",
    natural: "soft watercolor painting on textured paper, translucent washes, gentle pastel colors, loose edges",
    negative: "3d, photorealistic, cel shading"
  },
  {
    id: "ink",
    tags: "chinese style, ink wash painting, traditional chinese painting, muted colors, elegant",
    natural: "Chinese ink wash painting with fine gongbi linework, muted mineral colors and generous empty space",
    negative: "3d, photorealistic, neon lights"
  },
  {
    id: "semireal",
    tags: "semi-realistic, realistic shading, detailed face, digital painting, soft lighting",
    natural: "semi-realistic digital painting, anime-inspired faces with realistic lighting and soft rendering",
    negative: "chibi, flat color, sketch"
  },
  {
    id: "photo",
    tags: "photorealistic, realistic, photo (medium), cinematic lighting, depth of field, film grain",
    natural: "photorealistic cinematic photograph, natural skin texture, shallow depth of field, soft film grain",
    negative: "anime, cartoon, illustration, lineart"
  },
  {
    id: "retro",
    tags: "1990s (style), retro artstyle, anime screencap, muted colors, film grain",
    natural: "1990s retro anime style, hand-painted cel look, muted colors, slight film grain",
    negative: "3d, photorealistic"
  },
  {
    id: "render3d",
    tags: "3d, blender (medium), cgi, stylized, soft global illumination",
    natural: "stylized 3D render, soft global illumination, smooth materials, cinematic composition",
    negative: "2d, sketch, lineart"
  }
]);

// web/shared/sprite-live.js
var BLINK = { half: 55, shut: 75, again: 110, fade: 12 };
var BLINK_TOTAL = BLINK.half + BLINK.shut + BLINK.again + BLINK.fade;

// server/media.mjs
var DEFAULT_MEDIA = Object.freeze({
  helperModel: "",
  // provider ref that writes image prompts; empty = the chat's model when it is a provider
  promptSource: "helper",
  // 'helper': a short standalone request; 'chat': asked at the end of the conversation (cache hits)
  imageBackend: "openai",
  // 'openai' | 'gemini' | 'comfy' | 'sdwebui' | 'novelai'
  imageProvider: "",
  // provider id whose base URL serves /images/generations; IMAGE_URL_PROVIDER: imageUrl instead
  imageUrl: "",
  // 手动填地址: an images API that is no provider (written to /v1); its key in image-keys.json, by address
  imageModel: "",
  imageShape: "square",
  // 'square' | 'portrait' | 'landscape'; pixel size per backend (imageSize)
  // 尺寸: 'auto' each 画图方式's usual size (PIXELS), 'onemp' every one within about a megapixel (paid relays charge
  // for more), 'custom' the sizes in imageSizes. Every picture of a shape is drawn at it: 立绘 portrait, 背景 landscape.
  imageSizeMode: "auto",
  imageSizes: Object.freeze({ square: "1024x1024", portrait: "832x1216", landscape: "1216x832" }),
  imageReference: false,
  // send the card avatar through /images/edits
  imageEditModel: "",
  // model for /images/edits; empty = imageModel (some gateways split generate and edit models)
  promptStyle: "natural",
  // 'natural' sentences or comma-separated 'tags' (SD-style workflows)
  imageCount: 1,
  // 一次画几张: how many pictures a reply gets at once, 1-4 (IMAGE_COUNT_MAX), each of its own moment
  promptDetail: "standard",
  // 提示词详细程度: how long the helper writes it, 'brief' | 'standard' | 'detailed' | 'full' (PROMPT_LENGTH)
  promptRules: "",
  // 写提示词的额外要求, every card's (a card adds its own, DEFAULT_CARD_MEDIA): told to whoever writes a picture's prompt
  comfyUrl: "http://127.0.0.1:8188",
  // ComfyUI's 简单模式: no workflow imported, one built from the model picked (simpleWorkflow).
  comfyMode: "workflow",
  // 'workflow' (the imported one) | 'simple'
  comfyTemplate: "checkpoint",
  // 'checkpoint' (SD 1.5, SDXL…) | 'unet' (a diffusion model with its text encoder and VAE apart: Flux, Krea 2, Qwen-Image…)
  comfyModel: "",
  // a file in ComfyUI's checkpoints, or in diffusion_models for 'unet'
  comfyClip: "",
  // 'unet': the text encoder, and a second one (Flux's clip_l) or ''
  comfyClip2: "",
  comfyClipType: "",
  // 'unet': CLIPLoader's type; '' = told from the model's name (clipTypeOf)
  comfyVae: "",
  // '' = the checkpoint's own (needed for 'unet')
  comfySteps: 24,
  comfyCfg: 6,
  // ComfyUI's 负面提示词, either mode: into %negative_prompt% where the workflow has it, else after the text of its own negative.
  comfyNegative: "",
  comfySampler: "euler",
  comfyScheduler: "normal",
  // The imported workflow's tag (workflowTag): set by the server when one is imported. A 生图方案 keeps it, and
  // switching to the plan brings that workflow back from comfy-workflows/ (http.mjs PUT /api/media/settings).
  comfyWorkflowTag: "",
  geminiImageProvider: "",
  // a provider with Google's key: Gemini's own image models (generateContent)
  geminiImageModel: "gemini-2.5-flash-image",
  geminiReference: true,
  // cast members in the frame with a reference picture: sent along, so the faces stay
  sdUrl: "http://127.0.0.1:7860",
  // Stable Diffusion WebUI / Forge, started with --api
  sdSteps: 28,
  sdCfg: 6,
  sdSampler: "Euler a",
  sdNegative: "lowres, bad anatomy, bad hands, text, error, missing fingers, worst quality, low quality, jpeg artifacts, signature, watermark, blurry",
  naiModel: "nai-diffusion-5-full",
  naiQuality: "very aesthetic, masterpiece, no text",
  // appended to every NovelAI prompt
  naiReference: true,
  // a frame with one cast member who has a reference picture: V4.5 with it (+5 Anlas)
  naiRefFidelity: 0.8,
  naiRefStyle: false,
  // also take the reference picture's drawing style
  naiV5Empty: "v45",
  // V5 allowance used up: 'v45' draws with V4.5 (free on Opus), 'anlas' spends Anlas on V5
  naiNegative: "lowres, artistic error, scan artifacts, worst quality, bad quality, jpeg artifacts, multiple views, very displeasing, too many watermarks, negative space, blank page",
  ttsUrl: "http://127.0.0.1:8765",
  // external voice service (voice/bridge.mjs)
  ttsProvider: "",
  // provider id whose /audio/speech reads (voices openai:<id>:<voice>)
  ttsModel: "gpt-4o-mini-tts",
  ttsVoices: Object.freeze([]),
  // [{ id, name }]; none listed = the model's usual voices
  fishModel: "drama-3",
  fishVoices: Object.freeze([]),
  // reference_id + name (voices fish:<id>)
  minimaxModel: "speech-2.8-hd",
  minimaxRegion: "cn",
  // 'cn' 国内站 | 'intl' 国际站
  minimaxVoices: Object.freeze([]),
  // none listed = MiniMax's system voices
  mossModel: "moss-tts-1.5-flash",
  mossVoices: Object.freeze([]),
  // none listed = some voices of the MOSS Create library
  qwenTtsProvider: "",
  // a provider on Alibaba Cloud Bailian (the 通义千问 template): Qwen-Audio-TTS (voices qwen:<id>)
  qwenTtsModel: "qwen-audio-3.1-tts-plus",
  qwenTtsVoices: Object.freeze([]),
  // none listed = the qwen-audio-3.1 system voices
  geminiTtsProvider: "",
  // a provider with Google's key: Gemini's speech models (voices gemini:<name>)
  geminiTtsModel: "gemini-2.5-flash-preview-tts",
  geminiTtsVoices: Object.freeze([]),
  // none listed = Gemini's prebuilt voices
  defaultVoice: "",
  // 默认对白音色: read with for a card that has no dialogue voice of its own; '' = the bridge's current one, else the browser's
  defaultVoiceAsked: Object.freeze([]),
  // the sources already asked about it (the page's offer after 朗读来源 is set up): each is asked once
  localModels: Object.freeze({}),
  // the model picked for each of this install's own image backends (createMedia ownBackends), by id
  ...DEFAULT_LISTEN,
  // 语音输入: where a recording is turned into text (voice/listen.mjs)
  autoRead: false,
  autoImage: false,
  picturePlace: "inline",
  // 配图放在: under the sentence it pictures, or ('end') under the reply
  drawHistory: HISTORY_DEFAULT,
  // 抽图历史: old pictures each place keeps when drawn again (draw-history.mjs), 0 = none
  imagePresets: Object.freeze([]),
  // 生图方案: [{ id, name, settings }], how pictures are drawn saved under a name (IMAGE_PRESET_KEYS)
  imagePresetUsed: "",
  // the plan last switched to: of two that read the same, it is the one 正在用 (currentImagePreset)
  // 我的画风: [{ id, name, style, negative }], 画师串 and the like kept once for every card (a card's 画风 picks one);
  // defaultStyle: the id of the one a card with no 画风 of its own is drawn with, '' = none.
  styleLibrary: Object.freeze([]),
  defaultStyle: ""
});
var DEFAULT_CARD_MEDIA = Object.freeze({ voice: "", narratorVoice: "", style: "", styleNegative: "", promptRules: "", lora: "", loraTrigger: "", loraStrength: 0.8, loras: [], roster: [] });
var BLANK_REFERENCE = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAATUlEQVR42u3PQQ0AAAgEILV/5zOFDzdoQCepz6aeExAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQELi3cqoDfaKuZM4AAAAASUVORK5CYII=", "base64");
var OFF_PLAIN = "detailed background, gradient background, indoors, window, wall, light rays, close-up, head out of frame";
var PORTRAIT_NEGATIVE = "nsfw, multiple views, text";
var REFERENCE_NEGATIVE = `${PORTRAIT_NEGATIVE}, ${OFF_PLAIN}`;
var SPRITE_SCENE = "solo, upper body, cowboy shot, looking at viewer, standing, simple background, white background, full color";
var SPRITE_SCENE_NATURAL = `A half-body character sprite framed from the mid-thighs up, the legs cut off by the bottom edge and the feet out of frame, ${SPRITE_SCENE.replace(", standing", "")}, isolated on a flat, clean, pure white background with nothing else on it`;
var WHOLE_SCENE = "solo, full body, simple background, white background, full color";
var WHOLE_SCENE_NATURAL = `The whole figure in frame from head to feet or tail, nothing cut off by the edges, ${WHOLE_SCENE}, isolated on a flat, clean, pure white background with nothing else on it`;
var SPRITE_NEGATIVE = `multiple views, text, scenery, ${OFF_PLAIN}, frame, border, nsfw`;
var PNG_SIGNATURE2 = Buffer.from("89504e470d0a1a0a", "hex");

// server/card-cgs.mjs
var MAX_CG_BYTES = 12 * 1024 * 1024;
var MAX_CG_VIDEO_BYTES = 100 * 1024 * 1024;

// server/stickers.mjs
var MAX_BYTES2 = 8 * 1024 * 1024;
var NAI_GAP_MS = 30 * 1e3;

// web/shared/card-images.js
var MAX_IMAGE_BYTES = 12 * 1024 * 1024;

// server/workshop/zip-source.mjs
import { createHash as createHash3 } from "node:crypto";
import { inflateRawSync } from "node:zlib";

// server/backup-zip.mjs
import { createHash as createHash2 } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { open as open2, readFile, stat } from "node:fs/promises";
import { Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import zlib2 from "node:zlib";
var LOCAL3 = 67324752;
var CENTRAL3 = 33639248;
var END3 = 101010256;
var END64 = 101075792;
var LOCATOR64 = 117853008;
var MAX32 = 4294967295;
var MAX16 = 65535;
var STREAM_AT = 64 * 1024 * 1024;
var table = null;
function crcUpdate(crc, bytes) {
  if (typeof zlib2.crc32 === "function") return zlib2.crc32(bytes, crc);
  table ??= Int32Array.from({ length: 256 }, (_, n) => {
    let c2 = n;
    for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
    return c2;
  });
  let c = (crc ^ 4294967295) >>> 0;
  for (let i = 0; i < bytes.length; i++) c = table[(c ^ bytes[i]) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
var broken = (message) => Object.assign(new Error(message), { status: 400, code: "BAD_ZIP" });
async function openZipFile(file, { maxDirectory = 256 * 1024 * 1024, strictNames = false } = {}) {
  const handle = await open2(file, "r");
  try {
    const { size } = await handle.stat();
    const readAt = async (position, length) => {
      const buffer = Buffer.alloc(length);
      const { bytesRead } = await handle.read(buffer, 0, length, position);
      return buffer.subarray(0, bytesRead);
    };
    const tailLength = Math.min(size, 22 + MAX16 + 20);
    const tail = await readAt(size - tailLength, tailLength);
    let end = -1;
    for (let i = tail.length - 22; i >= 0; i--) {
      if (tail.readUInt32LE(i) === END3) {
        end = i;
        break;
      }
    }
    if (end < 0) throw broken("not a zip");
    let count = tail.readUInt16LE(end + 10);
    let dirLength = tail.readUInt32LE(end + 12);
    let dirStart = tail.readUInt32LE(end + 16);
    if (end >= 20 && tail.readUInt32LE(end - 20) === LOCATOR64) {
      const at2 = Number(tail.readBigUInt64LE(end - 20 + 8));
      const record3 = await readAt(at2, 56);
      if (record3.length < 56 || record3.readUInt32LE(0) !== END64) throw broken("broken zip64 end");
      count = Number(record3.readBigUInt64LE(32));
      dirLength = Number(record3.readBigUInt64LE(40));
      dirStart = Number(record3.readBigUInt64LE(48));
    }
    if (dirLength > maxDirectory || dirStart + dirLength > size) throw broken("broken zip directory");
    const dir = await readAt(dirStart, dirLength);
    const entries = [];
    let at = 0;
    for (let i = 0; i < count; i++) {
      if (at + 46 > dir.length || dir.readUInt32LE(at) !== CENTRAL3) throw broken("broken zip directory");
      const flags = dir.readUInt16LE(at + 8);
      const nameLength = dir.readUInt16LE(at + 28);
      const extraLength = dir.readUInt16LE(at + 30);
      const commentLength = dir.readUInt16LE(at + 32);
      const entry = {
        // Unflagged names as the page's reader takes them (web/shared/zip.js nameOf: UTF-8, else GBK): a 文件包 checked
        // from disk and one checked in memory name their files alike.
        name: nameOf4(dir.subarray(at + 46, at + 46 + nameLength), Boolean(flags & 2048), strictNames).replace(/\\/g, "/"),
        method: dir.readUInt16LE(at + 10),
        encrypted: Boolean(flags & 1),
        crc: dir.readUInt32LE(at + 16) >>> 0,
        compressed: dir.readUInt32LE(at + 20),
        size: dir.readUInt32LE(at + 24),
        offset: dir.readUInt32LE(at + 42)
      };
      let x = at + 46 + nameLength;
      const extraEnd = x + extraLength;
      while (x + 4 <= extraEnd) {
        const id = dir.readUInt16LE(x);
        const length = dir.readUInt16LE(x + 2);
        if (id === 1) {
          let p = x + 4;
          for (const key of ["size", "compressed", "offset"]) {
            if (entry[key] === MAX32 && p + 8 <= x + 4 + length) {
              entry[key] = Number(dir.readBigUInt64LE(p));
              p += 8;
            }
          }
        }
        x += 4 + length;
      }
      if (!entry.name.endsWith("/")) entries.push(entry);
      at += 46 + nameLength + extraLength + commentLength;
    }
    const dataStart = async (entry) => {
      const head = await readAt(entry.offset, 30);
      if (head.length < 30 || head.readUInt32LE(0) !== LOCAL3) throw broken(`${entry.name}: broken header`);
      const start = entry.offset + 30 + head.readUInt16LE(26) + head.readUInt16LE(28);
      if (start + entry.compressed > size) throw broken(`${entry.name}: cut off`);
      return start;
    };
    const check2 = (entry) => {
      if (entry.encrypted) throw broken(`${entry.name}: encrypted`);
      if (entry.method !== 0 && entry.method !== 8) throw broken(`${entry.name}: unsupported method ${entry.method}`);
    };
    return {
      entries,
      size,
      /** An entry's bytes, checked; `most` bytes at most (an entry saying more is refused before it is read). */
      async read(entry, most = 256 * 1024 * 1024) {
        check2(entry);
        if (entry.size > most) throw broken(`${entry.name}: too large`);
        const body = await readAt(await dataStart(entry), entry.compressed);
        let data = body;
        if (entry.method === 8) {
          try {
            data = zlib2.inflateRawSync(body, { maxOutputLength: Math.max(entry.size, 1) });
          } catch {
            throw broken(`${entry.name}: cannot inflate`);
          }
        }
        if (data.length !== entry.size || crcOf(data) >>> 0 !== entry.crc) throw broken(`${entry.name}: checksum`);
        return data;
      },
      /** An entry streamed into the file `dest`, checked on the way: a wrong size or CRC throws at the end. */
      copyTo: (entry, dest) => pump(entry, createWriteStream(dest)),
      /** An entry's SHA-256 (hex), read as a stream, checked as copyTo checks: never whole in memory. */
      async hash(entry) {
        const digest = createHash2("sha256");
        await pump(entry, new Writable({ write(chunk, _, done) {
          digest.update(chunk);
          done();
        } }));
        return digest.digest("hex");
      },
      close: () => handle.close()
    };
    async function pump(entry, writable) {
      check2(entry);
      const start = await dataStart(entry);
      let crc = 0;
      let length = 0;
      const counter = new Transform({
        transform(chunk, _, done) {
          length += chunk.length;
          if (length > entry.size) return done(broken(`${entry.name}: larger than it says`));
          crc = crcUpdate(crc, chunk);
          done(null, chunk);
        }
      });
      const source = entry.compressed ? createReadStream(null, { fd: handle.fd, autoClose: false, start, end: start + entry.compressed - 1, highWaterMark: 1024 * 1024 }) : null;
      const steps = source ? [source, ...entry.method === 8 ? [zlib2.createInflateRaw()] : [], counter, writable] : null;
      if (steps) await pipeline(...steps);
      else await new Promise((resolve, reject) => writable.on("error", reject).end(resolve));
      if (length !== entry.size || crc >>> 0 !== entry.crc) throw broken(`${entry.name}: checksum`);
    }
  } catch (error) {
    await handle.close().catch(() => {
    });
    throw error;
  }
}

// server/workshop/zip-source.mjs
var zipProblem = (error, otherwise) => error?.code === "ZIP_NAME_ENCODING" ? msg`这个文件里的文件名不是 UTF-8 编码，这台设备读不了：请作者用 UTF-8 文件名重新打包` : otherwise;
var isDiskFile = (value) => Boolean(value && typeof value === "object" && !ArrayBuffer.isView(value) && typeof value.diskPath === "string");
async function zipSource(input, { strict = true } = {}) {
  if (isDiskFile(input)) {
    const zip = await openZipFile(input.diskPath, { strictNames: strict });
    return {
      entries: zip.entries,
      read: (entry, max = Infinity) => zip.read(entry, max),
      sha256: (entry) => zip.hash(entry),
      close: () => zip.close()
    };
  }
  const bytes = Buffer.isBuffer(input) ? input : Buffer.from(input);
  const entries = zipEntries(bytes, { strict });
  const read = async (entry, max = Infinity) => {
    if (entry.encrypted) throw new Error(`${entry.name}: encrypted`);
    if (entry.size > max) throw new Error(`${entry.name}: too large`);
    const data = Buffer.from(await zipData(bytes, entry, (raw) => inflateRawSync(raw, { maxOutputLength: Math.max(1, Math.min(max, entry.size)) })));
    if (data.length !== entry.size) throw new Error(`${entry.name}: size`);
    return data;
  };
  return {
    entries,
    read,
    sha256: async (entry) => createHash3("sha256").update(await read(entry)).digest("hex"),
    close: async () => {
    }
  };
}

// server/card-pack.mjs
var PACK_FORMAT = "cicatavern-card-pack";
var PACK_MANIFEST = "cicatavern-pack.json";
var MAX_PACK = 500 * 1024 * 1024;
var MAX_MANIFEST = 8 * 1024 * 1024;
var MAX_CARD_FILE = 150 * 1024 * 1024;
var MAX_PICTURE4 = 12 * 1024 * 1024;
var MAX_REF = 15 * 1024 * 1024;
var MAX_STICKER = 8 * 1024 * 1024;
var inflateRaw = promisify(zlib3.inflateRaw);

// server/workshop/publish.mjs
var FILES_LIST = "files.json";
var ITEM_LIMITS = Object.freeze({ slug: 48, name: 80, summary: 200, description: 2e3, tags: 8, tagLength: 20, ratingWhy: 6, ratingWhyLength: 20, source: 80, scriptsWhy: 300, changes: 600 });
var MAX_PICTURE5 = 2 * 1024 * 1024;
function cardFileOfPack(zip) {
  const entries = zipEntries(zip, { strict: true });
  const manifest = packManifestOf(zip, entries);
  const names = manifest ? [manifest.card === "card.json" ? "card.json" : "card.png"] : ["card.png", "card.json"];
  for (const name2 of names) {
    const data = storedData(zip, entries.find((one) => one.name === name2));
    if (data) return { name: name2, data };
  }
  return null;
}
function storedData(zip, entry, max = 200 * 1024 * 1024) {
  if (!entry || entry.encrypted) return null;
  const start = entry.offset + 30 + zip.readUInt16LE(entry.offset + 26) + zip.readUInt16LE(entry.offset + 28);
  const stored = zip.subarray(start, start + entry.compressed);
  const data = entry.method === 0 ? stored : entry.method === 8 ? inflateRawSync2(stored, { maxOutputLength: max }) : null;
  return data ? Buffer.from(data) : null;
}
function packManifestOf(zip, entries = zipEntries(zip, { strict: true })) {
  try {
    const data = storedData(zip, entries.find((one) => one.name === PACK_MANIFEST), 8 * 1024 * 1024);
    const json = data ? JSON.parse(data.toString("utf8")) : null;
    return json && typeof json === "object" ? json : null;
  } catch {
    return null;
  }
}
function packCodeRaw(zip) {
  const inner = cardFileOfPack(zip);
  if (!inner) throw httpError(400, msg`文件包里没有角色卡`);
  return withPackRegex(parseCardFile(inner.name, inner.data).raw, packManifestOf(zip)?.regexSets);
}
function withPackRegex(raw, sets) {
  const brought = (Array.isArray(sets) ? sets : []).flatMap((set) => cleanScripts(set?.scripts));
  if (!brought.length) return raw;
  const copy = structuredClone(raw);
  const data = copy.data && typeof copy.data === "object" ? copy.data : copy;
  data.extensions = data.extensions && typeof data.extensions === "object" ? data.extensions : {};
  data.extensions.regex_scripts = [...Array.isArray(data.extensions.regex_scripts) ? data.extensions.regex_scripts : [], ...brought];
  return copy;
}
async function checkCicapack(input, max = MAX_PACK_FILE) {
  let zip;
  try {
    zip = await zipSource(input);
  } catch (error) {
    throw httpError(400, zipProblem(error, msg`文件包读不出来`));
  }
  try {
    const listEntry = zip.entries.find((entry) => entry.name === FILES_LIST);
    if (!listEntry || listEntry.size > 4 * 1024 * 1024) throw httpError(400, msg`文件包里没有文件清单`);
    let list2;
    try {
      list2 = JSON.parse((await zip.read(listEntry, 4 * 1024 * 1024)).toString("utf8"));
    } catch {
      throw httpError(400, msg`文件包的文件清单读不懂`);
    }
    const listed = new Map((Array.isArray(list2?.files) ? list2.files : []).map((file) => [String(file?.path ?? ""), file]));
    let total = 0;
    for (const entry of zip.entries) {
      if (entry.name === FILES_LIST || entry.name.endsWith("/")) continue;
      const name2 = entry.name;
      if (name2.startsWith("/") || name2.includes("\\") || name2.split("/").some((part) => part === ".." || part === "." || !part)) throw httpError(400, msg`文件包里有不安全的路径：${name2.slice(0, 80)}`);
      const file = listed.get(name2);
      if (!file) throw httpError(400, msg`文件包里有清单没写的文件：${name2.slice(0, 80)}`);
      total += entry.size;
      if (total > max * 2) throw httpError(400, msg`文件包解开后太大`);
      const print = entry.size === file.size ? await zip.sha256(entry).catch(() => null) : null;
      if (print !== file.sha256) throw httpError(400, msg`文件包里的 ${name2.slice(0, 80)} 对不上清单`);
      listed.delete(name2);
    }
    if (listed.size) throw httpError(400, msg`文件包少了清单里的文件`);
    return input;
  } finally {
    await zip.close();
  }
}

// server/workshop/mods.mjs
var MOD_FORMAT = "cicatavern-mod";
var MOD_MANIFEST = "mod.json";
var MAX_MANIFEST2 = 8 * 1024 * 1024;
var MOD_PARTS = Object.freeze(["roster", "sprites", "scenes", "cgs", "stickers", "rules", "foes", "skills"]);
var MOD_FIELDS = Object.freeze({
  description: "description",
  personality: "personality",
  scenario: "scenario",
  systemPrompt: "system_prompt",
  postHistory: "post_history_instructions",
  firstMes: "first_mes",
  depthPrompt: null
  // extensions.depth_prompt.prompt
});
var MOD_LIMITS = Object.freeze({ list: 2e3, regex: 200, scripts: 100, openings: 50, field: 2e5 });
var MAX_LIST2 = MOD_LIMITS.list;
var str7 = (value, max = 200) => typeof value === "string" ? value.slice(0, max) : "";
var record2 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : {};
var objects = (value, max = MAX_LIST2) => Array.isArray(value) ? value.filter((one) => one && typeof one === "object" && !Array.isArray(one)).slice(0, max) : [];
var target = (one) => ({ id: str7(one?.id ?? one?.uid, 80), name: str7(one?.name ?? one?.title, 200) });
function cleanMod(json) {
  if (!json || typeof json !== "object" || json.format !== MOD_FORMAT) throw httpError(400, msg`这个文件不是 CicaTavern 的 mod`);
  if (json.version !== 1) throw httpError(400, msg`这个 mod 的格式比这个应用新，先更新应用`);
  if (!ITEM_ID.test(str7(json.for, 81))) throw httpError(400, msg`这个 mod 没写给哪张卡用`);
  const entries = record2(json.entries);
  const regex = record2(json.regex);
  const scripts = record2(json.scripts);
  const fields = {};
  for (const [name2, change] of Object.entries(record2(json.fields))) {
    if (!Object.hasOwn(MOD_FIELDS, name2)) continue;
    const value = record2(change);
    if (typeof value.replace === "string") fields[name2] = { replace: value.replace.slice(0, MOD_LIMITS.field) };
    else if (typeof value.append === "string" && value.append.trim()) fields[name2] = { append: value.append.slice(0, MOD_LIMITS.field) };
  }
  const pack = record2(json.pack);
  const parts = (Array.isArray(pack.parts) ? pack.parts : []).filter((part) => MOD_PARTS.includes(part));
  return {
    for: json.for,
    // Optional, for a mod tried from its file (第三期 1): its own workshop id (the same mod installed from the workshop
    // later takes its place) and the card versions it is written for (said, not enforced, when tried).
    id: ITEM_ID.test(str7(json.id, 81)) ? json.id : null,
    forVersion: str7(json.forVersion, 40).trim(),
    entries: {
      add: objects(entries.add),
      replace: objects(entries.replace).filter((one) => str7(String(one.uid ?? ""), 80) && one.entry && typeof one.entry === "object").map((one) => ({ uid: String(one.uid).slice(0, 80), title: str7(one.title), entry: one.entry })),
      off: objects(entries.off).filter((one) => str7(String(one.uid ?? ""), 80)).map((one) => ({ uid: String(one.uid).slice(0, 80), title: str7(one.title) }))
    },
    regex: { add: objects(regex.add, MOD_LIMITS.regex), off: objects(regex.off, MOD_LIMITS.regex).map(target).filter((one) => one.id || one.name) },
    scripts: { add: objects(scripts.add, MOD_LIMITS.scripts), off: objects(scripts.off, MOD_LIMITS.scripts).map(target).filter((one) => one.id || one.name) },
    openings: { add: (Array.isArray(record2(json.openings).add) ? json.openings.add : []).filter((text3) => typeof text3 === "string" && text3.trim()).slice(0, MOD_LIMITS.openings) },
    fields,
    statusBar: json.statusBar && typeof json.statusBar === "object" ? json.statusBar : null,
    pack: parts.length ? { ...pack, parts } : null
  };
}
function modAsCard(mod) {
  return {
    data: {
      first_mes: mod.fields.firstMes?.replace ?? mod.fields.firstMes?.append ?? "",
      alternate_greetings: mod.openings.add,
      character_book: { entries: [...mod.entries.add, ...mod.entries.replace.map((one) => one.entry)] },
      extensions: {
        regex_scripts: mod.regex.add,
        tavern_helper: { scripts: mod.scripts.add }
      }
    }
  };
}
async function readModFile(input, { max } = {}) {
  const data = isDiskFile(input) ? input : Buffer.from(input);
  await checkCicapack(data, max);
  const zip = await zipSource(data);
  const byName2 = new Map(zip.entries.map((entry) => [entry.name, entry]));
  const file = async (name2, most) => {
    const entry = byName2.get(name2);
    if (!entry || entry.encrypted || entry.size > most) return null;
    try {
      return await zip.read(entry, most);
    } catch {
      return null;
    }
  };
  try {
    const text3 = await file(MOD_MANIFEST, MAX_MANIFEST2);
    let json = null;
    try {
      json = text3 ? JSON.parse(text3.toString("utf8").replace(/^﻿/, "")) : null;
    } catch {
      json = null;
    }
    return { mod: cleanMod(json), file, close: () => zip.close() };
  } catch (error) {
    await zip.close();
    throw error;
  }
}

// server/workshop/checks.mjs
var CHECK_CODES = Object.freeze({
  "abyss-closed": { level: "error", fix: "\u6DF1\u6E0A\u533A\u6682\u672A\u5F00\u653E\uFF1A18+ \u7684\u4F5C\u54C1\u5728 NSFW \u5168\u6027\u5411\u3001NSFW \u7537\u6027\u5411\u3001NSFW \u5973\u6027\u5411\u4E09\u4E2A\u5206\u533A\u91CC\u9009\u4E00\u4E2A\u3002" },
  "type-unknown": { level: "error", fix: "\u79CD\u7C7B\u53EA\u80FD\u662F card\u3001mod\u3001plugin\u3001palette\u3001look\u3001genre\u3001preset\u3001regex\u3001worldbook\u3001style \u4E4B\u4E00\u3002" },
  "file-too-big": { level: "error", fix: "\u51CF\u5C0F\u6587\u4EF6\uFF1A\u538B\u7F29\u56FE\u7247\u3001\u53BB\u6389\u7528\u4E0D\u5230\u7684\u7D20\u6750\uFF1B\u5361\u7684\u6587\u4EF6\u5305\u548C mod \u7684\u4E0A\u9650\u6BD4\u5355\u4E2A\u6587\u4EF6\u5927\u3002" },
  "card-unreadable": { level: "error", fix: "\u89D2\u8272\u5361\u8981\u662F\u5E26 chara \u6216 ccv3 \u6570\u636E\u7684 PNG\u3001\u89D2\u8272\u5361 JSON\uFF0C\u6216\u8005\u7528 pack \u6253\u51FA\u6765\u7684 .cicapack\u3002" },
  "pack-manifest": { level: "error", fix: "\u6587\u4EF6\u5305\u91CC\u8981\u6709 cicatavern-pack.json\uFF0Cformat \u5199 cicatavern-card-pack\uFF0Ccard \u5199 card.json \u6216 card.png\uFF1Apack \u4F1A\u8865\u4E00\u4E2A\u6700\u5C0F\u7684\u3002" },
  "card-check-error": { level: "error", fix: "\u7167\u8FD9\u4E00\u6761\u7684\u8BF4\u660E\u6539\u5361\uFF1B\u5728 CicaTavern \u91CC\u300C\u68C0\u67E5\u8FD9\u5F20\u5361\u300D\u80FD\u770B\u5230\u540C\u6837\u7684\u7ED3\u679C\u548C\u4FEE\u6539\u5EFA\u8BAE\u3002" },
  "remote-code": { level: "error", fix: "\u628A\u4EE3\u7801\u5168\u90E8\u5199\u8FDB\u6587\u4EF6\u91CC\uFF0C\u4E0D\u4ECE\u7F51\u4E0A\u52A0\u8F7D\u811A\u672C\uFF08<script src>\u3001import()\u3001fetch \u6765\u7684\u4EE3\u7801\u90FD\u4E0D\u884C\uFF09\u3002" },
  "scripts-why-missing": { level: "error", fix: "\u5728\u6295\u7A3F\u65F6\u7684\u300C\u811A\u672C\u300D\u4E00\u6B65\uFF0C\u7ED9\u53D1\u6D88\u606F\u3001\u8C03\u6A21\u578B\u3001\u8054\u7F51\u5404\u5199\u4E00\u53E5\u4E3A\u4EC0\u4E48\u9700\u8981\u3002" },
  "scripts-present": { level: "info", fix: "\u5BA1\u6838\u65F6\u4F1A\u8BFB\u4EE3\u7801\uFF0C\u548C\u5199\u7684\u7406\u7531\u5BF9\u7167\uFF1A\u53EA\u505A\u5199\u660E\u7684\u4E8B\u3002" },
  "mod-unreadable": { level: "error", fix: "mod \u8981\u662F\u7528 pack \u6253\u51FA\u6765\u7684 .cicamod\uFF1A\u91CC\u9762\u6709 mod.json \u548C files.json\uFF0C\u6307\u7EB9\u7531 pack \u8BA1\u7B97\u3002" },
  "mod-for-mismatch": { level: "error", fix: "mod.json \u7684 for \u8981\u548C\u6295\u7A3F\u65F6\u9009\u7684\u5361\u662F\u540C\u4E00\u4E2A\u7F16\u53F7\u3002" },
  "urls-inside": { level: "info", fix: "\u5BA1\u6838\u65F6\u4F1A\u770B\u8FD9\u4E9B\u7F51\u5740\uFF1B\u4E0D\u9700\u8981\u7684\u5C31\u5220\u6389\u3002" },
  "plugin-unreadable": { level: "error", fix: "\u63D2\u4EF6\u6587\u4EF6\u8981\u662F format \u4E3A cicatavern-plugin \u7684 JSON\uFF0C\u81F3\u5C11\u6709\u4E00\u6BB5\u811A\u672C\u6216\u4E00\u4E2A\u9875\u9762\u3002" },
  "plugin-code": { level: "info", fix: "\u5BA1\u6838\u65F6\u4F1A\u8BFB\u5168\u90E8\u811A\u672C\u548C\u9875\u9762\uFF0C\u548C\u5199\u7684\u7406\u7531\u5BF9\u7167\u3002" },
  "json-unreadable": { level: "error", fix: "\u8FD9\u79CD\u4F5C\u54C1\u7684\u6587\u4EF6\u8981\u662F UTF-8 \u7684 JSON\u3002" },
  "pack-runs-code": { level: "error", fix: "\u9884\u8BBE\u3001\u6B63\u5219\u96C6\u3001\u4E16\u754C\u4E66\u3001\u6587\u98CE\u91CC\u4E0D\u80FD\u5E26\u4F1A\u8FD0\u884C\u7684\u811A\u672C\u6216\u7F51\u9875\uFF1B\u8981\u811A\u672C\u7684\u8BDD\u505A\u6210\u5361\u6216\u63D2\u4EF6\u3002" },
  "preset-invalid": { level: "error", fix: "\u9884\u8BBE\u8981\u662F SillyTavern \u5BFC\u51FA\u7684\u9884\u8BBE JSON\uFF08\u6709 prompts\uFF09\uFF0C\u6216 CicaTavern \u5BFC\u51FA\u7684\u9884\u8BBE\u6587\u4EF6\u3002" },
  "preset-empty": { level: "warn", fix: "\u9884\u8BBE\u91CC\u6CA1\u6709\u4E00\u6BB5\u6709\u5185\u5BB9\u7684\u63D0\u793A\u8BCD\uFF1A\u5BFC\u8FDB\u53BB\u4EC0\u4E48\u4E5F\u4E0D\u4F1A\u6539\u3002" },
  "regex-none": { level: "error", fix: "\u6B63\u5219\u96C6\u8981\u6709\u81F3\u5C11\u4E00\u6761\u5E26 findRegex\uFF08\u67E5\u627E\u7684\u8868\u8FBE\u5F0F\uFF09\u7684\u6B63\u5219\u3002" },
  "regex-too-many": { level: "error", fix: "\u4E00\u4E2A\u6B63\u5219\u96C6\u6700\u591A 200 \u6761\uFF1A\u62C6\u6210\u51E0\u4E2A\uFF0C\u6216\u8005\u5408\u5E76\u76F8\u8FD1\u7684\u3002" },
  "regex-too-long": { level: "error", fix: "\u4E00\u6761\u6B63\u5219\u7684\u67E5\u627E\u8868\u8FBE\u5F0F\u592A\u957F\uFF1A\u62C6\u5F00\u6216\u8005\u6539\u77ED\u3002" },
  "regex-invalid": { level: "error", fix: "\u8FD9\u6761\u67E5\u627E\u8868\u8FBE\u5F0F\u5199\u9519\u4E86\uFF1A\u5199\u6210 /\u8868\u8FBE\u5F0F/\u6807\u5FD7 \u7684\u6837\u5B50\uFF0C\u5E76\u786E\u8BA4\u80FD\u7F16\u8BD1\u3002" },
  "regex-slow": { level: "warn", fix: "\u5D4C\u5957\u7684\u91CD\u590D\uFF08\u5982 (a+)+\u3001.*.*\uFF09\u5728\u957F\u56DE\u590D\u4E0A\u53EF\u80FD\u5361\u4F4F\uFF1A\u6539\u6210\u4E0D\u56DE\u6EAF\u7684\u5199\u6CD5\u3002" },
  "regex-no-placement": { level: "warn", fix: "\u8FD9\u6761\u6B63\u5219\u6CA1\u9009\u4F5C\u7528\u5728\u54EA\u91CC\uFF08placement\uFF09\uFF0C\u88C5\u4E0A\u540E\u4E0D\u4F1A\u751F\u6548\u3002" },
  "worldbook-invalid": { level: "error", fix: "\u4E16\u754C\u4E66\u8981\u662F SillyTavern \u5BFC\u51FA\u7684\u4E16\u754C\u4E66 JSON\uFF08\u6709 entries\uFF09\u3002" },
  "worldbook-empty": { level: "error", fix: "\u4E16\u754C\u4E66\u91CC\u6CA1\u6709\u6761\u76EE\u3002" },
  "worldbook-never": { level: "warn", fix: "\u8FD9\u4E9B\u6761\u76EE\u6CA1\u6709\u5173\u952E\u8BCD\u3001\u4E5F\u4E0D\u662F\u5E38\u9A7B\uFF0C\u6C38\u8FDC\u4E0D\u4F1A\u88AB\u7528\u5230\uFF1A\u52A0\u5173\u952E\u8BCD\u6216\u8BBE\u6210\u5E38\u9A7B\u3002" },
  "worldbook-template": { level: "info", fix: "\u5BA1\u6838\u65F6\u4F1A\u770B\u6A21\u677F\u4EE3\u7801\u5728\u505A\u4EC0\u4E48\u3002" },
  "style-none": { level: "error", fix: "\u6587\u98CE\u6587\u4EF6\u8981\u662F\u6709 name \u548C content\uFF08\u6216 text\uFF09\u7684 JSON\uFF0C\u6216\u8005\u4E00\u6BB5\u7EAF\u6587\u5B57\u3002" },
  "style-empty": { level: "error", fix: "\u6587\u98CE\u7684\u6B63\u6587\u662F\u7A7A\u7684\u3002" },
  "prompt-read": { level: "info", fix: "\u63D0\u793A\u8BCD\u91CC\u4E0D\u8981\u8BA9\u6A21\u578B\u5199 <script>\u3001onclick \u4E4B\u7C7B\u7684\u4E8B\u4EF6\u3001\u5916\u90E8\u5730\u5740\u6216\u6574\u9875\u7F51\u9875\u3002" },
  "prompt-code": { level: "info", fix: "\u63D0\u793A\u8BCD\u91CC\u50CF\u811A\u672C\u7684\u6587\u5B57\u53EF\u80FD\u8BA9\u6A21\u578B\u5199\u51FA\u5E26\u811A\u672C\u7684\u754C\u9762\uFF1A\u4E0D\u9700\u8981\u5C31\u5220\u6389\u3002" },
  "look-trimmed": { level: "warn", fix: "\u6837\u5F0F\u91CC\u7F51\u4E0A\u7684\u56FE\u548C\u5B57\u4F53\u3001\u56FA\u5B9A\u5C42\u3001\u72B6\u6001\u680F\u4EE5\u5916\u7684\u9009\u62E9\u5668\u4F1A\u88AB\u53BB\u6389\uFF1A\u53EA\u5199\u72B6\u6001\u680F\u91CC\u7684\u6837\u5F0F\uFF0C\u56FE\u653E\u8FDB\u6587\u4EF6\u3002" },
  "look-pictures": { level: "info", fix: "\u88C5\u9970\u56FE\u6309\u5168\u5E74\u9F84\u7684\u6807\u51C6\u5BA1\u6838\u3002" },
  "look-invalid": { level: "error", fix: "\u5916\u89C2\u6587\u4EF6\u8981\u662F format \u4E3A cicatavern-look \u7684 JSON\uFF1A\u770B spec/look.md\u3002" },
  "genre-invalid": { level: "error", fix: "\u9898\u6750\u5305\u8981\u6709\u540D\u5B57\u548C\u81F3\u5C11\u4E00\u4E2A\u6709\u6548\u7684 pack \u952E\uFF1A\u770B spec/genre.md\u3002" },
  "genre-summary": { level: "info", fix: "\u5BA1\u6838\u65F6\u4F1A\u8BFB\u8BF4\u660E\u548C\u6539\u4E86\u54EA\u4E9B\u53EB\u6CD5\u3002" },
  "palette-contrast": { level: "warn", fix: "\u8FD9\u4E9B\u989C\u8272\u5728\u5B83\u7684\u5E95\u8272\u4E0A\u4E0D\u597D\u8BA4\uFF1A\u62C9\u5F00\u660E\u6697\uFF0C\u5BF9\u6BD4\u5EA6\u81F3\u5C11 4.5\u3002" },
  "palette-picture": { level: "info", fix: "\u80CC\u666F\u56FE\u6309\u5168\u5E74\u9F84\u7684\u6807\u51C6\u5BA1\u6838\u3002" },
  "palette-invalid": { level: "error", fix: "\u914D\u8272\u6587\u4EF6\u8981\u662F format \u4E3A cicatavern-palette \u7684 JSON\uFF0C\u6D45\u8272\u3001\u6DF1\u8272\u7684 12 \u4E2A\u989C\u8272\u90FD\u8981\u6709\u3002" },
  // Only the kit's command says these (scripts/creator-kit-cli.mjs): about the tool, not the work.
  "kit-outdated": { level: "warn", fix: "\u8FD9\u4E2A\u68C0\u67E5\u5DE5\u5177\u6BD4\u6587\u4EF6\u7684\u683C\u5F0F\u65E7\uFF1A\u4E0B\u8F7D\u6700\u65B0\u7684\u521B\u4F5C\u8005\u5DE5\u5177\u5305\u518D\u67E5\u3002" },
  "schema-skipped": { level: "info", fix: "\u8981\u67E5\u5361\u91CC MVU \u53D8\u91CF\u89C4\u5219\uFF0C\u5728\u5DE5\u5177\u65C1\u8FB9\u8FD0\u884C npm i quickjs-emscripten \u518D\u67E5\uFF1B\u4E0D\u88C5\u7684\u8BDD\u5BFC\u5165 CicaTavern \u540E\u7528\u300C\u68C0\u67E5\u8FD9\u5F20\u5361\u300D\u3002" }
});
var URL_RE = /https?:\/\/[^\s"'<>\\]+/g;
var urlsIn = (text3) => [...new Set(String(text3 ?? "").match(URL_RE) ?? [])];
var mb = (bytes) => Math.round(bytes / 1048576);
function readPluginBytes(bytes) {
  let json;
  try {
    json = JSON.parse(Buffer.from(bytes).toString("utf8").replace(/^﻿/, ""));
  } catch {
    throw new Error(msg`插件文件不是有效的 JSON`);
  }
  const plugin = cleanPluginFile(json);
  if (!plugin) throw new Error(msg`不是有效的插件文件`);
  return plugin;
}
var codeLine = (scripts, why) => msg`带脚本：${scripts.count} 段，能做 ${scripts.uses.join("\u3001") || msg`（没认出）`}，连接 ${scripts.hosts.join("\u3001") || msg`（不联网）`}——读代码，和写的理由对一对：${JSON.stringify(why ?? {})}`;
async function checkItemFile({ type, name: name2 = "", data, item = null, max = maxFileOf(name2, true), abyssOpen = ABYSS_OPEN }) {
  const findings = [];
  const add = (code, message, where = "", fix = "") => findings.push({ code, level: CHECK_CODES[code].level, where, message, fix: fix || CHECK_CODES[code].fix });
  const out = { findings, card: null, raw: null, mod: null, plugin: null, json: null, scripts: null, promptCode: null };
  if (!TYPES.includes(type)) {
    add("type-unknown", msg`不认识的种类：${String(type).slice(0, 40)}`);
    return out;
  }
  const bytes = Buffer.isBuffer(data) ? data : Buffer.from(data ?? []);
  if (item?.zone === "abyss" && !abyssOpen) add("abyss-closed", msg`深渊区暂未开放`, "zone");
  const why = item?.scriptsWhy ?? {};
  const codeChecks = (scripts, where) => {
    if (!scripts) return;
    if (scripts.remote) add("remote-code", type === "plugin" ? msg`有从网上加载代码的部分（官方的源不收）` : msg`有从网上加载代码的脚本（官方的源不收）`, where);
    if (item) {
      for (const code of scripts.uses ?? []) if (["send", "model", "net"].includes(code) && !why[code]) add("scripts-why-missing", msg`脚本会「${code}」，没写为什么需要`, `scriptsWhy.${code}`);
    }
  };
  if (type === "card") {
    try {
      if (bytes.length > max) throw new Error(msg`文件太大（${mb(bytes.length)} MB）`);
      if (name2.endsWith(".cicapack")) {
        await checkCicapack(bytes, max);
        if (packManifestOf(bytes)?.format !== PACK_FORMAT) {
          add("pack-manifest", msg`这个 zip 不是 CicaTavern 导出的角色卡`, "cicatavern-pack.json");
          return out;
        }
        const inner = cardFileOfPack(bytes);
        out.raw = parseCardFile(inner.name, inner.data).raw;
      } else out.raw = parseCardFile(name2 || "card.png", bytes).raw;
      out.card = importOwnCard(out.raw)?.card ?? normalizeCard(out.raw);
    } catch (error) {
      add(bytes.length > max ? "file-too-big" : "card-unreadable", msg`卡读不出来：${error.message}`, name2);
    }
    if (out.card) {
      out.promptCode = scanPromptCode("card", out.raw);
      for (const error of checkCard(out.card, { helpers: null }).filter((found) => found.level === "error")) add("card-check-error", msg`检查这张卡：${error.title}`, error.id ?? "", error.why ?? "");
      out.scripts = scanCard(name2.endsWith(".cicapack") ? packCodeRaw(bytes) : out.raw);
      codeChecks(out.scripts, name2);
      if (out.scripts) add("scripts-present", codeLine(out.scripts, why), name2);
    }
  } else if (type === "mod") {
    try {
      if (bytes.length > max) throw new Error(msg`文件太大（${mb(bytes.length)} MB）`);
      out.mod = (await readModFile(bytes, { max })).mod;
    } catch (error) {
      add(bytes.length > max ? "file-too-big" : "mod-unreadable", msg`mod 读不出来：${error.message}`, name2);
    }
    if (out.mod) {
      const forId = item?.for?.id ?? out.mod.for;
      if (out.mod.for !== forId) add("mod-for-mismatch", msg`mod 文件写的卡（${out.mod.for}）和投稿单（${forId}）不一样`, "mod.json for");
      out.scripts = scanCard(modAsCard(out.mod));
      codeChecks(out.scripts, "mod.json");
      if (out.scripts) add("scripts-present", codeLine(out.scripts, why), "mod.json");
      const urls = urlsIn(JSON.stringify([out.mod.entries.add, out.mod.openings.add, out.mod.fields]));
      if (urls.length) add("urls-inside", msg`里面有网址：${urls.slice(0, 8).join(" ")}`, "mod.json");
    }
  } else if (type === "plugin") {
    if (bytes.length > max) add("file-too-big", msg`文件太大（${mb(bytes.length)} MB）`, name2);
    try {
      out.plugin = readPluginBytes(bytes);
    } catch (error) {
      add("plugin-unreadable", msg`插件读不出来：${error.message}`, name2);
    }
    if (out.plugin) {
      out.scripts = scanPlugin(out.plugin);
      codeChecks(out.scripts, name2);
      if (out.scripts) {
        add("plugin-code", msg`带插件代码：${out.plugin.scripts.length} 段脚本，${Object.keys(out.plugin.pages).length} 个页面，能做 ${out.scripts.uses.join("\u3001") || msg`（没认出）`}，连接 ${out.scripts.hosts.join("\u3001") || msg`（不联网）`}——和写的理由对一对：${JSON.stringify(why)}`, name2);
        add("plugin-code", msg`要读完全部脚本和页面的代码，才能标记为已读（--scripts-read）`, name2);
      }
    }
  } else {
    if (bytes.length > max) add("file-too-big", msg`文件太大（${mb(bytes.length)} MB）`, name2);
    const text3 = bytes.toString("utf8").replace(/^﻿/, "");
    try {
      out.json = JSON.parse(text3);
    } catch {
      if (type !== "style") add("json-unreadable", msg`内容包不是 JSON`, name2);
    }
    const json = out.json;
    if (json !== null && ["preset", "regex", "worldbook", "style"].includes(type) && runsCode(scriptSigns(type, json))) add("pack-runs-code", msg`带脚本的内容包暂时不能发布到工坊`, name2);
    out.promptCode = json === null ? null : scanPromptCode(type, json);
    const urls = urlsIn(JSON.stringify(json ?? ""));
    if (urls.length) add("urls-inside", msg`里面有网址：${urls.slice(0, 8).join(" ")}`, name2);
    if (type === "regex" && json !== null) regexChecks(json, add);
    if (type === "worldbook" && json !== null) bookChecks(json, add);
    if (type === "preset" && json !== null) presetChecks(json, add);
    if (type === "style") styleChecks(text3, name2, add);
    const promptRegex = type === "regex" && json !== null && scriptsInFile(json).some((script) => script?.promptOnly || !script?.markdownOnly);
    if (["preset", "style"].includes(type) || promptRegex) add("prompt-read", msg`读一下提示词：有没有让模型在回复里写 <script>、onclick 这类事件、外部地址或整页网页。扫描只能找出部分写法，装上后模型写出的脚本可能会运行`);
    if (type === "look" && json) {
      try {
        const clean = cleanLookFile(json);
        if (clean.skin.css.length < String(json.skin?.css ?? "").length * 0.9) add("look-trimmed", msg`样式里有一部分被清理掉了（网上的图和字体、固定层或状态栏以外的东西）：看一下预览图还对不对`, "skin.css");
        if (Object.keys(clean.pictures).length) add("look-pictures", msg`带 ${Object.keys(clean.pictures).length} 张装饰图：按全年龄的标准看一下`, "pictures");
      } catch (error) {
        add("look-invalid", msg`外观文件不对：${error.message}`, name2);
      }
    }
    if (type === "genre" && json) {
      const clean = cleanGenrePack(json);
      if (!clean) add("genre-invalid", msg`题材包格式不对，或没有可用的设置`, name2);
      else add("genre-summary", msg`题材包「${clean.name}」：改 ${Object.keys(clean.pack).join("\u3001") || msg`（没有）`}。说明：${clean.about || msg`（没写）`}`);
    }
    if (type === "palette" && json) {
      try {
        const clean = cleanPaletteFile(json);
        for (const mode of ["light", "dark"]) {
          const issues = paletteIssues(clean[mode]);
          if (issues.length) add("palette-contrast", msg`${mode === "light" ? msg`浅色` : msg`深色`}有 ${issues.length} 处字不好认：${issues.map((one) => `${one.key} \u5728 ${one.on} \u4E0A ${one.ratio}`).join("\u3001")}`, mode);
        }
        if (clean.picture) add("palette-picture", msg`带一张背景图：按全年龄的标准看一下`, "picture");
      } catch (error) {
        add("palette-invalid", msg`配色文件不对：${error.message}`, name2);
      }
    }
  }
  if (out.promptCode) add("prompt-code", msg`读一下提示词：发现 ${out.promptCode.count} 处像脚本的文字，可能让模型写出带脚本的界面（${out.promptCode.where.join("\u3001")}）`);
  return out;
}
function regexChecks(json, add) {
  const list2 = listOfRegexFile(json);
  if (list2.length > 200) add("regex-too-many", msg`正则太多（${list2.length} 条）`);
  const usable = scriptsInFile(json);
  if (!usable.length) add("regex-none", msg`文件里没有可用的正则（要有「查找」的表达式）`);
  list2.forEach((script, i) => {
    const find = String(script?.findRegex ?? "");
    const where = `[${i}] ${String(script?.scriptName ?? "").slice(0, 40)}`.trim();
    if (find.length > 2e6) add("regex-too-long", msg`有一条正则太长`, where);
    else if (find && !regexFromString(find)) add("regex-invalid", msg`查找的表达式写错了：${find.slice(0, 80)}`, where);
    if (/\((?:[^()]*[+*])\)[+*{]/.test(find) || /(\.\*){2,}/.test(find)) add("regex-slow", msg`可能回溯很慢的写法：${find.slice(0, 80)}`, where);
    if (find && Array.isArray(script?.placement) && !script.placement.length) add("regex-no-placement", msg`正则「${String(script?.scriptName ?? "").slice(0, 40)}」没选作用在哪里`, where);
  });
}
function bookChecks(json, add) {
  const text3 = JSON.stringify(json);
  if (/<%[\s\S]*?%>|\{\{\s*(setvar|getvar)/.test(text3)) add("worldbook-template", msg`世界书条目里有模板代码`);
  let book;
  try {
    book = normalizeBook(unwrapWorkspace(json), "worldbook", { standalone: true });
  } catch (error) {
    add("worldbook-invalid", msg`世界书读不出来：${error.message}`);
    return;
  }
  const entries = book?.entries ?? [];
  if (!entries.length) return add("worldbook-empty", msg`世界书里没有条目`);
  const never = entries.filter((entry) => entry.enabled !== false && !entry.constant && !(entry.keys ?? []).some((key) => String(key).trim()));
  if (never.length) add("worldbook-never", msg`有 ${never.length} 个条目没有关键词也不常驻，不会被用到：${never.slice(0, 6).map((entry) => entry.comment || entry.title || `#${entry.uid ?? entry.id}`).join("\u3001")}`, "entries");
}
function presetChecks(json, add) {
  let preset;
  try {
    preset = importOwnPreset(json) ?? normalizePreset(json, "preset");
  } catch (error) {
    return add("preset-invalid", msg`预设读不出来：${error.message}`);
  }
  if (!(preset?.prompts ?? []).some((prompt) => String(prompt?.content ?? "").trim())) add("preset-empty", msg`预设里没有一段有内容的提示词`, "prompts");
}
function styleChecks(text3, name2, add) {
  const found = stylesInFile(text3, name2);
  if (!found.length) return add("style-none", msg`文件里没有文风`);
  if (!String(found[0].text ?? "").trim()) add("style-empty", msg`文风的正文是空的`);
}

// scripts/run-as-command.mjs
import { realpathSync } from "node:fs";
import path2 from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
function real2(file) {
  try {
    return realpathSync.native(file);
  } catch {
    try {
      return realpathSync(file);
    } catch {
      return path2.resolve(file);
    }
  }
}
function runAsCommand(url, typed = process.argv[1]) {
  if (!typed) return false;
  const same = (a, b) => process.platform === "win32" ? a.toLowerCase() === b.toLowerCase() : a === b;
  return same(real2(path2.resolve(typed)), real2(fileURLToPath2(url)));
}

// scripts/creator-kit-cli.mjs
var TYPE_NAMES = { card: "\u89D2\u8272\u5361", mod: "mod", plugin: "\u63D2\u4EF6", palette: "\u754C\u9762\u914D\u8272", look: "\u72B6\u6001\u680F\u5916\u89C2", genre: "\u9898\u6750\u5305", preset: "\u9884\u8BBE", regex: "\u6B63\u5219\u96C6", worldbook: "\u4E16\u754C\u4E66", style: "\u6587\u98CE" };
var LEVEL_NAMES = { error: "\u9519\u8BEF", warn: "\u6CE8\u610F", info: "\u63D0\u793A" };
var PEOPLE_LOOK = "\u5BA1\u6838\u65F6\u4EBA\u8FD8\u4F1A\u770B\uFF1A\u56FE\u7247\u548C\u5206\u7EA7\u662F\u5426\u76F8\u7B26\uFF08\u7F29\u7565\u56FE\u3001\u9884\u89C8\u56FE\u4E0D\u80FD\u6709\u88F8\u9732\uFF09\u3001\u662F\u5426\u6D89\u53CA\u771F\u4EBA\u3001\u662F\u5426\u642C\u8FD0\u3001\u4EE3\u7801\u505A\u7684\u4E8B\u548C\u5199\u7684\u7406\u7531\u662F\u5426\u4E00\u81F4\u3001\u89D2\u8272\u5916\u89C2\u662F\u5426\u50CF\u672A\u6210\u5E74\u4EBA\u3002check \u901A\u8FC7\u4E0D\u7B49\u4E8E\u5BA1\u6838\u4E00\u5B9A\u901A\u8FC7\u3002";
var FORMATS = { "cicatavern-plugin": "plugin", "cicatavern-palette": "palette", "cicatavern-look": "look", "cicatavern-genre": "genre", [MOD_FORMAT]: "mod", [PRESET_FORMAT]: "preset" };
var KNOWN_VERSIONS = { "cicatavern-plugin": 1, "cicatavern-palette": 1, "cicatavern-look": 1, "cicatavern-genre": 1, [MOD_FORMAT]: 1, [PACK_FORMAT]: 1 };
var SKIP = /^(\.|Thumbs\.db$|desktop\.ini$)/i;
function kindOfFile(name2, bytes) {
  const ext = path3.extname(name2).toLowerCase();
  if (ext === ".png" || ext === ".cicapack") return "card";
  if (ext === ".cicamod") return "mod";
  if (ext === ".txt" || ext === ".md") return "style";
  let json;
  try {
    json = JSON.parse(bytes.toString("utf8").replace(/^﻿/, ""));
  } catch {
    return null;
  }
  if (FORMATS[json?.format]) return FORMATS[json.format];
  if (Array.isArray(json?.prompts)) return "preset";
  if (json?.spec || json?.data?.name || typeof json?.first_mes === "string" && typeof json?.name === "string") return "card";
  if (json?.entries && typeof json.entries === "object") return "worldbook";
  if (Array.isArray(json) ? json.some((one) => typeof one?.findRegex === "string") : typeof json?.findRegex === "string" || Array.isArray(json?.regex_scripts)) return "regex";
  if (typeof json?.content === "string" || typeof json?.text === "string" || json?.sysprompt) return "style";
  return null;
}
async function filesOf(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (SKIP.test(entry.name)) continue;
    const full = path3.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await filesOf(full, base));
    else if (entry.isFile()) out.push({ path: path3.relative(base, full).split(path3.sep).join("/"), data: await readFile2(full) });
  }
  return out.sort((a, b) => a.path.localeCompare(b.path));
}
async function folderKind(dir) {
  if (existsSync(path3.join(dir, MOD_MANIFEST))) return "mod";
  if (existsSync(path3.join(dir, "card.json")) || existsSync(path3.join(dir, "card.png"))) return "card";
  return null;
}
async function singleFile(dir) {
  const files = (await readdir(dir, { withFileTypes: true })).filter((entry) => entry.isFile() && /\.(json|txt)$/i.test(entry.name) && !SKIP.test(entry.name));
  return files.length === 1 ? path3.join(dir, files[0].name) : null;
}
var PACKED_TOP = /^(card\.json|card\.png|mod\.json|cicatavern-pack\.json|cover\.(jpg|png|webp))$/;
var PACKED_DIRS = ["roster", "sprites", "scenes", "cgs", "stickers", "foes", "skills", "look", "images"];
async function withFiles(json, dir) {
  const used = [];
  const root = path3.resolve(dir);
  const fill2 = async (value) => {
    if (typeof value === "string" && value.startsWith("@file ")) {
      const want = value.slice(6).trim();
      const at = path3.resolve(root, want);
      if (at !== root && !at.startsWith(root + path3.sep)) throw new Error(`@file \u53EA\u80FD\u8BFB\u6587\u4EF6\u5939\u91CC\u7684\u6587\u4EF6\uFF1A${want}`);
      const text3 = await readFile2(at, "utf8").catch(() => null);
      if (text3 === null) throw new Error(`@file \u8981\u8BFB\u7684\u6587\u4EF6\u4E0D\u5728\uFF1A${want}`);
      used.push(path3.relative(root, at).split(path3.sep).join("/"));
      return text3;
    }
    if (Array.isArray(value)) return Promise.all(value.map(fill2));
    if (value && typeof value === "object") return Object.fromEntries(await Promise.all(Object.entries(value).map(async ([key, one]) => [key, await fill2(one)])));
    return value;
  };
  return { json: await fill2(json), used };
}
async function filled(bytes, dir) {
  let json;
  try {
    json = JSON.parse(bytes.toString("utf8").replace(/^\uFEFF/, ""));
  } catch {
    return { data: bytes, used: [] };
  }
  if (!JSON.stringify(json).includes('"@file ')) return { data: bytes, used: [] };
  const done = await withFiles(json, dir);
  return { data: Buffer.from(`${JSON.stringify(done.json, null, 2)}
`), used: done.used };
}
async function packFolder(dir) {
  const kind = await folderKind(dir);
  if (!kind) {
    const single = await singleFile(dir);
    if (!single) throw new Error("\u6587\u4EF6\u5939\u91CC\u8981\u6709 card.json\uFF08\u6216 card.png\uFF09\u3001mod.json\uFF0C\u6216\u8005\u53EA\u6709\u4E00\u4E2A\u4F5C\u54C1\u7684 .json \u6587\u4EF6\uFF0C\u624D\u77E5\u9053\u6253\u6210\u4EC0\u4E48");
    const { data: data2, used: used2 } = await filled(await readFile2(single), dir);
    return { kind: null, name: `${path3.basename(path3.resolve(dir))}${path3.extname(single)}`, data: data2, notes: used2.length ? [`@file \u653E\u8FDB\u53BB\u7684\uFF1A${used2.join("\u3001")}`] : [] };
  }
  const notes = [];
  const all = (await filesOf(dir)).filter((file) => file.path !== FILES_LIST);
  const carried = (file) => PACKED_TOP.test(file.path) || PACKED_DIRS.some((folder) => file.path.startsWith(`${folder}/`));
  const files = all.filter(carried);
  const left = all.filter((file) => !carried(file)).map((file) => file.path);
  const used = [];
  for (const file of files.filter((one) => /\.json$/.test(one.path))) {
    const done = await filled(file.data, dir);
    file.data = done.data;
    used.push(...done.used);
  }
  if (used.length) notes.push(`@file \u653E\u8FDB\u53BB\u7684\uFF1A${[...new Set(used)].join("\u3001")}`);
  const skipped = left.filter((name2) => !used.includes(name2));
  if (skipped.length) notes.push(`\u6CA1\u6253\u8FDB\u53BB\uFF08\u4E0D\u662F${kind === "mod" ? " mod" : "\u5361"}\u8981\u5E26\u7684\u6587\u4EF6\uFF09\uFF1A${skipped.slice(0, 12).join("\u3001")}${skipped.length > 12 ? " \u7B49" : ""}`);
  if (kind === "card" && !files.some((file) => file.path === PACK_MANIFEST)) {
    const cardName = files.some((file) => file.path === "card.json") ? "card.json" : "card.png";
    let name2 = path3.basename(dir);
    try {
      const raw = JSON.parse(files.find((file) => file.path === "card.json")?.data.toString("utf8") ?? "null");
      name2 = raw?.data?.name ?? raw?.name ?? name2;
    } catch {
    }
    files.push({ path: PACK_MANIFEST, data: Buffer.from(JSON.stringify({ format: PACK_FORMAT, version: 1, name: name2, card: cardName, parts: [] }, null, 1)) });
    notes.push(`\u6CA1\u6709 ${PACK_MANIFEST}\uFF0C\u5199\u4E86\u4E00\u4E2A\u6700\u5C0F\u7684\uFF08\u4E0D\u5E26\u7ACB\u7ED8\u3001\u573A\u666F\u56FE\u7B49\uFF09\uFF1B\u8981\u5E26\u56FE\u5C31\u7167 spec/cicapack.md \u5199\u8FD9\u4E2A\u6587\u4EF6`);
  }
  const list2 = files.map((file) => ({ path: file.path, size: file.data.length, sha256: createHash4("sha256").update(file.data).digest("hex") }));
  const zipped = [...files.map((file) => ({ name: file.path, data: file.data })), { name: FILES_LIST, data: Buffer.from(JSON.stringify({ format: "cicatavern-pack-files", version: 1, files: list2 }, null, 1)) }];
  const when = /* @__PURE__ */ new Date();
  const data = Buffer.concat(zipParts(zipped.map((file) => ({ ...file, when, crc: crcOf(file.data) }))).parts);
  return { kind, name: `${path3.basename(path3.resolve(dir))}.${kind === "mod" ? "cicamod" : "cicapack"}`, data, notes };
}
function newerFormat(bytes, name2) {
  if (!/\.json$/i.test(name2)) return null;
  try {
    const json = JSON.parse(bytes.toString("utf8").replace(/^﻿/, ""));
    const known = KNOWN_VERSIONS[json?.format];
    return known && Number(json.version) > known ? json.format : null;
  } catch {
    return null;
  }
}
var quickjs2 = null;
async function withQuickJS() {
  if (quickjs2 !== null) return quickjs2;
  try {
    await initTemplates();
    quickjs2 = true;
  } catch {
    quickjs2 = false;
  }
  return quickjs2;
}
async function check(target2, { type = null } = {}) {
  const info = await stat2(target2);
  let name2 = path3.basename(target2);
  let data;
  let kind = type;
  const notes = [];
  if (info.isDirectory()) {
    const packed = await packFolder(target2);
    ({ name: name2, data } = packed);
    kind ??= packed.kind ?? kindOfFile(name2, data);
    notes.push(...packed.notes, packed.kind ? `\u6587\u4EF6\u5939\u6309 pack \u7684\u505A\u6CD5\u5728\u5185\u5B58\u91CC\u6253\u5305\u6210 ${name2} \u518D\u67E5` : `\u67E5\u7684\u662F ${name2}\uFF08pack \u4F1A\u6253\u51FA\u7684\u6837\u5B50\uFF09`);
  } else {
    data = await readFile2(target2);
    if (/\.json$/i.test(name2)) {
      const done = await filled(data, path3.dirname(target2));
      data = done.data;
      if (done.used.length) notes.push(`@file \u653E\u8FDB\u53BB\u7684\uFF1A${done.used.join("\u3001")}`);
    }
    kind ??= kindOfFile(name2, data);
  }
  if (!kind) {
    return { path: target2, type: null, notes, findings: [{ code: "type-unknown", level: "error", where: name2, message: `\u8BA4\u4E0D\u51FA\u8FD9\u662F\u54EA\u79CD\u4F5C\u54C1\uFF1A${name2}`, fix: `${CHECK_CODES["type-unknown"].fix}\u7528 --type \u6307\u5B9A\u3002` }] };
  }
  const extra = [];
  const newer = newerFormat(data, name2);
  if (newer) extra.push({ code: "kit-outdated", level: "warn", where: name2, message: `\u6587\u4EF6\u7684\u683C\u5F0F\uFF08${newer}\uFF09\u6BD4\u8FD9\u4E2A\u5DE5\u5177\u65B0`, fix: CHECK_CODES["kit-outdated"].fix });
  if (kind === "card" && !await withQuickJS()) extra.push({ code: "schema-skipped", level: "info", where: name2, message: "\u6CA1\u88C5 QuickJS\uFF0C\u5361\u91CC MVU \u53D8\u91CF\u89C4\u5219\uFF08schema\uFF09\u7684\u68C0\u67E5\u8DF3\u8FC7\u4E86", fix: CHECK_CODES["schema-skipped"].fix });
  const { findings } = await checkItemFile({ type: kind, name: kind === "card" && /\.json$/i.test(name2) ? "card.json" : name2, data });
  return { path: target2, type: kind, notes, findings: [...extra, ...findings] };
}
async function newFrom(which, dir) {
  const key = TEMPLATES[which] ? which : TEMPLATES[`${which}-basic`] ? `${which}-basic` : Object.keys(TEMPLATES).find((name2) => name2 === which || name2.startsWith(`${which}`));
  if (!key) throw new Error(`\u6CA1\u6709\u8FD9\u4E2A\u6837\u677F\uFF1A${which}\u3002\u6709\uFF1A${Object.keys(TEMPLATES).join("\u3001")}`);
  if (existsSync(dir) && (await readdir(dir)).length) throw new Error(`${dir} \u4E0D\u662F\u7A7A\u7684\uFF1A\u6362\u4E00\u4E2A\u6587\u4EF6\u5939`);
  for (const [file, base64] of Object.entries(TEMPLATES[key])) {
    const to = path3.join(dir, ...file.split("/"));
    await mkdir(path3.dirname(to), { recursive: true });
    await writeFile(to, Buffer.from(base64, "base64"));
  }
  return { template: key, files: Object.keys(TEMPLATES[key]) };
}
var counts = (findings) => ({ errors: findings.filter((found) => found.level === "error").length, warnings: findings.filter((found) => found.level === "warn").length });
function printReport(report2) {
  const lines = [`\u68C0\u67E5 ${report2.path}${report2.type ? `\uFF08${TYPE_NAMES[report2.type] ?? report2.type}\uFF09` : ""}`];
  for (const note of report2.notes) lines.push(`  \xB7 ${note}`);
  for (const found of report2.findings.filter((found2) => found2.code === "schema-skipped")) lines.push(`  \xB7 ${found.message}\uFF1A${found.fix}`);
  const shown = report2.findings.filter((found) => found.level !== "info");
  const people = report2.findings.filter((found) => found.level === "info" && found.code !== "schema-skipped");
  for (const found of shown) {
    lines.push(`${found.level === "error" ? "\u2717" : "!"} ${LEVEL_NAMES[found.level]} [${found.code}] ${found.message}${found.where ? `\uFF08${found.where}\uFF09` : ""}`);
    lines.push(`    \u600E\u4E48\u6539\uFF1A${found.fix}`);
  }
  if (people.length) {
    lines.push("\u5BA1\u6838\u65F6\u4EBA\u4F1A\u770B\u7684\uFF1A");
    for (const found of people) lines.push(`  \xB7 [${found.code}] ${found.message}`);
  }
  const { errors, warnings } = counts(report2.findings);
  lines.push(errors ? `\u7ED3\u679C\uFF1A${errors} \u4E2A\u9519\u8BEF\u3001${warnings} \u4E2A\u6CE8\u610F\u3002\u6709\u9519\u8BEF\u7684\u6295\u4E0D\u4E86\u7A3F\uFF1A\u7167\u300C\u600E\u4E48\u6539\u300D\u6539\u5B8C\u518D\u67E5\u3002` : `\u7ED3\u679C\uFF1A\u6CA1\u6709\u9519\u8BEF${warnings ? `\uFF0C${warnings} \u4E2A\u6CE8\u610F` : ""}\u3002`);
  lines.push(PEOPLE_LOOK);
  console.log(lines.join("\n"));
}
var jsonReport = (report2) => ({ tool: "cica-workshop", version: APP_VERSION, kitFormat: KIT_FORMAT, ...report2, ...counts(report2.findings), peopleLook: PEOPLE_LOOK });
function options(args) {
  const out = { _: [] };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--json") out.json = true;
    else if (args[i].startsWith("--")) out[args[i].slice(2)] = args[++i];
    else out._.push(args[i]);
  }
  return out;
}
var USAGE = `CicaTavern \u521B\u4F5C\u8005\u5DE5\u5177\u5305 ${APP_VERSION}
  node cica-workshop.mjs check <\u6587\u4EF6\u6216\u6587\u4EF6\u5939> [--type <\u79CD\u7C7B>] [--json]
  node cica-workshop.mjs pack <\u6587\u4EF6\u5939> [--out <\u6587\u4EF6>] [--json]
  node cica-workshop.mjs new <\u79CD\u7C7B\u6216\u6837\u677F> <\u6587\u4EF6\u5939>
  node cica-workshop.mjs schema <\u79CD\u7C7B>
  node cica-workshop.mjs version
\u79CD\u7C7B\uFF1A${TYPES.join("\u3001")}`;
async function main(args) {
  const [command, ...rest] = args;
  const opts = options(rest);
  try {
    if (command === "version") {
      console.log(opts.json ? JSON.stringify({ version: APP_VERSION, kitFormat: KIT_FORMAT }) : `CicaTavern ${APP_VERSION}\uFF08\u521B\u4F5C\u8005\u5DE5\u5177\u5305\uFF0C\u683C\u5F0F ${KIT_FORMAT}\uFF09`);
      return 0;
    }
    if (command === "schema") {
      const schema = SCHEMAS[opts._[0]];
      if (!schema) throw new Error(`\u6CA1\u6709\u8FD9\u79CD\u4F5C\u54C1\u7684 schema\uFF1A${opts._[0] ?? ""}\u3002\u6709\uFF1A${Object.keys(SCHEMAS).join("\u3001")}`);
      console.log(JSON.stringify(schema, null, 2));
      return 0;
    }
    if (command === "new") {
      if (opts._.length < 2) throw new Error("\u8981\u5199\u6837\u677F\u548C\u6587\u4EF6\u5939\uFF1Anew <\u79CD\u7C7B\u6216\u6837\u677F> <\u6587\u4EF6\u5939>");
      const made = await newFrom(opts._[0], opts._[1]);
      console.log(`\u4ECE\u6837\u677F ${made.template} \u590D\u5236\u4E86 ${made.files.length} \u4E2A\u6587\u4EF6\u5230 ${opts._[1]}\u3002\u6539\u597D\u4EE5\u540E\uFF1Anode cica-workshop.mjs check ${opts._[1]}`);
      return 0;
    }
    if (command === "check") {
      if (!opts._[0]) throw new Error("\u8981\u5199\u68C0\u67E5\u54EA\u4E2A\u6587\u4EF6\u6216\u6587\u4EF6\u5939");
      if (opts.type && !TYPES.includes(opts.type)) throw new Error(`\u4E0D\u8BA4\u8BC6\u7684\u79CD\u7C7B\uFF1A${opts.type}`);
      const report2 = await check(opts._[0], { type: opts.type ?? null });
      if (opts.json) console.log(JSON.stringify(jsonReport(report2), null, 1));
      else printReport(report2);
      return counts(report2.findings).errors ? 1 : 0;
    }
    if (command === "pack") {
      if (!opts._[0]) throw new Error("\u8981\u5199\u6253\u5305\u54EA\u4E2A\u6587\u4EF6\u5939");
      const packed = await packFolder(opts._[0]);
      const out = opts.out ?? path3.join(path3.dirname(path3.resolve(opts._[0])), packed.name);
      await writeFile(out, packed.data);
      const report2 = await check(out, { type: packed.kind ?? opts.type ?? null });
      report2.notes.unshift(...packed.notes, `\u6253\u5305\u597D\u4E86\uFF1A${out}\uFF08${packed.data.length} \u5B57\u8282\uFF09`);
      if (opts.json) console.log(JSON.stringify({ ...jsonReport(report2), out }, null, 1));
      else printReport(report2);
      return counts(report2.findings).errors ? 1 : 0;
    }
    console.log(USAGE);
    return command ? 2 : 0;
  } catch (error) {
    if (opts.json) console.log(JSON.stringify({ error: error.message }));
    else console.error(`\u51FA\u9519\u4E86\uFF1A${error.message}`);
    return 2;
  }
}
var flushed = (stream) => new Promise((resolve) => {
  try {
    stream.write("", () => resolve());
  } catch {
    resolve();
  }
});
if (runAsCommand(import.meta.url)) {
  const code = await main(process.argv.slice(2));
  process.exitCode = code;
  await Promise.race([Promise.all([flushed(process.stdout), flushed(process.stderr)]), new Promise((resolve) => setTimeout(resolve, 1e4).unref())]);
  process.exit(code);
}
export {
  check,
  kindOfFile,
  main,
  newFrom,
  packFolder,
  withFiles
};
