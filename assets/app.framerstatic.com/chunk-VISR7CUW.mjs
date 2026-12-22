import{f as D,h as L}from"https://app.framerstatic.com/chunk-YVOK4BV2.mjs";import{z as C}from"https://app.framerstatic.com/chunk-UZPM4XYH.mjs";import{a as Z}from"https://app.framerstatic.com/chunk-SWYZG2NI.mjs";import{e as G}from"https://app.framerstatic.com/chunk-WLHSDIGQ.mjs";var s=G(Z(),1);var V={},A=new WeakMap;function H(r,a){if(!r)return;if(document.ariaNotify){document.ariaNotify(r,{priority:a});return}let t=V[a];t?.isConnected||(t=document.createElement("div"),t.setAttribute("aria-live",a==="high"?"assertive":"polite"),t.setAttribute("aria-atomic","true"),Object.assign(t.style,{position:"absolute",transform:"scale(0)"}),document.body.append(t),V[a]=t);let f=t;f.textContent="",setTimeout(()=>{let m=A.get(f)===r?`${r}\xA0`:r;f.textContent=m,A.set(f,m)},60)}var J="__framer";function B(r){return new RegExp("^\\p{White_Space}*$","u").test(r)}function dr(r){let a=new Set;for(let t of r.elements)!Y(t)||t.disabled||!t.name||t.name.startsWith(J)||a.add(t.name);return Array.from(a)}function Y(r){return r instanceof HTMLSelectElement||r instanceof HTMLTextAreaElement?!0:r instanceof HTMLInputElement&&!["file","submit","reset","button","image"].includes(r.type)}function xr(r,a){let t=Array.from(a.keys()).filter(f=>!r.includes(f));return[...r,...t].map(encodeURIComponent).join(",")}function vr(r,a){try{let t=a.cookie.match("(^|;) ?framerFormsUTMTags=([^;]*)(;|$)");if(t!==null&&t[2]){let f=JSON.parse(decodeURIComponent(t[2]));if(!f||typeof f!="object")return;["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid"].forEach(m=>{typeof f[m]=="string"&&r.append(m,f[m])})}}catch{}}var o=D,W="framer-form-input",N="framer-form-input-wrapper",br="framer-form-input-empty",yr="framer-form-input-forced-focus",wr="framer-form-input-forced-checked";function Q(r){return typeof r=="number"?r:r.startsWith("--")?c.variable(r):r===""?'""':r}var c=(()=>{function r(a,t){let f=" ";for(let m in t){let h=t[m];C(h!==void 0,"Encountered `undefined` in CSSDeclaration"),f+=`${m.replace(/([A-Z])/gu,"-$1").toLowerCase()}: ${Q(h)}; `}return a+" {"+f+"}"}return r.variable=(...a)=>{let t=a[a.length-1];C(t!==void 0,"Zero variables passed to `css.variable`");let f=t.startsWith("--")?`var(${t})`:t;for(let m=a.length-2;m>=0;m--)f=`var(${a[m]}, ${f})`;return f},r})(),qr=[c(`.${W}`,{padding:c.variable(o.Padding),background:"transparent",fontFamily:c.variable(o.FontFamily),fontWeight:c.variable(o.FontWeight),fontSize:c.variable(o.FontSize),fontStyle:c.variable(o.FontStyle),color:c.variable(o.FontColor),fontFeatureSettings:c.variable(o.FontOpenType),fontVariationSettings:c.variable(o.FontVariationAxes),border:"none",textOverflow:"ellipsis",whiteSpace:"nowrap",overflow:"hidden",width:"100%",height:c.variable(o.WrapperHeight,"100%"),letterSpacing:c.variable(o.FontLetterSpacing),textAlign:c.variable(o.FontTextAlignment),lineHeight:c.variable(o.FontLineHeight)}),c(`.${W}:focus-visible`,{outline:"none"})],$r=[c(`.${N}`,{overflow:"hidden"})],Sr=`var(${o.BorderTopWidth}) var(${o.BorderRightWidth}) var(${o.BorderBottomWidth}) var(${o.BorderLeftWidth})`,Cr=[`.${N}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${o.BorderRadiusTopLeft});
        border-top-right-radius: var(${o.BorderRadiusTopRight});
        border-bottom-right-radius: var(${o.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${o.BorderRadiusBottomLeft});
        corner-shape: var(${o.CornerShape});
        border-color: var(${o.BorderColor});
        border-top-width: var(${o.BorderTopWidth});
        border-right-width: var(${o.BorderRightWidth});
        border-bottom-width: var(${o.BorderBottomWidth});
        border-left-width: var(${o.BorderLeftWidth});
        border-style: var(${o.BorderStyle});
        transition: var(${o.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`],X="customError",rr="valid";function er(r){return r!==X&&r!==rr}function tr(r){for(let a in r)if(er(a)&&r?.[a]===!0)return!0;return!1}function P(r){return r.required&&r.willValidate&&r.type!=="checkbox"&&r.type!=="radio"&&r.value!==""&&B(r.value)}function ar(r){let a=r.ownerDocument.createElement(r.tagName==="SELECT"?"select":"input");return a.required=!0,a.validationMessage}var F=new WeakSet;function Fr({controlRef:r,onValid:a,onInvalid:t,onChange:f,onBlur:m,onFocus:h}){let u=s.default.useRef(!1),$=s.default.useRef(),k=s.default.useRef(),y=s.default.useId(),S=s.default.useRef(),T=s.default.useCallback((e,l)=>{let n=S.current;if(l){let d=e.getAttribute("aria-invalid");(n?.element!==e||d!=="true")&&(S.current={element:e,value:d}),d!=="true"&&e.setAttribute("aria-invalid","true")}else n&&(n.element===e&&e.getAttribute("aria-invalid")==="true"&&(n.value===null?e.removeAttribute("aria-invalid"):n.value!=="true"&&e.setAttribute("aria-invalid",n.value)),S.current=void 0)},[]),z=s.default.useCallback((e,l)=>{let n=k.current,d=(e.getAttribute("aria-describedby")??"").split(/\s+/u).filter(v=>v&&v!==y);l?(n||(n=e.ownerDocument.createElement("div"),n.id=y,n.hidden=!0,e.ownerDocument.body.append(n),k.current=n),n.textContent!==e.validationMessage&&(n.textContent=e.validationMessage),d.push(y)):(n?.remove(),k.current=void 0);let x=d.join(" ");x&&e.getAttribute("aria-describedby")!==x?e.setAttribute("aria-describedby",x):!x&&e.hasAttribute("aria-describedby")&&e.removeAttribute("aria-describedby")},[y]),g=s.default.useCallback((e,l=!1)=>{if(!e.willValidate)return!1;let n=$.current,d=e.validity.customError&&!(n?.element===e&&n.message===e.validationMessage),x=u.current,v=P(e);if(d)$.current=void 0;else{let p=v?ar(e):"";(p||e.validity.customError)&&e.setCustomValidity(p),$.current=p?{element:e,message:p}:void 0}return u.current=l||x&&!e.validity.valid,T(e,u.current),(x||u.current)&&z(e,u.current),x&&!u.current},[T,z]);s.default.useEffect(function(){return()=>{k.current?.remove(),k.current=void 0}},[]),s.default.useEffect(function(){let l=r.current;if(!l){k.current?.remove(),k.current=void 0;return}g(l)&&a?.()});let w=s.default.useCallback(e=>{let l=e.currentTarget,n=l.form??l,d=e.type==="invalid"&&!F.has(n);if(d){F.add(n);let v=M=>{let b=M.target;(b instanceof HTMLInputElement||b instanceof HTMLSelectElement||b instanceof HTMLTextAreaElement)&&(b.form??b)===n&&M.preventDefault()},p=l.ownerDocument;t&&(n.addEventListener("invalid",v,!0),p.addEventListener("invalid",v,!0)),setTimeout(()=>{F.delete(n),n.removeEventListener("invalid",v,!0),p.removeEventListener("invalid",v,!0)},0)}if(!t)return;e.preventDefault();let x=u.current;g(l,!0),d&&(l.ownerDocument.activeElement===l&&H(l.validationMessage,"high"),l.focus()),!x&&t(e)},[t,g]),R=s.default.useCallback(e=>{let l=g(e.currentTarget);f?.(e),l&&(e.target.reportValidity(),a?.())},[a,f,g]),I=s.default.useCallback(e=>{if(!t){m?.(e);return}if(u.current)return;let l=e.currentTarget.validity;if(tr(l)||P(e.currentTarget)){w(e);return}m?.(e)},[w,m,t]);return s.default.useMemo(()=>({onInvalid:w,onChange:R,onBlur:I,onFocus:h}),[w,R,I,h])}var Er=10,Tr=8,E=16,or={backgroundRepeat:"no-repeat",backgroundSize:`${E}px`,maskRepeat:"no-repeat",maskSize:`${E}px`,backgroundColor:c.variable(o.IconColor)},zr={content:"",display:"block",position:"absolute",right:0,top:0,bottom:0,width:`${E}px`,boxSizing:"content-box",padding:c.variable(o.Padding),border:"none",pointerEvents:"none",...or};var q={display:"flex",flexDirection:"column",justifyContent:"flex-start"};function i(r,a){return c.variable(...r.flatMap(t=>[`${t}-rgb`,t]),a)}var U={display:"inline-block"},j="--framer-text-fill-shadow",_="--framer-text-fill-text-shadow",nr={display:"block"};function ir(r,a){return`${r} > ${a}, ${r} > .ssr-variant > ${a}`}var Vr=[`
        [data-framer-component-type="RichTextContainer"] {
            display: ${q.display};
            flex-direction: ${q.flexDirection};
            justify-content: ${q.justifyContent};
            outline: none;
            flex-shrink: 0;
            /* Stops the variables of an outer text layer from reaching the gradient text fills of
               a text layer nested in it that doesn't set its own. */
            ${j}: initial;
            ${_}: initial;
        }
    `,`
        p.framer-text,
        div.framer-text,
        figure.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        ol.framer-text,
        ul.framer-text {
            margin: 0;
            padding: 0;
        }
    `,`
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text,
        mark.framer-text,
        span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
            font-style: var(--framer-font-style-preview, var(--framer-blockquote-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-font-weight-preview, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-text-color, #000));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            text-transform: var(--framer-blockquote-text-transform, var(--framer-text-transform, none));
            text-decoration-line: var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial));
            text-decoration-style: var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial));
            text-decoration-color: var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial));
            text-decoration-thickness: var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial));
            text-decoration-skip-ink: var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial));
            text-underline-offset: var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
            text-align: var(--framer-blockquote-text-alignment, var(--framer-text-alignment, start));
            -webkit-text-stroke-width: var(--framer-text-stroke-width, initial);
            -webkit-text-stroke-color: var(--framer-text-stroke-color, initial);
            -moz-font-feature-settings: var(--framer-font-open-type-features, initial);
            -webkit-font-feature-settings: var(--framer-font-open-type-features, initial);
            font-feature-settings: var(--framer-font-open-type-features, initial);
            font-variation-settings: var(--framer-font-variation-axes-preview, var(--framer-font-variation-axes, normal));
            text-wrap: var(--framer-text-wrap-override, var(--framer-text-wrap));
        }
    `,`
        mark.framer-text,
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text {
            background-color: var(--framer-blockquote-text-background-color, var(--framer-text-background-color, initial));
            border-radius: var(--framer-blockquote-text-background-radius, var(--framer-text-background-radius, initial));
            corner-shape: var(--framer-blockquote-text-background-corner-shape, var(--framer-text-background-corner-shape, initial));
            padding: var(--framer-blockquote-text-background-padding, var(--framer-text-background-padding, initial));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            p.framer-text,
            div.framer-text,
            h1.framer-text,
            h2.framer-text,
            h3.framer-text,
            h4.framer-text,
            h5.framer-text,
            h6.framer-text,
            li.framer-text,
            ol.framer-text,
            ul.framer-text,
            span.framer-text:not([data-text-fill]) {
                color: ${i(["--framer-blockquote-text-color","--framer-text-color"],"#000")};
                -webkit-text-stroke-color: ${i(["--framer-text-stroke-color"],"initial")};
            }

            mark.framer-text {
                background-color: ${i(["--framer-blockquote-text-background-color","--framer-text-background-color"],"initial")};
            }
        }
    `,`
        .framer-fit-text .framer-text {
            white-space: nowrap;
            white-space-collapse: preserve;
        }
    `,`
        strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold, var(--framer-font-family-bold));
            font-style: var(--framer-blockquote-font-style-bold, var(--framer-font-style-bold));
            font-weight: var(--framer-blockquote-font-weight-bold, var(--framer-font-weight-bold, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold, var(--framer-font-variation-axes-bold));
        }
    `,`
        em.framer-text {
            font-family: var(--framer-blockquote-font-family-italic, var(--framer-font-family-italic));
            font-style: var(--framer-blockquote-font-style-italic, var(--framer-font-style-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-italic, var(--framer-font-weight-italic));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-italic, var(--framer-font-variation-axes-italic));
        }
    `,`
        em.framer-text > strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold-italic, var(--framer-font-family-bold-italic));
            font-style: var(--framer-blockquote-font-style-bold-italic, var(--framer-font-style-bold-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-bold-italic, var(--framer-font-weight-bold-italic, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold-italic, var(--framer-font-variation-axes-bold-italic));
        }
    `,`
        p.framer-text:not(:first-child),
        div.framer-text:not(:first-child),
        h1.framer-text:not(:first-child),
        h2.framer-text:not(:first-child),
        h3.framer-text:not(:first-child),
        h4.framer-text:not(:first-child),
        h5.framer-text:not(:first-child),
        h6.framer-text:not(:first-child),
        ol.framer-text:not(:first-child),
        ul.framer-text:not(:first-child),
        blockquote.framer-text:not(:first-child),
        table.framer-text:not(:first-child),
        figure.framer-text:not(:first-child),
        .framer-image.framer-text:not(:first-child) {
            margin-top: var(--framer-blockquote-paragraph-spacing, var(--framer-paragraph-spacing, 0));
        }
    `,`
        li.framer-text > ul.framer-text:nth-child(2),
        li.framer-text > ol.framer-text:nth-child(2) {
            margin-top: 0;
        }
    `,`
        .framer-text[data-text-fill] {
            display: ${U.display};
            background-clip: text;
            -webkit-background-clip: text;
            /* make this a transparent color if you want to visualise the clipping  */
            -webkit-text-fill-color: transparent;
            padding: max(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / 2));
            margin: min(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / -2));
            /* An inherited text-shadow would paint on top of the gradient, so layers with shadows
               set these variables to render them as a filter here. Without the variables the
               text-shadow declaration is invalid and keeps inheriting. */
            text-shadow: var(${_});
            filter: var(${j}, initial);
        }
    `,`
        code.framer-text,
        code.framer-text span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text,
            code.framer-text span.framer-text:not([data-text-fill]) {
                color: ${i(["--framer-blockquote-text-color","--framer-code-text-color","--framer-text-color"],"#000")};
            }
        }
    `,`
        blockquote.framer-text {
            margin-block-start: initial;
            margin-block-end: initial;
            margin-inline-start: initial;
            margin-inline-end: initial;
            unicode-bidi: initial;
        }
    `,`
        a.framer-text,
        a.framer-text span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link],
        span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none)));
            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */
            cursor: var(--framer-custom-cursors, pointer);
            /* Don't inherit background styles from any parent text style. */
            background-color: initial;
            border-radius: var(--framer-link-text-background-radius, initial);
            corner-shape: var(--framer-link-text-background-corner-shape, initial);
            padding: var(--framer-link-text-background-padding, initial);
        }
    `,`
        a.framer-text,
        span.framer-text[data-nested-link] {
            color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            /* Don't inherit background styles from any parent text style. */
            background-color: var(--framer-link-text-background-color, initial);
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text,
            span.framer-text[data-nested-link] {
                color: ${i(["--framer-link-text-color","--framer-blockquote-text-color","--framer-text-color"],"#000")};
                background-color: ${i(["--framer-link-text-background-color"],"initial")};
                text-decoration-color: ${i(["--framer-link-text-decoration-color","--framer-text-decoration-color"],"currentcolor")};
            }
        }
    `,`
    code.framer-text a.framer-text,
    code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
    code.framer-text span.framer-text[data-nested-link],
    code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
        font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
        font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
        font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
        color: inherit;
        font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
    }
`,`
    code.framer-text a.framer-text,
    code.framer-text span.framer-text[data-nested-link] {
        color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
    }
`,`
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text,
        code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-nested-link],
        code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            color: ${i(["--framer-link-text-color","--framer-blockquote-text-color","--framer-code-text-color","--framer-text-color"],"#000")};
        }
    }
`,`
        /* Linked images keep the radius and padding of their image style. */
        a.framer-text:where(:not(.framer-image)):hover,
        a.framer-text:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link]:hover,
        span.framer-text[data-nested-link]:hover span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-blockquote-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-text-background-radius, var(--framer-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-text-background-corner-shape, var(--framer-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-text-background-padding, var(--framer-text-background-padding, initial)));
        }
    `,`
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,`
    @supports not (color: color(display-p3 1 1 1)) {
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: ${i(["--framer-link-hover-text-color","--framer-link-text-color","--framer-blockquote-text-color","--framer-text-color"],"#000")};
            background-color: ${i(["--framer-link-hover-text-background-color","--framer-link-text-background-color","--framer-text-background-color"],"initial")};
            text-decoration-color: ${i(["--framer-link-hover-text-decoration-color","--framer-link-text-decoration-color","--framer-text-decoration-color"],"currentcolor")};
        }
    }
    `,`
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,`
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: ${i(["--framer-link-hover-text-color","--framer-link-text-color","--framer-blockquote-text-color","--framer-code-text-color","--framer-text-color"],"#000")};
        }
    }
   `,`
        a.framer-text:where(:not(.framer-image))[data-framer-page-link-current],
        a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
            border-radius: var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial));
            corner-shape: var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial));
            padding: var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial));
        }
    `,`
        a.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            background-color: var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current],
            span.framer-text[data-framer-page-link-current]{
                color: ${i(["--framer-link-current-text-color","--framer-link-text-color","--framer-text-color"],"#000")};
                background-color: ${i(["--framer-link-current-text-background-color","--framer-link-text-background-color","--framer-text-background-color"],"initial")};
                text-decoration-color: ${i(["--framer-link-current-text-decoration-color","--framer-link-text-decoration-color","--framer-text-decoration-color"],"currentcolor")};
            }
        }
    `,`
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-code-font-style, var(--framer-font-style, normal));
            font-weight: var(--framer-code-font-weight, var(--framer-font-weight, 400));
            color: inherit;
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
        }
    `,`
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current],
            code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current],
            code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
                color: ${i(["--framer-link-current-text-color","--framer-link-text-color","--framer-code-text-color","--framer-text-color"],"#000")};
                background-color: ${i(["--framer-link-current-text-background-color","--framer-link-text-background-color","--framer-text-background-color"],"initial")};
            }
        }
    `,`
        a.framer-text:where(:not(.framer-image))[data-framer-page-link-current]:hover,
        a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial)));
        }
    `,`
        a.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, initial)));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current]:hover,
            span.framer-text[data-framer-page-link-current]:hover {
                color: ${i(["--framer-link-hover-text-color","--framer-link-current-text-color","--framer-link-text-color","--framer-code-text-color","--framer-text-color"],"#000")};
                background-color: ${i(["--framer-link-hover-text-background-color","--framer-link-current-text-background-color","--framer-link-text-background-color"],"initial")};
                text-decoration-color: ${i(["--framer-link-hover-text-decoration-color","--framer-link-current-text-decoration-color","--framer-link-text-decoration-color","--framer-text-decoration-color"],"currentcolor")};
            }
        }
    `,`
        code.framer-text a.framer-text[data-framer-page-link-current]:hover,
        code.framer-text span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current]:hover,
            code.framer-text a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current]:hover,
            code.framer-text span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
                color: ${i(["--framer-link-hover-text-color","--framer-link-current-text-color","--framer-link-text-color","--framer-code-text-color","--framer-text-color"],"#000")};
                background-color: ${i(["--framer-link-hover-text-background-color","--framer-link-current-text-background-color","--framer-link-text-background-color"],"initial")};
            }
        }
    `,`
        .framer-image.framer-text {
            display: ${nr.display};
            max-width: 100%;
            height: auto;
        }
    `,`
        /* A linked image gets its image style on both the link and the image; only the image draws the border and shadow. */
        a.framer-image.framer-text {
            border: none;
            box-shadow: none;
        }
    `,`
        .text-styles-preset-reset.framer-text {
            --framer-font-family: Inter, Inter Placeholder, sans-serif;
            --framer-font-style: normal;
            --framer-font-weight: 500;
            --framer-text-color: #000;
            --framer-font-size: 16px;
            --framer-letter-spacing: 0;
            --framer-text-transform: none;
            --framer-text-decoration: none;
            --framer-text-decoration-style: none;
            --framer-text-decoration-color: none;
            --framer-text-decoration-thickness: none;
            --framer-text-decoration-skip-ink: none;
            --framer-text-decoration-offset: none;
            --framer-line-height: 1.2em;
            --framer-text-alignment: start;
            --framer-font-open-type-features: normal;
            --framer-text-background-color: initial;
            --framer-text-background-radius: initial;
            --framer-text-background-corner-shape: initial;
            --framer-text-background-padding: initial;
        }
    `,`
        ol.framer-text {
            --list-style-type: decimal;
        }
    `,`
        ul.framer-text,
        ol.framer-text {
            padding-inline-start: 0;
            position: relative;
        }
    `,`
        li.framer-text {
            counter-increment: list-item;
            list-style: "";
            padding-inline-start: 2ch;
        }
    `,`
        ol.framer-text > li.framer-text {
            padding-inline-start: calc(calc(var(${L}, 1) + 1) * 1ch);
        }
    `,`
        ol.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: counter(list-item, var(--list-style-type)) ".";
            font-variant-numeric: tabular-nums;
        }
    `,`
        ul.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: "\u2022";
        }
    `,`
        .framer-table-wrapper {
            overflow-x: auto;
        }
    `,`
        table.framer-text,
        .framer-table-wrapper table.framer-text {
            border-collapse: separate;
            border-spacing: 0;
            table-layout: auto;
            word-break: normal;
            width: 100%;
        }
    `,`
        td.framer-text,
        th.framer-text {
            min-width: 16ch;
            overflow-wrap: anywhere;
            vertical-align: top;
        }
    `,`
        ${ir('.framer-text-module[data-width="fill"]',":first-child")} {
            width: 100% !important;
        }
    `],O="--text-truncation-display-inline-for-safari-16",fr="--text-truncation-display-none-for-safari-16",lr="--text-truncation-line-break-for-safari-16",K=["div.framer-text","p.framer-text","h1.framer-text","h2.framer-text","h3.framer-text","h4.framer-text","h5.framer-text","h6.framer-text","ol.framer-text","ul.framer-text","li.framer-text","blockquote.framer-text",".framer-text.framer-image"],cr="(background: -webkit-named-image(i))",mr="(contain-intrinsic-size: inherit)",Ar=[`@supports ${cr} and (not ${mr}) {
        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */
        ${K.join(", ")} { display: var(${O}, revert) }

        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */
        ${K.map(r=>`${r}::after`).join(", ")} { content: var(${lr}); white-space: pre; }

        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */
        .framer-text.framer-text-module,
        .framer-text.framer-table-wrapper { display: var(${fr}, revert) }

        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */
        p.framer-text[data-text-fill] { display: var(${O}, ${U.display}) }
    }`];export{H as a,J as b,B as c,dr as d,xr as e,vr as f,W as g,N as h,br as i,yr as j,wr as k,c as l,qr as m,$r as n,Sr as o,Cr as p,P as q,Fr as r,Er as s,Tr as t,E as u,or as v,zr as w,q as x,j as y,_ as z,Vr as A,O as B,fr as C,lr as D,Ar as E};
//! Credit to Astro | MIT License
//# sourceMappingURL=https://app.framerstatic.com/chunk-VISR7CUW.mjs.map
