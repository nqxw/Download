(()=>{function _assert_this_initialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _construct(Parent, args, Class) {
    if (_is_native_reflect_construct()) {
        _construct = Reflect.construct;
    } else {
        _construct = function construct(Parent, args, Class) {
            var a = [
                null
            ];
            a.push.apply(a, args);
            var Constructor = Function.bind.apply(Parent, a);
            var instance = new Constructor();
            if (Class) _set_prototype_of(instance, Class.prototype);
            return instance;
        };
    }
    return _construct.apply(null, arguments);
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _set_prototype_of(subClass, superClass);
}
function _is_native_function(fn) {
    return Function.toString.call(fn).indexOf("[native code]") !== -1;
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _wrap_native_super(Class) {
    var _cache = typeof Map === "function" ? new Map() : undefined;
    _wrap_native_super = function wrapNativeSuper(Class) {
        if (Class === null || !_is_native_function(Class)) return Class;
        if (typeof Class !== "function") {
            throw new TypeError("Super expression must either be null or a function");
        }
        if (typeof _cache !== "undefined") {
            if (_cache.has(Class)) return _cache.get(Class);
            _cache.set(Class, Wrapper);
        }
        function Wrapper() {
            return _construct(Class, arguments, _get_prototype_of(this).constructor);
        }
        Wrapper.prototype = Object.create(Class.prototype, {
            constructor: {
                value: Wrapper,
                enumerable: false,
                writable: true,
                configurable: true
            }
        });
        return _set_prototype_of(Wrapper, Class);
    };
    return _wrap_native_super(Class);
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}
var download = (()=>{
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __defNormalProp = (obj, key, value)=>key in obj ? __defProp(obj, key, {
            enumerable: true,
            configurable: true,
            writable: true,
            value
        }) : obj[key] = value;
    var __export = (target, all)=>{
        for(var name in all)__defProp(target, name, {
            get: all[name],
            enumerable: true
        });
    };
    var __copyProps = (to, from, except, desc)=>{
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop = function(key) {
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: ()=>from[key],
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for (var key of __getOwnPropNames(from))_loop(key);
        }
        return to;
    };
    var __toCommonJS = (mod)=>__copyProps(__defProp({}, "__esModule", {
            value: true
        }), mod);
    var __publicField = (obj, key, value)=>__defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    // src/index.tsx
    var index_exports = {};
    __export(index_exports, {
        default: ()=>index_default
    });
    var bunny = window.bunny;
    var { React, ReactNative } = bunny.metro.common;
    var RN = ReactNative;
    var parts = bunny.metro.common.components;
    var unwrap = function(c) {
        var depth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        if (!c || depth > 4) return null;
        if (typeof c === "string") return c;
        var tag = c.$$typeof;
        if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
        var _tag_description;
        var name = String((_tag_description = tag === null || tag === void 0 ? void 0 : tag.description) !== null && _tag_description !== void 0 ? _tag_description : tag);
        if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
        if (name.includes("memo")) {
            var inner = unwrap(c.type, depth + 1);
            return inner ? React.memo(inner, c.compare) : null;
        }
        return null;
    };
    var resolved = {};
    function part(name, fallback) {
        if (name in resolved) return resolved[name];
        var real = null;
        try {
            real = unwrap(parts === null || parts === void 0 ? void 0 : parts[name]);
        } catch (e) {
            var _vendetta_logger_warn, _vendetta_logger;
            (_vendetta_logger_warn = (_vendetta_logger = vendetta.logger).warn) === null || _vendetta_logger_warn === void 0 ? void 0 : _vendetta_logger_warn.call(_vendetta_logger, "Download: ".concat(name, " unavailable"), e);
        }
        return resolved[name] = real !== null && real !== void 0 ? real : fallback;
    }
    var fbText = (p)=>{
        var _p_variant_startsWith, _p_variant, _p_variant_includes, _p_variant1, _p_variant_includes1, _p_variant2;
        return /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#dbdee1",
                fontSize: ((_p_variant = p.variant) === null || _p_variant === void 0 ? void 0 : (_p_variant_startsWith = _p_variant.startsWith) === null || _p_variant_startsWith === void 0 ? void 0 : _p_variant_startsWith.call(_p_variant, "heading")) ? 20 : 14,
                fontWeight: ((_p_variant1 = p.variant) === null || _p_variant1 === void 0 ? void 0 : (_p_variant_includes = _p_variant1.includes) === null || _p_variant_includes === void 0 ? void 0 : _p_variant_includes.call(_p_variant1, "bold")) || ((_p_variant2 = p.variant) === null || _p_variant2 === void 0 ? void 0 : (_p_variant_includes1 = _p_variant2.includes) === null || _p_variant_includes1 === void 0 ? void 0 : _p_variant_includes1.call(_p_variant2, "semibold")) ? "600" : "400"
            },
            selectable: p.selectable
        }, p.children);
    };
    var fbStack = (p)=>{
        var _p_spacing;
        return /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                gap: (_p_spacing = p.spacing) !== null && _p_spacing !== void 0 ? _p_spacing : 8
            }
        }, p.children);
    };
    var fbGroup = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                marginVertical: 8
            }
        }, p.title ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12,
                marginBottom: 4,
                marginHorizontal: 16
            }
        }, p.title) : null, p.children);
    var fbRow = (p)=>/* @__PURE__ */ React.createElement(RN.Pressable, {
            onPress: p.onPress,
            style: {
                padding: 14
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null);
    var fbSwitch = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }
        }, /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                flex: 1,
                paddingRight: 8
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null), /* @__PURE__ */ React.createElement(RN.Switch, {
            value: !!p.value,
            onValueChange: p.onValueChange
        }));
    var fbInput = (p)=>/* @__PURE__ */ React.createElement(RN.TextInput, {
            value: p.value,
            onChangeText: p.onChange,
            style: {
                color: "#f2f3f5",
                backgroundColor: "#1e1f22",
                borderRadius: 8,
                padding: 10
            },
            placeholderTextColor: "#949ba4",
            autoCapitalize: "none",
            autoCorrect: false
        });
    function wrap(name, fallback) {
        var Wrapped = (props)=>{
            var C = part(name, fallback);
            return /* @__PURE__ */ React.createElement(C, _object_spread({}, props));
        };
        Wrapped.displayName = "Download".concat(name);
        return Wrapped;
    }
    var Text = wrap("Text", fbText);
    var Stack = wrap("Stack", fbStack);
    var TableRowGroup = wrap("TableRowGroup", fbGroup);
    var TableRow = wrap("TableRow", fbRow);
    var TableSwitchRow = wrap("TableSwitchRow", fbSwitch);
    var TextInput = wrap("TextInput", fbInput);
    function Choice(param) {
        var { title, value, options, onPick } = param;
        var _options_find;
        var [open2, setOpen] = React.useState(false);
        var chosen = (_options_find = options.find((param)=>{
            var [v] = param;
            return v === value;
        })) === null || _options_find === void 0 ? void 0 : _options_find[1];
        return /* @__PURE__ */ React.createElement(TableRowGroup, {
            title
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: chosen !== null && chosen !== void 0 ? chosen : title,
            subLabel: open2 ? "Tap to close" : "Tap to change",
            onPress: ()=>setOpen(!open2)
        }), open2 && options.map((param)=>{
            var [v, label] = param;
            return /* @__PURE__ */ React.createElement(TableRow, {
                key: v,
                label,
                onPress: ()=>{
                    onPick(v);
                    setOpen(false);
                }
            });
        }));
    }
    var store = vendetta.plugin.storage;
    var BUILD = "build 2026-12-20 a";
    var KINDS = [
        [
            "video",
            "Video"
        ],
        [
            "mp3",
            "Audio (mp3)"
        ],
        [
            "ogg",
            "Audio (ogg)"
        ],
        [
            "wav",
            "Audio (wav)"
        ],
        [
            "opus",
            "Audio (opus)"
        ]
    ];
    var QUALITIES = [
        [
            "1080",
            "1080p"
        ],
        [
            "720",
            "720p"
        ],
        [
            "480",
            "480p"
        ],
        [
            "max",
            "Best available"
        ]
    ];
    var AFTER = [
        [
            "buttons",
            "Show the buttons"
        ],
        [
            "save",
            "Save to my phone right away"
        ]
    ];
    var SAVERS = [
        [
            "gallery",
            "Into the gallery (Discord's saver)"
        ],
        [
            "screen",
            "Choose the folder (save screen)"
        ]
    ];
    var FORMAT_WORD = /^(mp4|webm|video|mp3|audio|song|ogg|wav|opus)$/i;
    var MAX_HISTORY = 20;
    var MAX_COPY_BYTES = 40 * 1024 * 1024;
    var SelectedChannelStore = (()=>{
        try {
            return bunny.metro.findByStoreName("SelectedChannelStore");
        } catch (e) {
            return void 0;
        }
    })();
    var messageUtil = bunny.metro.common.messageUtil;
    var clipboard = bunny.metro.common.clipboard;
    var find = function() {
        for(var _len = arguments.length, props = new Array(_len), _key = 0; _key < _len; _key++){
            props[_key] = arguments[_key];
        }
        try {
            return bunny.metro.findByProps(...props);
        } catch (e) {
            return void 0;
        }
    };
    var kindOk = (k)=>KINDS.some((param)=>{
            var [v] = param;
            return v === k;
        });
    var currentKind = ()=>kindOk(store.kind) ? String(store.kind) : "video";
    function kindOf(word) {
        var w = String(word !== null && word !== void 0 ? word : "").toLowerCase();
        if (w === "mp3" || w === "audio" || w === "song") return "mp3";
        if (w === "ogg" || w === "wav" || w === "opus") return w;
        if (w === "mp4" || w === "webm" || w === "video") return "video";
        return void 0;
    }
    function parseInput(raw) {
        var text = String(raw !== null && raw !== void 0 ? raw : "").trim();
        var found = /https?:\/\/[^\s<>"'`]+/i.exec(text);
        if (!found) return {
            url: "",
            kind: FORMAT_WORD.test(text) ? kindOf(text) : void 0
        };
        var url = found[0].replace(/[),.;!?\]]+$/, "");
        if (/(^|\.)tiktok\.com\//i.test(url.replace(/^https?:\/\//i, ""))) url = url.split(/[?#]/)[0];
        var _found_index;
        var after = text.slice(((_found_index = found.index) !== null && _found_index !== void 0 ? _found_index : 0) + found[0].length).trim().split(/\s+/)[0];
        return {
            url,
            kind: FORMAT_WORD.test(after !== null && after !== void 0 ? after : "") ? kindOf(after) : void 0
        };
    }
    var isSpotify = (url)=>/(^|\/\/|\.)(open\.)?spotify\.com\/|spotify:|spoti\.fi\//i.test(url);
    var SPOTIFY_NOTE = "Spotify links can't be downloaded: Spotify's music is protected. Use a link from YouTube, SoundCloud, TikTok and so on.";
    var Problem = /*#__PURE__*/ function(Error1) {
        "use strict";
        _inherits(Problem, Error1);
        function Problem() {
            _class_call_check(this, Problem);
            return _call_super(this, Problem, arguments);
        }
        return Problem;
    }(_wrap_native_super(Error));
    function serverBase() {
        var _store_server;
        var s = String((_store_server = store.server) !== null && _store_server !== void 0 ? _store_server : "").trim().replace(/\/+$/, "");
        if (!s) return "";
        if (!/^https?:\/\//i.test(s)) {
            var host = s.split("/")[0];
            s = (/^(localhost|\d{1,3}(\.\d{1,3}){3}|\[[0-9a-f:]+\])(:\d+)?$/i.test(host) || /:\d+$/.test(host) ? "http://" : "https://") + s;
        }
        return s;
    }
    var timed = (work, ms, what)=>new Promise((resolve, reject)=>{
            var timer = setTimeout(()=>reject(new Problem("".concat(what, " took too long"))), ms);
            work.then((v)=>{
                clearTimeout(timer);
                resolve(v);
            }, (e)=>{
                clearTimeout(timer);
                reject(e);
            });
        });
    function explain(code) {
        var tag = " (code: ".concat(code, ")");
        if (/auth\.key\.(not_found|invalid)|auth.*invalid/.test(code)) return "The API key was refused. Check it against the instance's keys.json." + tag;
        if (/api\.auth/.test(code)) return "This instance needs an API key, or doesn't accept requests from apps. Type the key under Instance, or use your own instance." + tag;
        if (/rate_exceeded/.test(code)) return "Too many requests. Wait a minute and try again." + tag;
        if (/link\.(invalid|unsupported)|service\.unsupported/.test(code)) return "That link isn't one this instance can download." + tag;
        if (/too_long|duration/.test(code)) return "That video is longer than this instance allows." + tag;
        if (/(private|unavailable|age|login|region)/.test(code)) return "The instance says that video is private, unavailable, age-restricted or needs a sign-in. On YouTube this is also what a blocked server address looks like. This plugin doesn't get around it." + tag;
        if (/youtube/.test(code)) return "The instance couldn't get that YouTube video. YouTube often blocks hosting addresses, and YouTube also needs Node 22 or 24 on your server (check its console for a line starting with [!] YouTube is off)." + tag;
        if (/fetch\.(fail|critical)|fetch\.rate|connect|timeout/.test(code)) return "The instance couldn't reach the site or get the video from it. If it's your own server, check its console for errors, and try a TikTok or Twitter link to see whether the server works at all." + tag;
        if (/fetch|empty|no_matching/.test(code)) return "The instance reached the site but found nothing it can download at that link (for YouTube this often means it was blocked). Try another link, or a TikTok or Twitter one." + tag;
        return 'The instance answered with "'.concat(code, '".');
    }
    function ask(body) {
        return _async_to_generator(function*() {
            var base = serverBase();
            if (!base) throw new Problem("Type a cobalt instance address first (see Instance below)");
            var headers = {
                Accept: "application/json",
                "Content-Type": "application/json"
            };
            var _store_key;
            var key = String((_store_key = store.key) !== null && _store_key !== void 0 ? _store_key : "").trim();
            if (key) headers.Authorization = "Api-Key ".concat(key);
            var response;
            try {
                response = yield timed(fetch(base + "/", {
                    method: "POST",
                    headers,
                    body: JSON.stringify(body)
                }), 6e4, "The instance");
            } catch (e) {
                if (e instanceof Problem) throw e;
                throw new Problem(base.startsWith("http://") ? "The instance couldn't be reached. Check the address and port and that the server is running. If those are right, Android may be blocking plain http:// addresses; an https:// address avoids that." : "The instance couldn't be reached. Check the address and your connection.");
            }
            var data = null;
            try {
                data = yield response.json();
            } catch (e) {}
            if (response.status === 429) throw new Problem(explain("rate_exceeded"));
            if (!data && (response.status === 401 || response.status === 403)) throw new Problem(explain("api.auth"));
            if (!data) throw new Problem("The instance answered ".concat(response.status, " without a readable reply. Is the address a cobalt instance's API?"));
            return data;
        })();
    }
    function fetchFile(url, kind) {
        return _async_to_generator(function*() {
            var _data_error;
            var audio = kind !== "video";
            var quality = QUALITIES.some((param)=>{
                var [q] = param;
                return q === store.quality;
            }) ? String(store.quality) : "1080";
            var data = yield ask(audio ? {
                url,
                downloadMode: "audio",
                audioFormat: kind,
                localProcessing: "disabled"
            } : {
                url,
                downloadMode: "auto",
                videoQuality: quality,
                localProcessing: "disabled"
            });
            var _data_error_code;
            if (data.status === "error") throw new Problem(explain(String((_data_error_code = (_data_error = data.error) === null || _data_error === void 0 ? void 0 : _data_error.code) !== null && _data_error_code !== void 0 ? _data_error_code : "unknown")));
            var _data_filename;
            if (data.status === "tunnel" || data.status === "redirect") return [
                {
                    link: String(data.url),
                    name: String((_data_filename = data.filename) !== null && _data_filename !== void 0 ? _data_filename : "file")
                }
            ];
            if (data.status === "picker" && Array.isArray(data.picker)) {
                var items = data.picker.filter((p)=>p && typeof p.url === "string").slice(0, 10).map((p, i)=>{
                    var _p_type;
                    return {
                        link: p.url,
                        name: "".concat((_p_type = p.type) !== null && _p_type !== void 0 ? _p_type : "item", " ").concat(i + 1).concat(p.type === "video" ? ".mp4" : p.type === "gif" ? ".gif" : ".jpg")
                    };
                });
                var _data_audioFilename, _data_audioFilename1;
                if (data.audio && typeof data.audio === "string") items.push({
                    link: data.audio,
                    name: String((_data_audioFilename = data.audioFilename) !== null && _data_audioFilename !== void 0 ? _data_audioFilename : "audio") + (/\.\w{2,4}$/.test(String((_data_audioFilename1 = data.audioFilename) !== null && _data_audioFilename1 !== void 0 ? _data_audioFilename1 : "")) ? "" : ".mp3")
                });
                if (items.length) return items;
            }
            if (data.status === "local-processing") throw new Problem("This link needs processing on the phone itself, which this plugin doesn't do. Try the audio formats, or another link.");
            throw new Problem("The instance sent a reply this plugin doesn't understand.");
        })();
    }
    function probe() {
        return _async_to_generator(function*() {
            var _reply_error;
            var base = serverBase();
            if (!base) throw new Problem("Type a cobalt instance address first");
            var response;
            try {
                response = yield timed(fetch(base + "/", {
                    headers: {
                        Accept: "application/json"
                    }
                }), 15e3, "The instance");
            } catch (e) {
                if (e instanceof Problem) throw e;
                throw new Problem(base.startsWith("http://") ? "Couldn't reach it. Check the address and port and that the server is running. Android may also be blocking plain http:// addresses." : "Couldn't reach it. Check the address and your connection.");
            }
            var info = null;
            try {
                info = yield response.json();
            } catch (e) {}
            if (!(info === null || info === void 0 ? void 0 : info.cobalt)) throw new Problem("That address answers, but it doesn't look like a cobalt instance's API.");
            var reply = yield ask({
                url: "https://example.invalid/"
            });
            var _reply_error_code;
            var code = String((_reply_error_code = reply === null || reply === void 0 ? void 0 : (_reply_error = reply.error) === null || _reply_error === void 0 ? void 0 : _reply_error.code) !== null && _reply_error_code !== void 0 ? _reply_error_code : "");
            var _info_cobalt_version;
            if (/auth/.test(code)) return "The instance is there (cobalt ".concat((_info_cobalt_version = info.cobalt.version) !== null && _info_cobalt_version !== void 0 ? _info_cobalt_version : "", "), but: ").concat(explain(code));
            var _info_cobalt_version1;
            return "Connected. cobalt ".concat((_info_cobalt_version1 = info.cobalt.version) !== null && _info_cobalt_version1 !== void 0 ? _info_cobalt_version1 : "", ", and the key works.");
        })();
    }
    function nativeModule() {
        for(var _len = arguments.length, names = new Array(_len), _key = 0; _key < _len; _key++){
            names[_key] = arguments[_key];
        }
        for (var name of names){
            var _globalThis_nativeModuleProxy;
            try {
                var _globalThis___turboModuleProxy, _globalThis;
                var turbo = (_globalThis___turboModuleProxy = (_globalThis = globalThis).__turboModuleProxy) === null || _globalThis___turboModuleProxy === void 0 ? void 0 : _globalThis___turboModuleProxy.call(_globalThis, name);
                if (turbo) return turbo;
            } catch (e) {}
            var legacy = (_globalThis_nativeModuleProxy = globalThis.nativeModuleProxy) === null || _globalThis_nativeModuleProxy === void 0 ? void 0 : _globalThis_nativeModuleProxy[name];
            if (legacy) return legacy;
        }
        return void 0;
    }
    var fileModule = ()=>nativeModule("NativeFileModule", "RTNFileManager", "DCDFileManager");
    var safeName = (name, fallback)=>{
        var cleaned = String(name || "").replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_").replace(/\s+/g, " ").trim().replace(/^\.+/, "");
        var text = cleaned.length > 120 ? cleaned.slice(-120) : cleaned;
        return text || fallback;
    };
    var MIME = {
        mp4: "video/mp4",
        webm: "video/webm",
        mkv: "video/x-matroska",
        mp3: "audio/mpeg",
        ogg: "audio/ogg",
        opus: "audio/ogg",
        wav: "audio/wav",
        gif: "image/gif",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        png: "image/png",
        webp: "image/webp"
    };
    var mimeOf = (name)=>{
        var _name_split_pop, _MIME__toLowerCase;
        return (_MIME__toLowerCase = MIME[((_name_split_pop = name.split(".").pop()) !== null && _name_split_pop !== void 0 ? _name_split_pop : "").toLowerCase()]) !== null && _MIME__toLowerCase !== void 0 ? _MIME__toLowerCase : "application/octet-stream";
    };
    var EXPIRED_NOTE = "The instance's link has already expired. Get a new link and save it right away.";
    var EMPTY_NOTE = "The instance made a link but sent an empty file (0 bytes). On your own server this usually means ffmpeg isn't working there (the server console says so when it starts), or the site refused the server (YouTube often blocks hosting addresses). Try a TikTok or Twitter link: if that works, it's YouTube blocking the server. A lower video quality or an audio format may also work.";
    var UNREACHABLE_NOTE = "The file couldn't be fetched. The link may have expired; get a new one.";
    function probeStream(url) {
        return new Promise((resolve, reject)=>{
            var xhr = new XMLHttpRequest();
            var done = false;
            var finish = (then)=>{
                if (done) return;
                done = true;
                try {
                    xhr.abort();
                } catch (e) {}
                then();
            };
            var hasData = ()=>{
                var _xhr_responseText;
                return xhr.status >= 200 && xhr.status < 300 && String((_xhr_responseText = xhr.responseText) !== null && _xhr_responseText !== void 0 ? _xhr_responseText : "").length > 0;
            };
            var expected = ()=>{
                var _xhr_getResponseHeader, _xhr_getResponseHeader1;
                return Number(((_xhr_getResponseHeader = xhr.getResponseHeader) === null || _xhr_getResponseHeader === void 0 ? void 0 : _xhr_getResponseHeader.call(xhr, "Estimated-Content-Length")) || ((_xhr_getResponseHeader1 = xhr.getResponseHeader) === null || _xhr_getResponseHeader1 === void 0 ? void 0 : _xhr_getResponseHeader1.call(xhr, "Content-Length")) || 0) || 0;
            };
            var check = ()=>{
                if (xhr.readyState >= 3 && hasData()) finish(()=>resolve({
                        size: expected()
                    }));
            };
            xhr.open("GET", url);
            xhr.timeout = 9e4;
            xhr.onreadystatechange = check;
            xhr.onprogress = check;
            xhr.onload = ()=>{
                if (done) return;
                if (hasData()) return finish(()=>resolve({
                        size: expected()
                    }));
                finish(()=>reject(new Problem(xhr.status === 404 || xhr.status === 403 ? EXPIRED_NOTE : xhr.status >= 400 && xhr.status < 500 ? "The instance refused the file (".concat(xhr.status, ").") : EMPTY_NOTE)));
            };
            xhr.onerror = ()=>finish(()=>reject(new Problem(UNREACHABLE_NOTE)));
            xhr.ontimeout = ()=>finish(()=>reject(new Problem("The instance took too long to start the file. Try again, or a lower quality.")));
            xhr.send();
        });
    }
    function downloadBlob(url, onPercent) {
        return new Promise((resolve, reject)=>{
            var xhr = new XMLHttpRequest();
            xhr.open("GET", url);
            xhr.responseType = "blob";
            xhr.timeout = 15 * 60 * 1e3;
            xhr.onprogress = (e)=>{
                if ((e === null || e === void 0 ? void 0 : e.lengthComputable) && e.total > 0) onPercent(Math.min(100, Math.round(e.loaded / e.total * 100)));
            };
            xhr.onload = ()=>xhr.status >= 200 && xhr.status < 300 && xhr.response ? resolve(xhr.response) : reject(new Problem(xhr.status === 404 || xhr.status === 403 ? EXPIRED_NOTE : xhr.status >= 500 ? EMPTY_NOTE : "The file couldn't be fetched (".concat(xhr.status, ")")));
            xhr.onerror = ()=>reject(new Problem(UNREACHABLE_NOTE));
            xhr.ontimeout = ()=>reject(new Problem("The download took too long"));
            xhr.send();
        });
    }
    function toBase64(blob) {
        return new Promise((resolve, reject)=>{
            var reader = new FileReader();
            reader.onload = ()=>{
                var _reader_result;
                var data = String((_reader_result = reader.result) !== null && _reader_result !== void 0 ? _reader_result : "");
                resolve(data.slice(data.indexOf(",") + 1));
            };
            reader.onerror = ()=>reject(new Problem("The file couldn't be read"));
            reader.readAsDataURL(blob);
        });
    }
    function saveWithSaveAs(item, onNote) {
        return _async_to_generator(function*() {
            var files = fileModule();
            var picker = find("pick", "keepLocalCopy", "saveDocuments");
            if (!(files === null || files === void 0 ? void 0 : files.writeFile) || typeof (picker === null || picker === void 0 ? void 0 : picker.saveDocuments) !== "function") throw new Problem('This version of the app has no way to save a file from a plugin. Use "Open or save" instead.');
            onNote("Downloading\u2026");
            var blob = yield downloadBlob(item.link, (p)=>onNote("Downloading… ".concat(p, "%")));
            try {
                var _files_getConstants;
                if (!blob.size) throw new Problem(EMPTY_NOTE);
                if (blob.size > MAX_COPY_BYTES) throw new Problem("That file is ".concat(Math.round(blob.size / 1048576), " MB, more than the ").concat(MAX_COPY_BYTES / 1048576, ' MB that can be saved from inside the app. Use "Open or save" instead.'));
                onNote("Preparing the file\u2026");
                var name = safeName(item.name, "download");
                var relative = "download-plugin/".concat(Date.now().toString(36), "/").concat(name);
                var written = yield files.writeFile("cache", relative, (yield toBase64(blob)), "base64");
                var cache = (_files_getConstants = files.getConstants) === null || _files_getConstants === void 0 ? void 0 : _files_getConstants.call(files).CacheDirPath;
                var path = typeof written === "string" && written.startsWith("/") ? written : "".concat(cache, "/").concat(relative);
                var uri = "file://".concat(path.split("/").map(encodeURIComponent).join("/"));
                try {
                    onNote("Choose where to save it\u2026");
                    var [saved] = yield picker.saveDocuments({
                        sourceUris: [
                            uri
                        ],
                        copy: true,
                        mimeType: mimeOf(name),
                        fileName: name
                    });
                    if (saved === null || saved === void 0 ? void 0 : saved.error) throw new Problem(String(saved.error));
                    return "Saved ".concat(name);
                } catch (e) {
                    var _picker_errorCodes;
                    var code = e === null || e === void 0 ? void 0 : e.code;
                    if (code === ((_picker_errorCodes = picker.errorCodes) === null || _picker_errorCodes === void 0 ? void 0 : _picker_errorCodes.OPERATION_CANCELED) || code === "OPERATION_CANCELED" || code === "DOCUMENT_PICKER_CANCELED") return "Cancelled";
                    throw e;
                } finally{
                    try {
                        Promise.resolve(files.removeFile("cache", relative)).catch(()=>{});
                    } catch (e) {}
                }
            } finally{
                try {
                    var _blob_close;
                    (_blob_close = blob.close) === null || _blob_close === void 0 ? void 0 : _blob_close.call(blob);
                } catch (e) {}
            }
        })();
    }
    function saveToPhone(item, kind, onNote) {
        return _async_to_generator(function*() {
            var video = kind === "video" && !/\.(mp3|ogg|wav|opus|m4a)$/i.test(item.name);
            var saver = video && store.saver !== "screen" ? find("downloadMediaAsset") : void 0;
            if (typeof (saver === null || saver === void 0 ? void 0 : saver.downloadMediaAsset) === "function") {
                onNote("Checking the file\u2026");
                yield probeStream(item.link);
                try {
                    onNote("Saving to your phone\u2026");
                    yield saver.downloadMediaAsset(item.link, 0);
                    return "Saved ".concat(safeName(item.name, "the video"), ". Look in your gallery or Downloads.");
                } catch (e) {
                    vendetta.logger.warn("Download: Discord's media saver failed, using the save screen", e);
                }
            }
            return saveWithSaveAs(item, onNote);
        })();
    }
    function history() {
        try {
            var list = JSON.parse(String(store.history || "[]"));
            return Array.isArray(list) ? list.filter((e)=>e && typeof e.url === "string" && typeof e.name === "string").map((e)=>({
                    url: e.url,
                    kind: kindOk(e.kind) ? e.kind : "video",
                    name: e.name
                })).slice(0, MAX_HISTORY) : [];
        } catch (e) {
            return [];
        }
    }
    var saveHistory = (list)=>{
        store.history = JSON.stringify(list.slice(0, MAX_HISTORY));
    };
    var remember = (entry)=>saveHistory([
            entry,
            ...history().filter((e)=>!(e.url === entry.url && e.kind === entry.kind))
        ]);
    var run = {
        phase: "idle",
        text: ""
    };
    var note = "";
    var listeners = /* @__PURE__ */ new Set();
    var changed = ()=>listeners.forEach((f)=>{
            try {
                f();
            } catch (e) {}
        });
    var setRun = (next)=>{
        run = next;
        note = "";
        changed();
    };
    var setNote = (text)=>{
        note = text;
        changed();
    };
    var currentChannel = ()=>{
        try {
            var _SelectedChannelStore_getChannelId;
            return (SelectedChannelStore === null || SelectedChannelStore === void 0 ? void 0 : (_SelectedChannelStore_getChannelId = SelectedChannelStore.getChannelId) === null || _SelectedChannelStore_getChannelId === void 0 ? void 0 : _SelectedChannelStore_getChannelId.call(SelectedChannelStore)) || void 0;
        } catch (e) {
            return void 0;
        }
    };
    var post = (channelId, content)=>messageUtil.sendMessage(channelId, {
            content,
            tts: false,
            invalidEmojis: [],
            validNonShortcutEmojis: []
        });
    var megabytes = (n)=>n >= 1048576 ? "".concat((n / 1048576).toFixed(1), " MB") : "".concat(Math.max(1, Math.round(n / 1024)), " KB");
    var copy = (text)=>{
        try {
            clipboard.setString(text);
        } catch (e) {
            vendetta.logger.warn("Download: couldn't copy", e);
        }
    };
    var toast = (text)=>{
        try {
            var _bunny_ui_toasts_showToast, _bunny_ui_toasts, _bunny_ui;
            (_bunny_ui = bunny.ui) === null || _bunny_ui === void 0 ? void 0 : (_bunny_ui_toasts = _bunny_ui.toasts) === null || _bunny_ui_toasts === void 0 ? void 0 : (_bunny_ui_toasts_showToast = _bunny_ui_toasts.showToast) === null || _bunny_ui_toasts_showToast === void 0 ? void 0 : _bunny_ui_toasts_showToast.call(_bunny_ui_toasts, text);
        } catch (e) {}
    };
    var open = (link)=>{
        try {
            RN.Linking.openURL(link);
        } catch (e) {
            vendetta.logger.warn("Download: couldn't open the link", e);
        }
    };
    var saving = false;
    function saveItem(item, kind) {
        return _async_to_generator(function*() {
            if (saving) return;
            saving = true;
            try {
                var message = yield saveToPhone(item, kind, setNote);
                setNote(message);
                toast(message);
            } catch (e) {
                var _e_message;
                var message1 = String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e);
                setNote(message1);
                toast(message1);
            } finally{
                saving = false;
                changed();
            }
        })();
    }
    function startFromSettings(rawUrl, kind) {
        return _async_to_generator(function*() {
            if (run.phase === "working") return;
            var { url } = parseInput(rawUrl);
            if (!url) return setRun({
                phase: "failed",
                text: "Paste a link that starts with http:// or https://"
            });
            if (isSpotify(url)) return setRun({
                phase: "failed",
                text: SPOTIFY_NOTE
            });
            setRun({
                phase: "working",
                text: "Asking the instance\u2026"
            });
            try {
                var results = yield fetchFile(url, kind);
                remember({
                    url,
                    kind,
                    name: results[0].name
                });
                setRun({
                    phase: "done",
                    text: results.length > 1 ? "".concat(results.length, " files") : results[0].name,
                    results,
                    kind
                });
                if (store.auto === "save") for (var item of results)yield saveItem(item, kind);
            } catch (e) {
                var _e_message;
                setRun({
                    phase: "failed",
                    text: String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e)
                });
            }
        })();
    }
    function Button(param) {
        var { label, onPress, disabled, wide } = param;
        return /* @__PURE__ */ React.createElement(RN.Pressable, {
            accessibilityRole: "button",
            accessibilityLabel: label,
            disabled,
            onPress,
            hitSlop: 8,
            style: {
                alignSelf: wide ? "stretch" : "flex-start",
                alignItems: "center",
                paddingVertical: wide ? 12 : 4,
                paddingHorizontal: 12,
                borderRadius: wide ? 8 : 6,
                backgroundColor: wide ? "#5865f2" : "#4e5058",
                opacity: disabled ? 0.4 : 1
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#fff",
                fontSize: wide ? 16 : 13,
                fontWeight: "600"
            }
        }, label));
    }
    function Field(param) {
        var { label, value, onChange, note: hint, secret } = param;
        var [text, setText] = React.useState(value);
        var mine = React.useRef(value);
        React.useEffect(()=>{
            if (value !== mine.current) {
                mine.current = value;
                setText(value);
            }
        }, [
            value
        ]);
        var Input = TextInput;
        return /* @__PURE__ */ React.createElement(Stack, {
            spacing: 4
        }, /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/semibold"
        }, label), secret ? /* @__PURE__ */ React.createElement(RN.TextInput, {
            value: text,
            secureTextEntry: true,
            autoCapitalize: "none",
            autoCorrect: false,
            placeholderTextColor: "#949ba4",
            style: {
                color: "#f2f3f5",
                backgroundColor: "#1e1f22",
                borderRadius: 8,
                padding: 10
            },
            onChangeText: (v)=>{
                mine.current = v;
                setText(v);
                onChange(v);
            }
        }) : /* @__PURE__ */ React.createElement(Input, {
            value: text,
            onChange: (v)=>{
                var next = typeof v === "string" ? v : String(v !== null && v !== void 0 ? v : "");
                mine.current = next;
                setText(next);
                onChange(next);
            }
        }), hint ? /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/medium"
        }, hint) : null, /* @__PURE__ */ React.createElement(Button, {
            label: "Clear",
            disabled: !text,
            onPress: ()=>{
                mine.current = "";
                setText("");
                onChange("");
            }
        }));
    }
    function Settings() {
        var _run_results;
        vendetta.storage.useProxy(store);
        var [, redraw] = React.useState(0);
        var [link, setLink] = React.useState("");
        var [check, setCheck] = React.useState("");
        React.useEffect(()=>{
            var f = ()=>redraw((n)=>n + 1);
            listeners.add(f);
            return ()=>{
                listeners.delete(f);
            };
        }, []);
        var kind = currentKind();
        var list = history();
        var working = run.phase === "working";
        var _run_results_length;
        var many = ((_run_results_length = (_run_results = run.results) === null || _run_results === void 0 ? void 0 : _run_results.length) !== null && _run_results_length !== void 0 ? _run_results_length : 0) > 1;
        var _store_server, _store_key;
        return /* @__PURE__ */ React.createElement(RN.ScrollView, {
            contentContainerStyle: {
                padding: 16
            },
            keyboardShouldPersistTaps: "handled"
        }, /* @__PURE__ */ React.createElement(Stack, {
            spacing: 16
        }, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Download (".concat(BUILD, ")")
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Gets a file for a video or audio link",
            subLabel: "It asks a cobalt instance (an open-source download service) that you choose below, then you can save the file on your phone. Your Discord account token is never used."
        })), /* @__PURE__ */ React.createElement(Stack, {
            spacing: 12
        }, /* @__PURE__ */ React.createElement(Field, {
            label: "Link",
            value: link,
            onChange: setLink
        }), /* @__PURE__ */ React.createElement(Button, {
            label: "Paste",
            onPress: ()=>_async_to_generator(function*() {
                    try {
                        var t = yield clipboard.getString();
                        if (t) setLink(parseInput(t).url || String(t).trim());
                    } catch (e) {}
                })()
        })), /* @__PURE__ */ React.createElement(Choice, {
            title: "Format",
            value: kind,
            options: KINDS,
            onPick: (v)=>{
                store.kind = v;
            }
        }), kind === "video" ? /* @__PURE__ */ React.createElement(Choice, {
            title: "Video quality",
            value: QUALITIES.some((param)=>{
                var [q] = param;
                return q === store.quality;
            }) ? String(store.quality) : "1080",
            options: QUALITIES,
            onPick: (v)=>{
                store.quality = v;
            }
        }) : null, /* @__PURE__ */ React.createElement(Choice, {
            title: "Where videos are saved",
            value: store.saver === "screen" ? "screen" : "gallery",
            options: SAVERS,
            onPick: (v)=>{
                store.saver = v;
            }
        }), /* @__PURE__ */ React.createElement(Choice, {
            title: "When the file is ready",
            value: store.auto === "save" ? "save" : "buttons",
            options: AFTER,
            onPick: (v)=>{
                store.auto = v;
            }
        }), /* @__PURE__ */ React.createElement(Button, {
            wide: true,
            label: working ? "Working\u2026" : "Download",
            disabled: working || saving,
            onPress: ()=>{
                var parsed = parseInput(link);
                var _parsed_kind;
                startFromSettings(link, (_parsed_kind = parsed.kind) !== null && _parsed_kind !== void 0 ? _parsed_kind : kind);
            }
        }), run.phase !== "idle" ? /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: run.phase === "done" ? "Ready" : run.phase === "failed" ? "It didn't work" : "Working"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: run.text
        }), note ? /* @__PURE__ */ React.createElement(TableRow, {
            label: note
        }) : null, run.phase === "done" && run.results ? run.results.map((r, n)=>/* @__PURE__ */ React.createElement(React.Fragment, {
                key: r.link
            }, /* @__PURE__ */ React.createElement(TableRow, {
                label: many ? "Save to phone: ".concat(r.name) : "Save to phone",
                subLabel: n === 0 && !note ? run.kind === "video" ? store.saver === "screen" ? "Opens Android's save screen" : "Saves the video to your gallery" : "Opens Android's save screen" : void 0,
                onPress: ()=>{
                    var _run_kind;
                    saveItem(r, (_run_kind = run.kind) !== null && _run_kind !== void 0 ? _run_kind : kind);
                }
            }), /* @__PURE__ */ React.createElement(TableRow, {
                label: many ? "Check the file: ".concat(r.name) : "Check the file",
                subLabel: n === 0 ? "Makes sure the link really has a file (not 0 bytes)" : void 0,
                onPress: ()=>_async_to_generator(function*() {
                        setNote("Checking the file\u2026");
                        try {
                            var { size } = yield probeStream(r.link);
                            setNote("The file is there".concat(size ? " (about ".concat(megabytes(size), ")") : "", "."));
                        } catch (e) {
                            var _e_message;
                            setNote(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
                        }
                    })()
            }), /* @__PURE__ */ React.createElement(TableRow, {
                label: many ? "Copy link: ".concat(r.name) : "Copy link",
                subLabel: n === 0 ? "The link stops working after a short while" : void 0,
                onPress: ()=>{
                    copy(r.link);
                    toast("Link copied");
                }
            }), /* @__PURE__ */ React.createElement(TableRow, {
                label: many ? "Send to the chat I was last in: ".concat(r.name) : "Send link to the chat I was last in",
                subLabel: currentChannel() ? void 0 : "Open a chat first",
                onPress: ()=>{
                    var id = currentChannel();
                    if (id) {
                        post(id, r.link);
                        toast("Sent");
                    }
                }
            }), /* @__PURE__ */ React.createElement(TableRow, {
                label: many ? "Open in browser: ".concat(r.name) : "Open in browser",
                onPress: ()=>open(r.link)
            }))) : null) : null, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Recent"
        }, list.length === 0 ? /* @__PURE__ */ React.createElement(TableRow, {
            label: "Nothing yet"
        }) : list.map((e)=>/* @__PURE__ */ React.createElement(TableRow, {
                key: "".concat(e.kind, "|").concat(e.url),
                label: e.name,
                subLabel: "".concat(e.url, "\nTap to fill this in again"),
                onPress: ()=>{
                    setLink(e.url);
                    store.kind = e.kind;
                }
            })), list.length ? /* @__PURE__ */ React.createElement(TableRow, {
            label: "Clear the list",
            onPress: ()=>saveHistory([])
        }) : null), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Instance"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "A cobalt instance does the downloading",
            subLabel: "Use one you run yourself, or one whose owner lets apps use it (the public api.cobalt.tools doesn't). If it asks for a key, type it below."
        })), /* @__PURE__ */ React.createElement(Stack, {
            spacing: 12
        }, /* @__PURE__ */ React.createElement(Field, {
            label: "Instance address",
            value: String((_store_server = store.server) !== null && _store_server !== void 0 ? _store_server : ""),
            onChange: (v)=>{
                store.server = v;
                setCheck("");
            },
            note: "The API address, for example http://12.34.56.78:25565 or https://cobalt-api.example.com"
        }), /* @__PURE__ */ React.createElement(Field, {
            secret: true,
            label: "API key (only if the instance gave you one)",
            value: String((_store_key = store.key) !== null && _store_key !== void 0 ? _store_key : ""),
            onChange: (v)=>{
                store.key = v;
                setCheck("");
            }
        })), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Connection"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Test the connection",
            subLabel: check || void 0,
            onPress: ()=>_async_to_generator(function*() {
                    setCheck("Checking\u2026");
                    try {
                        setCheck((yield probe()));
                    } catch (e) {
                        var _e_message;
                        setCheck(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
                    }
                })()
        })), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "In chat"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "/download link [format] [post]",
            subLabel: "Type it in any chat. The format can be mp4, mp3, ogg, wav or opus, for example: /download https://youtu.be/\u2026 mp3. The file is saved on your phone. Set post to true to post the link in the chat instead (it works for only a short while)."
        }))));
    }
    var ReactComponent = React.Component;
    var Guard = /*#__PURE__*/ function(ReactComponent) {
        "use strict";
        _inherits(Guard, ReactComponent);
        function Guard() {
            _class_call_check(this, Guard);
            var _this;
            _this = _call_super(this, Guard, arguments);
            __publicField(_this, "state", {
                error: null
            });
            return _this;
        }
        _create_class(Guard, [
            {
                key: "render",
                value: function render() {
                    var { error } = this.state;
                    if (!error) return this.props.children;
                    var _error_name, _error_message, _error_stack;
                    var text = "".concat((_error_name = error === null || error === void 0 ? void 0 : error.name) !== null && _error_name !== void 0 ? _error_name : "Error", ": ").concat((_error_message = error === null || error === void 0 ? void 0 : error.message) !== null && _error_message !== void 0 ? _error_message : error, "\n\n").concat(String((_error_stack = error === null || error === void 0 ? void 0 : error.stack) !== null && _error_stack !== void 0 ? _error_stack : "").split("\n").slice(0, 12).join("\n"));
                    return /* @__PURE__ */ React.createElement(RN.ScrollView, {
                        contentContainerStyle: {
                            padding: 16
                        }
                    }, /* @__PURE__ */ React.createElement(Stack, {
                        spacing: 12
                    }, /* @__PURE__ */ React.createElement(Text, {
                        variant: "heading-lg/bold"
                    }, "Download's settings hit a problem"), /* @__PURE__ */ React.createElement(Text, {
                        variant: "text-sm/medium",
                        selectable: true
                    }, text), /* @__PURE__ */ React.createElement(TableRowGroup, {
                        title: "Try this"
                    }, /* @__PURE__ */ React.createElement(TableRow, {
                        label: "Open the settings again",
                        onPress: ()=>this.setState({
                                error: null
                            })
                    }))));
                }
            }
        ], [
            {
                key: "getDerivedStateFromError",
                value: function getDerivedStateFromError(error) {
                    return {
                        error
                    };
                }
            }
        ]);
        return Guard;
    }(ReactComponent);
    var unregister;
    var unloaded = false;
    function slash(args, ctx) {
        return _async_to_generator(function*() {
            var _ctx_channel;
            var _ctx_channel_id;
            var channelId = (_ctx_channel_id = ctx === null || ctx === void 0 ? void 0 : (_ctx_channel = ctx.channel) === null || _ctx_channel === void 0 ? void 0 : _ctx_channel.id) !== null && _ctx_channel_id !== void 0 ? _ctx_channel_id : currentChannel();
            var say = (text)=>{
                try {
                    messageUtil.sendBotMessage(channelId, text);
                } catch (e) {
                    vendetta.logger.warn("Download: couldn't show a message", e);
                }
            };
            var value = (name)=>{
                var _args_find, _args_find1;
                return args === null || args === void 0 ? void 0 : (_args_find1 = args.find) === null || _args_find1 === void 0 ? void 0 : (_args_find = _args_find1.call(args, (a)=>(a === null || a === void 0 ? void 0 : a.name) === name)) === null || _args_find === void 0 ? void 0 : _args_find.value;
            };
            var _value, _value1;
            var parsed = parseInput("".concat((_value = value("link")) !== null && _value !== void 0 ? _value : "", " ").concat((_value1 = value("format")) !== null && _value1 !== void 0 ? _value1 : ""));
            var _value2, _kindOf, _ref;
            var wanted = (_ref = (_kindOf = kindOf(String((_value2 = value("format")) !== null && _value2 !== void 0 ? _value2 : "").trim())) !== null && _kindOf !== void 0 ? _kindOf : parsed.kind) !== null && _ref !== void 0 ? _ref : currentKind();
            var posting = value("post") === true || String(value("post")).toLowerCase() === "true";
            if (!parsed.url) return say("Add a link that starts with http:// or https://, for example `/download https://youtu.be/\u2026 mp3`");
            if (isSpotify(parsed.url)) return say(SPOTIFY_NOTE);
            say(posting ? "Getting the link\u2026 I'll post it here when it's ready." : "Getting the file\u2026 it will be saved on your phone.");
            try {
                var results = yield fetchFile(parsed.url, wanted);
                remember({
                    url: parsed.url,
                    kind: wanted,
                    name: results[0].name
                });
                if (unloaded) return;
                if (posting) {
                    say("Posting the link. It only works for a short while.");
                    return {
                        content: results.map((r)=>r.link).join("\n"),
                        tts: false,
                        invalidEmojis: [],
                        validNonShortcutEmojis: []
                    };
                }
                for (var item of results){
                    try {
                        say((yield saveToPhone(item, wanted, ()=>{})));
                    } catch (e) {
                        var _e_message;
                        say("Couldn't save ".concat(item.name, ": ").concat(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e)));
                    }
                }
            } catch (e) {
                var _e_message1;
                if (!unloaded) say("Download didn't work: ".concat(String((_e_message1 = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message1 !== void 0 ? _e_message1 : e)));
            }
        })();
    }
    var index_default = {
        onLoad () {
            unloaded = false;
            if (store.kind === void 0) store.kind = "video";
            try {
                unregister = bunny.api.commands.registerCommand({
                    name: "download",
                    description: "Download a video or audio from a link and save it on your phone",
                    options: [
                        {
                            name: "link",
                            description: "The link to download",
                            type: 3,
                            required: true
                        },
                        {
                            name: "format",
                            description: "mp4, mp3, ogg, wav or opus (default: your setting)",
                            type: 3,
                            required: false
                        },
                        {
                            name: "post",
                            description: "True to post the link in the chat instead of saving the file",
                            type: 5,
                            required: false
                        }
                    ],
                    execute: slash
                });
            } catch (e) {
                vendetta.logger.error("Download couldn't add its /download command", e);
            }
        },
        onUnload () {
            unloaded = true;
            try {
                unregister === null || unregister === void 0 ? void 0 : unregister();
            } catch (e) {}
            unregister = void 0;
            listeners.clear();
        },
        settings: ()=>{
            var View = Guard;
            return /* @__PURE__ */ React.createElement(View, null, /* @__PURE__ */ React.createElement(Settings, null));
        }
    };
    return __toCommonJS(index_exports);
})();

return download;})()