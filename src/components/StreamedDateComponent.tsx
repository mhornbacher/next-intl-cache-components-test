import { DateComponent } from "./DateComponent";
import { cookies } from "next/headers";
import { TIMEZONE_COOKIE } from "@/middleware/withTimezone";
/**
 * A wrapper component that is streamed in after fetching the time zone from cookies
 */
export async function StreamedDateComponent() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const timezone = await getTimeZone();
  return <DateComponent timeZone={timezone} />;
}

export async function getTimeZone(): Promise<string> {
  const cookieStore = await cookies();
  const timeZone = cookieStore.get(TIMEZONE_COOKIE)?.value;
  return timeZone || "UTC";
}
