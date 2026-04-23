# Skeleton Loading

Content placeholder screens that appear instantly, then fade into real content once data loads. Demonstrates a card grid and a profile card pattern.



## Live Preview

Open `index.html` in any browser. Click "Reload demo" to replay the loading animation.

## File structure

```
skeleton-loading
├── index.html   ← skeleton and real content markup side by side
├── style.css    ← .skeleton shimmer, state switching with data-state
└── script.js    ← sets data-state="loading" then "loaded"
```

## How it works

Each wrapper element has a `data-state` attribute that CSS watches:

```css
[data-state="loading"] .skeleton-cards { display: contents; }  /* show skeletons */
[data-state="loading"] .real-cards     { display: none; }      /* hide real */
[data-state="loaded"]  .skeleton-cards { display: none; }      /* hide skeletons */
[data-state="loaded"]  .real-cards     { display: contents; }  /* show real */
```

JavaScript just changes `data-state` — all visual switching happens in CSS.

## How to use in a real app

```js
// When your fetch starts:
document.getElementById("card-grid").dataset.state = "loading";

// When data arrives:
fetch("/api/cards")
  .then(function (res) { return res.json(); })
  .then(function (data) {
    // populate your real cards with data here
    document.getElementById("card-grid").dataset.state = "loaded";
  });
```

## How to add the skeleton to a new element

### 1. Add a `.skeleton` class to any placeholder element

```html
<div class="skeleton" style="height: 14px; width: 60%;"></div>
```

The shimmer animation is applied automatically via the `.skeleton` CSS class — no extra JavaScript needed.

### 2. Create a wrapper with `data-state`

```html
<div id="my-section" data-state="loading">
  <div class="skeleton-version">
    <div class="skeleton" style="height: 14px; width: 80%;"></div>
  </div>
  <div class="real-version">
    <p>Real content here.</p>
  </div>
</div>
```

### 3. Add matching CSS rules

```css
[data-state="loading"] .skeleton-version { display: block; }
[data-state="loading"] .real-version     { display: none; }
[data-state="loaded"]  .skeleton-version { display: none; }
[data-state="loaded"]  .real-version     { display: block; animation: fade-in 0.3s ease; }
```

### 4. Switch state in JavaScript

```js
document.getElementById("my-section").dataset.state = "loading";
// ... after data loads:
document.getElementById("my-section").dataset.state = "loaded";
```

## Change the shimmer color

Edit `.skeleton::after` in `style.css`. The current shimmer is a white gradient — for dark backgrounds, reduce the opacity:

```css
.skeleton::after {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.08) 50%,   /* lower for dark themes */
    transparent 100%
  );
}
```

## Change the skeleton background color

Edit `--color-skeleton` in `:root`:

```css
--color-skeleton: #eae8e3;
```