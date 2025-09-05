export abstract class Rendeable {
  protected abstract separator: string;

  public abstract render(includeEmoji: boolean): string;

  public static join(elements: Rendeable[], includeEmoji: boolean): string {
    return elements.reduce(
      (preview, element) =>
        preview
          ? preview + element.separator + element.render(includeEmoji)
          : element.render(includeEmoji),
      ""
    );
  }
}
