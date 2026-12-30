export const addPropertyControls = (_component: unknown, _controls: unknown) => {};

export const ControlType = new Proxy(
  {},
  {
    get: (_target, prop) => String(prop),
  }
) as Record<string, string>;

export const useIsStaticRenderer = () => false;

export const RenderTarget = {
  current: () => "preview",
  preview: "preview",
  canvas: "canvas",
  export: "export",
  thumbnail: "thumbnail",
};
