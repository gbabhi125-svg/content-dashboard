"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import "@/i18n/config";
import { useAppSelector } from "@/store/hooks";

export function I18nSync() {
  const { i18n } = useTranslation();
  const language = useAppSelector((state) => state.preferences.language);

  useEffect(() => {
    if (i18n.language !== language) i18n.changeLanguage(language);
  }, [language, i18n]);

  return null;
}
