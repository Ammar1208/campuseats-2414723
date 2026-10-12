# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
imperatively (plain DOM code) is like writing step-by-step instructions telling the browser how to change the UI while declaratively (React) is like we describe what the UI should look like based on the current state and React automatically handles the underlying DOM updates for us.

2. Why must a component name start with a capital letter?
React uses capitalization to distinguish custom components from native HTML elements. Lowercase names (like div or header) are treated as standard HTML tags, while capitalized names (like Header or VendorCard) are recognized as custom React components.

3. What does a fragment <>...</> do, and why not just use a <div>?
A fragment allows us to group multiple elements together to satisfy the rule that a component must return a single root element. Unlike a <div>, a fragment does not add an extra, unnecessary node to the actual DOM tree, which keeps our HTML clean and prevents it from messing up CSS layouts

4. Name one benefit of splitting the UI into small components.
Reusability (we can reuse the same component across different parts of our app) or maintainability (it is much easier to debug, test and update isolated pieces of code).