export const templates = {'template.html': (() => { function root(env, context, frame, runtime, cb) {
var lineno = 0;
var colno = 0;
var output = "";
try {
var parentTemplate = null;
output += "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <title>\n      ";
output += runtime.suppressValue((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint"))),"props")),"http://schema.org/name")?runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint"))),"props")),"http://schema.org/name")),"fwd")),0)),"value"):""), env.opts.autoescape);
output += "\n    </title>\n    <style>\n      *,\n      *::before,\n      *::after {\n        box-sizing: border-box;\n      }\n\n      body {\n        font-family: Arial, Helvetica, sans-serif;\n        font-size: 1vw;\n        margin: 0;\n        background: #f5f5f5;\n      }\n\n      .landing-shell {\n        min-height: 100vh;\n        padding: 0 0 48px;\n      }\n\n      .root-entity .entity-header-row {\n        position: static;\n        padding-right: 15px;\n      }\n\n      h3 {\n        font-size: 0.6em;\n        line-height: 0;\n        margin-bottom: 4px;\n        margin-top: 2em;\n      }\n\n      h2.id {\n        font-size: 0.5em;\n        margin-top: 1.25em;\n        font-weight: lighter;\n      }\n      .long {\n        overflow: scroll;\n        max-height: 10em;\n      }\n      .entity {\n        display: none;\n        position: fixed;\n        inset: 0;\n        width: 100%;\n        z-index: 3000;\n        padding: 2vh 3.5vw;\n        overflow: auto;\n        background: rgba(0, 0, 0, 0.45);\n      }\n      .entity:target {\n        display: block;\n      }\n\n      .entity-panel {\n        background: #fff;\n        min-height: 96vh;\n        max-width: 1800px;\n        margin: 0 auto;\n        overflow-x: hidden;\n        box-shadow: 0 10px 26px rgba(17, 17, 17, 0.14);\n      }\n\n      .entity a:not(.entity-close) {\n        text-decoration: underline dotted 2px;\n        line-height: 2em;\n        text-underline-offset: 5px;\n        color: #000;\n      }\n\n      .entity-grid {\n        margin: 0px auto;\n        display: flex;\n        flex-direction: column;\n        gap: 0px;\n        width: 100%;\n      }\n\n      /*  .roots {\n        margin-bottom: 100vh; /* Adds a whole screen of blank space \n    }\n        */\n\n      .entity:target {\n        display: block;\n      }\n\n      span.type {\n        padding: 0px 5px;\n        margin-right: 5px;\n        font-size: 0.6em;\n        font-weight: lighter;\n        display: inline-block;\n      }\n\n      span.type::after {\n        content: \"\\a\";\n        white-space: pre;\n      }\n\n      .entity-meta-row {\n        display: flex;\n        flex-wrap: wrap;\n        justify-content: center;\n        align-items: center;\n        gap: 8px;\n        margin-top: 8px;\n      }\n\n      .entity-identifier {\n        font-size: 0.55em;\n        font-weight: 400;\n        opacity: 0.9;\n      }\n\n      .entity-header-row span.type::after {\n        content: \"\";\n      }\n\n      span.info a {\n        text-decoration: none;\n        font-size: 0.9em;\n      }\n\n      .button-left,\n      .button-right {\n        margin-bottom: 10px;\n        padding: 2px 10px;\n        padding: 0;\n        cursor: pointer;\n        display: inline-flex;\n        align-items: center;\n        gap: 5px;\n      }\n\n      .button-left:hover,\n      .button-right:hover {\n        color: #4e4e4e;\n      }\n\n      .button-left a::before {\n        content: \"⏴\";\n        font-size: 1.2em;\n      }\n\n      .button-right a::after {\n        content: \"⏵\";\n        font-size: 1.2em;\n      }\n\n      .button-left a,\n      .button-right a {\n        text-decoration: underline dotted 2px;\n        line-height: 2em;\n        text-underline-offset: 5px;\n        transition: all 0.3s ease-in;\n        color: #000000;\n      }\n\n      .button-left a:hover,\n      .button-right a:hover {\n        color: #4e4e4e;\n      }\n\n      .property-grid {\n        margin: 0px auto;\n        display: flex;\n        flex-direction: column;\n        gap: 0px;\n\n        width: 60%;\n      }\n\n      .property-row {\n        display: flex;\n        justify-content: center;\n        align-items: center;\n        padding: 15px 50px;\n      }\n\n      .property-row a {\n        text-decoration: underline dotted 2px;\n        line-height: 2em;\n        text-underline-offset: 5px;\n        transition: all 0.3s ease-in;\n        color: #000000;\n      }\n\n      .entity-header-row {\n        width: 100%;\n        box-sizing: border-box;\n        padding: 15px;\n        padding-right: 72px;\n        padding-bottom: 25px;\n        background-color: rgb(0, 0, 0);\n        color: #fff;\n        font-size: 2em;\n        font-weight: bold;\n        text-align: center;\n        position: sticky;\n        top: 0;\n        z-index: 2;\n      }\n\n      .entity-header-row .entity-close {\n        position: absolute;\n        top: 12px;\n        right: 16px;\n        color: #111;\n        text-decoration: none;\n        font-size: 18px;\n        font-weight: 700;\n        line-height: 1;\n        border: 1px solid #aebbb5;\n        background: #fff;\n        border-radius: 999px;\n        width: 34px;\n        height: 34px;\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        padding: 0;\n        z-index: 5;\n      }\n\n      .entity-header-row .entity-close:hover {\n        background: #f2f2f2;\n        border-color: #8f9c96;\n      }\n\n      .entity-header-row .entity-close:focus-visible {\n        outline: 2px solid #111;\n        outline-offset: 2px;\n      }\n\n      .entity-header-row h2 {\n        align-items: center;\n        text-align: center;\n        line-height: 1.1em;\n        margin-bottom: 0px;\n        justify-content: center; /* Center horizontally */\n        font-size: 0.72em;\n      }\n\n      .entity-header-row .info {\n        text-decoration: none;\n        font-size: 0.75em;\n      }\n\n      .entity-header-row a {\n        color: #fff;\n        text-decoration: none;\n        font-size: 0.5em;\n        font-weight: bold;\n        line-height: 1.25;\n        margin-top: 0;\n        padding-top: 0;\n        text-decoration: underline dotted 2px;\n        text-underline-offset: 5px;\n      }\n\n      .entity-header-row p {\n        font-size: 0.6em;\n        display: inline;\n      }\n\n      .property-header-row {\n        display: flex;\n        justify-content: left; /* Center horizontally */\n        align-items: center;\n        text-align: center;\n        padding: 25px 50px;\n        margin-top: 20px;\n        border-radius: 10px 10px 0 0;\n        background-color: rgb(0, 0, 0);\n        color: #fff;\n        font-size: 1.5vw;\n        font-weight: bold;\n        text-transform: capitalize;\n      }\n      .property-row:nth-child(odd) {\n        background-color: #f9fbf9;\n      }\n\n      .property-row:nth-child(even) {\n        height: 20%;\n        background-color: #f0f0ee;\n      }\n\n      .property-row:last-child {\n        margin-bottom: 25px;\n      }\n\n      .property-name {\n        flex: 1;\n        font-weight: bold;\n      }\n      .property-name a {\n        color: #000000;\n        text-decoration: none;\n        transition: all 0.2s ease-in;\n        font-size: 1em;\n      }\n\n      .property-name a:hover {\n        color: #000000;\n      }\n\n      .property-value {\n        flex: 2;\n        gap: 5px;\n        align-items: left;\n      }\n\n      .section_head {\n        width: 100%;\n        display: flex;\n        padding: 5px 0px;\n        background-color: #6c6a6a;\n      }\n\n      .section_head h2 {\n        width: 60%;\n        margin: 0 auto;\n        font-size: 1.5em;\n        color: #fff;\n      }\n\n      .browse {\n        display: flex;\n        flex-direction: column;\n        width: 60%;\n        margin: 0 auto;\n        justify-content: center;\n        align-items: center;\n        margin-bottom: 20px;\n        margin-top: 10px;\n      }\n      .browse nav {\n        width: 100%;\n        padding-top: 10px;\n      }\n\n      .browse p {\n        display: inline;\n        margin: 0.5em 0 0 5px;\n      }\n\n      .find_button {\n        background-color: #000000;\n        color: white !important;\n        padding: 14px 25px;\n        text-align: center;\n        border-radius: 4px;\n        text-decoration: none !important;\n        display: inline-block;\n        margin-left: 5px;\n      }\n\n      .centered-files {\n        display: flex;\n        justify-content: center;\n        align-items: center;\n        flex-direction: column;\n        width: 100vw;\n      }\n\n      .centered-files a {\n        display: block;\n        margin-top: 25px;\n        margin-bottom: 25px;\n      }\n\n      select {\n        all: unset;\n        max-width: 35%;\n        line-height: 1.5em;\n        padding: 0.5em 3.5em 0.5em 1em;\n        border-bottom: 1px solid #4e4e4e;\n        background-color: #f1f1f1;\n\n        /*This is the arrow */\n        background-image:\n          linear-gradient(45deg, transparent 50%, rgb(111, 111, 111) 50%),\n          linear-gradient(135deg, rgb(111, 111, 111) 50%, transparent 50%);\n        background-position:\n          calc(100% - 20px) calc(1em + 0px),\n          calc(100% - 15px) calc(1em + 0px),\n          100% 0;\n        background-size:\n          5px 5px,\n          5px 5px,\n          2.5em 2.5em;\n        background-repeat: no-repeat;\n      }\n\n      .drop-down {\n        display: none;\n        position: static;\n        top: 0;\n        width: 100%;\n        z-index: 1000;\n        padding: 0px;\n        scroll-margin-top: 600px;\n      }\n\n      .drop-down:target {\n        display: block;\n      }\n\n      .drop-down a {\n        text-decoration: underline dotted 2px;\n        line-height: 2em;\n        text-underline-offset: 5px;\n        color: #000;\n      }\n\n      /* Browse by type: a card like the property tables in the entity panels */\n      .type-list {\n        width: 100%;\n        margin-top: 20px;\n        background: #fff;\n        border-radius: 10px;\n        overflow: hidden;\n        box-shadow: 0 10px 26px rgba(17, 17, 17, 0.14);\n      }\n      .type-list h2 {\n        margin: 0;\n        padding: 25px 50px;\n        background-color: #000;\n        color: #fff;\n        font-size: 1.5vw;\n      }\n      .type-list-total {\n        font-weight: normal;\n      }\n      .type-list h2 {\n        position: relative;\n        padding-right: 72px;\n      }\n      .type-list .type-list-close {\n        position: absolute;\n        top: 50%;\n        right: 16px;\n        transform: translateY(-50%);\n        width: 34px;\n        height: 34px;\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        border-radius: 999px;\n        border: 1px solid #aebbb5;\n        background: #fff;\n        color: #111;\n        font-size: 18px;\n        line-height: 1;\n        text-decoration: none;\n      }\n      .type-list .type-list-close:hover {\n        background: #f2f2f2;\n      }\n\n      /* Browse by type: a disclosure of links, which works without scripting */\n      .nav {\n        display: flex;\n        flex-wrap: wrap;\n        justify-content: center;\n        align-items: flex-start;\n        gap: 8px;\n      }\n      .type-nav {\n        display: inline-block;\n        min-width: 16em;\n        text-align: left;\n      }\n      .type-nav summary {\n        cursor: pointer;\n        list-style: none;\n        line-height: 1.5em;\n        padding: 0.5em 3.5em 0.5em 1em;\n        border-bottom: 1px solid #4e4e4e;\n        background-color: #f1f1f1;\n        position: relative;\n      }\n      .type-nav summary::-webkit-details-marker {\n        display: none;\n      }\n      .type-nav summary::after {\n        content: \"▾\";\n        position: absolute;\n        right: 1em;\n        color: #6f6f6f;\n      }\n      .type-nav[open] summary::after {\n        content: \"▴\";\n      }\n      .type-nav ul {\n        list-style: none;\n        margin: 0;\n        padding: 6px 0;\n        background: #fff;\n        box-shadow: 0 6px 16px rgba(17, 17, 17, 0.14);\n        max-height: 50vh;\n        overflow-y: auto;\n      }\n      .type-nav li a {\n        display: block;\n        padding: 4px 1em;\n        color: #000;\n        text-decoration: none;\n      }\n      .type-nav li a:hover {\n        background: #f0f0ee;\n      }\n      .type-nav-count {\n        color: #6f6f6f;\n      }\n      .type-list-filter {\n        display: flex;\n        align-items: center;\n        gap: 12px;\n        padding: 15px 50px;\n        background-color: #f0f0ee;\n        border-bottom: 1px solid #ddd;\n      }\n      .type-list-filter label {\n        font-weight: bold;\n      }\n      .type-list-filter input {\n        flex: 1;\n        font: inherit;\n        padding: 0.5em 1em;\n        border: none;\n        border-bottom: 1px solid #4e4e4e;\n        background-color: #fff;\n      }\n      .type-list .long {\n        max-height: 60vh;\n        overflow-y: auto;\n      }\n      .type-list .long > div,\n      .type-list .short > div {\n        padding: 8px 50px;\n      }\n      .type-list .long > div:nth-child(odd),\n      .type-list .short > div:nth-child(odd) {\n        background-color: #f9fbf9;\n      }\n      .type-list .long > div:nth-child(even),\n      .type-list .short > div:nth-child(even) {\n        background-color: #f0f0ee;\n      }\n\n      iframe {\n        background-color: #f5f5f5;\n        border: none;\n        padding: 35px;\n      }\n\n      .home-link {\n        font-size: 0.5em !important;\n      }\n\n      .home-link a {\n        font-weight: 100 !important;\n        font-size: 14px !important;\n      }\n      /*-- this is a test comment*/\n\n      /*.property-value button {\n    margin-bottom: 5px;\n    padding: 2px 10px;\n    border: none;\n    border-bottom: dotted 2px;\n    cursor: pointer;\n    transition: all .2s ease-in;\n    color: #000000;\n}\n\n.property-value button a {\n    text-decoration: none;\n    font-weight: bold;\n    color: #000000;\n}\n\n.property-value button a:hover {\n    color: #4e4e4e; \n} */\n    </style>\n\n    <script>\n      // Filter a long list as the user types. The input, the count and the list (.long) share a\n      // container: the nearest .filterable, or the input's parent.\n      function search(input) {\n        var scope = input.closest(\".filterable\") || input.parentNode;\n        var items = scope.querySelector(\".long\").children;\n        var filter = input.value.toUpperCase();\n        var found = 0;\n        for (var i = 0; i < items.length; i++) {\n          var match = (items[i].textContent || \"\").toUpperCase().indexOf(filter) > -1;\n          items[i].style.display = match ? \"\" : \"none\";\n          if (match) found++;\n        }\n        scope.querySelector(\".count\").innerText = `(${found} / ${items.length})`;\n      }\n\n      // The root data entity is the page itself; every other entity is an overlay (.entity, shown by\n      // :target). Closing an overlay goes back to whatever was underneath it (the root page, or a\n      // browse-by-type list), so the page keeps its place.\n      document.addEventListener(\"DOMContentLoaded\", function () {\n        var baseHash = \"\";\n        function overlayFor(hash) {\n          if (!hash || hash.length < 2) return null;\n          var el = document.getElementById(hash.slice(1));\n          return el && el.classList.contains(\"entity\") ? el : null;\n        }\n        function remember() {\n          if (!overlayFor(window.location.hash)) baseHash = window.location.hash;\n        }\n        function closeOverlay() {\n          // An id that isn't in the page clears :target without scrolling\n          window.location.hash = baseHash || \"#_\";\n        }\n        remember();\n        window.addEventListener(\"hashchange\", remember);\n\n        document.querySelectorAll(\".entity\").forEach(function (overlay) {\n          overlay.addEventListener(\"click\", function (event) {\n            if (event.target.closest(\".entity-close\")) {\n              event.preventDefault();\n              closeOverlay();\n            } else if (!event.target.closest(\".entity-panel\")) {\n              closeOverlay();\n            }\n          });\n        });\n        document.addEventListener(\"keydown\", function (event) {\n          if (event.key === \"Escape\" && overlayFor(window.location.hash)) closeOverlay();\n        });\n      });\n    </script>\n    <!-- Everything works without scripting except filtering long lists: hide the filter boxes then -->\n    <noscript>\n      <style>\n        .type-list-filter,\n        .property-value > input,\n        .property-value > .count {\n          display: none;\n        }\n      </style>\n    </noscript>\n  </head>\n\n  <body>";
var macro_t_1 = runtime.makeMacro(
["url"], 
[], 
function (l_url, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("url", l_url);
var t_2 = "";if(l_url) {
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),l_url)) {
t_2 += "\n          <a\n            href=\"#";
t_2 += runtime.suppressValue(l_url, env.opts.autoescape);
t_2 += "\"\n            title=\"See definiton for ";
t_2 += runtime.suppressValue(l_url, env.opts.autoescape);
t_2 += " in this RO-Crate\"\n          >\n            ⓘ\n          </a>\n        ";
;
}
else {
t_2 += "\n          <a\n            href=\"";
t_2 += runtime.suppressValue(l_url, env.opts.autoescape);
t_2 += "\"\n            title=\"Look up definiton for ";
t_2 += runtime.suppressValue(l_url, env.opts.autoescape);
t_2 += "\"\n            target=\"_blank\"\n          >\n            ⓘ\n          </a>";
;
}
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_2);
});
context.addExport("infoLink");
context.setVariable("infoLink", macro_t_1);
var macro_t_3 = runtime.makeMacro(
["propData"], 
[], 
function (l_propData, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("propData", l_propData);
var t_4 = "";t_4 += "\n      ";
t_4 += runtime.suppressValue(env.getFilter("replace").call(context, runtime.memberLookup((l_propData),"label"),/.*:/,""), env.opts.autoescape);
t_4 += "\n      ";
t_4 += runtime.suppressValue((lineno = 685, colno = 17, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "infoLink"), "infoLink", context, [runtime.memberLookup((l_propData),"url")])), env.opts.autoescape);
;
frame = callerFrame;
return new runtime.SafeString(t_4);
});
context.addExport("diplayLabel");
context.setVariable("diplayLabel", macro_t_3);
var macro_t_5 = runtime.makeMacro(
["url"], 
[], 
function (l_url, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("url", l_url);
var t_6 = "";if(l_url) {
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),l_url)) {
t_6 += "\n          <span class=\"info\"><a href=\"#";
t_6 += runtime.suppressValue(l_url, env.opts.autoescape);
t_6 += "\">ⓘ</a></span>";
;
}
else {
t_6 += "\n          <span class=\"info\"> <a href=\"";
t_6 += runtime.suppressValue(l_url, env.opts.autoescape);
t_6 += "\" target=\"_blank\">ⓘ</a></span>";
;
}
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_6);
});
context.addExport("infoLink");
context.setVariable("infoLink", macro_t_5);
var macro_t_7 = runtime.makeMacro(
["prop", "propData"], 
[], 
function (l_prop, l_propData, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("prop", l_prop);
frame.set("propData", l_propData);
var t_8 = "";t_8 += "\n      <div class=\"property-row\">\n        <div class=\"property-name\">";
t_8 += runtime.suppressValue((lineno = 701, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "diplayLabel"), "diplayLabel", context, [l_propData])), env.opts.autoescape);
t_8 += "</div>\n        <div class=\"property-value\">";
var t_9;
t_9 = runtime.memberLookup((runtime.memberLookup((l_propData),"fwd")),"length") + runtime.memberLookup((runtime.memberLookup((l_propData),"rev")),"length") > 9;
frame.set("isLong", t_9, true);
if(frame.topLevel) {
context.setVariable("isLong", t_9);
}
if(frame.topLevel) {
context.addExport("isLong", t_9);
}
if(runtime.contextOrFrameLookup(context, frame, "isLong")) {
t_8 += "\n            <input class=\"border\" onkeyup=\"res = search(this)\" />\n            <span class=\"count\">\n              (";
t_8 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((l_propData),"fwd")),"length") + runtime.memberLookup((runtime.memberLookup((l_propData),"rev")),"length"), env.opts.autoescape);
t_8 += " /\n              ";
t_8 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((l_propData),"fwd")),"length") + runtime.memberLookup((runtime.memberLookup((l_propData),"rev")),"length"), env.opts.autoescape);
t_8 += ")</span\n            >";
;
}
t_8 += "\n          <div class=\"";
t_8 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "isLong")?"long":"short"), env.opts.autoescape);
t_8 += "\">";
frame = frame.push();
var t_12 = runtime.memberLookup((l_propData),"fwd");
if(t_12) {t_12 = runtime.fromIterator(t_12);
var t_11 = t_12.length;
for(var t_10=0; t_10 < t_12.length; t_10++) {
var t_13 = t_12[t_10];
frame.set("val", t_13);
frame.set("loop.index", t_10 + 1);
frame.set("loop.index0", t_10);
frame.set("loop.revindex", t_11 - t_10);
frame.set("loop.revindex0", t_11 - t_10 - 1);
frame.set("loop.first", t_10 === 0);
frame.set("loop.last", t_10 === t_11 - 1);
frame.set("loop.length", t_11);
t_8 += "\n              <div>";
if(env.getTest("string").call(context, t_13) === true) {
t_8 += "\n                  ";
t_8 += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("urlize").call(context, t_13)), env.opts.autoescape);
;
}
else {
if(runtime.memberLookup((t_13),"url")) {
t_8 += "\n                  <a href=\"";
t_8 += runtime.suppressValue(runtime.memberLookup((t_13),"url"), env.opts.autoescape);
t_8 += "\"> ";
t_8 += runtime.suppressValue(runtime.memberLookup((t_13),"url"), env.opts.autoescape);
t_8 += "</a>";
;
}
else {
if(runtime.memberLookup((t_13),"target_id")) {
t_8 += "\n                    <span class=\"button-right\">\n                      <a href=\"#";
t_8 += runtime.suppressValue(env.getFilter("urlencode").call(context, runtime.memberLookup((t_13),"target_id")), env.opts.autoescape);
t_8 += "\">\n                        ";
t_8 += runtime.suppressValue(runtime.memberLookup((t_13),"target_name"), env.opts.autoescape);
t_8 += "\n                      </a>\n                    </span>";
;
}
else {
if(env.getTest("string").call(context, runtime.memberLookup((t_13),"value")) === true) {
t_8 += "\n                    ";
t_8 += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("urlize").call(context, runtime.memberLookup((t_13),"value"))), env.opts.autoescape);
;
}
else {
if(runtime.memberLookup((t_13),"value")) {
t_8 += "\n                    ";
t_8 += runtime.suppressValue(runtime.memberLookup((t_13),"value"), env.opts.autoescape);
;
}
else {
t_8 += "\n                    WARNING SOMETHING WENT WRONG ";
t_8 += runtime.suppressValue(env.getFilter("dump").call(context, t_13), env.opts.autoescape);
;
}
;
}
;
}
;
}
;
}
if(runtime.memberLookup((t_13),"mapImage")) {
t_8 += "\n                  <p>Map images:</p>\n                  <img\n                    src=\"";
t_8 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_13),"mapImage")),"world"), env.opts.autoescape);
t_8 += "\"\n                    alt=\"World Map\"\n                    style=\"width: 100%; height: auto;\"\n                  />\n                  <img\n                    src=\"";
t_8 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((t_13),"mapImage")),"main"), env.opts.autoescape);
t_8 += "\"\n                    alt=\"Localized Map\"\n                    style=\"width: 100%; height: auto;\"\n                  />";
;
}
t_8 += "\n              </div>";
;
}
}
frame = frame.pop();
frame = frame.push();
var t_16 = runtime.memberLookup((l_propData),"rev");
if(t_16) {t_16 = runtime.fromIterator(t_16);
var t_15 = t_16.length;
for(var t_14=0; t_14 < t_16.length; t_14++) {
var t_17 = t_16[t_14];
frame.set("val", t_17);
frame.set("loop.index", t_14 + 1);
frame.set("loop.index0", t_14);
frame.set("loop.revindex", t_15 - t_14);
frame.set("loop.revindex0", t_15 - t_14 - 1);
frame.set("loop.first", t_14 === 0);
frame.set("loop.last", t_14 === t_15 - 1);
frame.set("loop.length", t_15);
t_8 += "\n              <div>";
if(runtime.memberLookup((t_17),"target_id")) {
t_8 += "\n                  <span class=\"button-left\">\n                    <a href=\"#";
t_8 += runtime.suppressValue(env.getFilter("urlencode").call(context, runtime.memberLookup((t_17),"target_id")), env.opts.autoescape);
t_8 += "\">\n                      ";
t_8 += runtime.suppressValue(runtime.memberLookup((t_17),"target_name"), env.opts.autoescape);
t_8 += "\n                    </a>\n                  </span>";
;
}
else {
t_8 += "\n                  WARNING SOMETHING WENT WRONG ";
t_8 += runtime.suppressValue(env.getFilter("dump").call(context, t_17), env.opts.autoescape);
t_8 += " ⬅";
;
}
t_8 += "\n              </div>";
;
}
}
frame = frame.pop();
t_8 += "\n          </div>\n        </div>\n      </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_8);
});
context.addExport("displayProp");
context.setVariable("displayProp", macro_t_7);
var macro_t_18 = runtime.makeMacro(
[], 
[], 
function (kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
var t_19 = "";t_19 += "\n      <details class=\"type-nav\">\n        <summary>Select a type</summary>\n        <ul>";
frame = frame.push();
var t_22 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"types");
if(t_22) {t_22 = runtime.fromIterator(t_22);
var t_20;
if(runtime.isArray(t_22)) {
var t_21 = t_22.length;
for(t_20=0; t_20 < t_22.length; t_20++) {
var t_23 = t_22[t_20][0];
frame.set("[object Object]", t_22[t_20][0]);
var t_24 = t_22[t_20][1];
frame.set("[object Object]", t_22[t_20][1]);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
if(t_23 != "File") {
t_19 += "\n              <li><a href=\"#types_";
t_19 += runtime.suppressValue(t_23, env.opts.autoescape);
t_19 += "\">";
t_19 += runtime.suppressValue(t_23, env.opts.autoescape);
t_19 += " <span class=\"type-nav-count\">(";
t_19 += runtime.suppressValue(runtime.memberLookup((t_24),"length"), env.opts.autoescape);
t_19 += ")</span></a></li>";
;
}
;
}
} else {
t_20 = -1;
var t_21 = runtime.keys(t_22).length;
for(var t_25 in t_22) {
t_20++;
var t_26 = t_22[t_25];
frame.set("type", t_25);
frame.set("list", t_26);
frame.set("loop.index", t_20 + 1);
frame.set("loop.index0", t_20);
frame.set("loop.revindex", t_21 - t_20);
frame.set("loop.revindex0", t_21 - t_20 - 1);
frame.set("loop.first", t_20 === 0);
frame.set("loop.last", t_20 === t_21 - 1);
frame.set("loop.length", t_21);
if(t_25 != "File") {
t_19 += "\n              <li><a href=\"#types_";
t_19 += runtime.suppressValue(t_25, env.opts.autoescape);
t_19 += "\">";
t_19 += runtime.suppressValue(t_25, env.opts.autoescape);
t_19 += " <span class=\"type-nav-count\">(";
t_19 += runtime.suppressValue(runtime.memberLookup((t_26),"length"), env.opts.autoescape);
t_19 += ")</span></a></li>";
;
}
;
}
}
}
frame = frame.pop();
t_19 += "\n        </ul>\n      </details>";
;
frame = callerFrame;
return new runtime.SafeString(t_19);
});
context.addExport("typeNav");
context.setVariable("typeNav", macro_t_18);
var macro_t_27 = runtime.makeMacro(
[], 
[], 
function (kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
var t_28 = "";t_28 += "\n      <div class=\"nav\">\n        <p>Browse by type of entity:</p>\n        ";
t_28 += runtime.suppressValue((lineno = 782, colno = 18, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "typeNav"), "typeNav", context, [])), env.opts.autoescape);
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"types")),"File")) {
t_28 += "\n          <a href=\"#types_File\" class=\"find_button\">Files in this crate</a>";
;
}
t_28 += "\n        <!--";
if(runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"types")),"Dataset") && runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"types")),"Dataset")),"length") > 2) {
t_28 += "\n          <a href=\"#types_Dataset\">Datasets in this crate</a>";
;
}
t_28 += "\n    -->\n      </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_28);
});
context.addExport("crateNav");
context.setVariable("crateNav", macro_t_27);
var macro_t_29 = runtime.makeMacro(
[], 
[], 
function (kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
var t_30 = "";t_30 += "\n      <div class=\"home-link\">\n        <a href=\"#";
t_30 += runtime.suppressValue(env.getFilter("urlencode").call(context, runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")), env.opts.autoescape);
t_30 += "\" class=\"root\">\n          <svg\n            xmlns=\"http://www.w3.org/2000/svg\"\n            width=\"16\"\n            height=\"16\"\n            fill=\"currentColor\"\n            class=\"bi bi-house-door-fill\"\n            viewBox=\"0 0 16 16\"\n          >\n            <path\n              d=\"M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5\"\n            />\n          </svg>\n          Go home:\n          ";
t_30 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint"))),"props")),"http://schema.org/name")),"fwd")),0)),"value"), env.opts.autoescape);
t_30 += "\n        </a>\n      </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_30);
});
context.addExport("root");
context.setVariable("root", macro_t_29);
var macro_t_31 = runtime.makeMacro(
["type"], 
[], 
function (l_type, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("type", l_type);
var t_32 = "";t_32 += "\n      <!--<a href=\"#types_";
t_32 += runtime.suppressValue(l_type, env.opts.autoescape);
t_32 += "\" class=\"type\"></a>-->\n      ";
t_32 += runtime.suppressValue(env.getFilter("replace").call(context, l_type,/.*:/), env.opts.autoescape);
t_32 += "\n      ";
t_32 += runtime.suppressValue((lineno = 819, colno = 17, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "infoLink"), "infoLink", context, [runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"typeUrls")),l_type)])), env.opts.autoescape);
;
frame = callerFrame;
return new runtime.SafeString(t_32);
});
context.addExport("showType");
context.setVariable("showType", macro_t_31);
var macro_t_33 = runtime.makeMacro(
["prop"], 
[], 
function (l_prop, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("prop", l_prop);
var t_34 = "";if(env.getTest("string").call(context, l_prop) === true) {
t_34 += "\n        ";
t_34 += runtime.suppressValue(l_prop, env.opts.autoescape);
t_34 += "\n      ";
;
}
else {
t_34 += "\n        ";
t_34 += runtime.suppressValue(env.getFilter("merge").call(context, l_prop,{"prop": true}), env.opts.autoescape);
;
}
;
frame = callerFrame;
return new runtime.SafeString(t_34);
});
context.addExport("setProp");
context.setVariable("setProp", macro_t_33);
var macro_t_35 = runtime.makeMacro(
["item", "class", "anchorId", "closeTargetId"], 
[], 
function (l_item, l_class, l_anchorId, l_closeTargetId, kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
frame.set("item", l_item);
frame.set("class", l_class);
frame.set("anchorId", l_anchorId);
frame.set("closeTargetId", l_closeTargetId);
var t_36 = "";t_36 += "\n      <!-- Heading Section -->";
var t_37;
t_37 = (l_anchorId?l_anchorId:runtime.memberLookup((l_item),"id"));
frame.set("effectiveAnchorId", t_37, true);
if(frame.topLevel) {
context.setVariable("effectiveAnchorId", t_37);
}
if(frame.topLevel) {
context.addExport("effectiveAnchorId", t_37);
}
var t_38;
t_38 = (l_closeTargetId?l_closeTargetId:runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint"));
frame.set("effectiveCloseTargetId", t_38, true);
if(frame.topLevel) {
context.setVariable("effectiveCloseTargetId", t_38);
}
if(frame.topLevel) {
context.addExport("effectiveCloseTargetId", t_38);
}
t_36 += "\n      <div id=\"";
t_36 += runtime.suppressValue(env.getFilter("urlencode").call(context, runtime.contextOrFrameLookup(context, frame, "effectiveAnchorId")), env.opts.autoescape);
t_36 += "\" class=\"";
t_36 += runtime.suppressValue(l_class, env.opts.autoescape);
t_36 += "\" data-close-target=\"";
t_36 += runtime.suppressValue(env.getFilter("urlencode").call(context, runtime.contextOrFrameLookup(context, frame, "effectiveCloseTargetId")), env.opts.autoescape);
t_36 += "\">\n        <div class=\"";
t_36 += runtime.suppressValue((l_class == "entity"?"entity-panel":""), env.opts.autoescape);
t_36 += "\">\n        <div class=\"entity-header-row\">";
if(l_class == "entity") {
t_36 += "\n            <a class=\"entity-close\" href=\"#";
t_36 += runtime.suppressValue(env.getFilter("urlencode").call(context, runtime.contextOrFrameLookup(context, frame, "effectiveCloseTargetId")), env.opts.autoescape);
t_36 += "\" title=\"Close\">×</a>";
;
}
if(l_class == "entity") {
t_36 += runtime.suppressValue((lineno = 840, colno = 45, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "root"), "root", context, [])), env.opts.autoescape);
;
}
t_36 += "\n          <h2>";
if(runtime.memberLookup((l_item),"props") && runtime.inOperator("http://schema.org/name",runtime.memberLookup((l_item),"props")) && runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((l_item),"props")),"http://schema.org/name")),"fwd")) {
t_36 += "\n              ";
t_36 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((l_item),"props")),"http://schema.org/name")),"fwd")),0)),"value"), env.opts.autoescape);
t_36 += "\n            ";
;
}
else {
t_36 += "\n              <!-- Use ID if name isn't available, e.g. files -->\n              ";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
;
}
t_36 += "\n          </h2>\n          <div class=\"entity-meta-row\">";
frame = frame.push();
var t_41 = runtime.memberLookup((l_item),"type");
if(t_41) {t_41 = runtime.fromIterator(t_41);
var t_40 = t_41.length;
for(var t_39=0; t_39 < t_41.length; t_39++) {
var t_42 = t_41[t_39];
frame.set("type", t_42);
frame.set("loop.index", t_39 + 1);
frame.set("loop.index0", t_39);
frame.set("loop.revindex", t_40 - t_39);
frame.set("loop.revindex0", t_40 - t_39 - 1);
frame.set("loop.first", t_39 === 0);
frame.set("loop.last", t_39 === t_40 - 1);
frame.set("loop.length", t_40);
t_36 += "\n              <span class=\"type\">";
t_36 += runtime.suppressValue((lineno = 851, colno = 44, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "showType"), "showType", context, [t_42])), env.opts.autoescape);
t_36 += "</span\n              >";
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "loop")),"last")) {
t_36 += "<p>|</p>";
;
}
;
}
}
frame = frame.pop();
t_36 += "\n            <span class=\"entity-identifier\">ID: ";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "</span>\n          </div>\n        </div>";
if(l_class == "root-entity") {
t_36 += runtime.suppressValue((lineno = 857, colno = 49, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "browse"), "browse", context, [])), env.opts.autoescape);
;
}
t_36 += "\n\n        <!--Section for files if they are avails-->";
var t_43;
t_43 = /(\.txt)$|(\.html?)$/i;
frame.set("htmlRegex", t_43, true);
if(frame.topLevel) {
context.setVariable("htmlRegex", t_43);
}
if(frame.topLevel) {
context.addExport("htmlRegex", t_43);
}
var t_44;
t_44 = /\.md$/i;
frame.set("mdRegex", t_44, true);
if(frame.topLevel) {
context.setVariable("mdRegex", t_44);
}
if(frame.topLevel) {
context.addExport("mdRegex", t_44);
}
var t_45;
t_45 = /(\.mp3)|(\.ogg?)|(\.wav)$/i;
frame.set("audioRegex", t_45, true);
if(frame.topLevel) {
context.setVariable("audioRegex", t_45);
}
if(frame.topLevel) {
context.addExport("audioRegex", t_45);
}
var t_46;
t_46 = /(\.jpe?g)|(\.png|(\.giff?))$/i;
frame.set("imgRegex", t_46, true);
if(frame.topLevel) {
context.setVariable("imgRegex", t_46);
}
if(frame.topLevel) {
context.addExport("imgRegex", t_46);
}
var t_47;
t_47 = /(\.mp4)|(\.mov)$/i;
frame.set("vidRegex", t_47, true);
if(frame.topLevel) {
context.setVariable("vidRegex", t_47);
}
if(frame.topLevel) {
context.addExport("vidRegex", t_47);
}
var t_48;
t_48 = /pdf$/i;
frame.set("pdfRegex", t_48, true);
if(frame.topLevel) {
context.setVariable("pdfRegex", t_48);
}
if(frame.topLevel) {
context.addExport("pdfRegex", t_48);
}
if((lineno = 868, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.memberLookup((l_item),"type")),"includes"), "item[\"type\"][\"includes\"]", context, ["File"]))) {
t_36 += "\n          <div class=\"centered-files\">";
if((lineno = 870, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "htmlRegex")),"test"), "htmlRegex[\"test\"]", context, [runtime.memberLookup((l_item),"id")]))) {
t_36 += "\n              <!-- TODO: fix these width=\"80%\"s, they are not valid -->\n              <iframe\n                src=\"";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "\"\n                type=\"text/plain\"\n                width=\"80%\"\n                height=\"500\"\n                loading=\"lazy\"\n              ></iframe>\n            ";
;
}
else {
if((lineno = 879, colno = 35, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "audioRegex")),"test"), "audioRegex[\"test\"]", context, [runtime.memberLookup((l_item),"id")]))) {
t_36 += "\n              <audio controls width=\"80%\">\n                <source src=\"";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "\" />\n              </audio>\n            ";
;
}
else {
if((lineno = 883, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "vidRegex")),"test"), "vidRegex[\"test\"]", context, [runtime.memberLookup((l_item),"id")]))) {
t_36 += "\n              <video io controls>\n                <source src=\"";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "\" />\n              </video>\n            ";
;
}
else {
if((lineno = 887, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "imgRegex")),"test"), "imgRegex[\"test\"]", context, [runtime.memberLookup((l_item),"id")]))) {
t_36 += "\n              <img\n                width=\"80%\"\n                style=\"object-fit: contain\"\n                src=\"";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "\"\n                loading=\"lazy\"\n              />\n            ";
;
}
else {
if((lineno = 894, colno = 32, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "mdRegex")),"test"), "mdRegex[\"test\"]", context, [runtime.memberLookup((l_item),"id")]))) {
if(runtime.memberLookup((l_item),"content")) {
t_36 += "\n                ";
t_36 += runtime.suppressValue(env.getFilter("safe").call(context, env.getFilter("renderMarkdown").call(context, runtime.memberLookup((l_item),"content"))), env.opts.autoescape);
;
}
else {
t_36 += "\n                <p>Markdown content not available. <a href=\"";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "\">View file</a></p>";
;
}
t_36 += "\n            ";
;
}
else {
if((lineno = 900, colno = 33, runtime.callWrap(runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "pdfRegex")),"test"), "pdfRegex[\"test\"]", context, [runtime.memberLookup((l_item),"id")]))) {
t_36 += "\n              <!--          <iframe   src=\"";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "\" type=\"application/pdf\" width=\"100%\" height=\"600px\" loading=\"lazy\" />-->";
;
}
;
}
;
}
;
}
;
}
;
}
t_36 += "\n            <a href=\"";
t_36 += runtime.suppressValue(runtime.memberLookup((l_item),"id"), env.opts.autoescape);
t_36 += "\">Open file location</a>\n          </div>";
;
}
t_36 += "\n\n        <div class=\"property-grid\">";
var t_49;
t_49 = {"@id": true,"@type": true};
frame.set("seenProps", t_49, true);
if(frame.topLevel) {
context.setVariable("seenProps", t_49);
}
if(frame.topLevel) {
context.addExport("seenProps", t_49);
}
frame = frame.push();
var t_52 = runtime.contextOrFrameLookup(context, frame, "layout");
if(t_52) {t_52 = runtime.fromIterator(t_52);
var t_51 = t_52.length;
for(var t_50=0; t_50 < t_52.length; t_50++) {
var t_53 = t_52[t_50];
frame.set("group", t_53);
frame.set("loop.index", t_50 + 1);
frame.set("loop.index0", t_50);
frame.set("loop.revindex", t_51 - t_50);
frame.set("loop.revindex0", t_51 - t_50 - 1);
frame.set("loop.first", t_50 === 0);
frame.set("loop.last", t_50 === t_51 - 1);
frame.set("loop.length", t_51);
var t_54;
t_54 = false;
frame.set("hasContent", t_54, true);
if(frame.topLevel) {
context.setVariable("hasContent", t_54);
}
if(frame.topLevel) {
context.addExport("hasContent", t_54);
}
frame = frame.push();
var t_57 = runtime.memberLookup((t_53),"inputs");
if(t_57) {t_57 = runtime.fromIterator(t_57);
var t_56 = t_57.length;
for(var t_55=0; t_55 < t_57.length; t_55++) {
var t_58 = t_57[t_55];
frame.set("input", t_58);
frame.set("loop.index", t_55 + 1);
frame.set("loop.index0", t_55);
frame.set("loop.revindex", t_56 - t_55);
frame.set("loop.revindex0", t_56 - t_55 - 1);
frame.set("loop.first", t_55 === 0);
frame.set("loop.last", t_55 === t_56 - 1);
frame.set("loop.length", t_56);
if(runtime.memberLookup((runtime.memberLookup((l_item),"props")),t_58)) {
var t_59;
t_59 = true;
frame.set("hasContent", t_59, true);
if(frame.topLevel) {
context.setVariable("hasContent", t_59);
}
if(frame.topLevel) {
context.addExport("hasContent", t_59);
}
var t_60;
t_60 = env.getFilter("setProp").call(context, runtime.contextOrFrameLookup(context, frame, "seenProps"),t_58);
frame.set("seenProps", t_60, true);
if(frame.topLevel) {
context.setVariable("seenProps", t_60);
}
if(frame.topLevel) {
context.addExport("seenProps", t_60);
}
;
}
;
}
}
frame = frame.pop();
if(runtime.contextOrFrameLookup(context, frame, "hasContent")) {
t_36 += "\n              <div class=\"property-header-row\">";
t_36 += runtime.suppressValue(runtime.memberLookup((t_53),"name"), env.opts.autoescape);
t_36 += "</div>";
;
}
frame = frame.push();
var t_63 = runtime.memberLookup((t_53),"inputs");
if(t_63) {t_63 = runtime.fromIterator(t_63);
var t_62 = t_63.length;
for(var t_61=0; t_61 < t_63.length; t_61++) {
var t_64 = t_63[t_61];
frame.set("input", t_64);
frame.set("loop.index", t_61 + 1);
frame.set("loop.index0", t_61);
frame.set("loop.revindex", t_62 - t_61);
frame.set("loop.revindex0", t_62 - t_61 - 1);
frame.set("loop.first", t_61 === 0);
frame.set("loop.last", t_61 === t_62 - 1);
frame.set("loop.length", t_62);
if(runtime.memberLookup((runtime.memberLookup((l_item),"props")),t_64)) {
t_36 += "\n                ";
t_36 += runtime.suppressValue((lineno = 922, colno = 30, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "displayProp"), "displayProp", context, [t_64,runtime.memberLookup((runtime.memberLookup((l_item),"props")),t_64)])), env.opts.autoescape);
;
}
;
}
}
frame = frame.pop();
;
}
}
frame = frame.pop();
var t_65;
t_65 = false;
frame.set("hasContent", t_65, true);
if(frame.topLevel) {
context.setVariable("hasContent", t_65);
}
if(frame.topLevel) {
context.addExport("hasContent", t_65);
}
frame = frame.push();
var t_68 = runtime.memberLookup((l_item),"props");
if(t_68) {t_68 = runtime.fromIterator(t_68);
var t_66;
if(runtime.isArray(t_68)) {
var t_67 = t_68.length;
for(t_66=0; t_66 < t_68.length; t_66++) {
var t_69 = t_68[t_66][0];
frame.set("[object Object]", t_68[t_66][0]);
var t_70 = t_68[t_66][1];
frame.set("[object Object]", t_68[t_66][1]);
frame.set("loop.index", t_66 + 1);
frame.set("loop.index0", t_66);
frame.set("loop.revindex", t_67 - t_66);
frame.set("loop.revindex0", t_67 - t_66 - 1);
frame.set("loop.first", t_66 === 0);
frame.set("loop.last", t_66 === t_67 - 1);
frame.set("loop.length", t_67);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "seenProps")),t_69)) {
var t_71;
t_71 = true;
frame.set("hasContent", t_71, true);
if(frame.topLevel) {
context.setVariable("hasContent", t_71);
}
if(frame.topLevel) {
context.addExport("hasContent", t_71);
}
;
}
;
}
} else {
t_66 = -1;
var t_67 = runtime.keys(t_68).length;
for(var t_72 in t_68) {
t_66++;
var t_73 = t_68[t_72];
frame.set("input", t_72);
frame.set("val", t_73);
frame.set("loop.index", t_66 + 1);
frame.set("loop.index0", t_66);
frame.set("loop.revindex", t_67 - t_66);
frame.set("loop.revindex0", t_67 - t_66 - 1);
frame.set("loop.first", t_66 === 0);
frame.set("loop.last", t_66 === t_67 - 1);
frame.set("loop.length", t_67);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "seenProps")),t_72)) {
var t_74;
t_74 = true;
frame.set("hasContent", t_74, true);
if(frame.topLevel) {
context.setVariable("hasContent", t_74);
}
if(frame.topLevel) {
context.addExport("hasContent", t_74);
}
;
}
;
}
}
}
frame = frame.pop();
if(runtime.contextOrFrameLookup(context, frame, "hasContent")) {
t_36 += "\n            <div class=\"property-header-row\">Other properties</div>";
;
}
frame = frame.push();
var t_77 = runtime.memberLookup((l_item),"props");
if(t_77) {t_77 = runtime.fromIterator(t_77);
var t_75;
if(runtime.isArray(t_77)) {
var t_76 = t_77.length;
for(t_75=0; t_75 < t_77.length; t_75++) {
var t_78 = t_77[t_75][0];
frame.set("[object Object]", t_77[t_75][0]);
var t_79 = t_77[t_75][1];
frame.set("[object Object]", t_77[t_75][1]);
frame.set("loop.index", t_75 + 1);
frame.set("loop.index0", t_75);
frame.set("loop.revindex", t_76 - t_75);
frame.set("loop.revindex0", t_76 - t_75 - 1);
frame.set("loop.first", t_75 === 0);
frame.set("loop.last", t_75 === t_76 - 1);
frame.set("loop.length", t_76);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "seenProps")),t_78)) {
t_36 += "\n              ";
t_36 += runtime.suppressValue((lineno = 940, colno = 28, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "displayProp"), "displayProp", context, [t_78,runtime.memberLookup((runtime.memberLookup((l_item),"props")),t_78)])), env.opts.autoescape);
;
}
;
}
} else {
t_75 = -1;
var t_76 = runtime.keys(t_77).length;
for(var t_80 in t_77) {
t_75++;
var t_81 = t_77[t_80];
frame.set("input", t_80);
frame.set("val", t_81);
frame.set("loop.index", t_75 + 1);
frame.set("loop.index0", t_75);
frame.set("loop.revindex", t_76 - t_75);
frame.set("loop.revindex0", t_76 - t_75 - 1);
frame.set("loop.first", t_75 === 0);
frame.set("loop.last", t_75 === t_76 - 1);
frame.set("loop.length", t_76);
if(!runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "seenProps")),t_80)) {
t_36 += "\n              ";
t_36 += runtime.suppressValue((lineno = 940, colno = 28, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "displayProp"), "displayProp", context, [t_80,runtime.memberLookup((runtime.memberLookup((l_item),"props")),t_80)])), env.opts.autoescape);
;
}
;
}
}
}
frame = frame.pop();
t_36 += "\n        </div>\n\n        </div>\n      </div>";
;
frame = callerFrame;
return new runtime.SafeString(t_36);
});
context.addExport("display");
context.setVariable("display", macro_t_35);
var macro_t_82 = runtime.makeMacro(
[], 
[], 
function (kwargs) {
var callerFrame = frame;
frame = new runtime.Frame();
kwargs = kwargs || {};
if (Object.prototype.hasOwnProperty.call(kwargs, "caller")) {
frame.set("caller", kwargs.caller); }
var t_83 = "";t_83 += "\n      <section class=\"browse\">\n        ";
t_83 += runtime.suppressValue((lineno = 951, colno = 19, runtime.callWrap(runtime.contextOrFrameLookup(context, frame, "crateNav"), "crateNav", context, [])), env.opts.autoescape);
frame = frame.push();
var t_86 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"types");
if(t_86) {t_86 = runtime.fromIterator(t_86);
var t_84;
if(runtime.isArray(t_86)) {
var t_85 = t_86.length;
for(t_84=0; t_84 < t_86.length; t_84++) {
var t_87 = t_86[t_84][0];
frame.set("[object Object]", t_86[t_84][0]);
var t_88 = t_86[t_84][1];
frame.set("[object Object]", t_86[t_84][1]);
frame.set("loop.index", t_84 + 1);
frame.set("loop.index0", t_84);
frame.set("loop.revindex", t_85 - t_84);
frame.set("loop.revindex0", t_85 - t_84 - 1);
frame.set("loop.first", t_84 === 0);
frame.set("loop.last", t_84 === t_85 - 1);
frame.set("loop.length", t_85);
t_83 += "\n          <div id=\"types_";
t_83 += runtime.suppressValue(t_87, env.opts.autoescape);
t_83 += "\" class=\"drop-down\">\n            <div class=\"type-list filterable\">\n              <h2>\n                ";
t_83 += runtime.suppressValue(t_87, env.opts.autoescape);
t_83 += " <span class=\"type-list-total\">(";
t_83 += runtime.suppressValue(runtime.memberLookup((t_88),"length"), env.opts.autoescape);
t_83 += ")</span>\n                <a class=\"type-list-close\" href=\"#_\" title=\"Close\">×</a>\n              </h2>";
var t_89;
t_89 = runtime.memberLookup((t_88),"length") > 9;
frame.set("isLong", t_89, true);
if(frame.topLevel) {
context.setVariable("isLong", t_89);
}
if(frame.topLevel) {
context.addExport("isLong", t_89);
}
if(runtime.contextOrFrameLookup(context, frame, "isLong")) {
t_83 += "\n                <div class=\"type-list-filter\">\n                  <label for=\"filter_";
t_83 += runtime.suppressValue(t_87, env.opts.autoescape);
t_83 += "\">Filter</label>\n                  <input id=\"filter_";
t_83 += runtime.suppressValue(t_87, env.opts.autoescape);
t_83 += "\" type=\"search\" onkeyup=\"search(this)\" oninput=\"search(this)\" />\n                  <span class=\"count\">(";
t_83 += runtime.suppressValue(runtime.memberLookup((t_88),"length"), env.opts.autoescape);
t_83 += " / ";
t_83 += runtime.suppressValue(runtime.memberLookup((t_88),"length"), env.opts.autoescape);
t_83 += ")</span>\n                </div>";
;
}
t_83 += "\n\n              <div class=\"";
t_83 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "isLong")?"long":"short"), env.opts.autoescape);
t_83 += "\">";
frame = frame.push();
var t_92 = t_88;
if(t_92) {t_92 = runtime.fromIterator(t_92);
var t_91 = t_92.length;
for(var t_90=0; t_90 < t_92.length; t_90++) {
var t_93 = t_92[t_90];
frame.set("id", t_93);
frame.set("loop.index", t_90 + 1);
frame.set("loop.index0", t_90);
frame.set("loop.revindex", t_91 - t_90);
frame.set("loop.revindex0", t_91 - t_90 - 1);
frame.set("loop.first", t_90 === 0);
frame.set("loop.last", t_90 === t_91 - 1);
frame.set("loop.length", t_91);
if(t_93 != runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")) {
t_83 += "\n                    <div>\n                      <a href=\"#";
t_83 += runtime.suppressValue(env.getFilter("urlencode").call(context, t_93), env.opts.autoescape);
t_83 += "\">";
if(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),t_93)),"props")),"http://schema.org/name")),"fwd")),0)),"value")) {
t_83 += "\n                          ";
t_83 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),t_93)),"props")),"http://schema.org/name")),"fwd")),0)),"value"), env.opts.autoescape);
;
}
else {
t_83 += "\n                          ";
t_83 += runtime.suppressValue(t_93, env.opts.autoescape);
;
}
t_83 += "\n                      </a>\n                    </div>";
;
}
;
}
}
frame = frame.pop();
t_83 += "\n              </div>\n            </div>\n          </div>";
;
}
} else {
t_84 = -1;
var t_85 = runtime.keys(t_86).length;
for(var t_94 in t_86) {
t_84++;
var t_95 = t_86[t_94];
frame.set("type", t_94);
frame.set("list", t_95);
frame.set("loop.index", t_84 + 1);
frame.set("loop.index0", t_84);
frame.set("loop.revindex", t_85 - t_84);
frame.set("loop.revindex0", t_85 - t_84 - 1);
frame.set("loop.first", t_84 === 0);
frame.set("loop.last", t_84 === t_85 - 1);
frame.set("loop.length", t_85);
t_83 += "\n          <div id=\"types_";
t_83 += runtime.suppressValue(t_94, env.opts.autoescape);
t_83 += "\" class=\"drop-down\">\n            <div class=\"type-list filterable\">\n              <h2>\n                ";
t_83 += runtime.suppressValue(t_94, env.opts.autoescape);
t_83 += " <span class=\"type-list-total\">(";
t_83 += runtime.suppressValue(runtime.memberLookup((t_95),"length"), env.opts.autoescape);
t_83 += ")</span>\n                <a class=\"type-list-close\" href=\"#_\" title=\"Close\">×</a>\n              </h2>";
var t_96;
t_96 = runtime.memberLookup((t_95),"length") > 9;
frame.set("isLong", t_96, true);
if(frame.topLevel) {
context.setVariable("isLong", t_96);
}
if(frame.topLevel) {
context.addExport("isLong", t_96);
}
if(runtime.contextOrFrameLookup(context, frame, "isLong")) {
t_83 += "\n                <div class=\"type-list-filter\">\n                  <label for=\"filter_";
t_83 += runtime.suppressValue(t_94, env.opts.autoescape);
t_83 += "\">Filter</label>\n                  <input id=\"filter_";
t_83 += runtime.suppressValue(t_94, env.opts.autoescape);
t_83 += "\" type=\"search\" onkeyup=\"search(this)\" oninput=\"search(this)\" />\n                  <span class=\"count\">(";
t_83 += runtime.suppressValue(runtime.memberLookup((t_95),"length"), env.opts.autoescape);
t_83 += " / ";
t_83 += runtime.suppressValue(runtime.memberLookup((t_95),"length"), env.opts.autoescape);
t_83 += ")</span>\n                </div>";
;
}
t_83 += "\n\n              <div class=\"";
t_83 += runtime.suppressValue((runtime.contextOrFrameLookup(context, frame, "isLong")?"long":"short"), env.opts.autoescape);
t_83 += "\">";
frame = frame.push();
var t_99 = t_95;
if(t_99) {t_99 = runtime.fromIterator(t_99);
var t_98 = t_99.length;
for(var t_97=0; t_97 < t_99.length; t_97++) {
var t_100 = t_99[t_97];
frame.set("id", t_100);
frame.set("loop.index", t_97 + 1);
frame.set("loop.index0", t_97);
frame.set("loop.revindex", t_98 - t_97);
frame.set("loop.revindex0", t_98 - t_97 - 1);
frame.set("loop.first", t_97 === 0);
frame.set("loop.last", t_97 === t_98 - 1);
frame.set("loop.length", t_98);
if(t_100 != runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")) {
t_83 += "\n                    <div>\n                      <a href=\"#";
t_83 += runtime.suppressValue(env.getFilter("urlencode").call(context, t_100), env.opts.autoescape);
t_83 += "\">";
if(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),t_100)),"props")),"http://schema.org/name")),"fwd")),0)),"value")) {
t_83 += "\n                          ";
t_83 += runtime.suppressValue(runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),t_100)),"props")),"http://schema.org/name")),"fwd")),0)),"value"), env.opts.autoescape);
;
}
else {
t_83 += "\n                          ";
t_83 += runtime.suppressValue(t_100, env.opts.autoescape);
;
}
t_83 += "\n                      </a>\n                    </div>";
;
}
;
}
}
frame = frame.pop();
t_83 += "\n              </div>\n            </div>\n          </div>";
;
}
}
}
frame = frame.pop();
t_83 += "\n      </section>";
;
frame = callerFrame;
return new runtime.SafeString(t_83);
});
context.addExport("browse");
context.setVariable("browse", macro_t_82);
output += "\n\n    <div id=\"__home__\" class=\"landing-shell\">\n      ";
output += runtime.suppressValue((lineno = 991, colno = 16, runtime.callWrap(macro_t_35, "display", context, [runtime.memberLookup((runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids")),runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")),"root-entity",runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")])), env.opts.autoescape);
output += "\n    </div>";
frame = frame.push();
var t_103 = runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"ids");
if(t_103) {t_103 = runtime.fromIterator(t_103);
var t_101;
if(runtime.isArray(t_103)) {
var t_102 = t_103.length;
for(t_101=0; t_101 < t_103.length; t_101++) {
var t_104 = t_103[t_101][0];
frame.set("[object Object]", t_103[t_101][0]);
var t_105 = t_103[t_101][1];
frame.set("[object Object]", t_103[t_101][1]);
frame.set("loop.index", t_101 + 1);
frame.set("loop.index0", t_101);
frame.set("loop.revindex", t_102 - t_101);
frame.set("loop.revindex0", t_102 - t_101 - 1);
frame.set("loop.first", t_101 === 0);
frame.set("loop.last", t_101 === t_102 - 1);
frame.set("loop.length", t_102);
if(t_104 != runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")) {
output += "\n        ";
output += runtime.suppressValue((lineno = 996, colno = 18, runtime.callWrap(macro_t_35, "display", context, [t_105,"entity",t_104,runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")])), env.opts.autoescape);
;
}
;
}
} else {
t_101 = -1;
var t_102 = runtime.keys(t_103).length;
for(var t_106 in t_103) {
t_101++;
var t_107 = t_103[t_106];
frame.set("id", t_106);
frame.set("entity", t_107);
frame.set("loop.index", t_101 + 1);
frame.set("loop.index0", t_101);
frame.set("loop.revindex", t_102 - t_101);
frame.set("loop.revindex0", t_102 - t_101 - 1);
frame.set("loop.first", t_101 === 0);
frame.set("loop.last", t_101 === t_102 - 1);
frame.set("loop.length", t_102);
if(t_106 != runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")) {
output += "\n        ";
output += runtime.suppressValue((lineno = 996, colno = 18, runtime.callWrap(macro_t_35, "display", context, [t_107,"entity",t_106,runtime.memberLookup((runtime.contextOrFrameLookup(context, frame, "data")),"entryPoint")])), env.opts.autoescape);
;
}
;
}
}
}
frame = frame.pop();
output += "\n  </body>\n</html>\n";
if(parentTemplate) {
parentTemplate.rootRenderFunc(env, context, frame, runtime, cb);
} else {
cb(null, output);
}
;
} catch (e) {
  cb(runtime.handleError(e, lineno, colno));
}
}
return {
root: root
};
 })()};
