"use client"

import Link from "next/link"
import { useTranslation } from "../hooks/useTranslation"

export function Footer() {
  const { lang, translations } = useTranslation()

  return (
    <footer className="bg-[var(--bg-default)] text-[var(--text-default)] w-full min-h-fit border-t-[1px] border-t-[var(--lines_contrast)] flex justify-center items-center bottom-0 relative xl:h-[140px]">
      <div className="flex flex-col items-center w-full max-w-[1300px] h-fit">
        <div className="flex py-4 w-full justify-between p-5">
          <ul className="flex gap-4 xl:flex-row flex-col">
            <li>
              <a
                className="hover:underline"
                href={"https://www.linkedin.com/in/lucia-guelber/"}
                target="_blank"
              >
                Linkedin
              </a>
            </li>
            <li>
              <a
                className="hover:underline"
                href={"https://www.instagram.com/luci_lua81/"}
                target="_blank"
              >
                Intagram
              </a>
            </li>
            <li>
              <a
                className="hover:underline"
                href={"https://twitter.com/l4dev"}
                target="_blank"
              >
                Twitter
              </a>
            </li>
            <li>
              <a
                className="hover:underline"
                href={"https://www.facebook.com/luci4dev/"}
                target="_blank"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                className="hover:underline"
                href={"https://github.com/LuciLua"}
                target="_blank"
              >
                Github
              </a>
            </li>
          </ul>
          <ul className="flex gap-4 xl:flex-row flex-col">
            <li>
              <Link className="hover:underline" href={`/${lang}/`}>
                {translations.menu.homepage}
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href={`/${lang}/projects`}>
                {translations.menu.projects}
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href={`/${lang}/about`}>
                {translations.menu.about}
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href={`/${lang}/services`}>
                {translations.menu.services}
              </Link>
            </li>
            <li>
              <Link
                className="hover:underline"
                href={`/${lang}/services/budget`}
              >
                {translations.menu.budget}
              </Link>
            </li>
            <li>
              <Link
                className="hover:underline"
                href={`/${lang}/services/plans`}
              >
                {translations.menu.plans}
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href={`/${lang}#contact`}>
                {translations.menu.primary_btn}
              </Link>
            </li>
          </ul>
          <ul>
            <li className="font-[500]">Updated Dec 31, 2026</li>
          </ul>
        </div>
        <div className="pt-[20px] pb-[10px] xl:flex-row flex-col">
          <p>LuciLua@2027 | All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}
