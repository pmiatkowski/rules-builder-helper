## Performance Optimization

- **Use trackBy functions with ngFor** - Help Angular identify which items have changed to reuse DOM nodes instead of recreating entire lists
- **Enable OnPush change detection strategy** - Skip unnecessary checks to improve performance by 2-3x in large applications with many components
- **Use pure pipes for expensive computations** - Pure pipes cache results and only recalculate when inputs change, reducing computation overhead
- **Implement lazy loading for feature modules** - Use `loadChildren` in route configurations to load feature modules only when needed, reducing initial bundle size by 50-70%
- **Use route guards** - Apply `CanActivate` and `CanLoad` guards to prevent loading restricted modules for unauthorized users
- **Avoid calling functions in template expressions** - Function calls execute during every change detection cycle; pre-compute values in component class instead
- **Use NgOptimizedImage directive** - Ensure lazy loading, prevent broken image links, and optimize image loading for different viewport sizes
- **Implement deferrable views with @defer** - Delay rendering of non-critical components until needed (e.g., when scrolled into view)
- **Use Angular signals for local state** - Reduce runtime overhead and enable more efficient change detection with fine-grained reactivity
- **Optimize bundle size** - Use dynamic imports with `import()` function to automatically code-split modules into separate chunks