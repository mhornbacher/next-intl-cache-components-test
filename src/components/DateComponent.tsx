"use client";

import {
  useFormatter,
  useTranslations,
  Timezone,
  useTimeZone,
} from "next-intl";

export function DateComponent({ timeZone = "UTC" }: { timeZone?: Timezone }) {
  const t = useTranslations();
  const usedTimezone = useTimeZone();
  const f = useFormatter();

  const now = new Date("2024-01-01T00:00:00.000-0500");
  return (
    <section className="m-auto p-4">
      <table className="border-2 border-collapse border-black">
        <thead>
          <tr>
            <th className="border-2 border-black px-2">Method</th>
            <th className="border-2 border-black px-2">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border-2 border-black px-2">
              {"t() with datetime"}
            </td>
            <td className="border-2 border-black px-2">
              {t("web.dateComponent.title", { orderDate: now })}
            </td>
          </tr>
          <tr>
            <td className="border-2 border-black px-2">
              {"static translation (en-US)"}
            </td>
            <td className="border-2 border-black px-2">
              {t("common.locale.en-US")}
            </td>
          </tr>
          <tr>
            <td className="border-2 border-black px-2">{"useTimezone()"}</td>
            <td className="border-2 border-black px-2">{usedTimezone}</td>
          </tr>
          <tr>
            <td className="border-2 border-black px-2">{"f.dateTime"}</td>
            <td className="border-2 border-black px-2">
              {f.dateTime(now, {
                dateStyle: "full",
                timeStyle: "long",
              })}
            </td>
          </tr>
          <tr>
            <td className="border-2 border-black px-2">
              {`f.dateTime with timeZone override (${timeZone})`}
            </td>
            <td className="border-2 border-black px-2">
              {f.dateTime(now, {
                dateStyle: "full",
                timeStyle: "long",
                timeZone,
              })}
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
