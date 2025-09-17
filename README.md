# Scatterplot Graph Visualization — FreeCodeCamp Project

It visualizes the performance of professional cyclists, plotting their race times against the years, with details about doping allegations shown in tooltips.

---

## 🎯 User Stories Implemented

1. **Title** with `id="title"`
2. **X-axis** with `id="x-axis"`
3. **Y-axis** with `id="y-axis"`
4. Data represented as circles (`<circle>`) with `class="dot"`
5. Each dot has `data-xvalue` (year) and `data-yvalue` (time) attributes
6. Data attributes are within dataset ranges and in correct formats:
    - `data-xvalue`: integer year or Date object
    - `data-yvalue`: Date object representing minutes:seconds
7. Dots align with values on the **x-axis**
8. Dots align with values on the **y-axis**
9. Y-axis tick labels use `%M:%S` time format
10. X-axis tick labels show years
11. X-axis range matches dataset years
12. Y-axis range matches dataset times
13. **Legend** with `id="legend"` describing categories (e.g., doping allegations)
14. Interactive **tooltip** with `id="tooltip"` on hover
15. Tooltip includes `data-year` corresponding to the dot’s `data-xvalue`

---

## 📊 Dataset Used

- **Cyclist Data**: [cyclist-data.json](https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/cyclist-data.json)

---

## 🛠️ Tech Stack

- **D3.js v7** (scales, axes, plotting)
- **HTML5 / CSS3** (structure & styling)
- **JavaScript (ES6)**

---

## 🚀 How to Run

1. Clone this repo or copy the `index.html` file.
2. Open `index.html` in a browser.
3. The scatterplot will fetch the dataset and render automatically.
4. Hover over any dot to view cyclist details, race time, and year.

---

## ✅ Tests

FreeCodeCamp’s testing bundle is included:

```html
<script src="https://cdn.freecodecamp.org/testable-projects-fcc/v1/bundle.js"></script>
```

Use the FCC test suite in your browser to confirm all user stories pass.

---

## 📸 Preview

The scatterplot graph includes:

- Dots for each cyclist’s performance
- X-axis showing years
- Y-axis showing race completion times
- Color-coded legend for doping allegations
- Tooltip with detailed information

---

## 📜 License

This project is for educational purposes under the FreeCodeCamp curriculum.

---

👨‍💻 **Author**: Modaka Mahanyele
