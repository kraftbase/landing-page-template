type PropsWithClassName<T = undefined> = T extends undefined
  ? { className?: string }
  : T & {
      className?: string;
    };
