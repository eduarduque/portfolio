# Eduardo Duque: portfolio

My personal site: projects, skills, experience and how to reach me.

**Live site:** https://eduarduque.github.io/portfolio/

Plain HTML, CSS and JavaScript, with no framework or build step. Open `index.html` in a browser to run it.

It works from a phone up to a wide screen, with a keyboard, and without JavaScript, and it respects the reduced-motion setting.

## Adding a project

Copy a project card block in `index.html` inside `.projects-grid` and fill in the details:

```html
<div class="project-card">
    <div class="project-header">
        <span class="project-badge">Your Tag</span>
        <div class="project-links">
            <a href="https://github.com/eduarduque/repo" class="project-link" aria-label="Project Name: code">Code &rarr;</a>
        </div>
    </div>
    <h3>Project Name</h3>
    <p>Description of what it does and why it matters.</p>
    <div class="project-tech">
        <span class="tag tag-accent">Tech</span>
        <span class="tag tag-accent">Stack</span>
    </div>
</div>
```

## Deployment

Hosted on GitHub Pages. Push to `master` and the site updates automatically.
