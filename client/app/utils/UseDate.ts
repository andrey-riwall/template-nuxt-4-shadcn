import dayjs from "dayjs";

interface FormatDate {
  date?: string | number | Date;
  template?: string;
}

class UseDate {
  private provider = dayjs;

  public date(date?: string | number | Date) {
    return this.provider(date);
  }

  public format(options?: FormatDate): string {
    return this.provider(options?.date).format(options?.template);
  }
}

export const useDate = new UseDate();