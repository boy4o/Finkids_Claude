"use client";

import { useCallback, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { findLesson, topics } from "@/content";
import { LessonPlayer } from "./screens/LessonPlayer";
import { BankScreen, GlossaryScreen, PathScreen, RulesScreen, TopicScreen } from "./screens/Screens";

// Приложението живее на една страница и сменя екраните по #хеш.
// Така работи на всеки статичен хостинг, а началната страница остава пълен HTML за Google.
//   #pateka · #tema-<тема> · #urok-<тема>--<урок> · #banka · #pravila · #rechnik

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const getHash = () => decodeURIComponent(window.location.hash.slice(1));

export function AppShell({ children }: { children: ReactNode }) {
  const hash = useSyncExternalStore(subscribe, getHash, () => "");

  const go = useCallback((h: string) => {
    if (h) window.location.hash = h;
    else {
      history.pushState(null, "", window.location.pathname);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    }
  }, []);

  const screen = route(hash, go);

  useEffect(() => {
    if (screen) window.scrollTo({ top: 0 });
  }, [hash, screen]);

  return screen ?? <>{children}</>;
}

function route(hash: string, go: (h: string) => void): ReactNode | null {
  if (hash === "pateka") return <PathScreen go={go} />;
  if (hash === "banka") return <BankScreen go={go} />;
  if (hash === "pravila") return <RulesScreen go={go} />;
  if (hash === "rechnik") return <GlossaryScreen go={go} />;
  if (hash.startsWith("tema-")) {
    const t = topics.find((x) => x.id === hash.slice(5));
    if (t) return <TopicScreen topic={t} go={go} />;
  }
  if (hash.startsWith("urok-")) {
    const [topicId, lessonId] = hash.slice(5).split("--");
    const found = findLesson(topicId, lessonId);
    if (found) return <LessonPlayer key={hash} {...found} go={go} />;
  }
  return null;
}
