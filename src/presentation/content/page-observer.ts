import { DOM_SELECTORS } from "../../types/constants";
import { TweetTranslator } from "./tweet-translator.ts";

export class PageObserver {
  private observer: MutationObserver;
  private translator: TweetTranslator;

  constructor() {
    this.translator = new TweetTranslator();
    this.observer = new MutationObserver(this.handleMutations.bind(this));
  }

  public start(): void {
    this.observer.observe(document.body, { childList: true, subtree: true });
    // Initial check
    this.handleMutations([]);
  }

  private handleMutations(_mutations: MutationRecord[]): void {
    const tweets = document.querySelectorAll(DOM_SELECTORS.TWEET);
    tweets.forEach((tweet) => {
      this.translator.injectButton(tweet as HTMLElement);
    });
  }
}
