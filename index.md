---
layout: default
title: "Home"
---

<div style="position:relative;height:150px;display:flex;justify-content:center;align-items:center;margin-bottom:calc(16px + 1rem)">
  <iframe id="iframe" style="width:100%;height:100%;border:0;color-scheme:normal;position:relative;background:transparent;border-radius:16px;opacity:0;pointer-events:none;transition:opacity 0.5s ease"></iframe>
  <h2 id="time" style="position:absolute;z-index:1;margin:0;font-weight:900;font-variant-numeric:tabular-nums;transform:scale(1.25,1);pointer-events:none"></h2>
</div>

# Home
<div style="max-width:77ch;padding:24px;font-size:13px;border-radius:8px;margin:16px 0;outline:1px solid var(--theme-foreground-faintest)">
  <img draggable="false" src="./assets/images/icons/skin-2.png" width="36" height="36" style="display:block;margin-left:-2px;margin-bottom:-50px;image-rendering:pixelated">
  <img draggable="false" src="./assets/images/icons/skin-1.png" width="32" height="32" style="float:left;border-radius:4px;margin:16px 16px 0 0;image-rendering:pixelated">
  <br>
  Hello! This is one of the places I share things I make. I love beautiful and colorful things. I mostly work with JavaScript, C, Lua, and GLSL.
</div>
{% include previews.html items=site.data.lists.main %}

<hr>
## Fractals
{% include previews.html items=site.data.lists.fractals %}

<hr>
## Math
{% include previews.html items=site.data.lists.math %}

<script>
const k = new Date("2021-09-26T10:37:00.000+03:30");
const update = () => {
  const d = new Date(Date.now() - k);
  const n = Math.floor(d.getTime() / 1000);
  const s1 = Math.floor(n / (60 * 60 * 24)).toString();
  const s2 = [d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()]
    .map((n) => n.toString().padStart(2, "0"))
    .join(":");
  time.innerText = s1+" "+s2;
  requestAnimationFrame(update);
};
update();

try {
  const c = document.createElement("canvas");
  const gl = c.getContext("webgl");
  if (gl) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    iframe.src = "https://nxrix.github.io/vc/f4.html?v=0";
  }
} catch {}
</script>
