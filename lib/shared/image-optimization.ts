const bypassPattern = /[()ㄱ-ㅎ가-힣]/;

export function shouldBypassImageOptimization(src: string | null | undefined) {
  if (!src || /^https?:\/\//i.test(src)) {
    return false;
  }

  return bypassPattern.test(src);
}
