// css-loader emits each class as a named export, consumed via `import * as styles`.
declare module '*.module.css' {
  const classNames: { readonly [className: string]: string };
  export = classNames;
}

declare module '*.css';

declare module '*.webp' {
  const url: string;
  export default url;
}

declare module '*.svg' {
  const url: string;
  export default url;
}
