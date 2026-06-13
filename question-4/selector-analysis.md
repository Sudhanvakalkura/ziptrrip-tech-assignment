# Question 4 - CSS Selector Analysis

## HTML Structure

```html
01 <div id="container">
02     <div class="box"></div>

04     <div class="box2"></div>
05     <div>
06         <div class="box"></div>
07     </div>
08 </div>

10 <div class="box"></div>
```

---

## 1. `.box`

### Selected Lines
- 2
- 6
- 10

### Why?
Selects all elements that have the class `box`.

### Why not others?
- Line 4 has class `box2`.
- Lines 1 and 5 do not have a class attribute containing `box`.

---

## 2. `div .box`

### Selected Lines
- 2
- 6

### Why?
Selects elements with class `box` that are descendants of a `div`.

### Why not others?
- Line 10 is not inside another `div`.

---

## 3. `div.box`

### Selected Lines
- 2
- 6
- 10

### Why?
Selects `div` elements having the class `box`.

### Why not others?
- Line 4 has class `box2`.

---

## 4. `[class]`

### Selected Lines
- 2
- 4
- 6
- 10

### Why?
Selects all elements that contain a `class` attribute.

### Why not others?
- Lines 1 and 5 do not have a `class` attribute.

---

## 5. `#container .box`

### Selected Lines
- 2
- 6

### Why?
Selects elements with class `box` that are descendants of the element with id `container`.

### Why not others?
- Line 10 is outside the `#container` element.

---

## 6. `#container > .box`

### Selected Lines
- 2

### Why?
Selects direct child elements with class `box` of the element with id `container`.

### Why not others?
- Line 6 is nested inside another `div`.
- Line 10 is outside `#container`.